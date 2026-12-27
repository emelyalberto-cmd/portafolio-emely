document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const yearEl = document.getElementById('year');
  const progressBar = document.getElementById('scrollProgress');
  const floatSymbols = document.querySelectorAll('.float-symbol');
  const jsonCodeEl = document.getElementById('jsonCode');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Scroll: header, barra de progreso y paralaje de símbolos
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
      sym.style.transform = `translateY(${scrollY * speed}px) rotate(${(scrollY * speed * 0.06).toFixed(2)}deg)`;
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

  // Bloque JSON traducible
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

  // Traducciones completas ES / EN
  const translations = {
    es: {
      nav_about: 'Sobre mí',
      nav_cv: 'CV',
      nav_projects: 'Proyectos',
      nav_contact: 'Contacto',
      nav_download: 'Descargar CV',
      hero_badge: 'Disponible • San Francisco de Macorís, RD',
      hero_title: 'Código limpio con alma <span class="italic-accent">creativa</span>.',
      hero_desc: 'Combino desarrollo web con estrategia de marketing, comunicación y dominio del inglés C2 para construir sitios rápidos, responsivos y con criterio visual.',
      hero_cta_projects: 'Ver proyectos',
      hero_cta_cv: 'Descargar CV.pdf',
      json_file: 'perfil.json',
      about_eyebrow: '01 / Perfil',
      about_title: 'Código con visión comercial',
      b1_title: 'Desarrollo Web & Datos',
      b1_desc: 'Formación técnica de 3 años en Desarrollo y Administración de Aplicaciones Informáticas con énfasis en web, multimedia y bases de datos. Maquetación limpia y responsiva tanto en código puro como en WordPress, usando Git para control de versiones.',
      b2_title: 'Inglés C2',
      b2_desc: 'Dominio avanzado puesto en práctica como <strong>traductora, docente y tutora</strong> (incluyendo el Domínico Americano). Me permite leer documentación técnica, colaborar en entornos bilingües y adaptar contenido digital con precisión natural.',
      b3_title: 'Marketing & Comunicación',
      b3_desc: 'Técnico en Marketing (INFOTEP) y dos años como Secretaria de Comunicaciones en el Benemérito Cuerpo de Bomberos de SFM. Aporto estructura, redacción clara y enfoque estratégico para que cada proyecto comunique bien la identidad de la marca.',
      b4_title: 'Creatividad & Atención al detalle',
      b4_desc: 'Cuidado minucioso en la jerarquía visual, la tipografía, el espaciado y la experiencia en cada pantalla. Disfruto proponer soluciones estéticas y funcionales que hagan que el resultado final se sienta pulido y único.',
      b5_title: 'Propiedad Intelectual & Ética Digital',
      b5_desc: 'Formación en Propiedad Intelectual y Derechos de Autor (ONDA). Criterio claro para trabajar con marcas, licencias de imágenes, tipografías y recursos multimedia respetando la normativa vigente en proyectos de agencia.',
      b6_title: 'Soporte Técnico & Organización',
      b6_desc: 'Experiencia práctica resolviendo incidencias, dando mantenimiento a equipos y manteniendo archivos digitales en orden. Capacidad para documentar procesos y sostener la operación diaria con autonomía.',
      cv_eyebrow: '02 / Currículum',
      cv_title: 'Trayectoria interactiva',
      tab_exp: 'Experiencia',
      tab_edu: 'Formación',
      tab_skills: 'Habilidades',
      exp1_title: 'Secretaria de Comunicaciones',
      exp1_place: 'Benemérito Cuerpo de Bomberos SFM (Dpto. Voluntario)',
      exp1_desc: 'Gestión de comunicación interna y externa, redacción y revisión de comunicados oficiales, organización documental y coordinación de mensajes institucionales.',
      exp2_time: 'Voluntariado',
      exp2_title: 'Subencargada de Unidad de Informática',
      exp2_place: 'Benemérito Cuerpo de Bomberos SFM (Dpto. Voluntario)',
      exp2_desc: 'Soporte técnico diario, mantenimiento preventivo de equipos, administración de recursos tecnológicos y apoyo operativo en herramientas digitales.',
      exp3_time: 'Docencia & Idiomas',
      exp3_title: 'Docente y Tutora de Inglés',
      exp3_place: 'Instituto Cultural Domínico Americano',
      exp3_desc: 'Enseñanza y acompañamiento académico a estudiantes en el dominio del idioma inglés, preparando lecciones claras, evaluaciones y apoyo personalizado.',
      exp4_time: 'Práctica Profesional',
      exp4_title: 'Traductora, Docente y Tutora de Inglés',
      exp4_place: 'Experiencia independiente y académica',
      exp4_desc: 'Traducción de textos y acompañamiento personalizado en el aprendizaje del idioma inglés, fortaleciendo la comunicación clara y la capacidad de explicar conceptos complejos.',
      exp5_time: 'Pasantía',
      exp5_title: 'Pasante de Informática / Área Técnica',
      exp5_place: 'Centro Médico Docente Siglo 21',
      exp5_desc: 'Apoyo en procesos tecnológicos, manejo confidencial de registros e información y experiencia práctica en un entorno institucional de alta exigencia.',
      edu1_time: 'Duración: 3 años',
      edu1_title: 'Técnico en Programación',
      edu1_place: 'Desarrollo y Administración de Aplicaciones Informáticas',
      edu1_desc: 'Programa técnico integral de 3 años con énfasis en desarrollo web, multimedia y administración de bases de datos (SQL).',
      edu2_title: 'Técnico en Marketing',
      edu2_place: 'Mercadeo y Estrategia Comercial',
      edu2_desc: 'Formación enfocada en posicionamiento de marca, planificación comercial y comunicación efectiva para entornos digitales y tradicionales.',
      edu3_title: 'Propiedad Intelectual y Derechos de Autor',
      edu3_place: 'Oficina Nacional de Derecho de Autor',
      edu3_desc: 'Criterio legal y ético para el manejo responsable de marcas, licencias, contenido y recursos multimedia en proyectos creativos y web.',
      skills_hint: '¿No sabes qué hace alguna de estas herramientas? Haz clic en cualquier habilidad para ver una explicación rápida.',
      sg1_title: 'Frontend & Web',
      sg2_title: 'Datos & Herramientas',
      sg3_title: 'Comunicación & Idiomas',
      sk_marketing: 'Marketing Digital',
      sk_writing: 'Redacción Institucional',
      sk_ip: 'Derechos de Autor',
      sk_english: 'Inglés C2',
      sk_detail: 'Atención al detalle',
      projects_eyebrow: '03 / Trabajo',
      projects_title: 'Proyectos seleccionados',
      p1_title: 'Portafolio & CV Interactivo',
      p1_desc: 'Este mismo sitio: diseño editorial Mobile-First sin librerías pesadas, selector bilingüe ES/EN, paralaje, efecto typewriter y CV interactivo.',
      p2_meta: 'Landing Clínica • UI/UX',
      p2_desc: 'Sitio web ficticio para una clínica odontológica, con carrusel interactivo, contadores animados, acordeón de preguntas frecuentes, detalles con paralaje y formulario de citas.',
      p3_meta: 'JavaScript • E-commerce Demo',
      p3_desc: 'Web interactiva para cafetería artesanal ficticia con menú filtrable de 22 productos, carrito lateral, ID de cliente aleatorio, animación de celebración y factura descargable en PDF.',
      project_link: 'Ver detalle →',
      project_link_self: 'Explorar esta página →',
      contact_eyebrow: '04 / Contacto',
      contact_title: '¿Trabajamos juntos?',
      contact_desc: 'Disponible para aportar desarrollo web, criterio visual y soporte técnico en San Francisco de Macorís o remoto.',
      copy_email: 'Copiar correo: Emely.e.alberto@gmail.com',
      footer_built: 'Hecho con HTML, CSS & JS',
      modal_use_label: '¿Para qué sirve en un proyecto?',
      modal_done: 'Entendido'
    },
    en: {
      nav_about: 'About',
      nav_cv: 'Resume',
      nav_projects: 'Projects',
      nav_contact: 'Contact',
      nav_download: 'Download CV',
      hero_badge: 'Available • San Francisco de Macorís, DR',
      hero_title: 'Clean code with a <span class="italic-accent">creative</span> soul.',
      hero_desc: 'I blend web development with marketing strategy, communication, and C2 English proficiency to build fast, responsive, and visually thoughtful websites.',
      hero_cta_projects: 'View projects',
      hero_cta_cv: 'Download CV.pdf',
      json_file: 'profile.json',
      about_eyebrow: '01 / Profile',
      about_title: 'Code with a commercial mindset',
      b1_title: 'Web Development & Data',
      b1_desc: '3-year technical training in Software Development & Application Administration with emphasis on web, multimedia, and databases. Clean, responsive layouts using both vanilla code and WordPress, with Git version control.',
      b2_title: 'C2 English',
      b2_desc: 'Advanced proficiency put into practice as a <strong>translator, teacher, and tutor</strong> (including at Domínico Americano). Enables me to read technical docs, collaborate in bilingual environments, and adapt digital content naturally.',
      b3_title: 'Marketing & Communication',
      b3_desc: 'Marketing Technician (INFOTEP) and two years as Communications Secretary at the SFM Volunteer Fire Department. I bring structure, clear writing, and strategic focus so every project communicates brand identity well.',
      b4_title: 'Creativity & Attention to Detail',
      b4_desc: 'Careful focus on visual hierarchy, typography, spacing, and experience across every screen. I enjoy proposing aesthetic and functional solutions that make the final product feel polished and distinct.',
      b5_title: 'Intellectual Property & Digital Ethics',
      b5_desc: 'Training in Intellectual Property & Copyright (ONDA). Clear judgment when working with brands, image licenses, typography, and multimedia assets under agency guidelines.',
      b6_title: 'Tech Support & Organization',
      b6_desc: 'Hands-on experience troubleshooting issues, maintaining equipment, and keeping digital files organized. Able to document workflows and support daily operations autonomously.',
      cv_eyebrow: '02 / Resume',
      cv_title: 'Interactive background',
      tab_exp: 'Experience',
      tab_edu: 'Education',
      tab_skills: 'Skills',
      exp1_title: 'Communications Secretary',
      exp1_place: 'SFM Fire Department (Volunteer Division)',
      exp1_desc: 'Managed internal and external communications, drafted and reviewed official statements, organized documentation, and coordinated institutional messaging.',
      exp2_time: 'Volunteering',
      exp2_title: 'Deputy Head of IT Unit',
      exp2_place: 'SFM Fire Department (Volunteer Division)',
      exp2_desc: 'Daily technical support, preventive equipment maintenance, tech resource management, and operational assistance with digital tools.',
      exp3_time: 'Teaching & Languages',
      exp3_title: 'English Teacher & Tutor',
      exp3_place: 'Instituto Cultural Domínico Americano',
      exp3_desc: 'Taught and mentored students in English proficiency, preparing clear lessons, evaluations, and personalized academic support.',
      exp4_time: 'Professional Practice',
      exp4_title: 'English Translator, Teacher & Tutor',
      exp4_place: 'Independent & academic experience',
      exp4_desc: 'Translated texts and provided personalized English tutoring, strengthening clear communication and the ability to explain complex concepts.',
      exp5_time: 'Internship',
      exp5_title: 'IT / Technical Intern',
      exp5_place: 'Centro Médico Docente Siglo 21',
      exp5_desc: 'Supported technology workflows, handled confidential records and information, and gained hands-on experience in a demanding institutional environment.',
      edu1_time: 'Duration: 3 years',
      edu1_title: 'Programming Technician',
      edu1_place: 'Software Development & Application Administration',
      edu1_desc: 'Comprehensive 3-year technical program focused on web development, multimedia, and database administration (SQL).',
      edu2_title: 'Marketing Technician',
      edu2_place: 'Marketing & Commercial Strategy',
      edu2_desc: 'Training focused on brand positioning, commercial planning, and effective communication across digital and traditional channels.',
      edu3_title: 'Intellectual Property & Copyright',
      edu3_place: 'National Copyright Office (ONDA)',
      edu3_desc: 'Legal and ethical judgment for responsibly handling brands, licenses, content, and multimedia resources in creative and web projects.',
      skills_hint: 'Not sure what one of these tools does? Click any skill to see a quick explanation.',
      sg1_title: 'Frontend & Web',
      sg2_title: 'Data & Tools',
      sg3_title: 'Communication & Languages',
      sk_marketing: 'Digital Marketing',
      sk_writing: 'Institutional Writing',
      sk_ip: 'Copyright Law',
      sk_english: 'C2 English',
      sk_detail: 'Attention to detail',
      projects_eyebrow: '03 / Work',
      projects_title: 'Selected projects',
      p1_title: 'Interactive Portfolio & CV',
      p1_desc: 'This very site: editorial Mobile-First design without heavy libraries, live ES/EN language switcher, parallax effects, typewriter, and interactive resume.',
      p2_meta: 'Clinic Landing Page • UI/UX',
      p2_desc: 'Fictional dental clinic website featuring an interactive carousel, animated counters, FAQ accordion, parallax accents, and an appointment booking form.',
      p3_meta: 'JavaScript • E-commerce Demo',
      p3_desc: 'Interactive website for a fictional artisan café with a filterable 22-item menu, slide-out cart drawer, random client ID, celebration animation, and PDF invoice download.',
      project_link: 'View project →',
      project_link_self: 'Explore this page →',
      contact_eyebrow: '04 / Contact',
      contact_title: "Let's work together",
      contact_desc: 'Available to bring web development, visual judgment, and technical support in San Francisco de Macorís or remote.',
      copy_email: 'Copy email: Emely.e.alberto@gmail.com',
      footer_built: 'Built with HTML, CSS & JS',
      modal_use_label: 'How is it used in a project?',
      modal_done: 'Got it'
    }
  };

  // Diccionario bilingüe de habilidades
  const skillInfo = {
    es: {
      'HTML5': { category: 'Frontend & Web', desc: 'Es el esqueleto o estructura de cualquier página web. Define los títulos, párrafos, imágenes, botones y enlaces.', use: 'Organizar el contenido de forma clara para que tanto los usuarios como Google entiendan el sitio.' },
      'CSS3 / Responsive': { category: 'Frontend & Web', desc: 'Es el lenguaje que le da estilo, color, tipografía y movimiento a una web. El enfoque responsive hace que se adapte a cualquier pantalla.', use: 'Lograr que una página se vea igual de bien en un celular, una tablet o un monitor grande.' },
      'JavaScript (ES6+)': { category: 'Frontend & Web', desc: 'Es el lenguaje de programación que le da interactividad y vida a la página web sin tener que recargarla.', use: 'Crear menús desplegables, buscadores, filtros, animaciones y validaciones de formularios.' },
      'React': { category: 'Frontend & Web', desc: 'Es una librería moderna de JavaScript creada para construir interfaces rápidas divididas en piezas reutilizables (componentes).', use: 'Desarrollar aplicaciones web dinámicas, paneles de control y sitios con mucha interacción.' },
      'WordPress': { category: 'Frontend & Web', desc: 'Es la plataforma de gestión de contenidos más usada en el mundo para crear y administrar sitios web y blogs.', use: 'Entregar páginas que el cliente o el equipo de la agencia puedan actualizar fácilmente sin tocar código.' },
      'SQL': { category: 'Datos & Herramientas', desc: 'Es el lenguaje estándar para comunicarse con bases de datos, donde se guarda y organiza la información de un sistema.', use: 'Guardar, buscar, actualizar o consultar registros como clientes, productos, citas o formularios.' },
      'Git': { category: 'Datos & Herramientas', desc: 'Es un sistema de control de versiones que guarda el historial de cambios de un proyecto de programación.', use: 'Trabajar con seguridad, volver atrás si algo falla y colaborar con otros sin sobrescribir trabajo.' },
      'GitHub': { category: 'Datos & Herramientas', desc: 'Es una plataforma en la nube donde se alojan proyectos hechos con Git para compartirlos, revisarlos y publicarlos.', use: 'Respaldar el código, trabajar en equipo y publicar portafolios o sitios estáticos.' },
      'VS Code': { category: 'Datos & Herramientas', desc: 'Es uno de los editores de código más populares y completos para escribir, revisar y organizar proyectos web.', use: 'Programar con mayor orden, velocidad y detección temprana de errores.' },
      'DevTools': { category: 'Datos & Herramientas', desc: 'Son las herramientas integradas en el navegador que permiten inspeccionar el código, el diseño y el rendimiento de una web en vivo.', use: 'Probar cómo se ve la página en diferentes tamaños de pantalla y corregir fallos visuales o de código.' },
      'Marketing Digital': { category: 'Comunicación & Idiomas', desc: 'Es el conjunto de estrategias para posicionar y comunicar una marca en internet con coherencia y propósito.', use: 'Estructurar cada sección de la web pensando en la identidad de la marca y en cómo interactúa la audiencia.' },
      'Redacción Institucional': { category: 'Comunicación & Idiomas', desc: 'Es la habilidad de escribir mensajes claros, formales y bien estructurados en nombre de una organización.', use: 'Mejorar los textos de la web, comunicados, correos y documentación para transmitir confianza.' },
      'Derechos de Autor': { category: 'Comunicación & Idiomas', desc: 'Conocimiento sobre la protección legal de obras, marcas, imágenes, tipografías y contenido digital.', use: 'Evitar problemas legales usando correctamente licencias y recursos gráficos en proyectos de agencia.' },
      'Inglés C2': { category: 'Comunicación & Idiomas', desc: 'Es el nivel más alto de dominio del idioma inglés (competencia completa), aplicado en docencia, tutorías y traducción.', use: 'Leer documentación técnica oficial, trabajar con herramientas globales y colaborar con clientes internacionales.' },
      'Atención al detalle': { category: 'Comunicación & Idiomas', desc: 'Capacidad de revisar cuidadosamente cada elemento visual, texto y función antes de dar un trabajo por terminado.', use: 'Asegurar que no haya errores de alineación, faltas ortográficas ni fallos en los botones.' }
    },
    en: {
      'HTML5': { category: 'Frontend & Web', title: 'HTML5', desc: 'The skeleton or structure of any web page. It defines headings, paragraphs, images, buttons, and links.', use: 'Organizing content clearly so both users and search engines understand the site.' },
      'CSS3 / Responsive': { category: 'Frontend & Web', title: 'CSS3 / Responsive', desc: 'The styling language that gives a website color, typography, layout, and motion. Responsive design adapts it to any screen.', use: 'Making a site look just as sharp on a phone, tablet, or desktop monitor.' },
      'JavaScript (ES6+)': { category: 'Frontend & Web', title: 'JavaScript (ES6+)', desc: 'The programming language that adds interactivity and dynamic behavior to a webpage without reloading it.', use: 'Building dropdown menus, live search, filters, animations, and form validation.' },
      'React': { category: 'Frontend & Web', title: 'React', desc: 'A modern JavaScript library built to create fast interfaces divided into reusable components.', use: 'Developing dynamic web apps, dashboards, and highly interactive websites.' },
      'WordPress': { category: 'Frontend & Web', title: 'WordPress', desc: 'The most widely used content management system for creating and managing websites and blogs.', use: 'Delivering sites that clients or agency teams can easily update without touching code.' },
      'SQL': { category: 'Data & Tools', title: 'SQL', desc: 'The standard language for communicating with databases where application information is stored and organized.', use: 'Storing, searching, updating, and querying records like clients, products, appointments, or forms.' },
      'Git': { category: 'Data & Tools', title: 'Git', desc: 'A version control system that tracks the full history of changes in a coding project.', use: 'Working safely, rolling back mistakes, and collaborating without overwriting work.' },
      'GitHub': { category: 'Data & Tools', title: 'GitHub', desc: 'A cloud platform for hosting Git repositories to share, review, and publish code.', use: 'Backing up projects, collaborating with teams, and publishing static sites.' },
      'VS Code': { category: 'Data & Tools', title: 'VS Code', desc: 'One of the most popular code editors for writing, reviewing, and organizing web projects.', use: 'Coding faster with better structure and early error detection.' },
      'DevTools': { category: 'Data & Tools', title: 'DevTools', desc: 'Built-in browser tools that let you inspect code, layout, and live website performance.', use: 'Testing responsiveness across screen sizes and fixing visual or code bugs.' },
      'Marketing Digital': { category: 'Communication & Languages', title: 'Digital Marketing', desc: 'Strategies used to position and communicate a brand online with clarity and consistency.', use: 'Structuring each section of a website around brand identity and audience interaction.' },
      'Redacción Institucional': { category: 'Communication & Languages', title: 'Institutional Writing', desc: 'Writing clear, formal, and well-structured messages on behalf of an organization.', use: 'Improving web copy, press statements, emails, and documentation to build trust.' },
      'Derechos de Autor': { category: 'Communication & Languages', title: 'Copyright Law', desc: 'Knowledge of legal protection for creative works, brands, images, typography, and digital assets.', use: 'Preventing legal issues by properly using licenses and graphic assets in agency projects.' },
      'Inglés C2': { category: 'Communication & Languages', title: 'C2 English', desc: 'The highest level of English proficiency (full mastery), applied in teaching, tutoring, and translation.', use: 'Reading official technical documentation, using global tools, and collaborating with international clients.' },
      'Atención al detalle': { category: 'Communication & Languages', title: 'Attention to detail', desc: 'Carefully reviewing every visual element, line of copy, and feature before calling a project finished.', use: 'Ensuring there are no alignment glitches, typos, or broken buttons.' }
    }
  };

  let currentLang = 'es';
  const langToggle = document.getElementById('langToggle');
  const langSpans = langToggle ? langToggle.querySelectorAll('span[data-lang]') : [];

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
  }

  applyLanguage('es');

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'es' ? 'en' : 'es');
    });
  }

  // Efecto typewriter
  const typeEl = document.getElementById('typewriter');
  if (typeEl) {
    const rolesByLang = {
      es: ['Desarrolladora Web', 'Frontend & React', 'WordPress & SQL', 'Inglés C2'],
      en: ['Web Developer', 'Frontend & React', 'WordPress & SQL', 'C2 English']
    };
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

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

  // Pestañas del CV
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      tabButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(targetId);
      if (panel) panel.classList.add('active');
    });
  });

  // Scroll reveal (asegura que los elementos sean visibles al hacer scroll)
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // Efecto tilt 3D suave y botones magnéticos (solo escritorio)
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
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

  // Pop-up de habilidades (bilingüe)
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

  const closeBtn = document.getElementById('closeSkillModal');
  const doneBtn = document.getElementById('skillModalDone');
  if (closeBtn) closeBtn.addEventListener('click', closeSkillModal);
  if (doneBtn) doneBtn.addEventListener('click', closeSkillModal);
  if (skillModal) {
    skillModal.addEventListener('click', e => {
      if (e.target === skillModal) closeSkillModal();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && skillModal && skillModal.classList.contains('open')) closeSkillModal();
  });
});