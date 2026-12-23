(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const { cases, records } = JSON.parse(byId('measurement-data').textContent);
  const list = byId('check-list');
  const group = byId('suite');
  const search = byId('keyword');
  const order = byId('order');
  const tabs = [...document.querySelectorAll('#method-links a')];
  const pageSize = 12;
  let method = 'theory';
  let page = 0;
  let results = [];

  function cell(label, text, cls) {
    const td = document.createElement('td');
    td.dataset.label = label;
    td.textContent = text;
    if (cls) td.className = cls;
    return td;
  }

  function fmt(n) {
    if (n === null) return '—';
    if (!n) return '0';
    n = Number(n.toPrecision(8));
    if (n < 0.001 || n >= 10000) return n.toExponential().replace('e+', 'e');
    return String(n);
  }

  // A band replaces the numeric ratio in public records. Never infer a point within it.
  const lowerBound = new Map([
    ['1% 미만', 0], ['1% 이상 10% 미만', 1],
    ['10% 이상 50% 미만', 10], ['50% 이상 100% 이하', 50]
  ]);

  function ratioText(ratio) {
    if (ratio === null) return '정확 일치';
    return typeof ratio === 'string' ? ratio : fmt(ratio) + '%';
  }

  function sortValue(ratio) {
    return typeof ratio === 'string' ? lowerBound.get(ratio) : (ratio ?? -1);
  }

  function rowFor(record) {
    const [, id, check, name, unit, points, peak, absolute, relative, ratio, status] = record;
    const row = document.createElement('tr');
    const info = cell('검사 항목', '', 'check-name');
    const code = document.createElement('code');
    code.textContent = id + ' / ' + check;
    const title = document.createElement('small');
    title.textContent = cases[id];
    const label = document.createElement('b');
    label.textContent = name + (unit ? ' (' + unit + ')' : '');
    info.append(code, title, label);
    row.append(info, cell('비교 수', points.toLocaleString('en-US')),
      cell('최대 절대 오차', fmt(peak)), cell('절대 허용값', fmt(absolute)),
      cell('상대 계수', fmt(relative)),
      cell('한도 대비', ratioText(ratio), 'usage'),
      cell('판정', status, 'pass'));
    return row;
  }

  function showPage() {
    const start = page * pageSize;
    const chunk = results.slice(start, start + pageSize);
    list.replaceChildren(...chunk.map(rowFor));
    byId('no-result').hidden = chunk.length !== 0;
    byId('check-table').hidden = !chunk.length;
    byId('counter').textContent = chunk.length
      ? '총 ' + results.length + '건 중 ' + (start + 1) + '–' + (start + chunk.length) + '건'
      : '검색 결과 0건';
    byId('prev').disabled = !page;
    byId('next').disabled = start + pageSize >= results.length;
    byId('page').textContent = chunk.length
      ? (page + 1) + ' / ' + Math.ceil(results.length / pageSize) : '0 / 0';
  }

  const normalize = s => s.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  function apply() {
    const terms = search.value.trim().split(/\s+/).map(normalize);
    results = records.filter(([kind, id, check, name, unit]) => {
      if (method !== kind || (group.value && !id.startsWith(group.value + '-'))) return false;
      const key = normalize([id, check, cases[id], name, unit].join('/'));
      return terms.every(term => key.includes(term));
    });
    if (order.value === 'ratio') {
      results.sort((a, b) => sortValue(b[9]) - sortValue(a[9]));
    }
    page = 0;
    showPage();
  }

  function activate(kind) {
    method = kind;
    for (const tab of tabs) {
      if (tab.hash === '#' + method) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    }
    apply();
  }

  function fromHash() {
    const [kind, suite] = location.hash.slice(1).split('-');
    if (!tabs.some(tab => tab.hash === '#' + kind)) return;
    group.value = [...group.options].some(o => o.value === suite) ? suite : '';
    search.value = '';
    activate(kind);
    byId('checks').scrollIntoView();
  }

  for (const tab of tabs) {
    tab.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      activate(tab.hash.slice(1));
      const hash = tab.hash + (group.value ? '-' + group.value : '');
      history.replaceState(null, '', hash);
    });
  }
  document.querySelectorAll('a[data-filter]').forEach(link => {
    link.addEventListener('click', () => {
      if (link.hash === location.hash) fromHash();
    });
  });
  window.addEventListener('hashchange', fromHash);
  group.addEventListener('change', () => {
    apply();
    history.replaceState(null, '', '#' + method + (group.value ? '-' + group.value : ''));
  });
  order.addEventListener('change', apply);
  search.addEventListener('input', apply);
  byId('clear').addEventListener('click', () => {
    group.value = search.value = '';
    order.value = 'default';
    apply();
    history.replaceState(null, '', '#' + method);
    search.focus();
  });
  for (const [button, delta] of [['prev', -1], ['next', 1]]) {
    byId(button).addEventListener('click', () => {
      page += delta;
      showPage();
      byId('check-heading').focus({ preventScroll: true });
      byId('checks').scrollIntoView();
    });
  }
  search.value = group.value = '';
  order.value = 'default';
  activate(method);
  byId('explorer').hidden = false;
  byId('loading').hidden = true;
  fromHash();
})();
