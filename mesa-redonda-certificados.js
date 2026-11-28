(() => {
  const form = document.getElementById('certificate-form');
  const input = document.getElementById('certificate-name');
  const status = document.getElementById('certificate-status');
  const button = form.querySelector('button');
  const marketingOffer = document.getElementById('mesa-marketing-offer');
  const certificateEntry = document.getElementById('certificate-entry');
  certificateEntry.addEventListener('click', () => {
    marketingOffer.hidden = false;
  });
  marketingOffer.querySelector('.marketing-offer-close').addEventListener('click', () => {
    marketingOffer.hidden = true;
    (form.hidden ? certificateEntry : input).focus();
  });

  if (!window.crypto?.subtle) {
    status.textContent = 'Abra a página por HTTPS para baixar seu certificado ou fale com a organização pelo WhatsApp.';
    return;
  }

  form.hidden = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = input.value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim().replace(/\s+/g, ' ');

    if (!name) {
      status.textContent = 'Digite o nome completo usado na inscrição.';
      input.focus();
      return;
    }

    button.disabled = true;
    status.textContent = 'Buscando seu certificado…';
    try {
      const encoder = new TextEncoder();
      const secret = await crypto.subtle.digest('SHA-256', encoder.encode(`mesa-redonda-2026:pdf:${name}`));
      const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(`mesa-redonda-2026:arquivo:${name}`)));
      const filename = Array.from(digest, (byte) => byte.toString(16).padStart(2, '0')).join('');
      const response = await fetch(`assets/certificados-2026/${filename}.bin`);
      if (response.status === 404) {
        status.textContent = 'Nome não encontrado. Confira o nome usado na inscrição ou fale com a organização.';
        return;
      }
      if (!response.ok) throw new Error('Falha no download');

      const encrypted = new Uint8Array(await response.arrayBuffer());
      const key = await crypto.subtle.importKey('raw', secret, 'AES-GCM', false, ['decrypt']);
      const pdf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: encrypted.subarray(0, 12) }, key, encrypted.subarray(12));
      const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'certificado-mesa-redonda-2026.pdf';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      status.textContent = 'Download iniciado.';
      marketingOffer.hidden = false;
    } catch {
      status.textContent = 'Não foi possível baixar o certificado. Tente novamente ou fale com a organização.';
    } finally {
      button.disabled = false;
    }
  });
})();
