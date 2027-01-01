import './style.css';

const translations = {
  id: {
    nav_about: 'Tentang',
    nav_projects: 'Proyek',
    nav_expertise: 'Keahlian',
    nav_education: 'Pendidikan',
    nav_contact: 'Kontak',
    status_badge: 'Mahasiswa SI Semester 5 • Terbuka untuk Magang',
    hero_title_1: 'Belajar dan membangun ',
    hero_title_2: 'fondasi backend dengan Golang.',
    hero_intro:
      'Saya Maulana Riski, mahasiswa Sistem Informasi di UBSI Kaliabang yang fokus memperdalam fundamental backend menggunakan Go (Golang). Memiliki pengalaman dasar membangun proyek web & mobile dengan Laravel, Flutter, MySQL, dan Supabase.',
    cta_contact: 'Hubungi Saya',
    cta_github: 'Lihat GitHub',
    photo_placeholder: 'Ruang Foto Potret (Siap Diganti)',
    role_label: 'Mahasiswa SI • Fokus Backend (Golang)',
    about_eyebrow: 'TENTANG',
    about_title: 'Belajar dari dasar, bangun lewat praktik',
    about_p1:
      'Saya adalah mahasiswa S1 Sistem Informasi Semester 5 (IPK 3,90/4,00) di Universitas Bina Sarana Informatika (UBSI) Kaliabang. Saat ini fokus utama saya adalah memahami fundamental backend dengan Golang melalui latihan kode ringkas dan praktik mandiri.',
    about_p2:
      'Sebelumnya, saya terlibat membangun beberapa proyek aplikasi kampus dan perkuliahan menggunakan Laravel, Flutter, MySQL, dan Supabase, sekaligus mencoba deployment dasar di lingkungan Linux Ubuntu Server.',
    about_p3:
      'Saya mencari kesempatan magang di bidang IT Development untuk belajar langsung dari alur kerja tim engineering nyata, memperbaiki kualitas kode, dan berkontribusi secara bertahap.',
    projects_eyebrow: 'PROYEK',
    projects_title: 'Proyek pilihan & eksplorasi',
    projects_subtitle:
      'Kumpulan proyek kampus, perkuliahan, dan latihan mandiri yang terdokumentasi.',
    filter_all: 'Semua',
    repo1_period: 'Nov – Des 2026',
    repo1_desc:
      'Aplikasi mobile dan web barang hilang/temuan kampus dengan fitur pelaporan, verifikasi klaim, pelacakan loker, dan notifikasi. Menggunakan backend Supabase (PostgreSQL).',
    repo2_period: 'Nov – Des 2026',
    repo2_desc:
      'Aplikasi web berbasis Laravel, PHP, dan MySQL yang di-deploy ke Ubuntu Server VM menggunakan Apache2 dengan konfigurasi keamanan dasar (SSH port 2222, UFW, OpenSSL).',
    repo3_period: 'Des 2026',
    repo3_desc:
      'Eksplorasi mandiri backend menggunakan Go Standard Library (net/http, encoding/json) untuk menangani request GET dan POST berformat JSON dengan penyimpanan slice sederhana.',
    repo4_period: 'Sep – Okt 2026',
    repo4_desc:
      'Aplikasi latihan manajemen klinik berbasis Flutter dengan alur CRUD lengkap untuk modul Poli, Pegawai, dan Pasien yang terhubung ke mock REST API.',
    repo_link: 'Lihat Detail',
    exp_eyebrow: 'KEAHLIAN',
    exp_title: 'Fokus belajar & teknologi yang digunakan',
    exp_subtitle: 'Teknologi yang sedang saya pelajari dan gunakan dalam berbagai proyek.',
    exp1_title: 'Bahasa & Fokus Utama',
    exp1_desc:
      'Sedang mendalami fundamental Go / Golang (Standard Library), serta memiliki pemahaman dasar PHP dan Dart.',
    exp2_title: 'Framework, BaaS & Database',
    exp2_desc:
      'Pengalaman dasar menggunakan Laravel, Flutter, dan Supabase (PostgreSQL), serta pengolahan data dengan MySQL.',
    exp3_title: 'Server & Alur Kerja',
    exp3_desc:
      'Konfigurasi dasar Linux Ubuntu Server, version control Git/GitHub, Laragon, JetBrains DataGrip, VS Code, dan deployment Vercel.',
    stack_col1: 'Bahasa (Dasar)',
    stack_col2: 'Framework, Database & Alat',
    edu_eyebrow: 'LATAR BELAKANG',
    edu_title: 'Pendidikan & organisasi',
    edu_major: 'S1 Sistem Informasi • 2024 – Sekarang (Semester 5)',
    edu_gpa: 'IPK 3,90 / 4,00',
    org_role: 'Sekretaris • 2025 – 2026',
    org_desc:
      'Mengelola pengarsipan digital dokumen organisasi (SK, notulensi, surat-menyurat) dan koordinasi komunikasi lintas 4 divisi.',
    work_eyebrow: 'CARA BELAJAR & BEKERJA',
    work_title: 'Prinsip di setiap proyek',
    work1_title: 'Fokus pada fundamental',
    work1_desc:
      'Lebih memilih memahami alur logika, struktur data, dan dasar bahasa lewat latihan langsung daripada sekadar menyalin kode jadi.',
    work2_title: 'Rapi & terbuka terhadap masukan',
    work2_desc:
      'Menyusun kode dan dokumentasi proyek secara sederhana agar mudah dibaca ulang, diuji, dan dikembangkan lebih baik saat menerima review.',
    contact_eyebrow: 'KONTAK',
    contact_title: 'Mari terhubung untuk peluang magang.',
    contact_desc:
      'Terbuka untuk kesempatan magang IT Development / Backend atau diskusi proyek. Hubungi saya lewat email atau tautan di bawah.',
    footer_copy: 'Mahasiswa S1 Sistem Informasi UBSI • Fokus Backend (Golang)',
  },
  en: {
    nav_about: 'About',
    nav_projects: 'Projects',
    nav_expertise: 'Skills',
    nav_education: 'Education',
    nav_contact: 'Contact',
    status_badge: '5th-Semester IS Student • Open for Internship',
    hero_title_1: 'Learning and building ',
    hero_title_2: 'backend foundations with Golang.',
    hero_intro:
      "I'm Maulana Riski, an Information Systems student at UBSI Kaliabang focusing on backend fundamentals with Go (Golang). I have foundational experience building web & mobile projects using Laravel, Flutter, MySQL, and Supabase.",
    cta_contact: 'Contact Me',
    cta_github: 'View GitHub',
    photo_placeholder: 'Portrait Photo Placeholder',
    role_label: 'IS Student • Backend Focus (Golang)',
    about_eyebrow: 'ABOUT',
    about_title: 'Learning from the basics, building through practice',
    about_p1:
      'I am a 5th-semester undergraduate Information Systems student (GPA 3.90/4.00) at Universitas Bina Sarana Informatika (UBSI) Kaliabang. My primary focus is mastering backend fundamentals with Golang through concise coding exercises and independent practice.',
    about_p2:
      'Previously, I worked on several campus and coursework applications using Laravel, Flutter, MySQL, and Supabase, while also practicing basic deployment on Linux Ubuntu Server.',
    about_p3:
      'I am looking for an IT Development internship opportunity to learn directly from real engineering workflows, improve my code quality, and contribute steadily.',
    projects_eyebrow: 'PROJECTS',
    projects_title: 'Selected projects & exploration',
    projects_subtitle:
      'A documented collection of campus projects, coursework, and self-study builds.',
    filter_all: 'All',
    repo1_period: 'Nov – Dec 2026',
    repo1_desc:
      'Campus lost-and-found mobile and web app featuring item reporting, claim verification, locker tracking, and notifications backed by Supabase (PostgreSQL).',
    repo2_period: 'Nov – Dec 2026',
    repo2_desc:
      'Web application built with Laravel, PHP, and MySQL deployed to an Ubuntu Server VM using Apache2 with basic security setup (SSH port 2222, UFW, OpenSSL).',
    repo3_period: 'Dec 2026',
    repo3_desc:
      'Self-directed backend exploration using the Go Standard Library (net/http, encoding/json) to handle JSON GET and POST requests with simple slice storage.',
    repo4_period: 'Sep – Oct 2026',
    repo4_desc:
      'Flutter-based clinic management practice app featuring complete CRUD flows for Polyclinic, Staff, and Patient modules connected to a mock REST API.',
    repo_link: 'View Details',
    exp_eyebrow: 'SKILLS',
    exp_title: 'Learning focus & tools used',
    exp_subtitle: 'Technologies I am currently learning and using across various projects.',
    exp1_title: 'Languages & Core Focus',
    exp1_desc:
      'Currently deepening Go / Golang fundamentals (Standard Library), with foundational knowledge of PHP and Dart.',
    exp2_title: 'Frameworks, BaaS & Databases',
    exp2_desc:
      'Foundational experience with Laravel, Flutter, and Supabase (PostgreSQL), plus data handling with MySQL.',
    exp3_title: 'Server & Workflow',
    exp3_desc:
      'Basic Linux Ubuntu Server configuration, Git/GitHub version control, Laragon, JetBrains DataGrip, VS Code, and Vercel deployment.',
    stack_col1: 'Languages (Basic)',
    stack_col2: 'Frameworks, Databases & Tools',
    edu_eyebrow: 'BACKGROUND',
    edu_title: 'Education & organization',
    edu_major: 'B.Sc. Information Systems • 2024 – Present (Semester 5)',
    edu_gpa: 'GPA 3.90 / 4.00',
    org_role: 'Secretary • 2025 – 2026',
    org_desc:
      'Managed digital archiving of organizational documents (decrees, meeting minutes, correspondence) and cross-division coordination across 4 divisions.',
    work_eyebrow: 'HOW I LEARN & WORK',
    work_title: 'Principles in every project',
    work1_title: 'Focus on fundamentals',
    work1_desc:
      'Preferring to understand logic flow, data structures, and language basics through hands-on practice rather than copying ready-made code.',
    work2_title: 'Tidy & open to feedback',
    work2_desc:
      'Structuring project code and documentation simply so it is easy to re-read, test, and improve when receiving code reviews.',
    contact_eyebrow: 'CONTACT',
    contact_title: "Let's connect for internship opportunities.",
    contact_desc:
      'Open to IT Development / Backend internship opportunities or project discussions. Reach out via email or the links below.',
    footer_copy: 'UBSI Information Systems Student • Backend Focus (Golang)',
  },
};

function initLanguageSwitcher() {
  const langButtons = document.querySelectorAll('[data-lang-btn]');
  const i18nElements = document.querySelectorAll('[data-i18n]');

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang-btn');
      const dict = translations[lang] || translations.id;
      document.documentElement.lang = lang;

      i18nElements.forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
          el.textContent = dict[key];
        }
      });

      langButtons.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.classList.toggle('bg-light-surface', active);
        b.classList.toggle('text-light-on-surface', active);
        b.classList.toggle('border-light-outline-variant', active);
        b.classList.toggle('bg-transparent', !active);
        b.classList.toggle('text-light-on-surface-variant', !active);
        b.classList.toggle('border-transparent', !active);
      });
    });
  });
}

function initProjectFilters(prefersReducedMotion) {
  const filterButtons = document.querySelectorAll('[data-filter]');
  const repoCards = document.querySelectorAll('[data-repo-card]');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tag = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.classList.toggle('bg-light-primary', active);
        b.classList.toggle('text-light-on-primary', active);
        b.classList.toggle('border-light-primary', active);
        b.classList.toggle('bg-light-surface', !active);
        b.classList.toggle('text-light-on-surface-variant', !active);
        b.classList.toggle('border-light-outline-variant', !active);
      });

      repoCards.forEach((card) => {
        const tags = (card.getAttribute('data-tags') || '').split(' ');
        const show = tag === 'all' || tags.includes(tag);
        card.classList.remove('repo-fade-in');
        card.hidden = !show;

        if (show && !prefersReducedMotion) {
          // Force reflow so re-applying the class retriggers the subtle fade on visible cards.
          void card.offsetWidth;
          card.classList.add('repo-fade-in');
        }
      });
    });
  });
}

function initScrollReveal(prefersReducedMotion) {
  const revealSections = document.querySelectorAll('[data-reveal]');
  if (revealSections.length === 0) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealSections.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('js-motion');

  const revealIfReached = (section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      section.classList.add('is-visible');
      observer.unobserve(section);
      return true;
    }
    return false;
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.02,
      rootMargin: '0px 0px -12px 0px',
    }
  );

  revealSections.forEach((section) => {
    if (!revealIfReached(section)) {
      observer.observe(section);
    }
  });

  const handleScrollOrHash = () => {
    revealSections.forEach((section) => {
      if (!section.classList.contains('is-visible')) {
        revealIfReached(section);
      }
    });
  };

  window.addEventListener('scroll', handleScrollOrHash, { passive: true });
  window.addEventListener('hashchange', handleScrollOrHash);
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
initLanguageSwitcher();
initProjectFilters(prefersReducedMotion);
initScrollReveal(prefersReducedMotion);
