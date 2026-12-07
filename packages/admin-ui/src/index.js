let sequence = 0;
const folded = value => String(value ?? '').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase();
export function filterRows(rows, query, fields) {
  if (!Array.isArray(rows) || !Array.isArray(fields) || !fields.length || fields.some(field => typeof field !== 'string')) throw new TypeError('Specify records and searchable field names.');
  const tokens = folded(query).trim().split(/\s+/).filter(Boolean);
  return rows.filter(row => tokens.every(token => fields.some(field => Object.hasOwn(row,field) && folded(row[field]).includes(token))));
}
export function paginate(rows, {page = 1, pageSize = 20} = {}) {
  if (!Array.isArray(rows) || !Number.isSafeInteger(page) || page < 1 || !Number.isSafeInteger(pageSize) || pageSize < 1 || pageSize > 1000) throw new TypeError('Invalid pagination.');
  const pageCount = Math.max(1,Math.ceil(rows.length / pageSize));
  const current = Math.min(page,pageCount);
  return {items:rows.slice((current - 1) * pageSize,current * pageSize), page:current, pageCount, total:rows.length};
}
function element(document, tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = String(text);
  return node;
}
function host(container) {
  if (!container?.ownerDocument || typeof container.replaceChildren !== 'function') throw new TypeError('A DOM container is required.');
  return container.ownerDocument;
}
export function createDataTable(container, {columns, rows = [], pageSize = 20, label = 'Records'} = {}) {
  const doc = host(container);
  if (!Array.isArray(columns) || !columns.length || columns.some(column => typeof column.key !== 'string' || !column.key) || new Set(columns.map(column => column.key)).size !== columns.length) throw new TypeError('Unique columns are required.');
  paginate(rows,{pageSize});
  const root = element(doc,'section'), searchLabel = element(doc,'label','Search '), search = element(doc,'input');
  search.type = 'search'; searchLabel.append(search);
  const table = element(doc,'table'), caption = element(doc,'caption',label), head = element(doc,'thead'), heading = element(doc,'tr'), body = element(doc,'tbody');
  const nav = element(doc,'nav'), previous = element(doc,'button','Previous'), next = element(doc,'button','Next'), status = element(doc,'span');
  nav.setAttribute('aria-label',`${label} pagination`); status.setAttribute('aria-live','polite');
  previous.type = next.type = 'button';
  let data = [...rows], page = 1, order = null, direction = 1;
  const headings = columns.map(column => {
    const th = element(doc,'th'), button = element(doc,'button',column.label ?? column.key);
    th.scope = 'col'; button.type = 'button';
    button.onclick = () => { direction = order === column.key ? -direction : 1; order = column.key; page = 1; render(); };
    th.append(button); heading.append(th); return th;
  });
  head.append(heading); table.append(caption,head,body); nav.append(previous,status,next);root.append(searchLabel,table,nav);container.replaceChildren(root);
  function render() {
    let visible = filterRows(data, search.value, columns.map(column => column.key));
    if (order) visible = [...visible].sort((a,b) => {
      const x = a[order], y = b[order];
      return direction * (typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? '')));
    });
    const result = paginate(visible,{page,pageSize});page = result.page;
    body.replaceChildren(...result.items.map(row => {
      const tr = element(doc,'tr');
      columns.forEach(column => tr.append(element(doc,'td',column.format ? column.format(row[column.key],row) : row[column.key] ?? '')));
      return tr;
    }));
    headings.forEach((th,index) => th.setAttribute('aria-sort',columns[index].key === order ? direction === 1 ? 'ascending' : 'descending' : 'none'));
    previous.disabled = page === 1; next.disabled = page === result.pageCount;
    status.textContent = `Page ${page} of ${result.pageCount}; ${result.total} records`;
  }
  search.oninput = () => {page = 1;render();};
  previous.onclick = () => {page--;render();};next.onclick = () => {page++;render();};render();
  return {setRows(value) {paginate(value,{pageSize});data = [...value];render();}, getState:() => ({page,query:search.value,sort:order,direction}), destroy:() => root.remove()};
}
export function createTabs(container, {tabs, label = 'Sections'} = {}) {
  const doc = host(container);
  if (!Array.isArray(tabs) || !tabs.length || tabs.some(tab => !tab || typeof tab.label !== 'string')) throw new TypeError('Tabs require labels and content.');
  const id = `lostlibrary-tabs-${++sequence}`, root = element(doc,'section'), list = element(doc,'div'), buttons = [], panels = [];
  list.setAttribute('role','tablist');list.setAttribute('aria-label',label);root.append(list);
  function select(index, focus = false) {
    if (!Number.isInteger(index) || index < 0 || index >= tabs.length) throw new RangeError('Unknown tab.');
    buttons.forEach((button,i) => {button.setAttribute('aria-selected',String(i === index));button.tabIndex = i === index ? 0 : -1;panels[i].hidden = i !== index;});
    if (focus) buttons[index].focus();
  }
  tabs.forEach((tab,index) => {
    const button = element(doc,'button',tab.label), panel = element(doc,'div');button.type = 'button';button.id = `${id}-tab-${index}`;panel.id = `${id}-panel-${index}`;
    button.setAttribute('role','tab');button.setAttribute('aria-controls',panel.id);panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',button.id);panel.tabIndex = 0;
    if (typeof tab.content === 'string') panel.textContent = tab.content;
    else if (tab.content?.nodeType) panel.append(tab.content);
    else throw new TypeError('Tab content must be text or a DOM node.');
    button.onclick = () => select(index);
    button.onkeydown = event => {
      let target;
      if (event.key === 'ArrowRight') target = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') target = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = tabs.length - 1;
      if (target !== undefined) {event.preventDefault();select(target,true);}
    };
    buttons.push(button);panels.push(panel);list.append(button);root.append(panel);
  });
  container.replaceChildren(root);select(0);
  return {select, destroy:() => root.remove()};
}
export function createField(container, {label, value = '', type = 'text', onChange} = {}) {
  const doc = host(container);
  if (typeof label !== 'string' || !['text','email','date','number','search','password'].includes(type)) throw new TypeError('Invalid field.');
  const root = element(doc,'div'), caption = element(doc,'label',label), input = element(doc,'input'), error = element(doc,'span');
  input.id = `lostlibrary-field-${++sequence}`;input.type = type;input.value = value;caption.htmlFor = input.id;
  error.id = `${input.id}-error`;error.setAttribute('role','alert');input.setAttribute('aria-describedby',error.id);
  input.oninput = () => onChange?.(input.value);root.append(caption,input,error);container.replaceChildren(root);
  return {element:root,input,setError(message = '') {error.textContent = message;input.setAttribute('aria-invalid',String(Boolean(message)));},destroy:() => root.remove()};
}
export function createPermissionTree(container, {nodes, selected = [], onChange} = {}) {
  const doc = host(container), root = element(doc,'div'), entries = [], ids = new Set(), ancestors = new Set();
  const selection = new Set(selected);
  function add(items, parent, inherited = false) {
    if (!Array.isArray(items)) throw new TypeError('Permission nodes must be an array.');
    const leaves = [];
    for (const node of items) {
      if (!node || ancestors.has(node) || typeof node.id !== 'string' || !node.id || ids.has(node.id)) throw new TypeError('Permission nodes require unique IDs without cycles.');
      ids.add(node.id);ancestors.add(node);
      const label = element(doc,'label'), input = element(doc,'input'), disabled = inherited || node.disabled === true;
      input.type = 'checkbox';input.value = node.id;label.append(input,doc.createTextNode(String(node.label ?? node.id)));
      if (node.children !== undefined) {
        const group = element(doc,'fieldset'), legend = element(doc,'legend');legend.append(label);group.append(legend);parent.append(group);
        const children = add(node.children,group,disabled);leaves.push(...children);
        entries.push({input,children});input.disabled = !children.some(item => !item.disabled);
        input.onchange = () => {children.filter(item => !item.disabled).forEach(item => input.checked ? selection.add(item.id) : selection.delete(item.id));refresh();notify();};
      } else {
        const leaf = {id:node.id,input,disabled};input.disabled = disabled;parent.append(label);leaves.push(leaf);entries.push(leaf);
        input.onchange = () => {input.checked ? selection.add(node.id) : selection.delete(node.id);refresh();notify();};
      }
      ancestors.delete(node);
    }
    return leaves;
  }
  const leaves = add(nodes,root);
  if ([...selection].some(id => !leaves.some(leaf => leaf.id === id))) throw new TypeError('Selection contains an unknown leaf.');
  function refresh() {
    entries.forEach(entry => {
      if (entry.children) {const count = entry.children.filter(leaf => selection.has(leaf.id)).length;entry.input.checked = entry.children.length > 0 && count === entry.children.length;entry.input.indeterminate = count > 0 && count < entry.children.length;}
      else entry.input.checked = selection.has(entry.id);
    });
  }
  const values = () => leaves.filter(leaf => selection.has(leaf.id)).map(leaf => leaf.id);
  const notify = () => onChange?.(values());
  refresh();container.replaceChildren(root);
  return {getSelection:values,destroy:() => root.remove()};
}
