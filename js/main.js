// Emilio Mateo · interacciones de la web
(() => {
  // ---------- Filtros de la galería ----------
  const items = [...document.querySelectorAll('.gallery li')];
  const buttons = [...document.querySelectorAll('.filters button')];
  const applyFilter = (cat) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
    items.forEach((li) => {
      const show = cat === 'todos' || li.dataset.cat === cat;
      li.hidden = !show;
      li.classList.remove('is-shown');
      if (show) { void li.offsetWidth; li.classList.add('is-shown'); }
    });
  };
  buttons.forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
  // Las tarjetas de servicios filtran la galería al pulsarlas
  document.querySelectorAll('[data-goto]').forEach((a) =>
    a.addEventListener('click', () => applyFilter(a.dataset.goto)));

  // ---------- Visor de fotos ----------
  const lb = document.getElementById('lightbox');
  const lbImg = lb.querySelector('img');
  const lbCap = lb.querySelector('figcaption');
  let current = 0;
  const visible = () => items.filter((li) => !li.hidden);
  const show = (i) => {
    const list = visible();
    current = (i + list.length) % list.length;
    const img = list[current].querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = list[current].querySelector('span').textContent;
  };
  items.forEach((li) => li.querySelector('button').addEventListener('click', () => {
    show(visible().indexOf(li));
    lb.showModal();
  }));
  lb.querySelector('.lb-close').addEventListener('click', () => lb.close());
  lb.querySelector('.lb-prev').addEventListener('click', () => show(current - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => show(current + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  // ---------- Validación ----------
  const check = (el) => {
    const ok = el.checkValidity();
    el.setAttribute('aria-invalid', String(!ok));
    return ok;
  };
  const validate = (form) => {
    const fields = [...form.querySelectorAll('input:not(.hp):not([type=file]), select, textarea')];
    const bad = fields.filter((el) => !check(el));
    if (bad.length) bad[0].focus();
    return bad.length === 0;
  };
  // Quita el error en cuanto el campo se corrige
  document.addEventListener('input', (e) => {
    if (e.target.getAttribute?.('aria-invalid') === 'true') check(e.target);
  });
  document.addEventListener('change', (e) => {
    if (e.target.getAttribute?.('aria-invalid') === 'true') check(e.target);
  });

  // ---------- Presupuesto rápido (portada) ----------
  // Pasa el trabajo y el teléfono al formulario completo y lleva hasta él.
  const quick = document.getElementById('quick');
  const form = document.getElementById('form');
  quick.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(quick)) return;
    form.tipo.value = quick.querySelector('#q-tipo').value;
    form.telefono.value = quick.querySelector('#q-tel').value;
    document.getElementById('contacto').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    setTimeout(() => form.nombre.focus({ preventScroll: true }), 500);
  });

  // ---------- Formulario completo ----------
  const status = form.querySelector('.form-status');
  const submit = form.querySelector('[type=submit]');
  const fileInput = form.querySelector('#f-fotos');
  const fileList = form.querySelector('.file-list');
  fileInput.addEventListener('change', () => {
    const n = fileInput.files.length;
    fileList.textContent = n ? `${n} foto${n > 1 ? 's' : ''} seleccionada${n > 1 ? 's' : ''}` : '';
  });

  const done = (msg) => {
    status.className = 'form-status ok';
    status.textContent = msg;
    form.reset();
    fileList.textContent = '';
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    if (!validate(form)) {
      status.className = 'form-status err-msg';
      status.textContent = 'Faltan datos: revisa los campos marcados en rojo.';
      return;
    }
    if (form._gotcha.value) return; // spam

    // MAQUETA: todavía no hay servicio de envío conectado.
    // Al publicar, se pondrá en "action" la dirección de Formspree / Netlify Forms.
    if (form.getAttribute('action') === '#') {
      done('Gracias. (Maqueta: el formulario todavía no envía mensajes de verdad.)');
      return;
    }
    submit.setAttribute('aria-busy', 'true');
    submit.textContent = 'Enviando…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error();
      done('Gracias. Te llamo lo antes posible.');
    } catch {
      status.className = 'form-status err-msg';
      status.textContent = 'No se ha podido enviar. Vuelve a intentarlo o llámame al 600 000 000.';
    } finally {
      submit.removeAttribute('aria-busy');
      submit.textContent = 'Enviar solicitud';
    }
  });
})();
