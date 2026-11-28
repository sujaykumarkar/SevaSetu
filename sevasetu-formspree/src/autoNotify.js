const WEB3FORMS_KEY = 'b7c256db-1a94-424d-a62a-fbf3ec338d15';

const TRIGGER_WORDS = [
  'submit', 'register', 'send', 'donate', 'report',
  'request', 'join', 'create account', 'sign up',
  'alert', 'help', 'confirm', 'apply'
];

function isTrigger(el) {
  const text = (el.textContent || el.value || '').toLowerCase();
  return TRIGGER_WORDS.some(w => text.includes(w));
}

function collectData(el) {
  let container = el;
  for (let i = 0; i < 8; i++) {
    container = container.parentElement;
    if (!container) break;
    const tag = container.tagName?.toLowerCase();
    if (tag === 'form' || tag === 'section' || tag === 'main') break;
  }
  if (!container) container = document.body;

  const data = {
    _source: window.location.pathname,
    _time: new Date().toLocaleString('en-IN')
  };

  container.querySelectorAll('input, select, textarea').forEach(input => {
    if (input.type === 'password') return;
    const key = input.placeholder || input.name || input.id || 'field';
    const val = input.value?.trim();
    if (val) data[key] = val;
  });

  return data;
}

let last = 0;

document.addEventListener('click', async (e) => {
  const el = e.target?.closest('button, input[type="submit"]');
  if (!el || !isTrigger(el)) return;

  const now = Date.now();
  if (now - last < 3000) return;
  last = now;

  const data = collectData(el);
  if (Object.keys(data).length <= 2) return;

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: 'SevaSetu New Submission — ' + window.location.pathname,
        ...data
      }),
    });
    const result = await res.json();
    if (result.success) {
      console.log('✅ Admin notified via Web3Forms');
    }
  } catch (_) {}
}, true);