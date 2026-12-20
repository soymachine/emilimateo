// Emilio Mateo · interacciones de la web
(() => {
  // ---------- Antes / después ----------
  document.querySelectorAll('[data-ba]').forEach((ba) => {
    const range = ba.querySelector('.ba-range');
    const set = () => ba.style.setProperty('--pos', range.value + '%');
    range.addEventListener('input', set);
    set();
  });

  // ---------- Filtros de la galería ----------
  const items = [...document.querySelectorAll('.gallery li')];
  const buttons = [...document.querySelectorAll('.filters button')];
  const applyFilter = (cat) => {
    buttons.forEach((b) => b.classList.toggle('is-active', b.dataset.filter === cat));
    items.forEach((li) => { li.hidden = !(cat === 'todos' || li.dataset.cat === cat); });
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

  // ---------- Aparición al hacer scroll ----------
  const toReveal = document.querySelectorAll('.section-head, .service, .ba, .ba-copy, .why-photo, .why-list li, .reviews blockquote, .contact-form');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    toReveal.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 3) * 80 + 'ms';
      io.observe(el);
    });
  }

  // ---------- Formulario ----------
  const form = document.getElementById('form');
  const status = form.querySelector('.form-status');
  const fileInput = form.querySelector('#f-fotos');
  const fileList = form.querySelector('.file-list');
  fileInput.addEventListener('change', () => {
    const n = fileInput.files.length;
    fileList.textContent = n ? `${n} foto${n > 1 ? 's' : ''} seleccionada${n > 1 ? 's' : ''}` : '';
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('[required]').forEach((el) => {
      const valid = el.checkValidity();
      el.classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      status.className = 'form-status err';
      status.textContent = 'Revisa los campos marcados con * y acepta la política de privacidad.';
      return;
    }
    if (form._gotcha.value) return; // spam

    // MAQUETA: todavía no hay servicio de envío conectado.
    // Al publicar, se pondrá en "action" la dirección de Formspree / Netlify Forms
    // y se enviará con fetch(form.action, { method: 'POST', body: new FormData(form) }).
    if (!form.action || form.getAttribute('action') === '#') {
      status.className = 'form-status ok';
      status.textContent = '✓ ¡Gracias! (Maqueta: el formulario todavía no envía mensajes de verdad.)';
      form.reset();
      fileList.textContent = '';
      return;
    }
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error();
      status.className = 'form-status ok';
      status.textContent = '✓ ¡Gracias! Te llamo lo antes posible.';
      form.reset();
      fileList.textContent = '';
    } catch {
      status.className = 'form-status err';
      status.textContent = 'No se ha podido enviar. Llámame al 600 000 000.';
    }
  });
})();
