import { certificates } from './data.js';
import { safeUrl, openDialog } from './ui.js';

const initialized = new WeakSet();

export function initCertificates() {
  const dialog = document.querySelector('#certificate-dialog');
  const title = document.querySelector('#certificate-title');
  const image = document.querySelector('#certificate-image');
  const original = document.querySelector('#certificate-original');
  if (!dialog || !title || !image || !original || typeof dialog.showModal !== 'function') return;

  document.querySelectorAll('[data-certificate-open]').forEach((trigger) => {
    if (initialized.has(trigger)) return;
    const certificate = certificates.find((entry) => entry.id === trigger.dataset.certificateId);
    const url = certificate ? safeUrl(certificate.image) : null;
    if (!certificate || !url) return;
    initialized.add(trigger);
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', 'certificate-dialog');

    trigger.addEventListener('click', (event) => {
      // Modified clicks retain the anchor's normal open/download behavior.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
      event.preventDefault();
      title.textContent = certificate.title;
      image.alt = `Sertifikat ${certificate.title}, ${certificate.issuer}, ${certificate.dateLabel}`;
      image.src = url;
      original.href = url;
      original.target = '_blank';
      original.rel = 'noopener noreferrer';
      original.setAttribute('aria-label', `Buka gambar asli sertifikat ${certificate.title}`);
      openDialog(dialog, trigger);
    });
  });
}
