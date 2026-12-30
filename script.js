document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const yearEl = document.getElementById('year');
  const progressBar = document.getElementById('scrollProgress');
  const floatSymbols = document.querySelectorAll('.float-symbol');
  const jsonCodeEl = document.getElementById('jsonCode');
  const cursorGlow = document.getElementById('cursorGlow');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Modo Café Nocturno (guarda preferencia en localStorage)
  function setTheme(dark) {
    document.body.classList.toggle('dark-mode', dark);
    if (themeIcon) themeIcon.textContent = dark ? '☀️' : '☕';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo Café Nocturno');
    }
    try { localStorage.setItem('emely_theme', dark ? 'dark' : 'light'); } catch {}
  }

  try {
    if (localStorage.getItem('emely_theme') === 'dark') setTheme(true);
  } catch {}

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      setTheme(!document.body.classList.contains('dark-mode'));
    });
  }

  // Resplandor ambiental siguiendo el cursor (solo escritorio)
  if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', e => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }, { passive: true });
  }

  // Scroll
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (header) header.classList.toggle('scrolled', scrollY > 24);

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      progressBar.style.width = `${pct}%`;
    }

    floatSymbols.forEach(sym => {
      const speed = parseFloat(sym.dataset.speed) || 0.15;
      sym.style.transform = `translateY(${scrollY * speed}px) rotate(${(scrollY * speed * 0.08).toFixed(2)}deg)`;
    });
  }, { passive: true });

  // Menú móvil
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Bloque JSON completo
  const jsonTemplates = {
    es: `{
  <span class="k">"nombre"</span>: <span class="s">"Emely Esther Alberto Castro"</span>,
  <span class="k">"rol"</span>: <span class="s">"Desarrolladora Web Frontend"</span>,
  <span class="k">"ubicacion"</span>: <span class="s">"SFM, Rep. Dominicana"</span>,
  <span class="k">"stack"</span>: [
    <span class="s">"HTML5"</span>, <span class="s">"CSS3"</span>, <span class="s">"JS"</span>,
    <span class="s">"React"</span>, <span class="s">"WordPress"</span>, <span class="s">"SQL"</span>, <span class="s">"Git"</span>
  ],
  <span class="k">"idiomas"</span>: {
    <span class="k">"es"</span>: <span class="s">"Nativo"</span>,
    <span class="k">"en"</span>: <span class="s">"C2 (Traductora, docente y tutora)"</span>
  },
  <span class="k">"disponible"</span>: <span class="b">true</span>
}`,
    en: `{
  <span class="k">"name"</span>: <span class="s">"Emely Esther Alberto Castro"</span>,
  <span class="k">"role"</span>: <span class="s">"Frontend Web Developer"</span>,
  <span class="k">"location"</span>: <span class="s">"SFM, Dominican Republic"</span>,
  <span class="k">"stack"</span>: [
    <span class="s">"HTML5"</span>, <span class="s">"CSS3"</span>, <span class="s">"JS"</span>,
    <span class="s">"React"</span>, <span class="s">"WordPress"</span>, <span class="s">"SQL"</span>, <span class="s">"Git"</span>
  ],
  <span class="k">"languages"</span>: {
    <span class="k">"es"</span>: <span class="s">"Native"</span>,
    <span class="k">"en"</span>: <span class="s">"C2 (Translator, teacher &amp; tutor)"</span>
  },
  <span class="k">"available"</span>: <span class="b">true</span>
}`
  };

  // Traducciones completas
  const translations = {
    es: {
      nav_services: 'Servicios',
      nav_about: 'Enfoque',
      nav_cv: 'Resumen',
      nav_projects: 'Proyectos',
      nav_contact: 'Contacto',
      hero_badge: 'San Francisco de Macorís, RD',
      hero_title: 'Código limpio con alma <span class="italic-accent">creativa</span>.',
      hero_cta_projects: 'Ver proyectos',
      hero_cta_contact: 'Hablemos',
      json_file: 'perfil.json',
      resp_eyebrow: 'Pruébalo en vivo',
      resp_title: 'Una sola web, <span class="italic-accent">todas</span> tus pantallas.',
      resp_desc: 'Toca cada opción o ábrelo desde tu compu, tablet o celular: todo se reorganiza solo para que se lea cómodo donde sea.',
      resp_laptop: 'En tu compu',
      resp_tablet: 'En tablet',
      resp_phone: 'Y en el cel',
      resp_hint_desktop: 'Vista panorámica • 3 columnas',
      resp_hint_tablet: 'Vista intermedia • 2 columnas',
      resp_hint_mobile: 'Vista móvil • 1 columna cómoda',
      srv_eyebrow: 'Freelance',
      srv_title: '¿Qué puedo hacer por tu negocio?',
      srv1_tag: 'Rápido & directo',
      srv1_title: 'Landing Page',
      srv1_desc: 'Una página clara y moderna para presentar tus servicios, responder dudas frecuentes y llevar clientes directo a tu WhatsApp.',
      srv2_tag: 'Escalable',
      srv2_title: 'Sitio Web / Catálogo',
      srv2_desc: 'Menús filtrables, galerías o páginas administrables en WordPress para que tu negocio muestre lo que vende de forma ordenada.',
      srv3_tag: 'Mejoras',
      srv3_title: 'Soporte & Rediseño',
      srv3_desc: 'Si tu web se ve mal en el celular, carga lento o luce anticuada, la reorganizo para que funcione bien y se vea profesional.',
      srv_cta: 'Cotizar idea →',
      about_title: 'Enfoque',
      b1_title: 'Desarrollo Web',
      b1_desc: 'Sitios responsivos en HTML, CSS, JS, React o WordPress, con control de versiones en Git y bases de datos SQL.',
      b2_title: 'Inglés C2',
      b2_desc: 'Fluidez total como traductora, docente y tutora. Ideal para entornos bilingües y documentación técnica.',
      b3_title: 'Marketing',
      b3_desc: 'Enfoque comercial para que cada sección comunique bien la identidad y los objetivos de la marca.',
      b4_title: 'Criterio Visual',
      b4_desc: 'Buen ojo para la tipografía, el espacio y el orden visual. Sigo aprendiendo cada día para que todo se vea limpio en cualquier pantalla.',
      b5_title: 'Ética Digital',
      b5_desc: 'Base en Propiedad Intelectual (ONDA) para usar licencias, imágenes y recursos respetando la normativa.',
      b6_title: 'Soporte & Orden',
      b6_desc: 'Apoyo con herramientas digitales, resolución de problemas de software y organización clara de archivos y procesos.',
      cv_title: 'Resumen',
      tab_edu: 'Formación',
      tab_skills: 'Habilidades',
      edu1_time: '3 años',
      edu1_title: 'Técnico en Programación',
      edu1_place: 'Desarrollo de Aplicaciones Informáticas',
      edu1_desc: 'Web, multimedia y bases de datos (SQL).',
      edu2_title: 'Técnico en Marketing',
      edu2_place: 'Estrategia Comercial',
      edu2_desc: 'Posicionamiento y comunicación de marca.',
      edu3_title: 'Propiedad Intelectual',
      edu3_place: 'Derechos de Autor',
      edu3_desc: 'Manejo legal de marcas, licencias y contenido.',
      skills_hint: 'Haz clic en cualquier habilidad para ver qué hace.',
      sg1_title: 'Frontend & Web',
      sg2_title: 'Datos & Herramientas',
      sg3_title: 'Comunicación & Creatividad',
      sk_storytelling: 'Storytelling',
      sk_creativity: 'Creatividad',
      sk_design: 'Diseño',
      sk_uxui: 'UX/UI',
      sk_marketing: 'Marketing Digital',
      sk_writing: 'Redacción Institucional',
      sk_ip: 'Derechos de Autor',
      sk_english: 'Inglés C2',
      sk_detail: 'Atención al detalle',
      projects_title: 'Proyectos seleccionados',
      p1_title: 'Portafolio & CV Interactivo',
      p1_desc: 'Este mismo sitio: diseño editorial Mobile-First sin librerías pesadas, selector bilingüe ES/EN, paralaje, efecto typewriter y CV interactivo.',
      p2_meta: 'Landing Clínica • UI/UX',
      p2_desc: 'Sitio web ficticio para una clínica odontológica, con carrusel interactivo, contadores animados, acordeón de preguntas frecuentes, detalles con paralaje y formulario de citas.',
      p3_meta: 'JavaScript • E-commerce Demo',
      p3_desc: 'Web interactiva para cafetería artesanal ficticia con menú filtrable de 22 productos, carrito lateral, ID de cliente aleatorio, animación de celebración y factura descargable en PDF.',
      project_link: 'Ver detalle →',
      project_link_self: 'Explorar esta página →',
      case_btn: '¿Cómo lo hice?',
      case_eyebrow: 'Caso de estudio',
      case_challenge_label: 'El reto',
      case_solution_label: 'Qué resolví',
      case_stack_label: 'Qué usé',
      contact_title: '¿Trabajamos juntos?',
      contact_desc: 'Abierta a nuevos proyectos, colaboraciones y oportunidades en agencias.',
      copy_email: 'Copiar correo: Emely.e.alberto@gmail.com',
      footer_built: 'HTML, CSS & JS',
      modal_use_label: 'Uso en proyectos:',
      modal_done: 'Entendido'
    },
    en: {
      nav_services: 'Services',
      nav_about: 'Focus',
      nav_cv: 'Summary',
      nav_projects: 'Projects',
      nav_contact: 'Contact',
      hero_badge: 'San Francisco de Macorís, DR',
      hero_title: 'Clean code with a <span class="italic-accent">creative</span> soul.',
      hero_cta_projects: 'View projects',
      hero_cta_contact: "Let's talk",
      json_file: 'profile.json',
      resp_eyebrow: 'Try it live',
      resp_title: 'One website, <span class="italic-accent">every</span> screen.',
      resp_desc: 'Tap each option or open it on desktop, tablet, or mobile—everything rearranges itself so it reads comfortably anywhere.',
      resp_laptop: 'On desktop',
      resp_tablet: 'On tablet',
      resp_phone: 'And on mobile',
      resp_hint_desktop: 'Widescreen view • 3 columns',
      resp_hint_tablet: 'Tablet view • 2 columns',
      resp_hint_mobile: 'Mobile view • 1 clean column',
      srv_eyebrow: 'Freelance',
      srv_title: 'What can I build for your business?',
      srv1_tag: 'Fast & direct',
      srv1_title: 'Landing Page',
      srv1_desc: 'A clean, modern page to showcase your services, answer FAQs, and send leads straight to your WhatsApp.',
      srv2_tag: 'Scalable',
      srv2_title: 'Website / Catalog',
      srv2_desc: 'Filterable menus, galleries, or WordPress-managed sites so customers can browse what you sell easily.',
      srv3_tag: 'Upgrades',
      srv3_title: 'Support & Redesign',
      srv3_desc: 'If your site breaks on mobile, loads slowly, or feels outdated, I reorganize it so it runs smoothly and looks sharp.',
      srv_cta: 'Ask for a quote →',
      about_title: 'Focus',
      b1_title: 'Web Dev',
      b1_desc: 'Responsive sites in HTML, CSS, JS, React, or WordPress, using Git version control and SQL databases.',
      b2_title: 'C2 English',
      b2_desc: 'Full fluency as a translator, teacher, and tutor. Ready for bilingual teams and technical docs.',
      b3_title: 'Marketing',
      b3_desc: 'Commercial mindset so every section communicates brand identity and goals clearly.',
      b4_title: 'Visual Craft',
      b4_desc: 'A good eye for typography, spacing, and visual order—still learning every day to keep layouts clean on any screen.',
      b5_title: 'Digital Ethics',
      b5_desc: 'Trained in Intellectual Property (ONDA) to handle licenses, images, and brand assets legally.',
      b6_title: 'Support & Order',
      b6_desc: 'Help with digital tools, basic software troubleshooting, and keeping files and workflows clearly organized.',
      cv_title: 'Summary',
      tab_edu: 'Education',
      tab_skills: 'Skills',
      edu1_time: '3 years',
      edu1_title: 'Programming Technician',
      edu1_place: 'Software Application Development',
      edu1_desc: 'Web, multimedia, and databases (SQL).',
      edu2_title: 'Marketing Technician',
      edu2_place: 'Commercial Strategy',
      edu2_desc: 'Brand positioning and communication.',
      edu3_title: 'Intellectual Property',
      edu3_place: 'Copyright Law',
      edu3_desc: 'Legal handling of brands, licenses, and content.',
      skills_hint: 'Click any skill to see what it does.',
      sg1_title: 'Frontend & Web',
      sg2_title: 'Data & Tools',
      sg3_title: 'Communication & Creativity',
      sk_storytelling: 'Storytelling',
      sk_creativity: 'Creativity',
      sk_design: 'Design',
      sk_uxui: 'UX/UI',
      sk_marketing: 'Digital Marketing',
      sk_writing: 'Institutional Writing',
      sk_ip: 'Copyright Law',
      sk_english: 'C2 English',
      sk_detail: 'Attention to detail',
      projects_title: 'Selected projects',
      p1_title: 'Interactive Portfolio & CV',
      p1_desc: 'This very site: editorial Mobile-First design without heavy libraries, live ES/EN language switcher, parallax effects, typewriter, and interactive resume.',
      p2_meta: 'Clinic Landing Page • UI/UX',
      p2_desc: 'Fictional dental clinic website featuring an interactive carousel, animated counters, FAQ accordion, parallax accents, and an appointment booking form.',
      p3_meta: 'JavaScript • E-commerce Demo',
      p3_desc: 'Interactive website for a fictional artisan café with a filterable 22-item menu, slide-out cart drawer, random client ID, celebration animation, and PDF invoice download.',
      project_link: 'View project →',
      project_link_self: 'Explore this page →',
      case_btn: 'How I built it',
      case_eyebrow: 'Case study',
      case_challenge_label: 'The challenge',
      case_solution_label: 'What I solved',
      case_stack_label: 'Tech used',
      contact_title: "Let's work together",
      contact_desc: 'Open to new projects, collaborations, and agency opportunities.',
      copy_email: 'Copy email: Emely.e.alberto@gmail.com',
      footer_built: 'HTML, CSS & JS',
      modal_use_label: 'Project use:',
      modal_done: 'Got it'
    }
  };

  // Casos de Estudio cortos
  const caseStudies = {
    es: {
      portfolio: {
        title: 'Portafolio & CV Interactivo',
        challenge: 'Mostrar mi perfil técnico, bilingüe y creativo sin que se sienta como una plantilla genérica ni obligar al usuario a leer bloques largos en el celular.',
        solution: 'Implementé un selector ES/EN en vivo, un marco responsive interactivo, carrusel móvil para el perfil, pestañas limpias y modo Café Nocturno guardado en localStorage.',
        stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Git & Vercel']
      },
      aurora: {
        title: 'Clínica Dental Aurora',
        challenge: 'Diseñar una landing odontológica que transmita calma y confianza, y que permita consultar dudas y agendar una cita rápido desde cualquier pantalla.',
        solution: 'Organicé la página con carrusel interactivo, contadores animados, acordeón de preguntas frecuentes y un formulario de citas claro y responsivo.',
        stack: ['HTML5', 'CSS3 Responsive', 'JavaScript', 'UI/UX']
      },
      cheryl: {
        title: 'Cheryl Café',
        challenge: 'Crear una experiencia de pedido digital fluida para una cafetería artesanal ficticia con muchos productos, sin perder orden en móvil.',
        solution: 'Desarrollé un menú filtrable de 22 ítems, buscador en vivo, carrito lateral con cálculo de ITBIS (18%), ID de cliente aleatorio y factura descargable en PDF.',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'Print-to-PDF']
      }
    },
    en: {
      portfolio: {
        title: 'Interactive Portfolio & CV',
        challenge: 'Showcasing my technical, bilingual, and creative profile without feeling like a generic template or forcing long scrolling on mobile.',
        solution: 'Built a live ES/EN switcher, an interactive morphing responsive preview, mobile carousel for profile cards, clean tabs, and persistent Dark Café mode.',
        stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Git & Vercel']
      },
      aurora: {
        title: 'Clínica Dental Aurora',
        challenge: 'Designing a dental clinic landing page that feels calm and trustworthy while making FAQs and booking easy on any screen.',
        solution: 'Structured the site with an interactive carousel, animated counters, FAQ accordion, and a clean responsive booking form.',
        stack: ['HTML5', 'CSS3 Responsive', 'JavaScript', 'UI/UX']
      },
      cheryl: {
        title: 'Cheryl Café',
        challenge: 'Building a smooth digital ordering flow for a fictional artisan café with 22 products without cluttering mobile screens.',
        solution: 'Created a filterable 22-item menu, live search bar, slide-out cart with 18% tax calculation, random client ID generator, and PDF invoice download.',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'Print-to-PDF']
      }
    }
  };

  const skillInfo = {
    es: {
      'HTML5': { category: 'Frontend & Web', desc: 'Estructura semántica de la página: títulos, textos, imágenes y enlaces.', use: 'Ordenar el contenido para usuarios y buscadores.' },
      'CSS3 / Responsive': { category: 'Frontend & Web', desc: 'Estilo, color, tipografía y adaptación automática a cada pantalla.', use: 'Que el sitio se vea nítido en celular, tablet y PC.' },
      'JavaScript (ES6+)': { category: 'Frontend & Web', desc: 'Lenguaje que aporta interactividad y lógica sin recargar la página.', use: 'Menús, filtros, carruseles y validaciones.' },
      'React': { category: 'Frontend & Web', desc: 'Librería de JS para construir interfaces con componentes reutilizables.', use: 'Aplicaciones web rápidas y dinámicas.' },
      'WordPress': { category: 'Frontend & Web', desc: 'Gestor de contenidos más usado para sitios web y blogs.', use: 'Webs fáciles de editar por el cliente sin código.' },
      'SQL': { category: 'Datos & Herramientas', desc: 'Lenguaje para consultar y administrar bases de datos.', use: 'Guardar y buscar clientes, citas o productos.' },
      'Git': { category: 'Datos & Herramientas', desc: 'Control de versiones que guarda el historial de cambios del código.', use: 'Trabajar con seguridad y colaborar en equipo.' },
      'GitHub': { category: 'Datos & Herramientas', desc: 'Plataforma en la nube para alojar y compartir proyectos con Git.', use: 'Respaldo, revisión de código y despliegues.' },
      'VS Code': { category: 'Datos & Herramientas', desc: 'Editor de código rápido y extensible.', use: 'Escribir y depurar proyectos con orden.' },
      'DevTools': { category: 'Datos & Herramientas', desc: 'Herramientas del navegador para inspeccionar código y diseño.', use: 'Corregir fallos visuales y probar tamaños móviles.' },
      'Storytelling': { category: 'Comunicación & Creatividad', desc: 'Capacidad de contar una historia clara y cercana para conectar con las personas.', use: 'Textos web y secciones que guían al visitante con sentido.' },
      'Creatividad': { category: 'Comunicación & Creatividad', desc: 'Búsqueda de ideas frescas y soluciones visuales distintas para cada marca.', use: 'Detalles interactivos como el modo Café Nocturno y el marco responsive.' },
      'Diseño': { category: 'Comunicación & Creatividad', desc: 'Manejo de color, tipografía, espaciado y jerarquía visual.', use: 'Lograr páginas limpias, coherentes y agradables a la vista.' },
      'UX/UI': { category: 'Comunicación & Creatividad', desc: 'Diseño de la experiencia e interfaz para que navegar sea fácil e intuitivo.', use: 'Botones claros, flujos simples y lectura cómoda en móvil.' },
      'Marketing Digital': { category: 'Comunicación & Creatividad', desc: 'Estrategias para posicionar una marca en internet.', use: 'Alinear cada sección web con la audiencia.' },
      'Redacción Institucional': { category: 'Comunicación & Creatividad', desc: 'Escritura clara y profesional en nombre de una organización.', use: 'Textos web, correos y comunicados confiables.' },
      'Derechos de Autor': { category: 'Comunicación & Creatividad', desc: 'Protección legal de obras, marcas y recursos digitales.', use: 'Usar licencias e imágenes sin riesgos legales.' },
      'Inglés C2': { category: 'Comunicación & Creatividad', desc: 'Dominio completo del idioma inglés.', use: 'Documentación oficial, traducción y equipos globales.' },
      'Atención al detalle': { category: 'Comunicación & Creatividad', desc: 'Revisión minuciosa de diseño, ortografía y funcionamiento.', use: 'Entregar sitios pulidos sin fallos visibles.' }
    },
    en: {
      'HTML5': { category: 'Frontend & Web', title: 'HTML5', desc: 'Semantic structure of a webpage: headings, text, images, and links.', use: 'Organizing content clearly for users and SEO.' },
      'CSS3 / Responsive': { category: 'Frontend & Web', title: 'CSS3 / Responsive', desc: 'Styling, color, typography, and layout adaptation across screens.', use: 'Sharp presentation on phone, tablet, and desktop.' },
      'JavaScript (ES6+)': { category: 'Frontend & Web', title: 'JavaScript (ES6+)', desc: 'Programming language adding interactivity without page reloads.', use: 'Menus, filters, carousels, and form validation.' },
      'React': { category: 'Frontend & Web', title: 'React', desc: 'JS library for building interfaces with reusable components.', use: 'Fast, dynamic web applications.' },
      'WordPress': { category: 'Frontend & Web', title: 'WordPress', desc: 'Most popular CMS for managing websites and blogs.', use: 'Sites clients can update without touching code.' },
      'SQL': { category: 'Data & Tools', title: 'SQL', desc: 'Standard language for managing relational databases.', use: 'Storing and querying clients, bookings, or products.' },
      'Git': { category: 'Data & Tools', title: 'Git', desc: 'Version control system tracking every code change.', use: 'Safe iteration and team collaboration.' },
      'GitHub': { category: 'Data & Tools', title: 'GitHub', desc: 'Cloud platform for hosting and sharing Git repositories.', use: 'Backups, code review, and deployments.' },
      'VS Code': { category: 'Data & Tools', title: 'VS Code', desc: 'Fast, extensible code editor.', use: 'Writing and debugging projects cleanly.' },
      'DevTools': { category: 'Data & Tools', title: 'DevTools', desc: 'Browser tools to inspect live code and layout.', use: 'Fixing visual bugs and testing mobile sizes.' },
      'Storytelling': { category: 'Communication & Creativity', title: 'Storytelling', desc: 'Crafting clear, relatable narratives that connect with visitors.', use: 'Structuring web copy so each section flows naturally.' },
      'Creatividad': { category: 'Communication & Creativity', title: 'Creativity', desc: 'Bringing fresh ideas and distinct visual touches to each project.', use: 'Interactive details like Dark Café mode and the morphing preview.' },
      'Diseño': { category: 'Communication & Creativity', title: 'Design', desc: 'Balancing color, typography, spacing, and visual hierarchy.', use: 'Clean, cohesive layouts that look intentional.' },
      'UX/UI': { category: 'Communication & Creativity', title: 'UX/UI', desc: 'Designing intuitive user experiences and clear interfaces.', use: 'Obvious buttons, simple flows, and easy mobile reading.' },
      'Marketing Digital': { category: 'Communication & Creativity', title: 'Digital Marketing', desc: 'Strategies to position a brand online.', use: 'Aligning each web section with the target audience.' },
      'Redacción Institucional': { category: 'Communication & Creativity', title: 'Institutional Writing', desc: 'Clear, professional copy on behalf of an organization.', use: 'Trustworthy web copy, emails, and statements.' },
      'Derechos de Autor': { category: 'Communication & Creativity', title: 'Copyright Law', desc: 'Legal protection for creative works, brands, and digital assets.', use: 'Using licenses and imagery without legal risk.' },
      'Inglés C2': { category: 'Communication & Creativity', title: 'C2 English', desc: 'Full mastery of the English language.', use: 'Official docs, translation, and global teams.' },
      'Atención al detalle': { category: 'Communication & Creativity', title: 'Attention to detail', desc: 'Careful review of layout, spelling, and functionality.', use: 'Delivering polished sites with no rough edges.' }
    }
  };

  let currentLang = 'es';
  let currentMode = 'desktop';
  const langToggle = document.getElementById('langToggle');
  const langSpans = langToggle ? langToggle.querySelectorAll('span[data-lang]') : [];
  const morphFrame = document.getElementById('morphFrame');
  const respHint = document.getElementById('respHint');
  const switchBtns = document.querySelectorAll('.switch-btn');

  function updateRespHint() {
    if (!respHint) return;
    const key = `resp_hint_${currentMode}`;
    respHint.textContent = translations[currentLang][key] || '';
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];
    if (!dict) return;

    document.documentElement.lang = lang;
    if (jsonCodeEl) jsonCodeEl.innerHTML = jsonTemplates[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (dict[key]) el.innerHTML = dict[key];
    });
    langSpans.forEach(s => s.classList.toggle('active', s.dataset.lang === lang));
    updateRespHint();
  }

  applyLanguage('es');

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'es' ? 'en' : 'es');
    });
  }

  // Selector interactivo de dispositivo
  if (morphFrame && switchBtns.length) {
    switchBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        currentMode = btn.dataset.mode;
        switchBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        morphFrame.classList.remove('mode-desktop', 'mode-tablet', 'mode-mobile');
        morphFrame.classList.add(`mode-${currentMode}`);
        updateRespHint();
      });
    });
  }

  // Carrusel móvil para los 6 boxes de Perfil
  const carousel = document.getElementById('profileCarousel');
  const dotsWrap = document.getElementById('carouselDots');
  const prevBtn = document.getElementById('prevCard');
  const nextBtn = document.getElementById('nextCard');

  if (carousel && dotsWrap) {
    const cards = Array.from(carousel.querySelectorAll('.bento-card'));
    cards.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot${idx === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Ir a tarjeta ${idx + 1}`);
      dot.addEventListener('click', () => {
        cards[idx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
      dotsWrap.appendChild(dot);
    });

    const dots = Array.from(dotsWrap.querySelectorAll('.carousel-dot'));

    const updateActiveDot = () => {
      const center = carousel.scrollLeft + carousel.offsetWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;
      cards.forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(center - cardCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      dots.forEach((d, i) => d.classList.toggle('active', i === closestIdx));
    };

    carousel.addEventListener('scroll', updateActiveDot, { passive: true });
    if (prevBtn) prevBtn.addEventListener('click', () => carousel.scrollBy({ left: -carousel.offsetWidth * 0.85, behavior: 'smooth' }));
    if (nextBtn) nextBtn.addEventListener('click', () => carousel.scrollBy({ left: carousel.offsetWidth * 0.85, behavior: 'smooth' }));
  }

  // Typewriter
  const typeEl = document.getElementById('typewriter');
  if (typeEl) {
    const rolesByLang = {
      es: ['Desarrolladora Web', 'Frontend & React', 'WordPress & SQL', 'Inglés C2'],
      en: ['Web Developer', 'Frontend & React', 'WordPress & SQL', 'C2 English']
    };
    let roleIdx = 0, charIdx = 0, deleting = false;

    function tickType() {
      const list = rolesByLang[currentLang];
      const current = list[roleIdx % list.length];
      typeEl.textContent = current.slice(0, charIdx);

      if (!deleting && charIdx < current.length) {
        charIdx++;
        setTimeout(tickType, 75);
      } else if (!deleting && charIdx === current.length) {
        deleting = true;
        setTimeout(tickType, 1400);
      } else if (deleting && charIdx > 0) {
        charIdx--;
        setTimeout(tickType, 40);
      } else {
        deleting = false;
        roleIdx = (roleIdx + 1) % list.length;
        setTimeout(tickType, 250);
      }
    }
    tickType();
  }

  // Pestañas del Resumen
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      tabButtons.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(targetId);
      if (panel) panel.classList.add('active');
    });
  });

  // Tilt 3D suave y botones magnéticos (solo escritorio)
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });

    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  // Copiar correo
  const copyBtn = document.getElementById('copyEmail');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = currentLang === 'es' ? '¡Correo copiado!' : 'Email copied!';
        setTimeout(() => { copyBtn.textContent = translations[currentLang].copy_email; }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Modal de Habilidades
  const skillModal = document.getElementById('skillModal');
  const skillModalCategory = document.getElementById('skillModalCategory');
  const skillModalTitle = document.getElementById('skillModalTitle');
  const skillModalDesc = document.getElementById('skillModalDesc');
  const skillModalUse = document.getElementById('skillModalUse');

  function closeSkillModal() {
    if (!skillModal) return;
    skillModal.classList.remove('open');
    skillModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.skill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.skill;
      const info = skillInfo[currentLang][key];
      if (!info || !skillModal) return;
      skillModalCategory.textContent = info.category;
      skillModalTitle.textContent = info.title || key;
      skillModalDesc.textContent = info.desc;
      skillModalUse.textContent = info.use;
      skillModal.classList.add('open');
      skillModal.setAttribute('aria-hidden', 'false');
    });
  });

  if (document.getElementById('closeSkillModal')) document.getElementById('closeSkillModal').addEventListener('click', closeSkillModal);
  if (document.getElementById('skillModalDone')) document.getElementById('skillModalDone').addEventListener('click', closeSkillModal);
  if (skillModal) skillModal.addEventListener('click', e => { if (e.target === skillModal) closeSkillModal(); });

  // Modal de Caso de Estudio
  const caseModal = document.getElementById('caseModal');
  const caseModalTitle = document.getElementById('caseModalTitle');
  const caseChallenge = document.getElementById('caseChallenge');
  const caseSolution = document.getElementById('caseSolution');
  const caseStack = document.getElementById('caseStack');

  function closeCaseModal() {
    if (!caseModal) return;
    caseModal.classList.remove('open');
    caseModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.case-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.case;
      const data = caseStudies[currentLang][id];
      if (!data || !caseModal) return;
      caseModalTitle.textContent = data.title;
      caseChallenge.textContent = data.challenge;
      caseSolution.textContent = data.solution;
      caseStack.innerHTML = data.stack.map(t => `<span class="tag">${t}</span>`).join('');
      caseModal.classList.add('open');
      caseModal.setAttribute('aria-hidden', 'false');
    });
  });

  if (document.getElementById('closeCaseModal')) document.getElementById('closeCaseModal').addEventListener('click', closeCaseModal);
  if (document.getElementById('caseModalDone')) document.getElementById('caseModalDone').addEventListener('click', closeCaseModal);
  if (caseModal) caseModal.addEventListener('click', e => { if (e.target === caseModal) closeCaseModal(); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeSkillModal();
      closeCaseModal();
    }
  });
});