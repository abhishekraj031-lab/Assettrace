/* @ds-bundle: {"format":4,"namespace":"AssetTrace","components":[{"name":"Button"},{"name":"Field"},{"name":"Select"},{"name":"Checkbox"},{"name":"RadioCardGroup"},{"name":"Badge"},{"name":"StatusBadge"},{"name":"Card"},{"name":"DetailList"},{"name":"Tabs"},{"name":"DataTable"},{"name":"Dialog"},{"name":"Toast"},{"name":"Alert"},{"name":"Stepper"},{"name":"Lifecycle"},{"name":"Avatar"},{"name":"OtpInput"},{"name":"FileUpload"},{"name":"StatCard"},{"name":"TaskItem"},{"name":"Pagination"},{"name":"Icon"},{"name":"SideNav"},{"name":"Drawer"},{"name":"DrawerSection"},{"name":"Timeline"},{"name":"ProgressRing"},{"name":"OnboardingChecklist"}]} */
(function () {
  var R = window.React, h = R.createElement, useState = R.useState, useRef = R.useRef, useId = R.useId || function () { var r = useRef('at' + Math.random().toString(36).slice(2, 8)); return r.current; };
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }

  var P = {
    home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z', users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
    briefcase: 'M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z', settings: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
    logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9', help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01', filter: 'M22 3H2l8 9.46V19l4 2v-8.54z',
    more: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z', bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0',
    mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6', phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z',
    clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2', dollar: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6', chart: 'M3 3v18h18M18 17V9M13 17V5M8 17v-3',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z', scale: 'M12 3v18M7 21h10M3 7h18M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z', shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    message: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', external: 'M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6', 'arrow-right': 'M5 12h14M12 5l7 7-7 7',
    check: 'M20 6 9 17l-5-5', x: 'M18 6 6 18M6 6l12 12', 'chevron-down': 'm6 9 6 6 6-6', 'chevron-left': 'm15 18-6-6 6-6', 'chevron-right': 'm9 18 6-6-6-6',
    upload: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12', file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6',
    info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01', alert: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 8v4M12 16h.01',
    'check-circle': 'M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3', trash: 'M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6',
    calendar: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3', sort: 'm7 15 5 5 5-5M7 9l5-5 5 5', 'arrow-up': 'M12 19V5M5 12l7-7 7 7', 'arrow-down': 'M12 5v14M19 12l-7 7-7-7',
    'trend-up': 'm22 7-8.5 8.5-5-5L2 17M16 7h6v6', 'trend-down': 'm22 17-8.5-8.5-5 5L2 7M16 17h6v-6', lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4', plus: 'M12 5v14M5 12h14', note: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z'
  };
  function Icon(p) {
    var name = p.name, size = p.size || 16;
    return h('svg', { className: cx('at-icon', p.className), width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': p.label ? undefined : true, role: p.label ? 'img' : undefined, 'aria-label': p.label, focusable: 'false', style: { width: size, height: size } },
      h('path', { d: P[name] || P.info }));
  }

  function Button(p) {
    var variant = p.variant || 'primary', size = p.size || 'md';
    var rest = Object.assign({}, p); ['variant', 'size', 'icon', 'iconEnd', 'iconOnly', 'loading', 'className', 'children'].forEach(function (k) { delete rest[k]; });
    if (p.iconOnly && !p['aria-label']) { console.warn('AssetTrace.Button: iconOnly needs aria-label'); }
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('at-btn', 'at-btn-' + variant, size !== 'md' && 'at-btn-' + size, p.iconOnly && 'at-btn-icon', p.className),
      disabled: p.disabled || p.loading, 'aria-busy': p.loading || undefined
    }), p.loading ? h('span', { className: 'at-spin', 'aria-hidden': true }) : (p.icon ? h(Icon, { name: p.icon }) : null), p.iconOnly ? null : p.children, p.iconEnd ? h(Icon, { name: p.iconEnd }) : null);
  }

  function FieldShell(p, id, control) {
    var hintId = p.hint ? id + '-hint' : null, errId = p.error ? id + '-err' : null;
    return h('div', { className: cx('at-field', p.className) },
      p.label ? h('label', { className: 'at-label', htmlFor: id }, p.label, p.required ? h('span', { className: 'at-req', 'aria-hidden': true }, '*') : null, p.optional ? h('span', { className: 'at-opt' }, '(optional)') : null) : null,
      control([hintId, errId].filter(Boolean).join(' ') || undefined),
      p.error ? h('p', { className: 'at-error', id: errId, style: { margin: 0 } }, h(Icon, { name: 'alert', size: 14 }), p.error) : (p.hint ? h('p', { className: 'at-hint', id: hintId, style: { margin: 0 } }, p.hint) : null));
  }
  function Field(p) {
    var autoId = useId(), id = p.id || autoId;
    var rest = Object.assign({}, p); ['label', 'hint', 'error', 'prefix', 'suffix', 'multiline', 'className', 'optional', 'id'].forEach(function (k) { delete rest[k]; });
    return FieldShell(p, id, function (describedBy) {
      var common = Object.assign({}, rest, { id: id, 'aria-describedby': describedBy, 'aria-invalid': p.error ? true : undefined, 'aria-required': p.required || undefined });
      if (p.multiline) return h('textarea', Object.assign(common, { className: 'at-textarea' }));
      return h('div', { className: 'at-control', 'data-invalid': p.error ? 'true' : undefined, 'data-disabled': p.disabled ? 'true' : undefined },
        p.prefix ? h('span', { className: 'at-addon', 'aria-hidden': typeof p.prefix === 'string' ? true : undefined }, p.prefix) : null,
        h('input', Object.assign({ type: 'text' }, common, { className: 'at-input' })),
        p.suffix ? h('span', { className: 'at-addon at-addon-end' }, p.suffix) : null);
    });
  }
  function Select(p) {
    var autoId = useId(), id = p.id || autoId;
    var rest = Object.assign({}, p); ['label', 'hint', 'error', 'options', 'placeholder', 'className', 'optional', 'id'].forEach(function (k) { delete rest[k]; });
    return FieldShell(p, id, function (describedBy) {
      return h('select', Object.assign({}, rest, { id: id, className: 'at-select', 'aria-describedby': describedBy, 'aria-invalid': p.error ? true : undefined, defaultValue: p.value === undefined && p.defaultValue === undefined && p.placeholder ? '' : p.defaultValue }),
        p.placeholder ? h('option', { value: '', disabled: true }, p.placeholder) : null,
        (p.options || []).map(function (o) { o = typeof o === 'string' ? { value: o, label: o } : o; return h('option', { key: o.value, value: o.value }, o.label); }));
    });
  }
  function Checkbox(p) {
    var rest = Object.assign({}, p); ['label', 'description', 'className'].forEach(function (k) { delete rest[k]; });
    return h('label', { className: cx('at-check', p.className) }, h('input', Object.assign({ type: 'checkbox' }, rest)),
      h('span', { className: 'at-check-box', 'aria-hidden': true }, h(Icon, { name: 'check', size: 12 })),
      h('span', { className: 'at-check-text' }, h('span', null, p.label), p.description ? h('span', { className: 'at-hint' }, p.description) : null));
  }
  function RadioCardGroup(p) {
    var st = useState(p.defaultValue), v = p.value !== undefined ? p.value : st[0];
    var name = useId();
    function pick(val) { st[1](val); p.onChange && p.onChange(val); }
    return h('fieldset', { className: cx('at-radio-group', p.className) },
      p.legend ? h('legend', { className: 'at-label' }, p.legend) : null,
      (p.options || []).map(function (o) {
        var on = v === o.value;
        return h('label', { key: o.value, className: 'at-radio-card', 'data-checked': on ? 'true' : 'false' },
          h('input', { type: 'radio', name: p.name || name, value: o.value, checked: on, onChange: function () { pick(o.value); } }),
          h('span', { className: 'at-radio-dot', 'aria-hidden': true }),
          h('span', { className: 'at-radio-body' },
            h('span', { className: 'at-radio-title' }, o.label, o.badge ? h(Badge, { tone: o.badgeTone || 'info' }, o.badge) : null),
            o.description ? h('span', { className: 'at-radio-desc' }, o.description) : null,
            on && o.extra ? h('span', { className: 'at-radio-extra' }, o.extra) : null));
      }));
  }

  function Badge(p) { return h('span', { className: cx('at-badge', p.tone && p.tone !== 'neutral' && 'at-badge-' + p.tone, p.className) }, p.dot ? h('span', { className: 'at-badge-dot', 'aria-hidden': true }) : null, p.children); }
  var STATUS = {
    'new': ['info', 'New'], outreach: ['warning', 'Outreach in progress'], acquisition: ['violet', 'Acquisition in progress'], acquired: ['success', 'Acquired'],
    recovery: ['info', 'Recovery in progress'], recovered: ['teal', 'Recovered'], disqualified: ['danger', 'Disqualified'], 'under-review': ['warning', 'Under review'],
    'not-started': ['neutral', 'Not started'], 'in-progress': ['warning', 'In progress'], completed: ['success', 'Completed'], 'not-applicable': ['neutral', 'Not applicable'], overdue: ['danger', 'Overdue'], locked: ['neutral', 'Locked']
  };
  function StatusBadge(p) { var s = STATUS[p.status] || ['neutral', p.status]; return h(Badge, { tone: s[0], dot: true, className: p.className }, p.label || s[1]); }

  function Card(p) {
    return h('section', { className: cx('at-card', p.className), 'aria-labelledby': p.title ? undefined : undefined },
      (p.title || p.actions) ? h('div', { className: 'at-card-head' }, h('div', null, p.title ? h('h3', { className: 'at-card-title' }, p.title) : null, p.description ? h('p', { className: 'at-card-desc' }, p.description) : null), p.actions || null) : null,
      p.children ? h('div', { className: 'at-card-body' }, p.children) : null,
      p.footer ? h('div', { className: 'at-card-foot' }, p.footer) : null);
  }
  function DetailList(p) { return h('dl', { className: 'at-dl' }, (p.items || []).map(function (it, i) { return h(R.Fragment, { key: i }, h('dt', null, it.label), h('dd', null, it.value)); })); }

  function Tabs(p) {
    var st = useState(p.defaultValue || (p.items[0] && p.items[0].id)), v = p.value !== undefined ? p.value : st[0];
    var refs = useRef({});
    function go(id) { st[1](id); p.onChange && p.onChange(id); }
    function key(e, i) {
      var n = p.items.length, j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % n; else if (e.key === 'ArrowLeft') j = (i - 1 + n) % n; else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = n - 1;
      if (j !== null) { e.preventDefault(); var id = p.items[j].id; go(id); refs.current[id] && refs.current[id].focus(); }
    }
    return h('div', { className: 'at-tabs', role: 'tablist', 'aria-label': p.label }, p.items.map(function (it, i) {
      var on = it.id === v;
      return h('button', { key: it.id, ref: function (el) { refs.current[it.id] = el; }, type: 'button', role: 'tab', id: 'tab-' + it.id, 'aria-selected': on, 'aria-controls': it.panelId, tabIndex: on ? 0 : -1, className: 'at-tab', onClick: function () { go(it.id); }, onKeyDown: function (e) { key(e, i); } },
        it.icon ? h(Icon, { name: it.icon }) : null, it.label, it.count != null ? h('span', { className: 'at-tab-count' }, it.count) : null);
    }));
  }

  function DataTable(p) {
    var st = useState(p.defaultSort || null), sort = st[0];
    var rows = (p.rows || []).slice();
    if (sort) { rows.sort(function (a, b) { var x = a[sort.key], y = b[sort.key]; var r = x > y ? 1 : x < y ? -1 : 0; return sort.dir === 'asc' ? r : -r; }); }
    function toggle(k) { st[1](sort && sort.key === k ? { key: k, dir: sort.dir === 'asc' ? 'desc' : 'asc' } : { key: k, dir: 'asc' }); }
    return h('div', { className: 'at-table-wrap' }, h('table', { className: 'at-table' },
      p.caption ? h('caption', { className: 'at-sr' }, p.caption) : null,
      h('thead', null, h('tr', null, p.columns.map(function (c) {
        var active = sort && sort.key === c.key;
        return h('th', { key: c.key, scope: 'col', className: c.numeric ? 'at-num' : undefined, 'aria-sort': c.sortable ? (active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none') : undefined },
          c.sortable ? h('button', { type: 'button', className: 'at-th-btn', 'data-active': active ? 'true' : undefined, onClick: function () { toggle(c.key); } }, c.header, h(Icon, { name: active ? (sort.dir === 'asc' ? 'arrow-up' : 'arrow-down') : 'sort', size: 14 })) : c.header);
      }))),
      h('tbody', null, rows.map(function (r, i) {
        return h('tr', { key: r.id || i }, p.columns.map(function (c) { return h('td', { key: c.key, className: c.numeric ? 'at-num' : undefined }, c.render ? c.render(r) : r[c.key]); }));
      }))));
  }

  function Dialog(p) {
    var tid = useId(), did = useId();
    if (p.open === false) return null;
    return h('div', { className: cx('at-overlay', p.fixed && 'at-overlay-fixed') },
      h('div', { className: 'at-dialog', role: p.alert ? 'alertdialog' : 'dialog', 'aria-modal': true, 'aria-labelledby': tid, 'aria-describedby': p.description ? did : undefined, style: p.width ? { maxWidth: p.width } : undefined },
        h('div', { className: 'at-dialog-head' }, h('div', null, h('h2', { className: 'at-dialog-title', id: tid }, p.title), p.description ? h('p', { className: 'at-dialog-desc', id: did }, p.description) : null),
          h(Button, { variant: 'ghost', size: 'sm', iconOnly: true, icon: 'x', 'aria-label': 'Close dialog', onClick: p.onClose })),
        p.children ? h('div', { className: 'at-dialog-body' }, p.children) : null,
        p.footer ? h('div', { className: 'at-dialog-foot' }, p.footer) : null));
  }

  function Toast(p) {
    var tone = p.tone || 'success';
    return h('div', { className: 'at-toast', role: tone === 'error' ? 'alert' : 'status', 'aria-live': tone === 'error' ? 'assertive' : 'polite' },
      h(Icon, { name: tone === 'error' ? 'alert' : tone === 'info' ? 'info' : 'check-circle', className: tone === 'success' ? 'at-toast-icon-success' : undefined, size: 18 }),
      h('span', { className: 'at-toast-msg' }, p.children),
      p.actionLabel ? h('button', { type: 'button', className: 'at-toast-action', onClick: p.onAction }, p.actionLabel) : null,
      h(Button, { variant: 'ghost', size: 'sm', iconOnly: true, icon: 'x', 'aria-label': 'Dismiss notification', onClick: p.onClose }));
  }
  function Alert(p) {
    var tone = p.tone || 'info';
    return h('div', { className: cx('at-alert', 'at-alert-' + tone, p.className), role: tone === 'danger' ? 'alert' : undefined },
      h(Icon, { name: tone === 'success' ? 'check-circle' : tone === 'info' ? 'info' : 'alert' }),
      h('div', null, p.title ? h('p', { className: 'at-alert-title' }, p.title) : null, p.children ? h('div', { className: 'at-alert-body' }, p.children) : null));
  }

  function Stepper(p) {
    var cur = p.current || 0;
    return h('nav', { 'aria-label': p.label || 'Progress' },
      h('p', { className: 'at-hint', style: { margin: '0 0 8px' } }, 'Step ' + (cur + 1) + ' of ' + p.steps.length),
      h('ol', { className: 'at-stepper' }, p.steps.map(function (s, i) {
        var state = i < cur ? 'done' : i === cur ? 'current' : 'todo';
        return h('li', { key: i, className: 'at-step', 'data-state': state, 'aria-current': state === 'current' ? 'step' : undefined },
          h('span', { className: 'at-step-bar', 'aria-hidden': true }),
          h('span', { className: 'at-step-label' }, state === 'done' ? h(Icon, { name: 'check', size: 14 }) : null, s, state === 'done' ? h('span', { className: 'at-sr' }, ' (completed)') : null));
      })));
  }
  function Lifecycle(p) {
    var cur = p.current || 0;
    return h('ol', { className: 'at-lifecycle', 'aria-label': p.label || 'Lead lifecycle' }, p.stages.map(function (s, i) {
      var state = i < cur ? 'done' : i === cur ? 'current' : 'todo';
      return h('li', { key: i, className: 'at-life-item', 'data-state': state, 'aria-current': state === 'current' ? 'step' : undefined },
        h('span', { className: 'at-life-dot', 'aria-hidden': true }, state === 'done' ? h(Icon, { name: 'check', size: 12 }) : i + 1), s,
        h('span', { className: 'at-sr' }, state === 'done' ? ' (completed)' : state === 'current' ? ' (current)' : ''));
    }));
  }

  function initials(n) { return (n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
  function Avatar(p) {
    var av = h('span', { className: cx('at-avatar', p.size && 'at-avatar-' + p.size), 'aria-hidden': p.showName ? true : undefined, role: p.showName ? undefined : 'img', 'aria-label': p.showName ? undefined : p.name }, initials(p.name));
    if (!p.showName) return av;
    return h('span', { className: 'at-person' }, av, h('span', { className: 'at-person-meta' }, h('span', { style: { fontWeight: 500 } }, p.name), p.role ? h('span', { className: 'at-person-role' }, p.role) : null));
  }

  function OtpInput(p) {
    var n = p.length || 6, st = useState(Array(n).fill('')), vals = st[0], refs = useRef([]);
    function set(i, v) { var next = vals.slice(); next[i] = v; st[1](next); p.onChange && p.onChange(next.join('')); }
    function onInput(i, e) { var d = e.target.value.replace(/\D/g, ''); if (!d) { set(i, ''); return; } if (d.length > 1) { paste(d, i); return; } set(i, d); if (i < n - 1) refs.current[i + 1].focus(); }
    function paste(d, from) { var next = vals.slice(); for (var k = 0; k < d.length && from + k < n; k++) next[from + k] = d[k]; st[1](next); p.onChange && p.onChange(next.join('')); var last = Math.min(from + d.length, n - 1); refs.current[last].focus(); }
    function onKey(i, e) { if (e.key === 'Backspace' && !vals[i] && i > 0) refs.current[i - 1].focus(); if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1].focus(); if (e.key === 'ArrowRight' && i < n - 1) refs.current[i + 1].focus(); }
    return h('div', { role: 'group', 'aria-label': p.label || 'Verification code', className: 'at-otp', 'data-invalid': p.error ? 'true' : undefined },
      vals.map(function (v, i) {
        return h('input', { key: i, ref: function (el) { refs.current[i] = el; }, value: v, inputMode: 'numeric', autoComplete: i === 0 ? 'one-time-code' : 'off', maxLength: n, 'aria-label': 'Digit ' + (i + 1) + ' of ' + n, 'aria-invalid': p.error ? true : undefined,
          onChange: function (e) { onInput(i, e); }, onKeyDown: function (e) { onKey(i, e); }, onPaste: function (e) { e.preventDefault(); paste((e.clipboardData.getData('text') || '').replace(/\D/g, ''), i); } });
      }));
  }

  function fmtSize(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.round(b / 1024) + ' KB'; }
  function FileUpload(p) {
    var st = useState(p.defaultFiles || []), files = st[0], dr = useState(false), id = useId();
    function add(list) { var next = files.concat(Array.prototype.map.call(list, function (f) { return { name: f.name, size: f.size }; })); st[1](next); p.onChange && p.onChange(next); }
    return h('div', { className: 'at-field' },
      p.label ? h('span', { className: 'at-label', id: id + '-l' }, p.label, p.optional ? h('span', { className: 'at-opt' }, '(optional)') : null) : null,
      h('div', { className: 'at-drop', 'data-drag': dr[0] ? 'true' : undefined, onDragOver: function (e) { e.preventDefault(); dr[1](true); }, onDragLeave: function () { dr[1](false); }, onDrop: function (e) { e.preventDefault(); dr[1](false); add(e.dataTransfer.files); } },
        h('input', { type: 'file', multiple: true, accept: p.accept, 'aria-labelledby': id + '-l', 'aria-describedby': id + '-h', onChange: function (e) { add(e.target.files); } }),
        h(Icon, { name: 'upload', className: 'at-drop-icon', size: 24 }),
        h('span', null, 'Drag files here or ', h('span', { className: 'at-drop-link' }, 'browse')),
        h('span', { className: 'at-hint', id: id + '-h' }, p.hint || 'PDF, JPG or PNG, up to 10 MB each')),
      files.length ? h('ul', { className: 'at-files', 'aria-label': 'Uploaded files' }, files.map(function (f, i) {
        return h('li', { key: i, className: 'at-file' }, h(Icon, { name: 'file', size: 20 }),
          h('span', { className: 'at-file-meta' }, h('span', { className: 'at-file-name' }, f.name), h('span', { className: 'at-hint' }, fmtSize(f.size) + ' · Uploaded')),
          h(Button, { variant: 'ghost', size: 'sm', iconOnly: true, icon: 'trash', 'aria-label': 'Remove ' + f.name, onClick: function () { var next = files.filter(function (_, j) { return j !== i; }); st[1](next); p.onChange && p.onChange(next); } }));
      })) : null);
  }

  function StatCard(p) {
    var up = p.delta != null && p.delta >= 0, good = p.invert ? !up : up;
    return h('div', { className: 'at-card at-stat' }, h('div', { className: 'at-stat-top' }, p.icon ? h('span', { className: cx('at-stat-icon', p.tone && 'at-stat-icon-' + p.tone), 'aria-hidden': true }, h(Icon, { name: p.icon, size: 18 })) : null, h('span', { className: 'at-stat-label' }, p.label)), h('span', { className: 'at-stat-value' }, p.value),
      p.delta != null ? h('span', { className: cx('at-stat-delta', good ? 'at-stat-up' : 'at-stat-down') }, h(Icon, { name: up ? 'trend-up' : 'trend-down', size: 14 }), (up ? '+' : '') + p.delta + '%', h('span', { className: 'at-stat-period' }, p.period || 'vs last month')) : null);
  }

  function TaskItem(p) {
    var st = useState(!!p.defaultOpen), open = p.open !== undefined ? p.open : st[0], bid = useId();
    var status = p.status || 'not-started', done = status === 'completed';
    return h('div', { className: 'at-task', 'data-status': status, 'data-current': p.current ? 'true' : undefined },
      h('div', { className: 'at-task-headrow' },
        h('button', { type: 'button', className: 'at-task-head', 'aria-expanded': open, 'aria-controls': bid, onClick: function () { st[1](!open); p.onToggle && p.onToggle(!open); } },
          h('span', { className: 'at-task-num', 'aria-hidden': true }, done ? h(Icon, { name: 'check', size: 14 }) : p.number),
          h('span', { className: 'at-task-title' }, p.title), h(StatusBadge, { status: status }),
          p.current ? h(Badge, { tone: 'info' }, 'Next up') : null,
          h('span', { style: { flex: 1 } }), h(Icon, { name: 'chevron-down', className: 'at-chev' })),
        h('div', { className: 'at-task-meta' },
          h('button', { type: 'button', className: 'at-meta-btn', 'aria-label': 'Assignee: ' + (p.assignee || 'Unassigned') + '. Change assignee', onClick: p.onAssign }, p.assignee ? h(Avatar, { name: p.assignee, size: 'sm' }) : h(Icon, { name: 'user', size: 14 }), p.assignee || 'Unassigned'),
          h('button', { type: 'button', className: 'at-meta-btn', 'data-overdue': p.overdue ? 'true' : undefined, 'aria-label': (done ? 'Completed ' : 'Due date: ') + (p.due || 'none') + (p.overdue ? ', overdue' : '') + '. Change due date', onClick: p.onDue }, h(Icon, { name: 'calendar', size: 14 }), done ? 'Done ' + (p.due || '') : (p.due ? (p.overdue ? 'Overdue · ' : 'Due ') + p.due : 'No due date')))),
      open ? h('div', { className: 'at-task-body', id: bid }, p.description ? h('p', { style: { margin: 0 } }, p.description) : null, p.children, p.actions ? h('div', { className: 'at-task-actions' }, p.actions) : null) : null);
  }

  function Pagination(p) {
    var pages = Math.max(1, Math.ceil(p.total / (p.pageSize || 10))), st = useState(p.page || 1), cur = st[0];
    function go(n) { st[1](n); p.onChange && p.onChange(n); }
    var list = []; for (var i = 1; i <= pages; i++) { if (i === 1 || i === pages || Math.abs(i - cur) <= 1) list.push(i); else if (list[list.length - 1] !== '…') list.push('…'); }
    var from = (cur - 1) * (p.pageSize || 10) + 1, to = Math.min(p.total, cur * (p.pageSize || 10));
    return h('nav', { className: 'at-pager', 'aria-label': 'Pagination' }, h('span', null, 'Showing ' + from + '–' + to + ' of ' + p.total),
      h('ul', { className: 'at-pages' },
        h('li', null, h('button', { type: 'button', className: 'at-page', disabled: cur === 1, 'aria-label': 'Previous page', onClick: function () { go(cur - 1); } }, h(Icon, { name: 'chevron-left' }))),
        list.map(function (n, i) { return h('li', { key: i }, n === '…' ? h('span', { className: 'at-page', 'aria-hidden': true, style: { display: 'inline-grid', placeItems: 'center' } }, '…') : h('button', { type: 'button', className: 'at-page', 'aria-current': n === cur ? 'page' : undefined, 'aria-label': 'Page ' + n, onClick: function () { go(n); } }, n)); }),
        h('li', null, h('button', { type: 'button', className: 'at-page', disabled: cur === pages, 'aria-label': 'Next page', onClick: function () { go(cur + 1); } }, h(Icon, { name: 'chevron-right' })))));
  }

  // ---- v2: app-shell and onboarding components (Untitled/Mercury/Deel-style references) ----
  function SideNav(p) {
    var q = useState(''), term = q[0].toLowerCase();
    return h('nav', { className: cx('at-sidenav', p.className), 'aria-label': p.label || 'Main' },
      p.brand ? h('div', { className: 'at-sidenav-brand' }, p.brand) : null,
      p.search !== false ? h('div', { className: 'at-sidenav-search' }, h(Icon, { name: 'search', size: 16 }),
        h('input', { type: 'search', placeholder: 'Search', 'aria-label': 'Search navigation', value: q[0], onChange: function (e) { q[1](e.target.value); } })) : null,
      h('div', { className: 'at-sidenav-groups' }, (p.groups || []).map(function (g, gi) {
        var items = g.items.filter(function (it) { return !term || it.label.toLowerCase().indexOf(term) > -1; });
        if (!items.length) return null;
        return h('div', { key: gi, className: 'at-sidenav-group' },
          g.label ? h('div', { className: 'at-sidenav-label', id: 'sn-g' + gi }, g.label) : null,
          h('ul', { 'aria-labelledby': g.label ? 'sn-g' + gi : undefined }, items.map(function (it) {
            var on = p.active === it.id;
            return h('li', { key: it.id }, h('a', { href: it.href || '#' + it.id, className: 'at-sidenav-item', 'aria-current': on ? 'page' : undefined,
              onClick: function (e) { if (p.onNavigate) { e.preventDefault(); p.onNavigate(it.id); } } },
              h(Icon, { name: it.icon || 'grid', size: 18 }), h('span', { className: 'at-sidenav-text' }, it.label),
              it.count != null ? h('span', { className: 'at-sidenav-count' }, it.count) : null));
          })));
      })),
      p.footer ? h('div', { className: 'at-sidenav-foot' }, p.footer) : null,
      p.user ? h('div', { className: 'at-sidenav-user' }, h(Avatar, { name: p.user.name }),
        h('div', { className: 'at-sidenav-who' }, h('span', { className: 'at-sidenav-name' }, p.user.name), h('span', { className: 'at-sidenav-mail' }, p.user.email || p.user.role)),
        p.onLogout ? h(Button, { variant: 'ghost', size: 'sm', iconOnly: true, icon: 'logout', 'aria-label': 'Log out', onClick: p.onLogout }) : null) : null);
  }

  function Drawer(p) {
    var tid = useId(), did = useId(), ref = useRef(null);
    R.useEffect(function () {
      if (!p.open) return;
      var prev = document.activeElement; if (ref.current && ref.current.focus) ref.current.focus();
      function onKey(e) { if (e.key === 'Escape' && p.onClose) p.onClose(); }
      document.addEventListener('keydown', onKey);
      return function () { document.removeEventListener('keydown', onKey); if (prev && prev.focus) prev.focus(); };
    }, [p.open]);
    if (p.open === false) return null;
    return h('div', { className: cx('at-drawer-wrap', p.fixed && 'at-overlay-fixed') },
      h('div', { className: 'at-drawer-scrim', 'aria-hidden': true, onClick: p.onClose }),
      h('aside', { ref: ref, tabIndex: -1, className: 'at-drawer', role: 'dialog', 'aria-modal': true, 'aria-labelledby': tid, 'aria-describedby': p.description ? did : undefined, style: p.width ? { width: p.width } : undefined },
        h('div', { className: 'at-drawer-head' },
          h('div', { className: 'at-drawer-titles' }, p.eyebrow ? h('div', { className: 'at-drawer-eyebrow' }, p.eyebrow) : null,
            h('h2', { className: 'at-drawer-title', id: tid }, p.title, p.badge || null),
            p.description ? h('p', { className: 'at-drawer-desc', id: did }, p.description) : null),
          h(Button, { variant: 'ghost', size: 'sm', iconOnly: true, icon: 'x', 'aria-label': 'Close panel', onClick: p.onClose })),
        h('div', { className: 'at-drawer-body' }, p.children),
        p.footer ? h('div', { className: 'at-drawer-foot' }, p.footer) : null));
  }
  function DrawerSection(p) {
    return h('section', { className: 'at-drawer-sec' }, h('div', { className: 'at-drawer-sec-head' }, h('h3', null, p.title), p.action || null), p.children);
  }

  function Timeline(p) {
    return h('ol', { className: cx('at-timeline', p.compact && 'at-timeline-compact', p.className), 'aria-label': p.label || 'Timeline' }, (p.items || []).map(function (it, i) {
      var st = it.status || 'done';
      return h('li', { key: i, className: 'at-tl-item', 'data-status': st, 'aria-current': st === 'current' ? 'step' : undefined },
        h('span', { className: 'at-tl-dot', 'aria-hidden': true }, st === 'done' ? h(Icon, { name: 'check', size: 10 }) : null),
        h('div', { className: 'at-tl-body' },
          h('div', { className: 'at-tl-row' }, h('span', { className: 'at-tl-title' }, it.title, h('span', { className: 'at-sr' }, st === 'done' ? ' (done)' : st === 'current' ? ' (in progress)' : ' (upcoming)')), it.time ? h('time', { className: 'at-tl-time' }, it.time) : null),
          it.description ? h('div', { className: 'at-tl-desc' }, it.description) : null));
    }));
  }

  function ProgressRing(p) {
    var v = Math.max(0, Math.min(100, p.value || 0)), size = p.size || 48, sw = p.stroke || 5, r = (size - sw) / 2, c = 2 * Math.PI * r;
    return h('div', { className: 'at-ring', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(v), 'aria-label': p.label || 'Progress', style: { width: size, height: size } },
      h('svg', { width: size, height: size, viewBox: '0 0 ' + size + ' ' + size, 'aria-hidden': true },
        h('circle', { cx: size / 2, cy: size / 2, r: r, fill: 'none', strokeWidth: sw, className: 'at-ring-track' }),
        h('circle', { cx: size / 2, cy: size / 2, r: r, fill: 'none', strokeWidth: sw, className: 'at-ring-bar', strokeDasharray: c, strokeDashoffset: c * (1 - v / 100), strokeLinecap: 'round', transform: 'rotate(-90 ' + size / 2 + ' ' + size / 2 + ')' })),
      p.showValue !== false ? h('span', { className: 'at-ring-val', 'aria-hidden': true }, Math.round(v) + '%') : null);
  }

  function OnboardingChecklist(p) {
    var steps = p.steps || [], done = steps.filter(function (s) { return s.status === 'done'; }).length, pct = steps.length ? done / steps.length * 100 : 0;
    return h('section', { className: cx('at-card at-ocl', p.className), 'aria-labelledby': 'ocl-t' },
      h('div', { className: 'at-ocl-head' },
        h('div', null, h('h2', { className: 'at-ocl-title', id: 'ocl-t' }, p.title || 'Getting started'), p.description ? h('p', { className: 'at-ocl-desc' }, p.description) : null),
        h('div', { className: 'at-ocl-progress' }, h(ProgressRing, { value: pct, label: done + ' of ' + steps.length + ' steps complete' }),
          h('span', { className: 'at-ocl-count' }, done + ' of ' + steps.length, h('br'), 'complete'))),
      h('ol', { className: 'at-ocl-list' }, steps.map(function (s, i) {
        var st = s.status || 'todo';
        return h('li', { key: i, className: 'at-ocl-item', 'data-status': st, 'aria-current': st === 'current' ? 'step' : undefined },
          h('span', { className: 'at-ocl-mark', 'aria-hidden': true }, st === 'done' ? h(Icon, { name: 'check', size: 14 }) : i + 1),
          h('div', { className: 'at-ocl-body' }, h('span', { className: 'at-ocl-name' }, s.title, h('span', { className: 'at-sr' }, st === 'done' ? ', done' : st === 'current' ? ', next step' : '')),
            s.description ? h('span', { className: 'at-ocl-sub' }, s.description) : null),
          h('div', { className: 'at-ocl-act' },
            st === 'done' ? h(Badge, { tone: 'success', dot: true }, s.doneLabel || 'Done')
              : s.action ? h(Button, { size: 'sm', variant: st === 'current' ? 'primary' : 'outline', onClick: s.action.onClick, disabled: s.action.disabled }, s.action.label)
                : s.meta ? h('span', { className: 'at-ocl-meta' }, s.meta) : null));
      })));
  }

  window.AssetTrace = Object.assign(window.AssetTrace || {}, { Button: Button, Field: Field, Select: Select, Checkbox: Checkbox, RadioCardGroup: RadioCardGroup, Badge: Badge, StatusBadge: StatusBadge, Card: Card, DetailList: DetailList, Tabs: Tabs, DataTable: DataTable, Dialog: Dialog, Toast: Toast, Alert: Alert, Stepper: Stepper, Lifecycle: Lifecycle, Avatar: Avatar, OtpInput: OtpInput, FileUpload: FileUpload, StatCard: StatCard, TaskItem: TaskItem, Pagination: Pagination, Icon: Icon, SideNav: SideNav, Drawer: Drawer, DrawerSection: DrawerSection, Timeline: Timeline, ProgressRing: ProgressRing, OnboardingChecklist: OnboardingChecklist });
})();
