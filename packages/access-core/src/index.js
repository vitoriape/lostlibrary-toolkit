function scope(request) {
  if (!request || typeof request.module !== 'string' || !request.module || typeof request.action !== 'string' || !request.action || (request.company !== undefined && (typeof request.company !== 'string' || !request.company))) throw new TypeError('Specify module, action and an optional company.');
}
function matches(grant, request) {
  if (!grant || (grant.module !== '*' && grant.module !== request.module) || !Array.isArray(grant.actions) || !grant.actions.some(action => action === '*' || action === request.action)) return false;
  if (request.company === undefined) return grant.companies === undefined;
  return Array.isArray(grant.companies) && grant.companies.some(company => company === '*' || company === request.company);
}
export function authorize(principal, request) {
  scope(request);
  if (!principal || principal.active !== true) return {allowed:false, reason:'inactive'};
  if (Array.isArray(principal.denies) && principal.denies.some(grant => matches(grant, request))) return {allowed:false, reason:'explicit-deny'};
  if (principal.admin === true) return {allowed:true, reason:'administrator'};
  if (Array.isArray(principal.grants) && principal.grants.some(grant => matches(grant, request))) return {allowed:true, reason:'grant'};
  return {allowed:false, reason:'no-grant'};
}
export const hasAccess = (principal, request) => authorize(principal, request).allowed;
export function filterAccessible(principal, resources, scopeOf) {
  if (!Array.isArray(resources) || typeof scopeOf !== 'function') throw new TypeError('Specify resources and a scope resolver.');
  return resources.filter(resource => hasAccess(principal, scopeOf(resource)));
}
