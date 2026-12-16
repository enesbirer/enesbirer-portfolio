/**
 * Portföy sitesinin tüm içerik, iletişim, sertifika, etkinlik ve proje ayarlarını yöneten tekil veri dosyası.
 * İletişim alanları boş bırakıldığında ziyaretçilere gösterilmez.
 * Yeni sertifika, etkinlik veya proje eklemek için ilgili dizilere yeni bir öğe eklemeniz yeterlidir.
 */

export const SITE_CONFIG = {
  brandName: 'Enes Birer',
  roleTitle: 'Bilgisayar Mühendisliği Öğrencisi & Yazılım Geliştirici',
  availabilityNote: '2027 Yaz Dönemi Yazılım Geliştirme Stajı Adayı',
  siteUrl: 'https://enesbirer.netlify.app',
  seo: {
    defaultTitle: 'Enes Birer — Yazılım Geliştirici Portföyü',
    projectsTitle: 'Projeler — Enes Birer',
    description:
      'Amasya Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisi Enes Birer’in yazılım geliştirme projeleri, teknik yetkinlikleri ve staj deneyimleri.',
  },
  contact: {
    phone: '0531 324 39 51',
    phoneHref: 'tel:+905313243951',
    email: 'enesbirer5151@gmail.com',
    github: 'https://github.com/enesbirer',
    linkedin: 'https://www.linkedin.com/in/enes-birer-6b19672bb',
    huggingface: 'https://huggingface.co/eneser',
  },
};

export const PROFILE_DATA = {
  intro:
    'Amasya Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisiyim. Backend sistemleri, yapay zekâ, makine öğrenmesi, web ve mobil uygulama geliştirme alanlarında çalışıyorum. 2027 yaz dönemi için yazılım geliştirme alanında staj fırsatları arıyorum.',
  aboutParagraphs: [
    'Ben Enes Birer; Amasya Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisiyim. Backend geliştirme, yapay zekâ, makine öğrenmesi, web ve mobil uygulamalar üzerine çalışıyor; öğrendiklerimi yalnızca teoride bırakmayıp bir fikri çalışan bir ürüne dönüştürdüğüm projelerle pekiştirmeyi seviyorum. Yeni teknolojileri öğrenmek ve karşılaştığım teknik problemlere çözüm üretmek beni en çok motive eden süreçler.',
    'Günlük hayatımda spor yapmayı ve yürüyüşe çıkmayı severim. İletişime açık ve sohbet etmeyi seven bir yapım var; bir sorunla karşılaştığımda aceleci davranmak yerine karşımdakini dinleyerek ve konuşarak çözüm üretmeye çalışırım. Takım çalışmalarında da fikir alışverişine, ortak akılla ilerlemeye ve sürekli öğrenmeye önem veririm.',
  ],
  education: {
    university: 'Amasya Üniversitesi',
    department: 'Bilgisayar Mühendisliği',
    level: 'Lisans — 4. Sınıf Öğrencisi',
  },
  experience: [
    {
      organization: 'Software Persona',
      program: '20. Dönem Uzaktan Yazılım Stajı',
      summary:
        'Program kapsamında dört farklı yazılım geliştirme alanında uygulamalı çalışmalar ve teslim edilebilir projeler gerçekleştirdim.',
      tracks: [
        'Backend Geliştirme',
        'Web Geliştirme – JavaScript',
        'Veritabanı ve SQL',
        'Mobil Uygulama Geliştirme – Android/iOS',
      ],
      builtProjects: [
        { name: 'Ders Defteri', slug: 'ders-defteri' },
        { name: 'TaskFlow Backend API', slug: 'taskflow-backend-api' },
        { name: 'NovaStore SQL Database', slug: null },
        { name: 'MiniCatalog', slug: 'minicatalog' },
      ],
    },
  ],
};

export const SKILL_GROUPS = [
  {
    category: 'Programlama Dilleri',
    items: ['Python', 'JavaScript', 'Dart'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Django', 'REST API'],
  },
  {
    category: 'Frontend',
    items: ['React', 'HTML', 'CSS'],
  },
  {
    category: 'Mobil',
    items: ['Flutter'],
  },
  {
    category: 'Veritabanı',
    items: ['MySQL', 'MongoDB', 'SQLite', 'SQL Server', 'PostgreSQL'],
  },
  {
    category: 'Yapay Zekâ',
    items: ['Machine Learning', 'NLP', 'Hugging Face', 'RAG'],
  },
  {
    category: 'Araçlar',
    items: ['Git', 'GitHub', 'Postman', 'Google Colab'],
  },
];

/**
 * Tamamlanmış sertifika ve eğitimler.
 * Ana sayfada ilk `INITIAL_VISIBLE_CERTIFICATES` adet sertifika varsayılan olarak gösterilir;
 * "Tüm sertifikaları gör" düğmesi ile listenin tamamı açılıp kapanabilir.
 */
export const INITIAL_VISIBLE_CERTIFICATES = 3;

export const CERTIFICATES = [
  {
    id: 'amd-ai-agents-101',
    title: 'AI Agents 101',
    issuer: 'AMD AI Academy',
  },
  {
    id: 'amd-rocm-containers',
    title: 'ROCm Orientation Setup & Containers',
    issuer: 'AMD',
  },
  {
    id: 'fcc-ml-python',
    title: 'Machine Learning with Python',
    issuer: 'freeCodeCamp',
  },
  {
    id: 'fcc-responsive-web',
    title: 'Legacy Responsive Web Design',
    issuer: 'freeCodeCamp',
  },
  {
    id: 'btk-db-security',
    title: 'Veritabanı Saldırıları ve Veritabanı Güvenliği',
    issuer: 'BTK Akademi',
  },
  {
    id: 'btk-a2-english',
    title: 'A2 English',
    issuer: 'BTK Akademi',
  },
  {
    id: 'btk-excel',
    title: 'Excel Temelleri',
    issuer: 'BTK Akademi',
  },
];

/**
 * Katılım sağlanan etkinlikler ve belgeler.
 * Belge dosyası mevcutsa `documentUrl` alanı eklenebilir; yoksa etkinlik kaydı olarak gösterilir.
 */
export const EVENTS_AND_DOCUMENTS = [
  {
    id: 'genc-akademi-22',
    title: '22. Genç AKADEMİ',
    type: 'Ulusal öğrenci sempozyumu',
    date: '12–13 Aralık 2026',
    location: 'Ankara, Cemil Meriç Kültür Merkezi',
    organizer: 'Bilkent Üniversitesi Operasyonel Araştırma Kulübü',
    description:
      'Üniversite öğrencilerinin şirket temsilcileri, yöneticiler ve konuşmacılarla buluşabildiği; kariyer oturumları ve networking fırsatları sunan ulusal öğrenci sempozyumu.',
    recordType: 'Etkinlik kaydı',
    documentUrl: '',
  },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'Tümü' },
  { id: 'ai', label: 'Yapay Zekâ & Algoritmalar' },
  { id: 'web', label: 'Web & Backend' },
  { id: 'mobile', label: 'Mobil' },
];

export const PROJECTS = [
  {
    id: 'casemap-ai',
    title: 'CaseMap AI',
    status: 'Geliştirme aşamasında',
    domains: ['ai', 'web'],
    description:
      'Hukuki metinleri ve belgeleri analiz ederek dava bilgilerini yapılandırılmış şekilde düzenlemeyi amaçlayan LegalTech projesi. Metin ve belge analizi, olay zaman çizelgesi, taraflar, iddialar ve vektör tabanlı bağlam arama özellikleri içeriyor.',
    technologies: [
      'Python',
      'FastAPI',
      'Next.js',
      'React',
      'PostgreSQL',
      'FAISS',
      'Sentence Transformers',
    ],
    githubUrl: 'https://github.com/enesbirer/CaseMap-AI',
    readmeUrl: 'https://github.com/enesbirer/CaseMap-AI/blob/main/README.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'CaseMap-AI',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'officialai',
    title: 'OfficialAI',
    status: 'Geliştirme aşamasında',
    domains: ['ai', 'mobile', 'web'],
    description:
      'Türkçe kullanıcıların dilekçe, e-posta ve CV gibi resmi belgeleri hazırlamasına ve yönetmesine yardımcı olmak için geliştirilen yapay zekâ destekli çapraz platform asistan projesi. Flutter istemcisi ve Node.js/TypeScript tabanlı backend API mimarisine sahip.',
    technologies: [
      'Flutter',
      'Dart',
      'Node.js',
      'Express',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'Gemini API',
    ],
    githubUrl: 'https://github.com/enesbirer/officialai',
    readmeUrl: 'https://github.com/enesbirer/officialai/blob/main/README.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'officialai',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'nasilsinai',
    title: 'NasılsınAI',
    status: 'Deneysel proje',
    domains: ['ai', 'web'],
    description:
      'Kullanıcıların günlük duygu kayıtlarını tutabildiği, yapay zekâ destekli duygu analizleri ve geçmiş duygu eğilimlerini görsel özetlerle inceleyebildiği web uygulaması.',
    technologies: [
      'React',
      'JavaScript',
      'Node.js',
      'Express',
      'MongoDB',
      'Hugging Face',
    ],
    githubUrl: 'https://github.com/enesbirer/NasilsinAI',
    readmeUrl: 'https://github.com/enesbirer/NasilsinAI/blob/main/README.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'NasilsinAI',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'nasilsin-ai-hf',
    title: 'Nasılsın AI – Türkçe Duygu Analizi Modeli',
    status: 'Hugging Face Space (Çalışma hatası)',
    domains: ['ai'],
    description:
      'Türkçe metinlerden 8 farklı duygu sınıfını (mutlu, üzgün, korkmuş, kızgın, şaşkın, iğrenmiş, nötr, heyecanlı) tahmin etmek üzere eğitilmiş sınıflandırma modeli ve Gradio arayüzü. Önceki V2/V3 sürümleri bu güncel sürüm altında birleştirilmiştir.',
    technologies: ['Python', 'PyTorch', 'Transformers', 'Gradio', 'Hugging Face'],
    modelUrl: 'https://huggingface.co/eneser/Nasilsin_ai_model_V5',
    appUrl: 'https://huggingface.co/spaces/eneser/Nasilsin_ai_model_V4',
    appLabel: 'Hugging Face Space ↗',
    readmeButtonLabel: 'Model Kartı / README',
    readmeUrl: 'https://huggingface.co/eneser/Nasilsin_ai_model_V5/blob/main/README.md',
    repoMeta: {
      provider: 'huggingface-model',
      owner: 'eneser',
      repo: 'Nasilsin_ai_model_V5',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'cats-dogs-classifier',
    title: 'Cats & Dogs Classifier – Görüntü Sınıflandırma',
    status: 'Hugging Face Space (Çalışma hatası)',
    domains: ['ai'],
    description:
      'MobileNetV2 mimarisi üzerine eğitilmiş, kullanıcının yüklediği veya URL üzerinden verdiği görselleri kedi ve köpek olarak sınıflandırıp olasılık dağılımını raporlayan görüntü tanıma uygulaması.',
    technologies: [
      'Python',
      'TensorFlow',
      'MobileNetV2',
      'Gradio',
      'NumPy',
      'Pillow',
    ],
    appUrl: 'https://huggingface.co/spaces/eneser/cats-dogs-classifier',
    appLabel: 'Hugging Face Space ↗',
    readmeButtonLabel: 'README Görüntüle',
    readmeUrl:
      'https://huggingface.co/spaces/eneser/cats-dogs-classifier/blob/main/README.md',
    repoMeta: {
      provider: 'huggingface-space',
      owner: 'eneser',
      repo: 'cats-dogs-classifier',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'matex-ai',
    title: 'Matex AI',
    status: '',
    domains: ['ai', 'web'],
    description:
      'Matematik sorularını doğrudan yanıtlamak yerine öğrenciyi adım adım düşündürmeyi amaçlayan Sokratik yapay zekâ matematik öğretmeni. Görsel soru analizi, ipuçları ve matematiksel adımların açıklanması üzerine geliştirilmiştir.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Node.js',
      'Express',
      'Gemini API',
    ],
    githubUrl: 'https://github.com/enesbirer/Matex-ai-',
    readmeUrl: 'https://github.com/enesbirer/Matex-ai-/blob/main/README.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'Matex-ai-',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'veryai',
    title: 'VeryAI',
    status: 'Prototip',
    domains: ['ai', 'mobile'],
    description:
      'Kamera üzerinden çevreyi analiz etmeyi ve yapay zekâ destekli nesne veya engel açıklamalarını sesli olarak sunmayı amaçlayan deneysel mobil erişilebilirlik prototipi.',
    technologies: [
      'Flutter',
      'Dart',
      'Gemini API',
      'Camera',
      'Text-to-Speech',
    ],
    githubUrl: 'https://github.com/enesbirer/VeryAI',
    readmeUrl: 'https://github.com/enesbirer/VeryAI/blob/main/README.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'VeryAI',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'footballsquad',
    title: 'FootballSQUAD',
    status: '',
    domains: ['web'],
    description:
      'Futbolcuları ve takımları incelemek, kadroları görüntülemek, fikstür ve maç bilgilerini takip etmek ve oyuncuları karşılaştırmak için geliştirilmiş web uygulaması.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Node.js',
      'Express',
      'MySQL',
    ],
    githubUrl: 'https://github.com/enesbirer/footbolsquad',
    readmeUrl: 'https://github.com/enesbirer/footbolsquad/blob/main/README.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'footbolsquad',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'ders-defteri',
    title: 'Ders Defteri',
    status: 'Canlı demo mevcut',
    domains: ['web'],
    description:
      'Üniversite öğrencilerinin derslerini, ödevlerini, sınav hazırlıklarını ve akademik görevlerini tek ekranda düzenleyebildiği React tabanlı web uygulaması. Görev ekleme, düzenleme, silme, arama, filtreleme ve LocalStorage tabanlı ilerleme takibi içeriyor.',
    technologies: ['React', 'JavaScript', 'Vite', 'CSS', 'LocalStorage'],
    githubUrl: 'https://github.com/enesbirer/ders-defteri',
    liveUrl: 'https://ders-defteri.netlify.app/',
    readmeUrl: 'https://github.com/enesbirer/ders-defteri/blob/main/README.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'ders-defteri',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'minicatalog',
    title: 'MiniCatalog',
    status: '',
    domains: ['mobile'],
    description:
      'Flutter ile geliştirilmiş mobil ürün katalogu ve sepet simülasyonu uygulaması. Ürün listeleme, arama, kategori filtreleme, ürün detayları ve sepet yönetimi sunar; API erişilemediğinde yerel JSON verilerini kullanır.',
    technologies: [
      'Flutter',
      'Dart',
      'Material Design',
      'JSON',
      'ChangeNotifier',
    ],
    githubUrl: 'https://github.com/enesbirer/MiniCatalog-Flutter-Kopyala',
    readmeUrl:
      'https://github.com/enesbirer/MiniCatalog-Flutter-Kopyala/blob/main/README.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'MiniCatalog-Flutter-Kopyala',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'taskflow-backend-api',
    title: 'TaskFlow Backend API',
    status: '',
    domains: ['web'],
    description:
      'Yazılım ekiplerinin görevlerini oluşturması, listelemesi, güncellemesi ve silmesi için geliştirilmiş REST API projesi. Logger middleware, HTTP durum kodu yönetimi, Postman test koleksiyonu ve JSON tabanlı kalıcı veri saklama içerir.',
    technologies: [
      'Node.js',
      'Express.js',
      'JavaScript',
      'REST API',
      'JSON',
      'Postman',
    ],
    githubUrl: 'https://github.com/enesbirer/TaskFlow-Backend-API',
    readmeUrl:
      'https://github.com/enesbirer/TaskFlow-Backend-API/blob/main/README.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'TaskFlow-Backend-API',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'maze-solver',
    title: 'AI Maze Solver',
    status: '',
    domains: ['ai'],
    description:
      'BFS, DFS ve A* arama algoritmalarını karşılaştırmalı olarak uygulayan konsol tabanlı labirent çözücü. Her algoritmanın bulduğu yolu, ziyaret edilen düğüm sayısını ve en kısa yol performansını renkli ASCII görselleştirmesiyle sunar.',
    technologies: ['C++17', 'Makefile', 'BFS', 'DFS', 'A*'],
    githubUrl: 'https://github.com/enesbirer/Maze-Solver',
    readmeUrl: 'https://github.com/enesbirer/Maze-Solver/blob/main/README.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'Maze-Solver',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'q-bot',
    title: 'Q-Bot (Q-Learning Agent)',
    status: '',
    domains: ['ai'],
    description:
      'Hazır makine öğrenmesi kütüphaneleri kullanılmadan sıfırdan C++ ile geliştirilmiş Q-Learning tabanlı pekiştirmeli öğrenme ajanı. Ajanın 5x5 ızgara dünyasında epsilon-greedy politikasıyla engellerden kaçınarak hedefe ulaşmasını modeller.',
    technologies: ['C++', 'CMake', 'Q-Learning', 'MDP'],
    githubUrl: 'https://github.com/enesbirer/Q_Bot',
    readmeUrl: 'https://github.com/enesbirer/Q_Bot/blob/main/Readme.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'Q_Bot',
      branch: 'main',
      readmePath: 'Readme.md',
    },
  },
  {
    id: 'emotion-data',
    title: 'Turkish Emotion Dataset',
    status: '',
    domains: ['ai'],
    description:
      'Çok sınıflı Türkçe duygu sınıflandırması ve NLP çalışmaları için hazırlanmış metin veri seti ve Python üretim araçları. Sekiz farklı duygu sınıfı için veri üretimi ve veri seti doğrulama betiklerini içerir.',
    technologies: ['Python', 'NLP', 'JSON'],
    githubUrl: 'https://github.com/enesbirer/Emotion_data',
    readmeUrl: 'https://github.com/enesbirer/Emotion_data/blob/main/README.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'Emotion_data',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'used-heating-marketplace',
    title: 'BİRER Isıtma Sistemleri Pazaryeri',
    status: '',
    domains: ['web'],
    description:
      'İkinci el kombi ve petek gibi ısıtma ekipmanlarının listelenmesi ve yönetilmesi için geliştirilmiş web uygulaması. Kategori filtreleme, görsel galerili ürün detayları ve ilanların eklendiği yönetim paneli içerir.',
    technologies: [
      'PHP',
      'PDO',
      'MySQL',
      'HTML5',
      'CSS',
      'JavaScript',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/enesbirer/used-heating-marketplace',
    readmeUrl:
      'https://github.com/enesbirer/used-heating-marketplace/blob/main/README.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'used-heating-marketplace',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
  {
    id: 'nigmet-vinc-forklift',
    title: 'Niğmet Vinç ve Forklift Web Sitesi',
    status: '',
    domains: ['web'],
    description:
      'Vinç ve forklift kiralama hizmeti sunan bir işletme için geliştirilmiş duyarlı kurumsal tanıtım sitesi. Hizmet sayfaları, fotoğraf galerisi, şirket bilgileri ve iletişim bölümlerini içerir.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/enesbirer/Nigmet_Vinc-Forklift',
    readmeUrl:
      'https://github.com/enesbirer/Nigmet_Vinc-Forklift/blob/main/README.md',
    repoMeta: {
      provider: 'github',
      owner: 'enesbirer',
      repo: 'Nigmet_Vinc-Forklift',
      branch: 'main',
      readmePath: 'README.md',
    },
  },
];
