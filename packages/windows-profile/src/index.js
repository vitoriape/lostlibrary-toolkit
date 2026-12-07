const settingChecks = {
  darkApps:value => typeof value === 'boolean',
  darkSystem:value => typeof value === 'boolean',
  accentColor:value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value),
  taskbarSearch:value => ['hidden','icon','box'].includes(value)
};
export function validateProfile(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input) || input.schemaVersion !== 1 || typeof input.name !== 'string' || !input.name.trim()) throw new TypeError('Expected a named schemaVersion 1 profile.');
  if (Object.keys(input).some(key => !['schemaVersion','name','installers','settings'].includes(key))) throw new TypeError('Unknown profile property.');
  const installers = input.installers ?? [], settings = input.settings ?? {};
  if (!Array.isArray(installers) || !settings || typeof settings !== 'object' || Array.isArray(settings)) throw new TypeError('Invalid profile sections.');
  const ids = new Set();
  for (const item of installers) {
    if (!item || typeof item !== 'object' || Object.keys(item).some(key => !['id','version','scope'].includes(key)) || typeof item.id !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9._-]+$/.test(item.id) || ids.has(item.id.toLowerCase()) || (item.version !== undefined && (typeof item.version !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9.+_-]*$/.test(item.version))) || (item.scope !== undefined && !['user','machine'].includes(item.scope))) throw new TypeError('Invalid or duplicate installer.');
    ids.add(item.id.toLowerCase());
  }
  for (const [key,value] of Object.entries(settings)) if (!Object.hasOwn(settingChecks,key) || !settingChecks[key](value)) throw new TypeError(`Unsupported setting: ${key}`);
  return structuredClone({schemaVersion:1, name:input.name.trim(), installers, settings});
}
export function planProfile(profile, inventory = {}) {
  const checked = validateProfile(profile), actions = [];
  for (const item of checked.installers) {
    const current = Object.hasOwn(inventory.apps ?? {}, item.id) ? inventory.apps[item.id] : null;
    if (!current || (item.version && current.version !== item.version)) actions.push({id:`install:${item.id}`, type:'install', desired:item, current:current ?? null});
  }
  for (const [key, value] of Object.entries(checked.settings)) {
    const current = Object.hasOwn(inventory.settings ?? {}, key) ? inventory.settings[key] : null;
    if (current !== value) actions.push({id:`setting:${key}`, type:'setting', desired:{key, value}, current});
  }
  return {profile:checked.name, actions};
}
export async function runProfile(profile, inventory, adapter = {}, {dryRun = true, continueOnError = true, signal} = {}) {
  if (typeof dryRun !== 'boolean' || typeof continueOnError !== 'boolean') throw new TypeError('Execution options must be boolean.');
  const plan = planProfile(profile, inventory), results = [];
  let halted = false;
  for (const action of plan.actions) {
    if (signal?.aborted) { results.push({id:action.id, status:'cancelled'}); continue; }
    if (halted) { results.push({id:action.id, status:'skipped'}); continue; }
    if (dryRun) { results.push({id:action.id, status:'planned'}); continue; }
    try {
      const operation = action.type === 'install' ? adapter.install : adapter.configure;
      if (typeof operation !== 'function') throw new TypeError(`Adapter does not implement ${action.type}.`);
      const evidence = await operation.call(adapter, structuredClone(action.desired), {signal});
      results.push({id:action.id, status:evidence?.verified === true ? 'applied' : 'pending'});
    } catch (error) {
      results.push({id:action.id, status:'failed', message:String(error?.message ?? error)});
      if (!continueOnError) halted = true;
    }
  }
  return {profile:plan.profile, dryRun, results, successful:results.every(item => ['applied','planned'].includes(item.status))};
}
