export type Locale = 'tr' | 'en';

export interface BilingualText {
  tr: string;
  en: string;
}

export interface EducationEntry {
  id: string;
  level: BilingualText;
  school: string;
  detail: BilingualText;
}

export interface LiveProject {
  id: 'asgarya' | 'figurbaz' | 'bisweat';
  title: string;
  url: string;
  domain: string;
  ctaLabel: BilingualText;
  category: BilingualText;
  previewImage: string;
  previewAlt: BilingualText;
  summary: BilingualText;
  highlights: BilingualText[];
  architectureNote: BilingualText;
  stack: string[];
  accentHex: string;
}

export interface ProfileData {
  fullName: string;
  portraitPath: string;
  portraitAlt: BilingualText;
  email: string;
  cvPath: string;
  cvFileName: string;
  cvReady: boolean;
  githubUrl: string;
  linkedinUrl: string;
  roleTitle: BilingualText;
  educationList: EducationEntry[];
  skillGroups: {
    title: BilingualText;
    items: BilingualText[];
  }[];
  projects: LiveProject[];
}

/**
 * Tek merkezli portföy veri dosyası.
 * Projeler, eğitim, profil bağlantıları ve CV yolu buradan yönetilir.
 */
const BASE_URL = import.meta.env.BASE_URL;

export const PORTFOLIO_DATA: ProfileData = {
  fullName: 'Berke Tosunbayraktar',
  portraitPath: `${BASE_URL}images/berke-portrait.jpg`,
  portraitAlt: {
    tr: 'Berke Tosunbayraktar portre fotoğrafı',
    en: 'Portrait photograph of Berke Tosunbayraktar',
  },
  email: 'berketbayraktar@gmail.com',
  cvPath: `${BASE_URL}cv.berke.tosunbayraktar.pdf`,
  cvFileName: 'cv.berke.tosunbayraktar.pdf',
  cvReady: false, // public/cv.berke.tosunbayraktar.pdf eklendiğinde true yapın
  githubUrl: '',
  linkedinUrl: '',
  roleTitle: {
    tr: 'Web Tasarım ve Kodlama · Frontend & Arayüz Geliştirme',
    en: 'Web Design & Coding · Frontend & UI Development',
  },
  educationList: [
    {
      id: 'university',
      level: { tr: 'Üniversite', en: 'University' },
      school: 'Manisa Celal Bayar Üniversitesi — Kula MYO',
      detail: {
        tr: 'Web Tasarım ve Kodlama (2. Sınıf)',
        en: 'Web Design & Coding (2nd Year)',
      },
    },
    {
      id: 'highschool',
      level: { tr: 'Lise', en: 'High School' },
      school: 'Kartepe Mesleki ve Teknik Anadolu Lisesi',
      detail: {
        tr: 'Bilişim Teknolojileri Bölümü · Yazılım Geliştirme Dalı',
        en: 'Information Technologies Department · Software Development',
      },
    },
  ],
  skillGroups: [
    {
      title: { tr: 'Arayüz & Web', en: 'Interface & Web' },
      items: [
        { tr: 'HTML5 Semantik Yapı & Canvas', en: 'Semantic HTML5 & Canvas' },
        { tr: 'CSS3 Grid & Flexbox', en: 'CSS3 Grid & Flexbox' },
        { tr: 'Duyarlı (Responsive) Yerleşim', en: 'Responsive Layouts' },
        { tr: 'Modern JavaScript (ES6+)', en: 'Modern JavaScript (ES6+)' },
      ],
    },
    {
      title: { tr: 'React & Etkileşim', en: 'React & Interaction' },
      items: [
        { tr: 'React & TypeScript', en: 'React & TypeScript' },
        { tr: 'Bileşen & Durum Yönetimi', en: 'Component & State Architecture' },
        { tr: 'Modal, Sepet ve Form Akışları', en: 'Modal, Cart & Form Flows' },
        { tr: 'Klavye Erişilebilirliği', en: 'Keyboard Accessibility' },
      ],
    },
    {
      title: { tr: 'Backend & Yayın', en: 'Backend & Delivery' },
      items: [
        { tr: 'ASP.NET Core MVC & EF Core', en: 'ASP.NET Core MVC & EF Core' },
        { tr: 'SQLite Veritabanı Mimarisi', en: 'SQLite Database Modeling' },
        { tr: 'Vite, Git & GitHub', en: 'Vite, Git & GitHub' },
        { tr: 'Vercel Dağıtımı', en: 'Vercel Deployment' },
      ],
    },
  ],
  projects: [
    {
      id: 'asgarya',
      title: 'Aşgarya Yazılım',
      url: 'https://asgaryayazilim.vercel.app',
      domain: 'asgaryayazilim.vercel.app',
      ctaLabel: {
        tr: 'Canlı Siteyi Aç',
        en: 'Open Live Site',
      },
      category: {
        tr: 'Dijital Ajans Web Sitesi',
        en: 'Digital Agency Website',
      },
      previewImage: `${BASE_URL}images/asgarya-preview.png`,
      previewAlt: {
        tr: 'Aşgarya Yazılım canlı web sitesi ekran görüntüsü',
        en: 'Live screenshot of Aşgarya Yazılım website',
      },
      summary: {
        tr: 'Kurumsal yazılım ve dijital ajans vitrini. Web geliştirme, mobil uygulama, veritabanı yönetimi ve UI/UX tasarım hizmet bölümlerini karanlık zemin ve yüksek kontrastlı turuncu vurgu diliyle sunar.',
        en: 'Corporate software and digital agency showcase presenting web development, mobile apps, database management, and UI/UX design services on a high-contrast dark obsidian and orange interface.',
      },
      highlights: [
        {
          tr: 'Açılış animasyonu ve hızlı bölüm içi gezinme yapısı',
          en: 'Opening transition sequence and smooth in-page navigation',
        },
        {
          tr: 'Web, Mobil, Veritabanı ve UI/UX hizmet sunum blokları',
          en: 'Structured Web, Mobile, Database, and UI/UX service sections',
        },
        {
          tr: 'KVKK Aydınlatma Metni ve Kullanım Koşulları modal pencereleri ile bülten alanı',
          en: 'Interactive legal disclosure modals and newsletter signup flow',
        },
      ],
      architectureNote: {
        tr: 'Koyu zemin üzerinde okunabilir kontrast hiyerarşisi, sade çağrı butonu yerleşimi ve mobil/masaüstü uyumlu tek sayfa kurumsal kurgu.',
        en: 'High-contrast dark-surface legibility, focused primary call-to-action hierarchy, and responsive single-page agency architecture.',
      },
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Vercel'],
      accentHex: '#FF6B00',
    },
    {
      id: 'figurbaz',
      title: 'FİGÜRBaz',
      url: 'https://figurbaz.vercel.app',
      domain: 'figurbaz.vercel.app',
      ctaLabel: {
        tr: 'Canlı Siteyi Aç',
        en: 'Open Live Site',
      },
      category: {
        tr: 'Koleksiyon Figür E-Ticaret Vitrini',
        en: 'Collectible Figure E-Commerce Storefront',
      },
      previewImage: `${BASE_URL}images/figurbaz-preview.png`,
      previewAlt: {
        tr: 'FİGÜRBaz canlı web sitesi ekran görüntüsü',
        en: 'Live screenshot of FİGÜRBaz storefront',
      },
      summary: {
        tr: 'Anime, Sinema & Marvel ve Oyun Dünyası figürleri için tasarlanmış e-ticaret arayüzü. Kategori filtreleme, canlı sepet çekmecesi ve kart önizlemeli ödeme ekranını bir araya getirir.',
        en: 'E-commerce storefront built for Anime, Cinema & Marvel, and Gaming collectible figures, combining category filtering, an interactive cart drawer, and a live credit card preview checkout.',
      },
      highlights: [
        {
          tr: 'Mağaza, Anime ve Sinema kategorileri arasında anlık ürün görünümü',
          en: 'Category browsing across Store, Anime, and Cinema collections',
        },
        {
          tr: 'Canlı ürün sayacı ve toplam TL hesaplamalı alışveriş sepeti çekmecesi',
          en: 'Interactive shopping cart drawer with live item count and total calculation',
        },
        {
          tr: 'Etkileşimli kredi kartı önizlemesi içeren ödeme formu akışı',
          en: 'Checkout form flow featuring an interactive live payment card preview',
        },
      ],
      architectureNote: {
        tr: 'Görsel ağırlıklı koleksiyon kartlarını koyu vitrin zemini ve amber vurgularla öne çıkaran, etkileşimli sepet ve ödeme akışlı mağaza mimarisi.',
        en: 'Visual-first dark gallery storefront with warm amber accents, interactive cart state management, and guided checkout UI.',
      },
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Cart & Checkout UI', 'Vercel'],
      accentHex: '#F59E0B',
    },
    {
      id: 'bisweat',
      title: 'BiSweat',
      url: 'https://github.com/Edsasef/BiSweat',
      domain: 'github.com/Edsasef/BiSweat',
      ctaLabel: {
        tr: 'GitHub Deposunu Aç',
        en: 'Open GitHub Repo',
      },
      category: {
        tr: 'Spor Sweatshirt Tasarım & E-Ticaret Platformu',
        en: 'Sports Sweatshirt Design & E-Commerce Platform',
      },
      previewImage: `${BASE_URL}images/bisweat-preview.png`,
      previewAlt: {
        tr: 'BiSweat sweatshirt koleksiyonu ve çoklu filtreleme arayüzü ekran görüntüsü',
        en: 'Screenshot of BiSweat sweatshirt collection and multi-filter storefront',
      },
      summary: {
        tr: 'ASP.NET Core 10 MVC ve SQLite ile geliştirilmiş uçtan uca spor sweatshirt e-ticaret platformu. 40+ ürünlük çoklu filtreli koleksiyon, HTML5 Canvas tasarım stüdyosu, QR 3D Secure sanal POS ve gömülü admin panelini tek sistemde birleştirir.',
        en: 'End-to-end sports sweatshirt e-commerce platform built with ASP.NET Core 10 MVC and SQLite, uniting a 40+ product multi-filter catalog, HTML5 Canvas custom design studio, QR 3D Secure payment portal, and embedded admin dashboard.',
      },
      highlights: [
        {
          tr: 'HTML5 Canvas canlı sweatshirt tasarım stüdyosu (model, renk, kol şeridi, logo yükleme, PNG indirme)',
          en: 'Live HTML5 Canvas sweatshirt design studio (model, fabric color, sleeve stripe, custom logo upload, PNG export)',
        },
        {
          tr: 'Akıllı beden önerici, kupon motoru ve QR/polling destekli 3D Secure ödeme portalı (Tosun Bank Mobil)',
          en: 'Smart size advisor, coupon engine, and QR/polling 3D Secure payment gateway (Tosun Bank Mobile)',
        },
        {
          tr: 'Chart.js analizleri, CSV dışa aktarma, E-Arşiv fatura ve kargo etiketi sunan gömülü Admin Paneli',
          en: 'Embedded Admin Panel featuring Chart.js analytics, CSV export, QR e-archive invoices, and shipping labels',
        },
      ],
      architectureNote: {
        tr: 'ASP.NET Core 10 MVC, Entity Framework Core ve otomatik tohumlanan yerel SQLite veritabanı üzerinde çalışan; Razor görünüm katmanını Canvas, AJAX favoriler ve Chart.js panelleriyle destekleyen tam yığın mimari.',
        en: 'Full-stack architecture on ASP.NET Core 10 MVC, Entity Framework Core, and auto-seeded SQLite, pairing Razor Views with HTML5 Canvas, AJAX favorites, QRCoder, and Chart.js reporting.',
      },
      stack: ['ASP.NET Core 10', 'EF Core · SQLite', 'HTML5 Canvas', 'Chart.js', 'QRCoder'],
      accentHex: '#E6481E',
    },
  ],
};
