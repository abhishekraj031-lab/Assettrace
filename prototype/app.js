{
const A = window.AssetTrace, h = React.createElement, { useState, useEffect, useRef } = React;
const STATES = ['Arizona','California','Colorado','Florida','Georgia','Illinois','Nevada','New York','North Carolina','Ohio','Pennsylvania','Texas','Washington'];
const STEPS = ['About you', 'Judgment', 'Payment option', 'Review'];
const STEP_SUB = ['Contact and account type', 'Case, court and documents', 'Sell or contingency', 'Check and submit'];
const STEP_SCREENS = ['about', 'judgment', 'payment', 'review'];
const SCREENS = ['landing','check','signup','verify','about','judgment','payment','review','done'];
const LABELS = { landing:'Landing', check:'Quick check', signup:'Create account', verify:'Verify email', about:'1 · About you', judgment:'2 · Judgment', payment:'3 · Payment option', review:'4 · Review', done:'Submitted' };
const EMPTY = { state:'', amount:'', jdate:'', name:'', email:'', password:'', phone:'', acct:'', company:'', role:'', count:'', caseNo:'', court:'', county:'', debtor:'', files:[], later:false, option:'', minPct:'', consent:false, checked:false };
const load = () => { try { return Object.assign({}, EMPTY, JSON.parse(localStorage.getItem('at-onb') || '{}')); } catch (e) { return Object.assign({}, EMPTY); } };
const money = v => { const n = Number(String(v).replace(/[^0-9.]/g, '')); return n ? '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 }) : ''; };
const fmtDate = s => { if (!s) return ''; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); };
const todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const yearsAgo = s => { if (!s) return 0; const [y, m, d] = s.split('-').map(Number); return (Date.now() - new Date(y, m - 1, d)) / 3.156e10; };
const RULES = [['At least 8 characters', p => p.length >= 8], ['Upper and lowercase letters', p => /[a-z]/.test(p) && /[A-Z]/.test(p)], ['At least one number', p => /\d/.test(p)], ['At least one symbol, like ! @ # ?', p => /[^A-Za-z0-9]/.test(p)]];

const PANEL = {
  check: { title: 'Free, and no account needed', points: [['lock', 'Three answers, about 30 seconds.'], ['check-circle', 'We only buy or recover judgments from US state and federal courts.'], ['info', 'Nothing is shared or submitted until you review it.']] },
  signup: { title: 'Why create an account?', points: [['file', 'Your case is saved as you go, so you can finish later.'], ['user', 'You get a named case specialist and can track every step.'], ['lock', 'Your documents are encrypted in transit and at rest.']] },
  verify: { title: 'Keeping your case secure', points: [['lock', 'We verify your email before any case details are collected.'], ['info', 'The code expires after 10 minutes.']] },
  about: { title: 'Why we ask', points: [['user', 'Your phone number lets your specialist reach you about offers quickly.'], ['info', 'Businesses and law firms can add colleagues later.']] },
  judgment: { title: 'Where to find this', points: [['file', 'The case number, court and amount are on the judgment document from the court.'], ['upload', 'A clear PDF or photo of the signed judgment speeds up review by about a day.'], ['info', 'Missing something? Upload it later from your case page.']] },
  payment: { title: 'Not sure which to pick?', points: [['check-circle', 'Sell to AssetTrace suits you if you want certainty and payment soon.'], ['trend-up', 'Contingency suits you if you can wait and want a share of the full recovery.'], ['user', 'You can change your mind before signing any agreement.']] },
  review: { title: 'What happens after you submit', points: [['user', 'A case specialist reviews your judgment within 24–48 hours.'], ['file', 'You receive an offer or a recovery plan by email and on your case page.'], ['check-circle', 'Nothing is binding until you sign an agreement.']] }
};

const HELP = {
  about: { name: 'Applicant details', time: 'About 1 minute', intro: 'We use this to set up your case and match you with a specialist.',
    fields: [
      ['name', 'Full name', 'Use your legal name as it appears on the judgment, or the name of the person authorised to act for the creditor.'],
      ['email', 'Email', 'This is the email you verified. Case updates and offers are sent here. You can change it later in account settings.'],
      ['phone', 'Mobile number', 'Your specialist calls or texts about offers and missing documents. We never share it or use it for marketing.', 'Example: (202) 555-0143'],
      ['acct', 'Account type', 'Individual: the judgment is in your name. Business: it’s owed to your company. Law firm: you represent the creditor, and we may ask for a letter of authority.'],
      ['count', 'Number of judgments', 'One: submit it now. 2 to 10: start with one and add the rest from your case page. More than 10: a specialist helps you upload them in bulk.']],
    need: ['A mobile number we can reach you on', 'Company or firm name, if you’re not filing as an individual'] },
  judgment: { name: 'Judgment details', time: 'About 3 minutes', intro: 'Everything here is printed on the judgment document the court gave you.',
    fields: [
      ['caseNo', 'Case number', 'Printed near the top of the judgment. Copy it exactly, including letters and dashes.', 'Example: 2023-CV-1234'],
      ['debtor', 'Debtor name', 'The person or company the court ordered to pay. Use the name exactly as written on the judgment.'],
      ['court', 'Court', 'The full court name on the document.', 'Example: Superior Court of California, County of Los Angeles'],
      ['county', 'County', 'The county where that court sits. It tells us which local records to search for the debtor’s assets.'],
      ['state', 'State', 'The state where the judgment was issued. Collection and renewal rules differ by state.'],
      ['amount', 'Judgment amount', 'The total the court awarded. Leave out interest that has built up since; we calculate it for you.'],
      ['jdate', 'Judgment date', 'The date the judge signed it or the clerk entered it. Judgments older than about 10 years may need renewal.'],
      ['files', 'Judgment document', 'Upload the signed judgment plus any renewal or assignment papers. A clear phone photo is fine. Review starts once we have it.']],
    need: ['A copy of the judgment (PDF or photo)', 'The case number and court name'] },
  payment: { name: 'Payment option', time: 'About 1 minute', intro: 'This tells your specialist what kind of offer to prepare. It doesn’t commit you to anything.',
    fields: [
      ['option', 'Payment option', 'Sell: we buy the judgment for an agreed percentage and you’re paid when you sign. Contingency: we collect from the debtor and keep an agreed share. Not sure: we explain both for your case.'],
      ['minPct', 'Lowest percentage', 'Optional. The smallest share of the judgment value you’d accept in a buyout. It only guides our first offer.', 'Example: 60% of $72,000 is $43,200']],
    need: ['Nothing to prepare. You can change your choice until you sign an agreement.'] },
  review: { name: 'Review and submit', time: 'Under a minute', intro: 'Check each section before you submit. Use Edit to fix anything; you’ll come straight back here.',
    fields: [
      ['review', 'Checking your details', 'Red “Not provided” marks a missing answer. Missing answers don’t block submitting, but they slow down review.'],
      ['consent', 'Confirmation', 'You agree we can review the judgment and public records about the debtor. It isn’t a contract; nothing is binding until you sign an agreement.']],
    need: ['Nothing new. Just check what you entered.'] }
};

function App() {
  const [d, setD] = useState(load);
  const [screen, setScreen] = useState(() => SCREENS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'landing');
  const [err, setErr] = useState({});
  const [toReview, setToReview] = useState(false);
  const [toast, setToast] = useState(null);
  const [setup, setSetup] = useState({});
  const [help, setHelp] = useState(null);
  useEffect(() => setHelp(null), [screen]);
  useEffect(() => { try { localStorage.setItem('at-onb', JSON.stringify(d)); } catch (e) {} }, [d]);
  useEffect(() => { const f = () => { const s = location.hash.slice(1); if (SCREENS.includes(s)) { setScreen(s); setErr({}); } }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  useEffect(() => { const t = document.querySelector('main h1'); t && t.focus(); window.scrollTo(0, 0); }, [screen]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 6000); return () => clearTimeout(t); }, [toast]);
  const set = (k, v) => { setD(o => Object.assign({}, o, { [k]: v })); if (err[k]) setErr(e => Object.assign({}, e, { [k]: undefined })); };
  const go = s => { setErr({}); location.hash = s; setScreen(s); };
  const fail = e => { setErr(e); const k = Object.keys(e)[0]; setTimeout(() => { const el = document.getElementById('f-' + k); el && el.focus(); }, 0); return false; };
  const next = s => go(toReview ? 'review' : s);
  const bind = (k, extra) => Object.assign({ id: 'f-' + k, value: d[k], error: err[k], onChange: e => set(k, e.target.value) }, extra);

  const screens = {
    landing: () => h('div', { className: 'land' },
      h('section', { className: 'hero' },
        h(A.Badge, { tone: 'outline', dot: true, className: 'hero-pill' }, 'Offers within 24–48 hours of review'),
        h('h1', { tabIndex: -1, className: 'display' }, 'Turn an unpaid court judgment into cash'),
        h('p', { className: 'lead' }, 'AssetTrace buys judgments outright or recovers them on contingency. Check whether yours qualifies in about 30 seconds, with no account needed.'),
        h('div', { className: 'hero-cta' }, h(A.Button, { size: 'lg', onClick: () => go('check'), iconEnd: 'arrow-right' }, 'Check your judgment'), h(A.Button, { size: 'lg', variant: 'outline', onClick: () => go('signup') }, 'Create an account')),
        h('ul', { className: 'facts' }, [['24–48 h', 'Review time for a new case'], ['2 ways', 'Sell outright or contingency'], ['$0', 'Upfront cost to you']].map(([a, b]) => h('li', { key: a }, h('strong', null, a), h('span', null, b))))),
      h('section', { className: 'how', 'aria-labelledby': 'how-t' },
        h('h2', { id: 'how-t', className: 'sec-title' }, 'How it works'),
        h('ol', { className: 'how-grid' }, [['scale', 'Check eligibility', 'Answer three questions about the judgment. It takes about 30 seconds.'], ['file', 'Submit your case', 'Add the case details and upload the signed judgment. Your progress saves as you go.'], ['dollar', 'Get paid', 'Choose a cash offer now, or a share of what we recover. Nothing is binding until you sign.']].map(([i, t, x], n) =>
          h('li', { key: t, className: 'at-card how-card' }, h('span', { className: 'tile', 'aria-hidden': true }, h(A.Icon, { name: i, size: 20 })), h('span', { className: 'how-n' }, 'Step ' + (n + 1)), h('h3', null, t), h('p', null, x))))),
      h('section', { className: 'ways', 'aria-labelledby': 'ways-t' },
        h('h2', { id: 'ways-t', className: 'sec-title' }, 'Two ways to get paid'),
        h('div', { className: 'ways-grid' },
          h('div', { className: 'at-card way' }, h('div', { className: 'way-h' }, h('h3', null, 'Sell to AssetTrace'), h(A.Badge, { tone: 'success', dot: true }, 'Paid when you sign')), h('p', null, 'We buy the judgment and pay you an agreed percentage of its value.'), h('ul', null, ['Certainty and fast payment', 'Percentage agreed with your specialist', 'We take on the collection risk'].map(t => h('li', { key: t }, h(A.Icon, { name: 'check', size: 16 }), t)))),
          h('div', { className: 'at-card way' }, h('div', { className: 'way-h' }, h('h3', null, 'Contingency'), h(A.Badge, { tone: 'info', dot: true }, 'No cost unless we recover')), h('p', null, 'We pursue the debtor and keep an agreed share of whatever we collect.'), h('ul', null, ['Keep most of the full recovery', 'Paid as money is collected', 'Regular updates from your specialist'].map(t => h('li', { key: t }, h(A.Icon, { name: 'check', size: 16 }), t))))),
        h('div', { className: 'cta-band at-card' }, h('div', null, h('h3', null, 'Ready to see if your judgment qualifies?'), h('p', null, 'Free, and no account needed.')), h(A.Button, { size: 'lg', onClick: () => go('check'), iconEnd: 'arrow-right' }, 'Check your judgment')))),

    check: () => form('Check if your judgment qualifies', 'Three quick questions. No account needed.', [
      h(A.Select, bind('state', { label: 'State where the judgment was issued', placeholder: 'Select a state', options: STATES, required: true })),
      h(A.Field, bind('amount', { label: 'Judgment amount', prefix: '$', inputMode: 'decimal', placeholder: 'e.g. 72,000', required: true, onBlur: () => d.amount && set('amount', money(d.amount).slice(1)) })),
      h(A.Field, bind('jdate', { label: 'Judgment date', type: 'date', max: todayISO(), required: true, hint: 'The date the court entered the judgment.' })),
      d.checked && !Object.values(err).some(Boolean) ? result() : null
    ], d.checked ? [h(A.Button, { key: 'c', size: 'lg', onClick: () => go('signup') }, 'Continue to create account')] : [h(A.Button, { key: 'c', size: 'lg', onClick: () => { const e = {}; if (!d.state) e.state = 'Select the state'; const n = Number(String(d.amount).replace(/[^0-9.]/g, '')); if (!n) e.amount = 'Enter the judgment amount'; if (!d.jdate) e.jdate = 'Enter the judgment date'; else if (d.jdate > todayISO()) e.jdate = 'The date can’t be in the future'; if (Object.keys(e).length) return fail(e); set('checked', true); } }, 'Check eligibility')], { card: true, icon: 'scale', wide: true }),

    signup: () => form('Sign up', 'Create a free account to save your case and get your offer.', [
      h(A.Field, bind('name', { label: 'Full name', autoComplete: 'name', required: true })),
      h(A.Field, bind('email', { label: 'Work or personal email', type: 'email', autoComplete: 'email', required: true, placeholder: 'name@company.com' })),
      h('div', null, h(A.Field, bind('password', { label: 'Password', type: 'password', autoComplete: 'new-password', required: true, })),
        h('ul', { className: 'rules', id: 'pw-rules', 'aria-label': 'Password requirements' }, RULES.map(([t, f]) => { const ok = f(d.password); return h('li', { key: t, 'data-ok': ok }, h(A.Icon, { name: ok ? 'check-circle' : 'x', size: 14 }), t, h('span', { className: 'at-sr' }, ok ? ' (met)' : ' (not met)')); }))),
    ], [h(A.Button, { key: 's', size: 'lg', onClick: () => { const e = {}; if (!d.name.trim()) e.name = 'Enter your full name'; if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) e.email = 'Enter a valid email address, like name@company.com'; if (!RULES.every(([, f]) => f(d.password))) e.password = 'Your password doesn’t meet all the requirements below'; if (Object.keys(e).length) return fail(e); go('verify'); } }, 'Sign up')], { card: true, icon: 'user',
      after: [h('div', { key: 'or', className: 'or', role: 'separator' }, h('span', null, 'Or continue with')), h('div', { key: 'so', className: 'social' }, h(A.Button, { variant: 'outline', size: 'lg', className: 'soc', onClick: () => social('Google') }, h(GoogleG), 'Google'), h(A.Button, { variant: 'outline', size: 'lg', className: 'soc', onClick: () => social('Apple') }, h(AppleMark), 'Apple'))],
      below: h('p', { className: 'terms' }, 'By signing up, you agree to AssetTrace’s ', h('a', { href: '#signup' }, 'Terms of Service'), ' and ', h('a', { href: '#signup' }, 'Privacy Policy'), '.') }),

    verify: () => h(Verify, { email: d.email || 'you@example.com', onDone: () => go('about'), onChange: () => go('signup'), toast: setToast }),

    about: () => form('Tell us about you', 'So your specialist knows who they’re working with and how to reach you.', [
      h(A.Field, bind('name', { label: 'Full name', autoComplete: 'name', required: true })),
      h(A.Field, { id: 'f-email', label: 'Email', value: d.email || 'jordan.lee@example.com', readOnly: true, prefix: h(A.Icon, { name: 'mail', size: 16 }), hint: 'Verified. Change it later in account settings.' }),
      h(A.Field, bind('phone', { label: 'Mobile number', type: 'tel', autoComplete: 'tel-national', prefix: '+1', placeholder: '(202) 555-0143', required: true, onBlur: () => { const n = d.phone.replace(/\D/g, ''); if (n.length === 10) set('phone', '(' + n.slice(0, 3) + ') ' + n.slice(3, 6) + '-' + n.slice(6)); } })),
      h('div', { 'data-help': 'acct' }, h(A.RadioCardGroup, { legend: 'You are submitting as', value: d.acct, onChange: v => set('acct', v), options: [{ value: 'individual', label: 'An individual', description: 'The judgment is in your own name.' }, { value: 'business', label: 'A business', description: 'The judgment is owed to your company.' }, { value: 'lawfirm', label: 'A law firm', description: 'You represent the creditor.' }] })),
      err.acct ? h('p', { className: 'at-error', id: 'f-acct', tabIndex: -1 }, err.acct) : null,
      d.acct === 'business' || d.acct === 'lawfirm' ? h('div', { className: 'grid2' }, h(A.Field, bind('company', { label: d.acct === 'lawfirm' ? 'Firm name' : 'Company name', autoComplete: 'organization', required: true })), h(A.Field, bind('role', { label: 'Your role', optional: true, placeholder: d.acct === 'lawfirm' ? 'e.g. Attorney' : 'e.g. Finance manager' }))) : null,
      h('div', { 'data-help': 'count' }, h(A.RadioCardGroup, { legend: 'How many judgments do you want to submit?', value: d.count, onChange: v => set('count', v), options: [{ value: '1', label: 'Just this one' }, { value: '2-10', label: '2 to 10', description: 'Start with one; you can add the rest from your case page.' }, { value: '10+', label: 'More than 10' }] })),
      err.count ? h('p', { className: 'at-error', id: 'f-count', tabIndex: -1 }, err.count) : null,
      d.count === '10+' ? h(A.Alert, { tone: 'info', title: 'We’ll set you up for bulk submission' }, 'Continue with one judgment now, and a specialist will contact you about uploading the rest as a spreadsheet.') : null
    ], [h(A.Button, { key: 'n', size: 'lg', onClick: () => { const e = {}; if (!d.name.trim()) e.name = 'Enter your full name'; if (d.phone.replace(/\D/g, '').length !== 10) e.phone = 'Enter a 10-digit US mobile number'; if (!d.acct) e.acct = 'Choose who you are submitting as'; if ((d.acct === 'business' || d.acct === 'lawfirm') && !d.company.trim()) e.company = 'Enter the name'; if (!d.count) e.count = 'Choose how many judgments'; if (Object.keys(e).length) return fail(e); next('judgment'); } }, toReview ? 'Save and return to review' : 'Continue')], { step: 0 }),

    judgment: () => form('Tell us about your judgment', 'We filled in what you told us earlier. Check it matches the court document.', [
      h('div', { className: 'grid2' }, h(A.Field, bind('caseNo', { label: 'Case number', placeholder: 'e.g. 2023-CV-1234', required: true, autoComplete: 'off' })), h(A.Field, bind('debtor', { label: 'Debtor name', required: true, hint: 'The person or company that owes the money.' }))),
      h('div', { className: 'grid2' }, h(A.Field, bind('court', { label: 'Court', placeholder: 'e.g. Superior Court of California', required: true })), h(A.Field, bind('county', { label: 'County', placeholder: 'e.g. Los Angeles', required: true }))),
      h('div', { className: 'grid3' }, h(A.Select, bind('state', { label: 'State', placeholder: 'Select', options: STATES, required: true })), h(A.Field, bind('amount', { label: 'Judgment amount', prefix: '$', inputMode: 'decimal', required: true })), h(A.Field, bind('jdate', { label: 'Judgment date', type: 'date', max: todayISO(), required: true }))),
      yearsAgo(d.jdate) > 9 ? h(A.Alert, { tone: 'warning', title: 'This judgment may need renewal' }, 'Judgments in many states expire after 10 years. We’ll check its renewal status during review.') : null,
      h('div', { 'data-help': 'files', className: 'fields' }, d.later ? null : h(A.FileUpload, { key: 'fu', label: 'Judgment document', accept: '.pdf,.jpg,.jpeg,.png', defaultFiles: d.files, onChange: f => set('files', f), hint: 'PDF, JPG or PNG, up to 10 MB each. The signed judgment and any renewals.' }),
      err.files ? h('p', { className: 'at-error', id: 'f-files', tabIndex: -1 }, err.files) : null,
      h(A.Checkbox, { label: 'I’ll upload documents later', description: 'Review starts once the judgment document is uploaded.', checked: d.later, onChange: e => set('later', e.target.checked) }))
    ], [h(A.Button, { key: 'n', size: 'lg', onClick: () => { const e = {}; if (!d.caseNo.trim()) e.caseNo = 'Enter the case number from the judgment'; if (!d.debtor.trim()) e.debtor = 'Enter the debtor’s name'; if (!d.court.trim()) e.court = 'Enter the court'; if (!d.county.trim()) e.county = 'Enter the county'; if (!d.later && !d.files.length) e.files = 'Upload the judgment document, or choose to upload it later'; if (Object.keys(e).length) return fail(e); next('payment'); } }, toReview ? 'Save and return to review' : 'Continue')], { step: 1, back: 'about' }),

    payment: () => { const amt = Number(String(d.amount).replace(/[^0-9.]/g, '')) || 0; return form('How would you like to be paid?', 'Choose what matters more to you: certainty now, or a share of the full recovery.', [
      h('div', { 'data-help': 'option' }, h(A.RadioCardGroup, { legend: 'Payment option', value: d.option, onChange: v => set('option', v), options: [
        { value: 'sell', label: 'Sell to AssetTrace', badge: 'Paid when you sign', badgeTone: 'success', description: 'We buy your judgment and pay you an agreed percentage of its value. The percentage is set with your specialist.', extra: h(A.Field, bind('minPct', { label: 'Lowest percentage you would accept', suffix: '%', inputMode: 'decimal', optional: true, placeholder: 'e.g. 60', hint: amt && Number(d.minPct) ? 'That’s at least ' + money(amt * Number(d.minPct) / 100) + ' on your ' + money(amt) + ' judgment.' : 'Helps us shape a fair first offer.' })) },
        { value: 'contingency', label: 'Contingency', badge: 'No cost unless we recover', badgeTone: 'info', description: 'We pursue the debtor and keep an agreed share of whatever we collect. You receive the rest as it’s recovered.' },
        { value: 'undecided', label: 'Not sure yet', description: 'Your specialist will explain both options for your judgment before you decide.' }] })),
      err.option ? h('p', { className: 'at-error', id: 'f-option', tabIndex: -1 }, err.option) : null
    ], [h(A.Button, { key: 'n', size: 'lg', onClick: () => { const e = {}; if (!d.option) e.option = 'Choose a payment option'; const p = Number(d.minPct); if (d.option === 'sell' && d.minPct && (!(p > 0) || p > 100)) e.minPct = 'Enter a percentage between 1 and 100'; if (Object.keys(e).length) return fail(e); go('review'); setToReview(true); } }, 'Continue to review')], { step: 2, back: 'judgment' }); },

    review: () => form('Review and submit', 'Check everything is right. You can edit any section.', [
      h('div', { 'data-help': 'review', className: 'fields' }, section('About you', 'about', [['Full name', d.name], ['Email', d.email], ['Mobile', d.phone ? '+1 ' + d.phone : ''], ['Submitting as', { individual: 'An individual', business: 'A business', lawfirm: 'A law firm' }[d.acct]], d.company ? [d.acct === 'lawfirm' ? 'Firm' : 'Company', d.company + (d.role ? ' · ' + d.role : '')] : null, ['Judgments to submit', { '1': 'Just this one', '2-10': '2 to 10', '10+': 'More than 10' }[d.count]]]),
      section('Judgment', 'judgment', [['Case number', d.caseNo], ['Debtor', d.debtor], ['Court', d.court], ['County, state', [d.county, d.state].filter(Boolean).join(', ')], ['Judgment amount', money(d.amount)], ['Judgment date', fmtDate(d.jdate)], ['Documents', d.later || !d.files.length ? 'To be uploaded later' : d.files.map(f => f.name).join(', ')]]),
      section('Payment option', 'payment', [['Option', { sell: 'Sell to AssetTrace', contingency: 'Contingency', undecided: 'Not sure yet' }[d.option]], d.option === 'sell' && d.minPct ? ['Lowest % accepted', d.minPct + '%'] : null])),
      h(A.Checkbox, { id: 'f-consent', label: 'The information above is accurate, and I agree to AssetTrace reviewing this judgment.', checked: d.consent, onChange: e => set('consent', e.target.checked) }),
      err.consent ? h('p', { className: 'at-error' }, err.consent) : null
    ], [h(A.Button, { key: 's', size: 'lg', onClick: () => { if (!d.consent) return fail({ consent: 'Confirm the details to submit' }); setToReview(false); go('done'); } }, 'Submit case')], { step: 3, back: 'payment', sticky: true }),

    done: () => {
      const hasDocs = !d.later && d.files.length > 0;
      const docsDone = hasDocs || setup.docs, idDone = setup.id;
      const when = new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
      const order = [!docsDone && 'docs', !idDone && 'id'].filter(Boolean);
      const st = k => (k === 'docs' ? docsDone : idDone) ? 'done' : order[0] === k ? 'current' : 'todo';
      const allSet = docsDone && idDone;
      const optLabel = { sell: 'Sell to AssetTrace', contingency: 'Contingency', undecided: 'Not sure yet' }[d.option] || 'Not chosen';
      const steps = [
        { title: 'Create your account', description: (d.email || 'Email') + ' verified', status: 'done' },
        { title: 'Submit judgment details', description: [d.caseNo || '2023-CV-1234', money(d.amount)].filter(Boolean).join(' · '), status: 'done' },
        { title: 'Upload the judgment document', description: docsDone ? (hasDocs ? d.files.length + ' file(s) uploaded' : '1 file uploaded') : 'PDF or photo of the signed judgment. Review starts once we have it.', status: st('docs'), action: { label: 'Upload', onClick: () => { setSetup(o => Object.assign({}, o, { docs: true })); setToast({ msg: 'Judgment document uploaded (simulated).', tone: 'success' }); } } },
        { title: 'Verify your identity', description: idDone ? 'Identity confirmed' : 'Photo ID and a quick selfie. Takes about 2 minutes.', status: st('id'), action: { label: 'Start', onClick: () => { setSetup(o => Object.assign({}, o, { id: true })); setToast({ msg: 'Identity verified (simulated).', tone: 'success' }); } } },
        { title: 'Review your offer', description: 'We’ll email you when it’s ready', status: 'todo', meta: 'After review' }
      ];
      return h('div', { className: 'done2' },
        h('div', { className: 'done2-main' },
          h('div', { className: 'done2-head' },
            h(A.Badge, { tone: 'success', dot: true }, 'Case submitted'),
            h('h1', { tabIndex: -1, className: 'display' }, allSet ? 'You’re all set!' : 'You’re nearly there!'),
            h('p', { className: 'lead' }, allSet ? 'Your case is with a specialist now. We’ll email ' : 'Finish the steps below so a specialist can start reviewing your judgment. We’ve sent a confirmation to ', h('strong', null, d.email || 'your inbox'), allSet ? ' when your offer is ready.' : '.')),
          h(A.OnboardingChecklist, { title: 'Case setup', description: allSet ? 'Everything we need is in.' : 'Most people finish in under 5 minutes.', steps }),
          h('div', { className: 'done2-actions' },
            h(A.Button, { variant: 'outline', onClick: () => setToast({ msg: 'The case page comes in the next prototype phase.', tone: 'info' }) }, 'Go to my cases'),
            h(A.Button, { variant: 'ghost', icon: 'plus', onClick: () => { setSetup({}); setD(o => Object.assign({}, EMPTY, { name: o.name, email: o.email, phone: o.phone, acct: o.acct, company: o.company, role: o.role, count: o.count })); go('judgment'); } }, 'Submit another judgment'))),
        h('aside', { className: 'done2-side', 'aria-label': 'Case details' },
          h(A.Card, { title: 'Case timeline', description: d.caseNo || '2023-CV-1234' },
            h(A.Timeline, { label: 'Case timeline', items: [
              { title: 'Account created', time: when, status: 'done' },
              { title: 'Case submitted', time: when, status: 'done', description: optLabel + (money(d.amount) ? ' · ' + money(d.amount) : '') },
              { title: 'Specialist review', time: allSet ? '1–2 business days' : 'Waiting on you', status: allSet ? 'current' : 'upcoming', description: allSet ? 'We check the court record and the debtor’s assets.' : 'Starts once your setup steps are done.' },
              { title: 'Offer or recovery plan', status: 'upcoming' },
              { title: 'Agreement signed', status: 'upcoming', description: 'Nothing is binding before this.' }] })),
          h('div', { className: 'at-card help' },
            h('span', { className: 'help-icon', 'aria-hidden': true }, h(A.Icon, { name: 'message', size: 18 })),
            h('div', null, h('h2', null, 'Questions?'), h('p', null, 'Our case team is here Monday to Friday, 9 am to 6 pm ET.'),
              h('div', { className: 'help-actions' },
                h(A.Button, { size: 'sm', variant: 'outline', icon: 'message', onClick: () => setToast({ msg: 'Chat isn’t part of this prototype.', tone: 'info' }) }, 'Chat with us'),
                h(A.Button, { size: 'sm', variant: 'ghost', icon: 'mail', onClick: () => setToast({ msg: 'Email support isn’t part of this prototype.', tone: 'info' }) }, 'Email support'))))));
    }
  };

  function result() {
    const old = yearsAgo(d.jdate) > 9;
    return h(A.Alert, { tone: old ? 'warning' : 'success', title: old ? 'Likely eligible, with a renewal check' : 'Good news: your judgment likely qualifies' }, (old ? 'Older judgments may need renewal; we’ll check that for you. ' : '') + 'Create a free account to add the details and get your offer within 24–48 hours of submitting.');
  }
  function social(p) { set('name', d.name || 'Jordan Lee'); set('email', d.email || 'jordan.lee@example.com'); setToast({ msg: 'Signed in with ' + p + ' (simulated).', tone: 'success' }); go('about'); }
  function section(title, target, rows) {
    return h('section', { key: title, className: 'rv' }, h('div', { className: 'rv-h' }, h('h2', null, title), h(A.Button, { variant: 'outline', size: 'sm', icon: 'note', 'aria-label': 'Edit ' + title, onClick: () => { setToReview(true); go(target); } }, 'Edit')),
      h(A.DetailList, { items: rows.filter(Boolean).map(([label, value]) => ({ label, value: value || h('span', { className: 'missing' }, 'Not provided') })) }));
  }
  function submitOnEnter(e) { e.preventDefault(); const b = e.currentTarget.querySelector('.actions .at-btn-primary'); b && b.click(); }
  function form(title, sub, body, actions, o) {
    o = o || {};
    if (o.card) {
      return h('div', { className: 'auth' },
        h('div', { className: 'at-card authcard' + (o.wide ? ' wide' : '') },
          h('div', { className: 'authhead' }, h('span', { className: 'tile tile-lg', 'aria-hidden': true }, h(A.Icon, { name: o.icon || 'user', size: 22 })), h('h1', { tabIndex: -1, className: 'title' }, title), sub ? h('p', { className: 'sub' }, sub) : null),
          h('form', { className: 'fields', noValidate: true, onSubmit: submitOnEnter }, ...body, h('div', { className: 'actions full' }, actions), ...(o.after || []))),
        o.below || null);
    }
    const back = (o.back && !toReview) ? h(A.Button, { key: 'b', variant: 'outline', size: 'lg', icon: 'chevron-left', onClick: () => go(o.back) }, 'Back')
      : (toReview && screen !== 'review' ? h(A.Button, { key: 'b', variant: 'outline', size: 'lg', onClick: () => go('review') }, 'Cancel') : h('span', { key: 'b' }));
    const pct = Math.round(o.step / STEPS.length * 100);
    return h('div', { className: 'wiz' },
      h('aside', { className: 'wiz-steps', 'aria-label': 'Onboarding progress' },
        h('div', { className: 'at-card steps-card' },
          h('div', { className: 'steps-top' }, h('span', { className: 'steps-kicker' }, 'Submit a judgment'), h('span', { className: 'steps-pct' }, pct + '% complete')),
          h('div', { className: 'steps-bar', 'aria-hidden': true }, h('span', { style: { width: pct + '%' } })),
          h('ol', { className: 'steps' }, STEPS.map((t, i) => {
            const st = i < o.step ? 'done' : i === o.step ? 'current' : 'todo';
            const inner = [h('span', { key: 'm', className: 'step-mark', 'aria-hidden': true }, st === 'done' ? h(A.Icon, { name: 'check', size: 14 }) : i + 1),
              h('span', { key: 't', className: 'step-txt' }, h('span', { className: 'step-name' }, t), h('span', { className: 'step-sub' }, STEP_SUB[i]), h('span', { className: 'at-sr' }, st === 'done' ? ' (completed)' : st === 'current' ? ' (current step)' : ''))];
            return h('li', { key: t, 'data-state': st, 'aria-current': st === 'current' ? 'step' : undefined },
              st === 'done' && !toReview ? h('a', { href: '#' + STEP_SCREENS[i], className: 'step-link' }, ...inner) : h('div', { className: 'step-link' }, ...inner));
          })),
          h('p', { className: 'saved' }, h(A.Icon, { name: 'check-circle', size: 14 }), 'Progress saved automatically'))),
      h('section', { className: 'wiz-main' },
        h('form', { className: 'at-card wiz-card', noValidate: true, onSubmit: submitOnEnter, onFocus: e => { const w = e.target.closest && e.target.closest('[data-help]'); const k = w ? w.getAttribute('data-help') : (e.target.id || '').replace(/^f-/, ''); if (HELP[screen] && HELP[screen].fields.some(f => f[0] === k)) setHelp(k); } },
          h('div', { className: 'wiz-head' }, h('span', { className: 'wiz-eyebrow' }, 'Step ' + (o.step + 1) + ' of ' + STEPS.length), h('h1', { tabIndex: -1, className: 'title' }, title), h('p', { className: 'sub' }, sub)),
          h('div', { className: 'wiz-body fields' }, ...body),
          h('div', { className: 'wiz-foot' }, back, h('div', { className: 'wiz-foot-r' }, ...actions)))),
      h('aside', { className: 'wiz-side', 'aria-label': 'Help' },
        HelpPanel({ info: HELP[screen], active: help, onPick: k => { setHelp(k); const el = document.getElementById('f-' + k) || document.querySelector('[data-help="' + k + '"] input'); el && el.focus(); } }),
        h('div', { className: 'at-card help' },
          h('span', { className: 'help-icon', 'aria-hidden': true }, h(A.Icon, { name: 'message', size: 18 })),
          h('div', null, h('h2', null, 'Questions?'), h('p', null, 'Our case team is here Monday to Friday, 9 am to 6 pm ET.'),
            h(A.Button, { size: 'sm', variant: 'outline', icon: 'message', onClick: () => setToast({ msg: 'Chat isn’t part of this prototype.', tone: 'info' }) }, 'Chat with us')))));
  }

  return h('div', { className: 'app' },
    h('header', { className: 'top' },
      h('a', { className: 'logo', href: '#landing', 'aria-label': 'AssetTrace home' }, h('img', { src: 'img/logo.png', alt: 'AssetTrace' })),
      ['landing', 'check', 'signup'].includes(screen) ? h('p', { className: 'toplink' }, 'Already have an account? ', h('a', { href: '#signup', onClick: ev => { ev.preventDefault(); setToast({ msg: 'Sign in isn’t part of this prototype.', tone: 'info' }); } }, 'Log in'))
        : ['about', 'judgment', 'payment', 'review', 'done'].includes(screen) ? h('div', { className: 'top-r' }, h('span', { className: 'top-user' }, h(A.Avatar, { name: d.name || 'Jordan Lee', size: 'sm' }), d.name || 'Jordan Lee'), screen !== 'done' ? h(A.Button, { variant: 'outline', size: 'sm', onClick: () => setToast({ msg: 'Progress saved. You can come back any time.', tone: 'success' }) }, 'Save and exit') : null) : null),
    h('main', { id: 'main' }, screens[screen]()),
    h('div', { className: 'toast-zone', 'aria-live': 'polite' }, toast ? h(A.Toast, { tone: toast.tone, onClose: () => setToast(null) }, toast.msg) : null),
    h('nav', { className: 'jump', 'aria-label': 'Prototype navigation' }, h('label', { htmlFor: 'jump' }, 'Prototype · jump to'), h('select', { id: 'jump', value: screen, onChange: e => go(e.target.value) }, SCREENS.map(s => h('option', { key: s, value: s }, LABELS[s]))),
      h('button', { type: 'button', onClick: () => { setSetup({}); setD(Object.assign({}, EMPTY)); setToReview(false); go('landing'); } }, 'Reset')));
}

function Verify(p) {
  const [code, setCode] = useState(''), [left, setLeft] = useState(30), [bad, setBad] = useState(false), [k, setK] = useState(0);
  useEffect(() => { if (left <= 0) return; const t = setTimeout(() => setLeft(left - 1), 1000); return () => clearTimeout(t); }, [left]);
  const submit = () => { if (code.length < 6 || code === '000000') { setBad(true); return; } p.onDone(); };
  return h('div', { className: 'center' }, h('div', { className: 'at-card narrow' },
    h('span', { className: 'tile tile-lg', 'aria-hidden': true }, h(A.Icon, { name: 'mail', size: 22 })),
    h('h1', { tabIndex: -1, className: 'title' }, 'Check your email'),
    h('p', { className: 'sub' }, 'Enter the 6-digit code we sent to ', h('strong', null, p.email), '.'),
    h('form', { noValidate: true, onSubmit: e => { e.preventDefault(); submit(); }, className: 'fields' },
      h(A.OtpInput, { key: k, label: 'Verification code', error: bad, onChange: c => { setCode(c); setBad(false); } }),
      bad ? h('p', { className: 'at-error', role: 'alert' }, 'That code isn’t right. Check the email or resend a new code.') : h('p', { className: 'at-hint', style: { margin: 0 } }, 'Prototype: any 6 digits except 000000 work.'),
      h(A.Button, { size: 'lg', type: 'submit' }, 'Verify email'),
      h('div', { className: 'verify-links' }, left > 0 ? h('span', { className: 'at-hint', 'aria-live': 'off' }, 'Resend code in 0:' + String(left).padStart(2, '0')) : h(A.Button, { variant: 'link', onClick: () => { setLeft(30); setK(k + 1); p.toast({ msg: 'New code sent to ' + p.email, tone: 'success' }); } }, 'Resend code'),
        h(A.Button, { variant: 'link', onClick: p.onChange }, 'Change email')))));
}

function HelpPanel(p) {
  const info = p.info; if (!info) return null;
  const active = p.active || info.fields[0][0];
  return h('div', { className: 'at-card hp' },
    h('div', { className: 'hp-head' }, h('span', { className: 'tile tile-sm', 'aria-hidden': true }, h(A.Icon, { name: 'info', size: 14 })), h('div', null, h('h2', null, info.name), h('span', { className: 'hp-time' }, h(A.Icon, { name: 'clock', size: 12 }), info.time))),
    h('p', { className: 'hp-intro' }, info.intro),
    h('div', { className: 'hp-sec' }, h('h3', null, 'Field guide'),
      h('ul', { className: 'hp-fields', 'aria-live': 'polite' }, info.fields.map(([k, t, x, ex]) => {
        const on = k === active;
        return h('li', { key: k, 'data-active': on ? 'true' : undefined },
          h('button', { type: 'button', className: 'hp-q', 'aria-expanded': on, onClick: () => p.onPick(k) }, h('span', null, t), h(A.Icon, { name: on ? 'chevron-down' : 'chevron-right', size: 14 })),
          on ? h('div', { className: 'hp-a' }, h('p', null, x), ex ? h('p', { className: 'hp-ex' }, ex) : null) : null);
      }))),
    h('div', { className: 'hp-sec' }, h('h3', null, 'What you’ll need'), h('ul', { className: 'hp-need' }, info.need.map(t => h('li', { key: t }, h(A.Icon, { name: 'check-circle', size: 14 }), t)))),
    h('p', { className: 'hp-lock' }, h(A.Icon, { name: 'lock', size: 14 }), 'Your details are encrypted and only seen by your case team.'));
}
function GoogleG() { return h('svg', { width: 18, height: 18, viewBox: '0 0 48 48', 'aria-hidden': true }, h('path', { fill: '#EA4335', d: 'M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.8 6C12.4 13.7 17.7 9.5 24 9.5z' }), h('path', { fill: '#4285F4', d: 'M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17z' }), h('path', { fill: '#FBBC05', d: 'M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6z' }), h('path', { fill: '#34A853', d: 'M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.8 6C6.6 42.6 14.6 48 24 48z' })); }
function AppleMark() { return h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', 'aria-hidden': true, fill: 'currentColor' }, h('path', { d: 'M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1zM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.5-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.4z' })); }
ReactDOM.createRoot(document.getElementById('root')).render(h(App));
}
