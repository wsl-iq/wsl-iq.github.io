export type ProjectCategory = 'all' | 'pwa' | 'python' | 'networking' | 'desktop';

export interface ProjectMeta {
  id: 'taeafi' | 'pydbg' | 'istp' | 'pyexe';
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  highlightsAr: string[];
}

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'pwa', label: 'PWA' },
  { id: 'python', label: 'تحليل Python' },
  { id: 'networking', label: 'الشبكات' },
  { id: 'desktop', label: 'سطح المكتب' },
];

export const GITHUB_PROJECTS: ProjectMeta[] = [
  {
    id: 'taeafi',
    index: '01',
    category: 'pwa',
    titleAr: 'تعافي',
    titleEn: 'Taeafi',
    summaryAr:
      'تطبيق ويب تقدمي (PWA) للمساعدة على التعافي من العادات الضارة. يضم تثقيفاً حول العادات، عداد تعافٍ مباشر، مسبحة رقمية، محتوى روحانياً، ودعماً للوضعين الداكن والفاتح — مع خصوصية كاملة حيث تبقى جميع البيانات على جهازك دون خوادم أو تتبع أو حساب.',
    tags: ['PWA', '100% Local', 'Privacy First', 'Dark / Light'],
    liveUrl: 'https://wsl-iq.github.io/teaafi/#home',
    highlightsAr: [
      'يعمل بالكامل دون اتصال أو خوادم أو تتبع',
      'عداد تعافٍ مباشر ومسبحة رقمية تفاعلية',
      'تثقيف ومحتوى روحاني مع دعم الثيم الداكن والفاتح',
    ],
  },
  {
    id: 'pydbg',
    index: '02',
    category: 'python',
    titleAr: 'أداة تحليل بايثون',
    titleEn: 'Pydbg',
    summaryAr:
      'أداة مفتوحة المصدر لتحليل ملفات Python وفحص ملفات .pyc و .pyd و .pyz وأرشيفات ZIP والملفات المرتبطة ببايثون بسهولة ووضوح.',
    tags: ['Open Source', 'Python', 'Bytecode', 'Archives'],
    liveUrl: 'https://wsl-iq.github.io/Pydbg/',
    highlightsAr: [
      'فحص ملفات .pyc و .pyd و .pyz و ZIP',
      'أداة مفتوحة المصدر بسيطة ومباشرة للمطورين',
      'معاينة محلية للامتداد وترويسة الملف مباشرة داخل المتصفح',
    ],
  },
  {
    id: 'istp',
    index: '03',
    category: 'networking',
    titleAr: 'اختبار سرعة الإنترنت و Ping',
    titleEn: 'ISTP · Speed Test Ping',
    summaryAr:
      'اختصار لعبارة Speed Test Ping — أداة لفحص اتصال الإنترنت وعرض 12 مؤشراً شبكياً تفصيلياً تشمل التحميل والرفع بوحدتي Mbps و MB/s، زمن الاستجابة Ping، فقدان الحزم، مزود الخدمة، تفاصيل الخادم، وتقييم ISP.',
    tags: ['Networking', 'Diagnostics', 'Mbps / MB/s', 'CLI Tool'],
    repoUrl: 'https://github.com/wsl-iq/ISTP',
    highlightsAr: [
      'قياس التحميل والرفع بمقياسين (Mbps و MB/s)',
      'حساب Ping بالميلي ثانية ونسبة Packet Loss',
      'عرض بيانات ISP والخادم والمضيف وتقييم الخدمة',
    ],
  },
  {
    id: 'pyexe',
    index: '04',
    category: 'desktop',
    titleAr: 'تحويل بايثون إلى exe',
    titleEn: 'Python-Executable',
    summaryAr:
      'أداة بواجهة رسومية مبنية بـ PyQt5 أو PyQt6 تتيح للمطورين تحويل سكربتات Python (.py) إلى ملفات تنفيذية لنظام Windows (.exe) عبر PyInstaller في الخلفية بواجهة عصرية لإدارة الملفات والمجلدات وخيارات البناء.',
    tags: ['PyQt5 / PyQt6', 'PyInstaller', 'Windows GUI', 'Desktop'],
    liveUrl: 'https://wsl-iq.github.io/Python-Executable/',
    highlightsAr: [
      'واجهة رسومية حديثة مبنية بـ PyQt5 / PyQt6',
      'تكامل مباشر مع PyInstaller وخيارات البناء',
      'إدارة سهلة للملفات والمجلدات والأيقونات',
    ],
  },
];

export interface IstpMetric {
  number: string;
  key: string;
  labelAr: string;
  unit: string;
  descriptionAr: string;
}

export const ISTP_METRICS: IstpMetric[] = [
  {
    number: '01',
    key: 'Download',
    labelAr: 'سرعة التحميل',
    unit: 'Mbps · MB/s',
    descriptionAr: 'فحص سرعة استقبال البيانات من الإنترنت وعرضها بمقياسين متكاملين.',
  },
  {
    number: '02',
    key: 'Upload',
    labelAr: 'سرعة الرفع',
    unit: 'Mbps · MB/s',
    descriptionAr: 'فحص سرعة إرسال البيانات من جهازك إلى الشبكة بوحدتي Mbps و MB/s.',
  },
  {
    number: '03',
    key: 'Ping',
    labelAr: 'زمن الاستجابة',
    unit: 'ms',
    descriptionAr: 'الوقت الذي تستغرقه حزمة البيانات للوصول إلى الخادم والعودة بالميلي ثانية.',
  },
  {
    number: '04',
    key: 'Host',
    labelAr: 'عنوان الاستضافة',
    unit: 'Address',
    descriptionAr: 'يعرض عنوان الاستضافة الخاص بخادم الاختبار المتصل.',
  },
  {
    number: '05',
    key: 'SPONSOR',
    labelAr: 'الجهة الراعية',
    unit: 'Entity',
    descriptionAr: 'يعرض مزود الخدمة من الشركات التجارية أو الجهات الحكومية الراعية.',
  },
  {
    number: '06',
    key: 'ISP',
    labelAr: 'مزود الخدمة',
    unit: 'Provider',
    descriptionAr: 'اسم مزود خدمة الإنترنت الذي تستخدمه حالياً.',
  },
  {
    number: '07',
    key: 'Country',
    labelAr: 'الدولة',
    unit: 'Region',
    descriptionAr: 'اسم الدولة التي أُجري فيها اختبار سرعة الإنترنت.',
  },
  {
    number: '08',
    key: 'URL',
    labelAr: 'رابط الاختبار',
    unit: 'Link',
    descriptionAr: 'رابط مباشر أو لقطة من فحص السرعة للتحقق من التحميل مباشرة.',
  },
  {
    number: '09',
    key: 'Hosted By',
    labelAr: 'المستضيف',
    unit: 'Server',
    descriptionAr: 'اسم المؤسسة أو الخادم الذي يستضيف اختبار السرعة.',
  },
  {
    number: '10',
    key: 'Packet Loss',
    labelAr: 'فقدان الحزم',
    unit: '%',
    descriptionAr: 'النسبة المئوية لحزم البيانات المفقودة أثناء عملية Ping.',
  },
  {
    number: '11',
    key: 'Server ID',
    labelAr: 'معرّف الخادم',
    unit: 'ID',
    descriptionAr: 'معرّف فريد لكل خادم اختبار يفيد عند اختيار الخادم المناسب.',
  },
  {
    number: '12',
    key: 'ISP Rating',
    labelAr: 'تقييم المزود',
    unit: 'Quality',
    descriptionAr: 'تقييم عام لمزود الخدمة بالاعتماد على أداء الاتصال وجودته.',
  },
];

export interface PydbgFormat {
  ext: '.pyc' | '.pyd' | '.pyz' | '.zip';
  title: string;
  descriptionAr: string;
  signatureLabel: string;
  sections: { name: string; role: string }[];
}

export const PYDBG_FORMATS: PydbgFormat[] = [
  {
    ext: '.pyc',
    title: 'Compiled Python Bytecode',
    descriptionAr: 'ملف بايتكود مُترجم تنتجه بيئة Python لتسريع استيراد الوحدات البرمجية.',
    signatureLabel: 'Magic Number · Flags · Timestamp / Hash · Code Object',
    sections: [
      { name: 'Header', role: 'رقم الإصدار السحري، الأعلام، وطابع الوقت أو الـ hash' },
      { name: 'Code Object', role: 'الثوابت، أسماء المتغيرات، وتعليمات البايتكود' },
      { name: 'Debug Info', role: 'ربط السطور البرمجية بملف المصدر الأصلي' },
    ],
  },
  {
    ext: '.pyd',
    title: 'Python Extension Module',
    descriptionAr: 'مكتبة ديناميكية بصيغة Windows DLL تُحمّل كوحدة Python عالية الأداء.',
    signatureLabel: 'PE Header (MZ) · Export Table · PyInit_* Entry',
    sections: [
      { name: 'PE / DOS Header', role: 'ترويسة الملف التنفيذي ومعمارية النظام (x86 / x64)' },
      { name: 'Exports', role: 'دالة التهيئة PyInit_<module> التي يستدعيها Python' },
      { name: 'Dependencies', role: 'المكتبات المرتبطة مثل python3x.dll ووقت التشغيل' },
    ],
  },
  {
    ext: '.pyz',
    title: 'Python Zip Application',
    descriptionAr: 'أرشيف تنفيذي يضم وحدات Python ومكتباتها مضغوطة داخل ملف واحد.',
    signatureLabel: 'Shebang (optional) · ZIP Central Directory · __main__.py',
    sections: [
      { name: 'Archive Entries', role: 'قائمة الوحدات والحزم المضمنة وأحجامها' },
      { name: 'Entry Point', role: 'تحديد __main__.py أو نقطة التشغيل الرئيسية' },
      { name: 'Compression', role: 'طريقة الضغط ونسبة الحجم لكل عنصر' },
    ],
  },
  {
    ext: '.zip',
    title: 'ZIP Archive Container',
    descriptionAr: 'حاوية أرشيف عامة لفحص بنية الملفات المجمعة والمكتبات المرتبطة ببايثون.',
    signatureLabel: 'PK Header (50 4B 03 04) · File Table · CRC32',
    sections: [
      { name: 'File Tree', role: 'استعراض جميع المجلدات والملفات بداخل الأرشيف' },
      { name: 'Python Assets', role: 'رصد وجود ملفات .py و .pyc وبيانات الحزم' },
      { name: 'Integrity', role: 'معلومات الحجم الأصلي والمضغوط وتكامل المحتوى' },
    ],
  },
];

export const TAEAFI_PHRASES: string[] = [
  'سبحان الله',
  'الحمد لله',
  'الله أكبر',
  'أستغفر الله',
];
