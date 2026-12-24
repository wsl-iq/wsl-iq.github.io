export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'الرئيسية', href: '#home' },
  { id: 'projects', label: 'المشاريع', href: '#projects' },
  { id: 'services', label: 'الخدمات', href: '#services' },
  { id: 'about', label: 'من أنا', href: '#about' },
  { id: 'skills', label: 'المهارات', href: '#skills' },
  { id: 'process', label: 'طريقة العمل', href: '#process' },
  { id: 'contact', label: 'تواصل معي', href: '#contact' },
];

export const HERO_ROLES: string[] = [
  'مطور برمجيات مستقل',
  'مطور تطبيقات الويب والموبايل',
  'مطور برامج سطح المكتب و CLI',
  'مصمم واجهات وتجربة المستخدم UX/UI',
];

export interface AboutDomain {
  id: string;
  index: string;
  titleAr: string;
  titleEn: string;
  summary: string;
}

export const ABOUT_DOMAINS: AboutDomain[] = [
  {
    id: 'desktop',
    index: '01',
    titleAr: 'تطبيقات سطح المكتب و CLI',
    titleEn: 'Desktop · GUI · CLI',
    summary: 'برامج عملية، أدوات سطر أوامر، وواجهات رسومية سريعة ومنظمة تخدم سير العمل اليومي.',
  },
  {
    id: 'web',
    index: '02',
    titleAr: 'تطبيقات الويب الحديثة',
    titleEn: 'Web Applications',
    summary: 'مواقع وتطبيقات ويب تفاعلية متجاوبة ببنية برمجية واضحة وسهلة الصيانة.',
  },
  {
    id: 'mobile',
    index: '03',
    titleAr: 'تطبيقات الهواتف المحمولة',
    titleEn: 'Mobile Applications',
    summary: 'تجارب موبايل سلسة تركز على بساطة التنقل ووضوح الواجهة والأداء المتوازن.',
  },
  {
    id: 'uxui',
    index: '04',
    titleAr: 'أدوات المطورين وتجربة المستخدم',
    titleEn: 'Developer Tools · UX/UI',
    summary: 'تحويل الأفكار التقنية إلى واجهات مفهومة وتجربة استخدام متسقة ومريحة.',
  },
];

export interface ServiceItem {
  id: string;
  index: string;
  titleAr: string;
  titleEn: string;
  description: string;
  projectTypeValue: ProjectTypeOption;
  capabilities: string[];
  visualKey: 'web' | 'mobile' | 'desktop' | 'design';
}

export type ProjectTypeOption =
  | 'Web Application'
  | 'Mobile Application'
  | 'Desktop Application'
  | 'Website Development'
  | 'UX/UI Design'
  | 'Custom Software'
  | 'Other';

export const PROJECT_TYPES: { value: ProjectTypeOption; labelAr: string; labelEn: string }[] = [
  { value: 'Web Application', labelAr: 'تطبيق ويب', labelEn: 'Web Application' },
  { value: 'Mobile Application', labelAr: 'تطبيق هاتف محمول', labelEn: 'Mobile Application' },
  { value: 'Desktop Application', labelAr: 'برنامج سطح مكتب', labelEn: 'Desktop Application' },
  { value: 'Website Development', labelAr: 'تطوير موقع إلكتروني', labelEn: 'Website Development' },
  { value: 'UX/UI Design', labelAr: 'تصميم واجهات وتجربة مستخدم', labelEn: 'UX/UI Design' },
  { value: 'Custom Software', labelAr: 'برنامج أو نظام مخصص', labelEn: 'Custom Software' },
  { value: 'Other', labelAr: 'أخرى', labelEn: 'Other' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-apps',
    index: '01',
    titleAr: 'تطبيقات الويب',
    titleEn: 'Web Applications',
    description:
      'تطوير تطبيقات ويب حديثة ومتجاوبة وتفاعلية، ببنية برمجية منظمة ووظائف عملية تلائم احتياجات مشروعك.',
    projectTypeValue: 'Web Application',
    capabilities: ['واجهات متجاوبة', 'تفاعل سلس', 'بنية منظمة'],
    visualKey: 'web',
  },
  {
    id: 'mobile-apps',
    index: '02',
    titleAr: 'تطبيقات الهواتف المحمولة',
    titleEn: 'Mobile Applications',
    description:
      'بناء تطبيقات موبايل بواجهات بديهية وتنقل سلس وتجربة استخدام عصرية تناسب مختلف أحجام الشاشات.',
    projectTypeValue: 'Mobile Application',
    capabilities: ['واجهات بديهية', 'تنقل سريع', 'تجربة عصرية'],
    visualKey: 'mobile',
  },
  {
    id: 'desktop-apps',
    index: '03',
    titleAr: 'برامج سطح المكتب',
    titleEn: 'Desktop Applications',
    description:
      'تطوير برامج سطح مكتب قوية بواجهات رسومية GUI، وأدوات سطر أوامر CLI، وحلول إنتاجية مخصصة.',
    projectTypeValue: 'Desktop Application',
    capabilities: ['واجهات GUI', 'أدوات CLI', 'حلول إنتاجية'],
    visualKey: 'desktop',
  },
  {
    id: 'ux-ui',
    index: '04',
    titleAr: 'تصميم واجهات وتجربة المستخدم',
    titleEn: 'UX/UI Design',
    description:
      'تصميم واجهات وتجارب مستخدم واضحة ومريحة، مع تركيز دقيق على سهولة الاستخدام والاتساق والجودة البصرية.',
    projectTypeValue: 'UX/UI Design',
    capabilities: ['سهولة الاستخدام', 'اتساق بصري', 'تنظيم المحتوى'],
    visualKey: 'design',
  },
];

export interface SyntaxTheme {
  keywords: string;
  decorators: string;
  classes: string;
  functions: string;
  types: string;
  strings: string;
  literals: string;
  variables: string;
  operators: string;
  punctuation: string;
}

export interface SkillLanguage {
  id: 'python' | 'javascript' | 'cpp';
  name: string;
  subtitleAr: string;
  descriptionAr: string;
  fileName: string;
  useCases: string[];
  code: string;
  outputPreview: string;
  syntaxTheme?: SyntaxTheme;
}

export const SKILL_LANGUAGES: SkillLanguage[] = [
  {
    id: 'python',
    name: 'Python',
    subtitleAr: 'الأتمتة، أدوات سطر الأوامر، وتطبيقات سطح المكتب',
    descriptionAr:
      'لغة مرنة وواضحة أعتمد عليها في بناء أدوات المطورين، تطبيقات CLI و GUI، ومعالجة البيانات وتنظيم المهام البرمجية بسرعة ودقة.',
    fileName: 'cli_tool.py',
    useCases: ['CLI Tools', 'Desktop GUI', 'Automation', 'Developer Utilities'],
    code: `from pathlib import Path
from dataclasses import dataclass

@dataclass(frozen=True)
class ProjectTask:
    name: str
    target: str

def plan_workspace(root: Path, tasks: list[ProjectTask]) -> list[str]:
    summary: list[str] = []
    for task in tasks:
        path = root / task.target
        summary.append(f"ready -> {task.name} ({path.as_posix()})")
    return summary

if __name__ == "__main__":
    tasks = [
        ProjectTask("core-engine", "src/core"),
        ProjectTask("ui-shell", "src/interface"),
    ]
    for line in plan_workspace(Path("app"), tasks):
        print(line)`,
    outputPreview: `ready -> core-engine (app/src/core)
ready -> ui-shell (app/src/interface)`,
    syntaxTheme: {
      keywords: '#c792ea',
      decorators: '#82aaff',
      classes: '#ffcb6b',
      functions: '#82aaff',
      types: '#ffcb6b',
      strings: '#c3e88d',
      literals: '#f78c6c',
      variables: '#e2e4db',
      operators: '#89ddff',
      punctuation: '#cdd6f4',
    },
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    subtitleAr: 'تطبيقات الويب التفاعلية والواجهات الحديثة',
    descriptionAr:
      'الأساس لتطوير تطبيقات ويب ديناميكية متجاوبة، بناء تجارب مستخدم تفاعلية، وربط الواجهات بسلاسة مع مختلف الأنظمة.',
    fileName: 'workflow.js',
    useCases: ['Web Apps', 'Interactive UI', 'Frontend Architecture', 'APIs'],
    code: `const buildWorkflow = (stages) => {
  return stages.map((stage, index) => ({
    step: String(index + 1).padStart(2, "0"),
    stage,
    status: "structured",
  }));
};

const pipeline = buildWorkflow([
  "Understanding",
  "Planning",
  "Development",
  "Delivery",
]);

for (const item of pipeline) {
  console.log(\`\${item.step} — \${item.stage} [\${item.status}]\`);
}`,
    outputPreview: `01 — Understanding [structured]
02 — Planning [structured]
03 — Development [structured]
04 — Delivery [structured]`,
    syntaxTheme: {
      keywords: '#c792ea',
      decorators: '#ffcb6b',
      classes: '#ffcb6b',
      functions: '#82aaff',
      types: '#ffcb6b',
      strings: '#c3e88d',
      literals: '#f78c6c',
      variables: '#e2e4db',
      operators: '#89ddff',
      punctuation: '#cdd6f4',
    },
  },
  {
    id: 'cpp',
    name: 'C / C++',
    subtitleAr: 'الأداء العالي، البرمجة القريبة من النظام، وبرامج سطح المكتب',
    descriptionAr:
      'أساس متين لبناء البرمجيات التي تتطلب سرعة تنفيذ وتحكماً دقيقاً في الذاكرة والموارد وهيكلة الأنظمة.',
    fileName: 'scheduler.cpp',
    useCases: ['Performance', 'System Tools', 'Desktop Software', 'Algorithms'],
    code: `#include <iostream>
#include <string>
#include <vector>

struct Module {
    std::string name;
    std::string layer;
};

int main() {
    const std::vector<Module> modules = {
        {"memory_pool", "core"},
        {"cli_parser",  "interface"},
        {"renderer",    "presentation"},
    };

    for (const auto& m : modules) {
        std::cout << m.layer << "::" << m.name << "\\n";
    }
    return 0;
}`,
    outputPreview: `core::memory_pool
interface::cli_parser
presentation::renderer`,
    syntaxTheme: {
      keywords: '#c792ea',
      decorators: '#f78c6c',
      classes: '#ffcb6b',
      functions: '#82aaff',
      types: '#b8d96b',
      strings: '#c3e88d',
      literals: '#f78c6c',
      variables: '#e2e4db',
      operators: '#89ddff',
      punctuation: '#cdd6f4',
    },
  },
];

export const FOCUS_LABELS: string[] = [
  'Web Applications',
  'Desktop Software',
  'Mobile Applications',
  'GUI',
  'CLI',
  'UX/UI Design',
  'Developer Tools',
  'Clean Architecture',
];

export interface ProcessStage {
  id: string;
  number: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  detailAr: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: 'understanding',
    number: '01',
    titleAr: 'الفهم',
    titleEn: 'Understanding',
    descriptionAr: 'فهم متطلبات المشروع وأهدافك بدقة، وتحديد المشكلة الفعلية التي يجب حلها.',
    detailAr: 'نبدأ بمناقشة واضحة للفكرة، الفئة المستهدفة، والوظائف الأساسية قبل كتابة أي سطر برمجي.',
  },
  {
    id: 'planning',
    number: '02',
    titleAr: 'التخطيط',
    titleEn: 'Planning',
    descriptionAr: 'تخطيط البنية البرمجية، تسلسل الوظائف، وتجربة المستخدم لضمان مسار عمل متماسك.',
    detailAr: 'رسم الهيكل التقني واختيار التقنيات الأنسب وتحديد مراحل التنفيذ بوضوح منذ البداية.',
  },
  {
    id: 'development',
    number: '03',
    titleAr: 'التطوير',
    titleEn: 'Development',
    descriptionAr: 'بناء الحل البرمجي مع الاهتمام بجودة الشفرة، الأداء المتوازن، وقابلية الصيانة والتطوير.',
    detailAr: 'تنفيذ منظم ومقسّم يجمع بين استقرار المنطق البرمجي ودقة تفاصيل الواجهة.',
  },
  {
    id: 'delivery',
    number: '04',
    titleAr: 'التسليم',
    titleEn: 'Delivery',
    descriptionAr: 'اختبار المشروع، صقل التفاصيل النهائية، وتسليمه جاهزاً للاستخدام الفعلي.',
    detailAr: 'مراجعة التوافق والأداء على الأجهزة المختلفة للتأكد من أن التجربة النهائية متكاملة.',
  },
];

export const MARQUEE_ITEMS: string[] = [
  'Web Applications',
  'Desktop Software',
  'Mobile Applications',
  'GUI & CLI Tools',
  'UX/UI Design',
  'Python',
  'JavaScript',
  'C / C++',
];
