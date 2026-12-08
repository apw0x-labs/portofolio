import { siteConfig } from './data.js';

const initialized = new WeakSet();

function configuredEmail(value) {
  if (typeof value !== 'string') return null;
  const email = value.trim();
  if (email.length > 254 || /[\s\u0000-\u001f\u007f]/.test(email)) return null;
  return /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)+$/i.test(email)
    ? email
    : null;
}

function fallbackCopy(preview) {
  const previousFocus = document.activeElement;
  // The preview may live inside a collapsed disclosure; hidden text cannot
  // be reliably selected, and must stay visible for the manual-copy fallback.
  const disclosure = preview.closest('details');
  if (disclosure) disclosure.open = true;
  preview.focus({ preventScroll: true });
  preview.select();
  preview.setSelectionRange(0, preview.value.length);
  let copied = false;
  try {
    copied = typeof document.execCommand === 'function' && document.execCommand('copy');
  } catch {
    copied = false;
  }
  if (copied && previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
  return copied;
}

export function initContact() {
  const form = document.querySelector('#contact-form');
  const name = document.querySelector('#contact-name');
  const topic = document.querySelector('#contact-topic');
  const message = document.querySelector('#contact-message');
  const preview = document.querySelector('#message-preview');
  const copy = document.querySelector('#copy-message');
  const emailLink = document.querySelector('#email-message');
  const status = document.querySelector('#contact-status');
  if (!form || !name || !topic || !message || !preview || !copy || initialized.has(form)) return;
  initialized.add(form);
  const email = configuredEmail(siteConfig.email);
  let copying = false;

  function setStatus(text) {
    if (status) status.textContent = text;
  }

  function compose() {
    const sender = name.value.trim();
    const selectedTopic = topic.selectedOptions?.[0]?.textContent.trim() || topic.value.trim() || 'Percakapan';
    const text = message.value.trim();
    const paragraphs = [
      'Halo Abdilah,',
      sender ? `Saya ${sender}. Saya ingin membahas ${selectedTopic.toLocaleLowerCase('id')}.` : `Saya ingin membahas ${selectedTopic.toLocaleLowerCase('id')}.`,
      text,
      'Terima kasih!',
    ];
    preview.value = paragraphs.filter(Boolean).join('\n\n');
    if (emailLink && email) {
      const subject = `CODE × TRACK — ${selectedTopic}`;
      const recipient = encodeURIComponent(email).replace('%40', '@');
      emailLink.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(preview.value)}`;
      emailLink.hidden = false;
    }
  }

  function validMessage() {
    message.setCustomValidity(message.value.trim() ? '' : 'Tulis pesan yang ingin kamu sampaikan.');
    return form.reportValidity();
  }

  form.addEventListener('input', () => {
    message.setCustomValidity('');
    compose();
    setStatus('');
  });
  form.addEventListener('change', () => {
    compose();
    setStatus('');
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
  });
  copy.addEventListener('click', async () => {
    if (copying || !validMessage()) return;
    compose();
    copying = true;
    copy.disabled = true;
    copy.setAttribute('aria-busy', 'true');
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(preview.value);
          copied = true;
        } catch {
          copied = fallbackCopy(preview);
        }
      } else {
        copied = fallbackCopy(preview);
      }
      setStatus(copied
        ? 'Pesan disalin. Pesan ini belum dikirim; tempelkan di aplikasi percakapan pilihanmu.'
        : 'Penyalinan otomatis tidak tersedia. Teks pesan sudah dipilih; gunakan menu Salin atau Ctrl/Cmd + C. Pesan belum dikirim.');
    } finally {
      copying = false;
      copy.disabled = false;
      copy.removeAttribute('aria-busy');
      if (copied && document.activeElement === preview) copy.focus({ preventScroll: true });
    }
  });
  if (emailLink) {
    if (!email) {
      emailLink.hidden = true;
      emailLink.removeAttribute('href');
    } else {
      emailLink.addEventListener('click', (event) => {
        if (!validMessage()) {
          event.preventDefault();
          return;
        }
        compose();
        setStatus('Lanjutkan pengiriman di aplikasi email. Halaman ini belum mengirim pesan.');
      });
    }
  }
  copy.hidden = false;
  document.querySelectorAll('[data-contact-controls]').forEach((element) => {
    element.hidden = false;
  });
  compose();
}
