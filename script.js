document.addEventListener('DOMContentLoaded', () => {
  // Splash Screen
  const splash = document.getElementById('splashScreen');
  if (splash) {
    setTimeout(() => {
      splash.classList.add('hide');
      document.body.classList.remove('splash-active');
      setTimeout(() => splash.remove(), 800);
    }, 1800);
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Cambio de color de fondo al hacer scroll (reacciona rápido al bajar Y al subir)
  const themedSections = Array.from(document.querySelectorAll('[data-section-theme]'));
  const updateThemeOnScroll = () => {
    const midY = window.innerHeight * 0.45;
    let activeTheme = null;
    for (const sec of themedSections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= midY && rect.bottom >= midY) {
        activeTheme = sec.dataset.sectionTheme;
        break;
      }
    }
    if (activeTheme && document.body.getAttribute('data-theme') !== activeTheme) {
      document.body.setAttribute('data-theme', activeTheme);
    }
  };

  // Barra de progreso + granadas acotadas a su propia sección
  const progressBar = document.getElementById('scrollProgress');
  const secPoms = Array.from(document.querySelectorAll('.sec-pom'));

  const onScroll = () => {
    const y = window.scrollY;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    if (progressBar) progressBar.style.width = `${Math.min(Math.max(y / maxScroll, 0), 1) * 100}%`;

    updateThemeOnScroll();

    const vh = window.innerHeight;
    secPoms.forEach(pom => {
      if (pom.dataset.interacting === '1') return;
      const parent = pom.closest('section');
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const total = vh + rect.height;
      const localProgress = Math.min(Math.max((vh - rect.top) / total, 0), 1);

      const dx = (parseFloat(pom.dataset.dx) || -40) * localProgress;
      const dy = (parseFloat(pom.dataset.dy) || 50) * localProgress;
      const rot = (parseFloat(pom.dataset.rot) || 35) * localProgress;
      pom.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${rot}deg)`;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Granadas interactivas al pasar el mouse o hacer clic
  document.querySelectorAll('.interactive-pom').forEach(pom => {
    const triggerMove = () => {
      pom.dataset.interacting = '1';
      const randX = (Math.random() - 0.5) * 44;
      const randY = (Math.random() - 0.5) * 34;
      const randRot = (Math.random() - 0.5) * 65;
      pom.style.transform = `translate3d(${randX}px, ${randY}px, 0) rotate(${randRot}deg) scale(1.08)`;
      pom.classList.remove('wiggle');
      void pom.offsetWidth;
      pom.classList.add('wiggle');
      setTimeout(() => {
        pom.dataset.interacting = '0';
        onScroll();
      }, 650);
    };
    pom.addEventListener('mouseenter', triggerMove);
    pom.addEventListener('click', triggerMove);
  });

  // Reveal al scroll
  const reveals = document.querySelectorAll('.scroll-reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('in-view');
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in-view'));
  }

  // Dots del carrusel de proyectos en móvil/tablet
  const track = document.getElementById('projectsTrack');
  const dotsWrap = document.getElementById('projDots');
  if (track && dotsWrap) {
    const cards = Array.from(track.querySelectorAll('.arch-card'));
    cards.forEach((card, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `c-dot${idx === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Ver proyecto ${idx + 1}`);
      dot.addEventListener('click', () => card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }));
      dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.querySelectorAll('.c-dot'));
    track.addEventListener('scroll', () => {
      const center = track.scrollLeft + track.offsetWidth / 2;
      let closest = 0, minDist = Infinity;
      cards.forEach((c, i) => {
        const d = Math.abs(center - (c.offsetLeft + c.offsetWidth / 2));
        if (d < minDist) { minDist = d; closest = i; }
      });
      dots.forEach((d, i) => d.classList.toggle('active', i === closest));
    }, { passive: true });
  }

  // Botones magnéticos
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.14}px, ${(e.clientY - r.top - r.height / 2) * 0.14}px)`;
      });
      btn.addEventListener('mouseleave', () => btn.style.transform = '');
    });
  }

  // Selector Responsive + caption dinámico
  const morphFrame = document.getElementById('morphFrame');
  const respCaption = document.getElementById('respCaption');
  const captions = {
    es: {
      desktop: 'Vista panorámica • 3 columnas amplias',
      tablet: 'Vista intermedia • 2 columnas equilibradas',
      mobile: 'Vista móvil • 1 columna cómoda'
    },
    en: {
      desktop: 'Widescreen view • 3 spacious columns',
      tablet: 'Tablet view • 2 balanced columns',
      mobile: 'Mobile view • 1 clean column'
    }
  };
  let lang = 'es';
  let currentMode = 'desktop';

  document.querySelectorAll('.sw-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      currentMode = btn.dataset.mode;
      document.querySelectorAll('.sw-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (morphFrame) morphFrame.className = `morph-frame mode-${currentMode}`;
      if (respCaption) respCaption.textContent = captions[lang][currentMode];
    });
  });

  // Traducciones ES / EN
  const i18n = {
    es: {
      nav_work: 'Obras', nav_services: 'Servicios', nav_process: 'Proceso', nav_skills: 'Skills', nav_faq: 'FAQ', nav_contact: 'Contacto',
      hero_badge: 'San Francisco de Macorís, RD',
      hero_title: 'Diseño web con<br><em>intención</em> &amp; <em>profundidad.</em>',
      hero_bio: 'Diseño y desarrollo sitios web con identidad propia. Del concepto al código, pensados para destacar en cualquier pantalla.',
      hero_cta: 'Explorar obras', hero_cta_2: 'Iniciar proyecto →',
      proj_label: 'Selección de obras', proj_title: 'Proyectos <em>destacados</em>', swipe_hint: 'Desliza para explorar →',
      p3_desc: 'Una experiencia digital para una cafetería artesanal: catálogo filtrable de 22 productos, carrito interactivo y factura instantánea en PDF. ¿Tu negocio también necesita un catálogo o menú que venda por ti?',
      p2_desc: 'Una web pensada para transmitir calma desde el primer segundo. Estructura limpia, respuestas rápidas y agendamiento de citas sin fricciones.',
      p1_desc: 'Mi propio espacio de experimentación: arquitectura orgánica en arcos, transiciones de color por sección, movimiento al scroll e identidad bilingüe ES/EN.',
      view_proj: 'Ver proyecto ↗', back_top: 'Volver arriba ↑', case_btn: 'Historia',
      man_eyebrow: 'Criterio .LY', man_text: 'Código limpio. <em>Criterio visual.</em><br>Cero plantillas genéricas.',
      srv_eyebrow: 'Freelance', srv_title: '¿Qué puedo hacer por tu <em>negocio</em>?',
      srv1_title: 'Landing Page', srv1_desc: 'Una página clara y directa para presentar tus servicios, responder dudas y llevar clientes a tu WhatsApp.',
      srv2_title: 'Sitio Web / Catálogo', srv2_desc: 'Menús filtrables, galerías o páginas administrables en WordPress para mostrar lo que vendes con orden y estilo.',
      srv3_title: 'Rediseño & Glow Up', srv3_desc: 'Si tu web actual se desordena en celular o luce anticuada, la reorganizo para que funcione bien y destaque.',
      srv_cta: 'Cotizar idea ↗',
      why_eyebrow: 'Enfoque .LY', why_title: 'Por qué trabajar <em>conmigo</em>',
      why1_t: 'Estética con propósito', why1_d: 'No solo busco que se vea bonito: cada color, espacio y botón guía al visitante hacia una acción real.',
      why2_t: 'Bilingüe ES / EN', why2_d: 'Puedo crear tu sitio en español, en inglés o en ambos idiomas con naturalidad y buena redacción.',
      why3_t: 'Hecho para tu celular', why3_d: 'Diseño pensado primero para el tamaño donde realmente te encuentran tus clientes, rápido y sin enredos.',
      proc_label: 'Cómo trabajo', proc_title: 'Un proceso con <em>ritmo</em>',
      pr1_t: 'Descubrir', pr1_d: 'Entender tu negocio, tus metas y qué necesita sentir tu cliente al entrar.',
      pr2_t: 'Estructurar', pr2_d: 'Definir secciones claras, narrativa (storytelling) y orden visual.',
      pr3_t: 'Diseñar', pr3_d: 'Combinar tipografía, color y espacio con calidez y sofisticación.',
      pr4_t: 'Desarrollar', pr4_d: 'Código limpio, rápido y adaptable a compu, tablet y celular.',
      tools_label: 'Herramientas & skills', skills_hint: 'Toca cualquiera para ver qué aporta a tu página.',
      edu_label: 'Respaldo & base',
      b1_t: 'Desarrollo de Aplicaciones Informáticas', b1_d: 'Base en programación web, multimedia y gestión de bases de datos (SQL).',
      b2_t: 'Estrategia de Marketing', b2_d: 'Criterio comercial para alinear cada sección de tu web con los objetivos reales de tu marca.',
      b3_t: 'Capacitaciones en Propiedad Intelectual (ONDA)', b3_d: 'Conocimiento sobre el buen uso de marcas, licencias y activos digitales.',
      faq_eyebrow: 'Dudas comunes', faq_title: 'Preguntas <em>frecuentes</em>',
      faq1_q: '¿Cuánto tarda tener mi página lista?', faq1_a: 'Una Landing Page suele tomar entre 5 y 10 días una vez tenemos los textos y fotos. Un sitio web o catálogo más amplio toma entre 2 y 3 semanas según el alcance.',
      faq2_q: '¿Necesito tener las fotos y textos antes de empezar?', faq2_a: 'Ayuda mucho si ya tienes material de tu marca, pero si te falta orden o redacción, te guío para estructurar los mensajes y elegir visuales que encajen con tu estilo.',
      faq3_q: '¿La página se podrá ver bien en celular y tablet?', faq3_a: 'Sí. Todos los sitios se prueban en computadora, tablet y celular para asegurar que los botones, textos y menús funcionen cómodamente.',
      faq4_q: '¿Cómo iniciamos un proyecto?', faq4_a: 'Escríbeme por WhatsApp o correo contándome brevemente qué haces y qué necesitas. A partir de ahí definimos propuesta, tiempos y arrancamos.',
      resp_label: 'Adaptabilidad', resp_title: 'Una sola web,<br><em>todas tus pantallas.</em>',
      resp_desc: 'La mayoría de tus clientes entran desde el celular. Cada sección se reorganiza sola para mantener lectura cómoda, botones claros y estética intacta en cualquier formato.',
      rf_1: 'Diseño Mobile-First', rf_2: 'Navegación fluida', rf_3: 'Carga rápida y ligera',
      foot_eyebrow: '¿Listo para empezar?', foot_title: 'Creemos algo<br><em>inolvidable.</em>',
      foot_copy: 'Disponible para proyectos freelance, landing pages y colaboraciones con marcas y estudios.'
    },
    en: {
      nav_work: 'Work', nav_services: 'Services', nav_process: 'Process', nav_skills: 'Skills', nav_faq: 'FAQ', nav_contact: 'Contact',
      hero_badge: 'San Francisco de Macorís, DR',
      hero_title: 'Web design with<br><em>intent</em> &amp; <em>depth.</em>',
      hero_bio: 'I design and build websites with their own identity. From concept to code, crafted to stand out on every screen.',
      hero_cta: 'Explore work', hero_cta_2: 'Start a project →',
      proj_label: 'Selected work', proj_title: 'Featured <em>projects</em>', swipe_hint: 'Swipe to explore →',
      p3_desc: 'A digital experience for an artisan café: filterable 22-item catalog, interactive cart, and instant PDF invoice. Does your business need a digital catalog or menu that sells for you?',
      p2_desc: 'A website crafted to feel calm from the first second. Clean structure, quick answers, and effortless booking.',
      p1_desc: 'My own space to experiment: organic arch layouts, section-based color transitions, scroll motion, and bilingual ES/EN identity.',
      view_proj: 'View project ↗', back_top: 'Back to top ↑', case_btn: 'Story',
      man_eyebrow: '.LY Craft', man_text: 'Clean code. <em>Visual eye.</em><br>Zero generic templates.',
      srv_eyebrow: 'Freelance', srv_title: 'What can I build for your <em>business</em>?',
      srv1_title: 'Landing Page', srv1_desc: 'A clear, focused page to showcase your services, answer FAQs, and send leads straight to WhatsApp.',
      srv2_title: 'Website / Catalog', srv2_desc: 'Filterable menus, galleries, or WordPress-managed sites that display what you sell cleanly.',
      srv3_title: 'Redesign & Glow Up', srv3_desc: 'If your current site breaks on mobile or feels dated, I reorganize it so it runs smoothly and stands out.',
      srv_cta: 'Get a quote ↗',
      why_eyebrow: '.LY Approach', why_title: 'Why work <em>with me</em>',
      why1_t: 'Purposeful aesthetics', why1_d: 'It is not just about looking good: every color, space, and button guides visitors toward real action.',
      why2_t: 'Bilingual ES / EN', why2_d: 'I can build your site in Spanish, English, or both languages naturally and clearly.',
      why3_t: 'Built for mobile first', why3_d: 'Designed for the screen size where your clients actually find you—fast and effortless.',
      proc_label: 'How I work', proc_title: 'A process with <em>rhythm</em>',
      pr1_t: 'Discover', pr1_d: 'Understanding your business, goals, and how visitors should feel.',
      pr2_t: 'Structure', pr2_d: 'Defining clear sections, storytelling, and visual order.',
      pr3_t: 'Design', pr3_d: 'Pairing typography, color, and space with warmth and craft.',
      pr4_t: 'Develop', pr4_d: 'Clean, fast, responsive code for desktop, tablet, and mobile.',
      tools_label: 'Tools & skills', skills_hint: 'Tap any skill to see what it brings to your site.',
      edu_label: 'Foundation',
      b1_t: 'Software Application Development', b1_d: 'Foundation in web programming, multimedia, and database management (SQL).',
      b2_t: 'Marketing Strategy', b2_d: 'Commercial mindset to align every web section with your brand goals.',
      b3_t: 'Intellectual Property Training (ONDA)', b3_d: 'Practical knowledge on the proper use of brands, licenses, and digital assets.',
      faq_eyebrow: 'Common questions', faq_title: 'Frequently asked <em>questions</em>',
      faq1_q: 'How long does it take to launch my site?', faq1_a: 'A Landing Page typically takes 5 to 10 days once copy and photos are ready. Larger sites or catalogs take 2 to 3 weeks depending on scope.',
      faq2_q: 'Do I need photos and text before we start?', faq2_a: 'Having brand assets helps, but if you need structure or copywriting, I help organize the messaging and pick visuals that fit your style.',
      faq3_q: 'Will it look good on phone and tablet?', faq3_a: 'Yes. Every website is tested across desktop, tablet, and mobile so buttons, text, and menus feel effortless.',
      faq4_q: 'How do we start a project?', faq4_a: 'Send me a quick WhatsApp or email sharing what you do and what you need. From there we align on scope, timeline, and kick off.',
      resp_label: 'Adaptability', resp_title: 'One website,<br><em>every screen.</em>',
      resp_desc: 'Most visitors browse from their phones. Every section rearranges itself for comfortable reading, clear actions, and sharp aesthetics on any format.',
      rf_1: 'Mobile-First design', rf_2: 'Fluid navigation', rf_3: 'Fast & lightweight',
      foot_eyebrow: 'Ready to start?', foot_title: "Let's create something<br><em>unforgettable.</em>",
      foot_copy: 'Available for freelance projects, landing pages, and brand or studio collaborations.'
    }
  };

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      lang = lang === 'es' ? 'en' : 'es';
      document.documentElement.lang = lang;
      langToggle.querySelectorAll('span').forEach(s => s.classList.toggle('active', s.dataset.lang === lang));
      const d = i18n[lang];
      document.querySelectorAll('[data-i18n]').forEach(el => { if (d[el.dataset.i18n]) el.textContent = d[el.dataset.i18n]; });
      document.querySelectorAll('[data-i18n-html]').forEach(el => { if (d[el.dataset.i18nHtml]) el.innerHTML = d[el.dataset.i18nHtml]; });
      if (respCaption) respCaption.textContent = captions[lang][currentMode];
    });
  }

  // Copiar correo
  const copyEmail = document.getElementById('copyEmail');
  if (copyEmail) {
    copyEmail.addEventListener('click', async () => {
      const email = copyEmail.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        const orig = copyEmail.textContent;
        copyEmail.textContent = lang === 'es' ? '✦ ¡Correo copiado!' : '✦ Email copied!';
        setTimeout(() => copyEmail.textContent = orig, 1800);
      } catch { window.location.href = `mailto:${email}`; }
    });
  }

  // Descripciones reales para cada skill
  const skillDescriptions = {
    es: {
      'HTML5': { desc: 'La arquitectura invisible. Ordena cada sección para que tanto las personas como los buscadores entiendan tu web a la primera.', extra: 'ESTRUCTURA & SEO' },
      'CSS3': { desc: 'Donde vive tu identidad visual. Color, tipografía, espaciado y la magia de que todo se acomode perfecto en compu, tablet o cel.', extra: 'ESTILO & RESPONSIVE' },
      'JavaScript': { desc: 'El movimiento y la lógica. Hace que los menús, filtros, carritos y transiciones respondan al instante sin recargar la página.', extra: 'INTERACTIVIDAD REAL' },
      'React': { desc: 'Interfaces rápidas y modulares para proyectos que necesitan crecer sin perder fluidez.', extra: 'COMPONENTES DINÁMICOS' },
      'WordPress': { desc: 'Control total para ti. Sitios visualmente cuidados que puedes editar y actualizar cuando quieras sin tocar código.', extra: 'AUTOGESTIÓN' },
      'UX/UI': { desc: 'Que se vea bien, pero sobre todo que se sienta fácil. Flujos claros para que nadie se pierda en tu página.', extra: 'EXPERIENCIA DE USUARIO' },
      'Storytelling': { desc: 'No es solo llenar espacios con texto: es guiar al visitante con un mensaje que conecte y dé confianza.', extra: 'NARRATIVA DE MARCA' },
      'Diseño': { desc: 'Jerarquía, contraste y criterio editorial para que tu marca respire personalidad propia.', extra: 'DIRECCIÓN VISUAL' },
      'SQL': { desc: 'Estructura y control de datos. Consultas y organización de bases de datos para guardar registros, clientes o catálogos con seguridad.', extra: 'BASES DE DATOS' },
      'Inglés C2': { desc: 'Fluidez bilingüe real para proyectos en inglés, traducciones y comunicación directa con equipos globales.', extra: 'COMUNICACIÓN GLOBAL' }
    },
    en: {
      'HTML5': { desc: 'The invisible architecture. Organizes every section so both people and search engines understand your site right away.', extra: 'STRUCTURE & SEO' },
      'CSS3': { desc: 'Where your visual identity lives. Color, typography, spacing, and layouts that adapt smoothly across desktop, tablet, and mobile.', extra: 'STYLE & RESPONSIVE' },
      'JavaScript': { desc: 'Motion and logic. Makes menus, filters, carts, and transitions respond instantly without reloading the page.', extra: 'LIVE INTERACTIVITY' },
      'React': { desc: 'Fast, modular interfaces built for projects that need to grow without losing fluidity.', extra: 'DYNAMIC COMPONENTS' },
      'WordPress': { desc: 'Full control for you. Visually polished websites you can edit and update anytime without touching code.', extra: 'EASY MANAGEMENT' },
      'UX/UI': { desc: 'Good looks mean little if it feels confusing. Clear flows so nobody gets lost on your page.', extra: 'USER EXPERIENCE' },
      'Storytelling': { desc: 'Not just filling space with words: guiding visitors with a message that connects and builds trust.', extra: 'BRAND NARRATIVE' },
      'Diseño': { desc: 'Hierarchy, contrast, and editorial taste so your brand carries its own unmistakable personality.', extra: 'VISUAL DIRECTION' },
      'SQL': { desc: 'Data structure and control. Queries and relational database organization to store records, clients, or catalogs reliably.', extra: 'DATABASES' },
      'Inglés C2': { desc: 'Full bilingual fluency for English websites, translations, and direct communication with global teams.', extra: 'GLOBAL COMMUNICATION' }
    }
  };

  // Modal unificado
  const modal = document.getElementById('infoModal');
  const openModal = (eyebrow, title, body, extra) => {
    document.getElementById('modalEyebrow').textContent = eyebrow;
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').textContent = body;
    document.getElementById('modalExtra').textContent = extra || '';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  };
  const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); };

  const cases = {
    cheryl: { title: 'Cheryl Café', body: 'Pedido digital fluido para 22 productos sin saturar la pantalla móvil: menú filtrable, carrito lateral, cálculo de ITBIS (18%), ID aleatorio y factura PDF.', extra: 'HTML5 • CSS3 • JAVASCRIPT • PDF' },
    aurora: { title: 'Clínica Dental Aurora', body: 'Landing odontológica diseñada para transmitir calma y facilitar citas desde cualquier dispositivo con carrusel, contadores y preguntas frecuentes.', extra: 'UI/UX • RESPONSIVE • JAVASCRIPT' },
    portfolio: { title: '.LY Studio', body: 'Arcos orgánicos, granadas interactivas por sección, cambio de color fluido al bajar y subir, carrusel móvil y dos secciones extra.', extra: 'BOHO EDITORIAL • SCROLL FX • ES/EN' }
  };

  document.querySelectorAll('.case-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const c = cases[btn.dataset.case];
      if (c) openModal(lang === 'es' ? 'HISTORIA DEL PROYECTO' : 'PROJECT STORY', c.title, c.body, c.extra);
    });
  });

  document.querySelectorAll('.skill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.skill;
      const info = skillDescriptions[lang][key];
      if (info) openModal(lang === 'es' ? 'HERRAMIENTA / SKILL' : 'TOOL / SKILL', key, info.desc, info.extra);
    });
  });

  document.getElementById('closeModal').addEventListener('click', closeModal);
  document.getElementById('modalDone').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
});