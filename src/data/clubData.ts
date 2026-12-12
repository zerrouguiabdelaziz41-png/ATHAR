import {
  ActivityCategory,
  BoardMember,
  ClubActivity,
  ClubEvent,
  ClubMemberRecord,
  EnrollmentRequest,
  HeroSlide,
  NewsArticle,
} from '../types';

export const ERTH_LOGO_PATH = '/assets/aistudio/Glossy___ERTH_Club_Logo_Overlay_4a9e7a0a.png';

export const IMAGES = {
  heroSunset: '/src/assets/images/erth_hero_sunset_1797087206831.jpg',
  campEvent: '/src/assets/images/erth_camp_event_1797087206843.jpg',
  clubBuilding: '/src/assets/images/erth_club_building_1797087207137.jpg',
  techAward: '/src/assets/images/erth_tech_award_1797087207249.jpg',
  workshopSeminar: '/src/assets/images/erth_workshop_seminar_1797087208712.jpg',
  outdoorTeam: '/src/assets/images/erth_outdoor_team_1797087207879.jpg',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    eyebrow: { ar: 'نادي إرث الشبابي', en: 'Erth Youth Club' },
    titlePart1: { ar: 'معاً.. نبدع', en: 'Together.. We Create' },
    titleHighlight: { ar: 'ونصنع الأثر', en: '& Shape Impact' },
    subtitle: {
      ar: 'مجتمع شبابي حيوي يطلق الطاقات ويصنع الفرص ويخدم المجتمع.',
      en: 'A vibrant youth community unlocking potential, creating opportunities, and serving society.',
    },
    image: IMAGES.heroSunset,
  },
  {
    id: 'slide-2',
    eyebrow: { ar: 'مساحة تصنع الفرق', en: 'A Space That Makes a Difference' },
    titlePart1: { ar: 'شغف.. قيادة', en: 'Passion.. Leadership' },
    titleHighlight: { ar: 'وبناء مستدام', en: '& Lasting Legacy' },
    subtitle: {
      ar: 'برامج ثقافية وتقنية وتطوعية متكاملة تصقل المهارات وتبني جيلاً مبدعاً.',
      en: 'Integrated cultural, technical, and volunteer programs designed to elevate youth capabilities.',
    },
    image: IMAGES.outdoorTeam,
  },
  {
    id: 'slide-3',
    eyebrow: { ar: 'مبادرات وإنجازات', en: 'Initiatives & Achievements' },
    titlePart1: { ar: 'من الفكرة', en: 'From an Idea' },
    titleHighlight: { ar: 'إلى الريادة', en: 'To Excellence' },
    subtitle: {
      ar: 'نحتضن المواهب الشابة في بيئة محفزة للابتكار والعمل الجماعي.',
      en: 'Nurturing young talents in an environment built for innovation and teamwork.',
    },
    image: IMAGES.techAward,
  },
];

export const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  {
    id: 'volunteer',
    name: { ar: 'تطوعية', en: 'Volunteer' },
    description: {
      ar: 'مبادرات ميدانية لخدمة المجتمع وتعزيز التكافل الاجتماعي.',
      en: 'Field initiatives serving the community and fostering civic solidarity.',
    },
    accentColor: '#f97316',
  },
  {
    id: 'art',
    name: { ar: 'فنية', en: 'Arts' },
    description: {
      ar: 'ورش الرسم والخط العربي والتصميم الجرافيكي والمسرح الشبابي.',
      en: 'Workshops in fine arts, Arabic calligraphy, design, and youth theater.',
    },
    accentColor: '#ec4899',
  },
  {
    id: 'cultural',
    name: { ar: 'ثقافية', en: 'Cultural' },
    description: {
      ar: 'أندية القراءة والندوات الفكرية والمسابقات الثقافية والخطابة.',
      en: 'Reading circles, intellectual seminars, cultural debates, and public speaking.',
    },
    accentColor: '#10b981',
  },
  {
    id: 'sports',
    name: { ar: 'رياضية', en: 'Sports' },
    description: {
      ar: 'بطولات جماعية ومسارات اللياقة والرحلات الجبلية والأنشطة البدنية.',
      en: 'Team tournaments, fitness tracks, mountain hikes, and athletic leagues.',
    },
    accentColor: '#38bdf8',
  },
  {
    id: 'tech',
    name: { ar: 'تقنية', en: 'Technology' },
    description: {
      ar: 'معسكرات البرمجة والذكاء الاصطناعي والابتكار التقني والهاكاثونات.',
      en: 'Coding bootcamps, AI labs, digital innovation, and youth hackathons.',
    },
    accentColor: '#60a5fa',
  },
  {
    id: 'environmental',
    name: { ar: 'بيئية', en: 'Environmental' },
    description: {
      ar: 'حملات التشجير والاستدامة وإعادة التدوير وحماية الطبيعة.',
      en: 'Reforestation drives, sustainability campaigns, and conservation projects.',
    },
    accentColor: '#84cc16',
  },
  {
    id: 'media',
    name: { ar: 'إعلامية', en: 'Media' },
    description: {
      ar: 'التصوير الفوتوغرافي وصناعة المحتوى والبودكاست والإخراج الرقمي.',
      en: 'Photography, digital storytelling, podcasting, and video production.',
    },
    accentColor: '#94a3b8',
  },
  {
    id: 'social',
    name: { ar: 'اجتماعية', en: 'Social' },
    description: {
      ar: 'لقاءات التعارف وبناء العلاقات المجتمعية وتنمية المهارات الحياتية.',
      en: 'Community gatherings, networking forums, and interpersonal skill-building.',
    },
    accentColor: '#c084fc',
  },
  {
    id: 'scouting',
    name: { ar: 'كشفية', en: 'Scouting' },
    description: {
      ar: 'المخيمات الكشفية والاعتماد على النفس والمغامرات المنظمة.',
      en: 'Outdoor scouting camps, self-reliance expeditions, and team navigation.',
    },
    accentColor: '#2dd4bf',
  },
];

export const INITIAL_ACTIVITIES: ClubActivity[] = [
  {
    id: 'act-reading',
    category: 'cultural',
    title: { ar: 'نشاط المطالعة والقراءة', en: 'Reading & Literary Circle' },
    description: {
      ar: 'جلسات أسبوعية لمناقشة الكتب الفكرية والأدبية وتطوير مهارات التحليل والنقد.',
      en: 'Weekly sessions exploring literature, ideas, and analytical reading skills.',
    },
    schedule: { ar: 'كل ثلاثاء · 5:00 م', en: 'Every Tuesday · 5:00 PM' },
    dateRange: '2025/04/20 - 2025/05/10',
    supervisor: { ar: 'أ. هند الجهني', en: 'Hind Al-Juhani' },
    participantsCount: 34,
    capacity: 45,
    image: IMAGES.workshopSeminar,
    location: { ar: 'مكتبة نادي إرث', en: 'Erth Club Library' },
    status: 'active',
  },
  {
    id: 'act-seminars',
    category: 'cultural',
    title: { ar: 'الندوات الثقافية والحوارية', en: 'Cultural Dialogue Seminars' },
    description: {
      ar: 'حوارات شبابية مفتوحة مع قيادات مجتمعية ومبدعين في مختلف المجالات.',
      en: 'Open youth dialogues with community leaders and creative practitioners.',
    },
    schedule: { ar: 'الخميس · 7:00 م', en: 'Thursdays · 7:00 PM' },
    dateRange: '2025/05/15 - 2025/06/15',
    supervisor: { ar: 'أ. خالد السالم', en: 'Khalid Al-Salem' },
    participantsCount: 42,
    capacity: 60,
    image: IMAGES.techAward,
    location: { ar: 'القاعة الرئيسية - مقر النادي', en: 'Main Hall - Club HQ' },
    status: 'active',
  },
  {
    id: 'act-quiz',
    category: 'tech',
    title: { ar: 'المسابقات الفكرية والتقنية', en: 'Tech & Intellectual Challenges' },
    description: {
      ar: 'تحديات جماعية في البرمجة والابتكار وحل المشكلات لتأهيل فرق النادي للمحافل.',
      en: 'Team challenges in software, innovation, and problem-solving.',
    },
    schedule: { ar: 'السبت · 4:30 م', en: 'Saturdays · 4:30 PM' },
    dateRange: '2025/03/01 - 2025/04/30',
    supervisor: { ar: 'أ. خالد السالم', en: 'Khalid Al-Salem' },
    participantsCount: 28,
    capacity: 40,
    image: IMAGES.workshopSeminar,
    location: { ar: 'مختبر الإبداع التقني', en: 'Tech Innovation Lab' },
    status: 'active',
  },
  {
    id: 'act-volunteer-aid',
    category: 'volunteer',
    title: { ar: 'مبادرة إرث للعطاء المجتمعي', en: 'Erth Community Giving Drive' },
    description: {
      ar: 'تنظيم حملات تطوعية ميدانية لدعم الأسر والأنشطة الخيرية في المدينة المنورة.',
      en: 'Field volunteer campaigns supporting community welfare initiatives in Madinah.',
    },
    schedule: { ar: 'الجمعة · 4:00 م', en: 'Fridays · 4:00 PM' },
    dateRange: '2025/05/01 - 2025/06/01',
    supervisor: { ar: 'أ. سارة القحطاني', en: 'Sara Al-Qahtani' },
    participantsCount: 55,
    capacity: 70,
    image: IMAGES.outdoorTeam,
    location: { ar: 'المدينة المنورة', en: 'Al-Madinah' },
    status: 'active',
  },
  {
    id: 'act-green-earth',
    category: 'environmental',
    title: { ar: 'مبادرة بيئة أجمل والتشجير', en: 'Greener Environment Initiative' },
    description: {
      ar: 'برنامج ميداني لغرس الأشجار ونشر ثقافة الاستدامة البيئية بين الشباب.',
      en: 'Field tree-planting and youth sustainability awareness program.',
    },
    schedule: { ar: 'السبت · 7:30 ص', en: 'Saturdays · 7:30 AM' },
    dateRange: '2025/04/10 - 2025/05/30',
    supervisor: { ar: 'أ. فهد السبيعي', en: 'Fahad Al-Subaie' },
    participantsCount: 38,
    capacity: 50,
    image: IMAGES.outdoorTeam,
    location: { ar: 'منتزه الملك فهد', en: 'King Fahad Park' },
    status: 'active',
  },
  {
    id: 'act-media-lens',
    category: 'media',
    title: { ar: 'استوديو إرث الإعلامي', en: 'Erth Media Studio' },
    description: {
      ar: 'تدريب عملي على التغطيات الصحفية والتصوير الاحترافي وصناعة البودكاست.',
      en: 'Hands-on training in event photography, journalism, and podcasting.',
    },
    schedule: { ar: 'الأربعاء · 6:00 م', en: 'Wednesdays · 6:00 PM' },
    dateRange: '2025/04/15 - 2025/06/10',
    supervisor: { ar: 'أ. عبدالرحمن الغامدي', en: 'Abdulrahman Al-Ghamdi' },
    participantsCount: 24,
    capacity: 30,
    image: IMAGES.clubBuilding,
    location: { ar: 'جناح الإعلام - مقر النادي', en: 'Media Wing - Club HQ' },
    status: 'active',
  },
  {
    id: 'act-scouts',
    category: 'scouting',
    title: { ar: 'الفرقة الكشفية والرحلات', en: 'Scouting & Outdoor Expeditions' },
    description: {
      ar: 'مخيمات خلوية وتدريب على المهارات الكشفية والقيادة الميدانية.',
      en: 'Wilderness camps, scouting skills, and field leadership training.',
    },
    schedule: { ar: 'نهاية كل شهر', en: 'Monthly Weekend' },
    dateRange: '2025/04/22 - 2025/04/25',
    supervisor: { ar: 'أ. محمد العتيبي', en: 'Mohammed Al-Otaibi' },
    participantsCount: 32,
    capacity: 36,
    image: IMAGES.campEvent,
    location: { ar: 'مخيم تريوام - منطقة الشطمات', en: 'Triwam Camp - Al-Shatmat' },
    status: 'upcoming',
  },
  {
    id: 'act-art-studio',
    category: 'art',
    title: { ar: 'مرسم إرث والخط العربي', en: 'Erth Fine Arts & Calligraphy' },
    description: {
      ar: 'إبراز المواهب التشكيلية والخط العربي في معارض فصلية متخصصة.',
      en: 'Nurturing visual artists and calligraphers toward seasonal exhibitions.',
    },
    schedule: { ar: 'الإثنين · 5:30 م', en: 'Mondays · 5:30 PM' },
    dateRange: '2025/05/05 - 2025/06/20',
    supervisor: { ar: 'أ. هند الجهني', en: 'Hind Al-Juhani' },
    participantsCount: 19,
    capacity: 25,
    image: IMAGES.clubBuilding,
    location: { ar: 'مرسم النادي', en: 'Club Art Studio' },
    status: 'active',
  },
  {
    id: 'act-sports-league',
    category: 'sports',
    title: { ar: 'دوري إرث الرياضي', en: 'Erth Sports Championship' },
    description: {
      ar: 'منافسات ودية في كرة القدم واللياقة لتعزيز الروح الرياضية والتآخي.',
      en: 'Friendly football and fitness tournaments promoting teamwork.',
    },
    schedule: { ar: 'الخميس · 8:30 م', en: 'Thursdays · 8:30 PM' },
    dateRange: '2025/05/01 - 2025/05/29',
    supervisor: { ar: 'أ. فهد السبيعي', en: 'Fahad Al-Subaie' },
    participantsCount: 64,
    capacity: 80,
    image: IMAGES.heroSunset,
    location: { ar: 'الملاعب الرياضية - النادي', en: 'Club Sports Grounds' },
    status: 'upcoming',
  },
  {
    id: 'act-social-forum',
    category: 'social',
    title: { ar: 'ملتقى القادة الشباب', en: 'Young Leaders Social Forum' },
    description: {
      ar: 'لقاءات شهرية لتعزيز التواصل بين الأعضاء الجدد والقدامى وتبادل الخبرات.',
      en: 'Monthly gatherings connecting new and senior members to exchange experiences.',
    },
    schedule: { ar: 'الأحد · 7:00 م', en: 'Sundays · 7:00 PM' },
    dateRange: '2025/05/04 - 2025/06/15',
    supervisor: { ar: 'أ. سارة القحطاني', en: 'Sara Al-Qahtani' },
    participantsCount: 47,
    capacity: 60,
    image: IMAGES.outdoorTeam,
    location: { ar: 'ردهة نادي إرث', en: 'Erth Club Lounge' },
    status: 'active',
  },
];

export const CLUB_EVENTS: ClubEvent[] = [
  {
    id: 'evt-camp',
    title: { ar: 'معسكر نادي إرث', en: 'Erth Youth Retreat Camp' },
    description: {
      ar: 'تجربة شبابية مميزة تجمع بين التعلم والمغامرة والعمل الجماعي.',
      en: 'A signature youth experience combining learning, adventure, and teamwork.',
    },
    day: '22',
    month: { ar: 'أبريل', en: 'Apr' },
    year: '2025',
    location: { ar: 'مخيم تريوام - منطقة الشطمات', en: 'Triwam Camp - Al-Shatmat Area' },
    time: { ar: '4:00 عصراً - 10:00 مساءً', en: '4:00 PM - 10:00 PM' },
    image: IMAGES.campEvent,
    seatsLeft: 14,
    category: { ar: 'كشفية واجتماعية', en: 'Scouting & Social' },
  },
  {
    id: 'evt-hackathon',
    title: { ar: 'ملتقى الإبداع التقني والبرمجة', en: 'Tech Innovation & Coding Forum' },
    description: {
      ar: 'تحدي لمدة يومين لتصميم حلول تقنية تخدم العمل المجتمعي والتطوعي.',
      en: 'Two-day challenge building software solutions for community impact.',
    },
    day: '08',
    month: { ar: 'مايو', en: 'May' },
    year: '2025',
    location: { ar: 'مقر نادي إرث - القاعة الكبرى', en: 'Erth Club HQ - Main Hall' },
    time: { ar: '5:00 مساءً - 9:30 مساءً', en: '5:00 PM - 9:30 PM' },
    image: IMAGES.techAward,
    seatsLeft: 22,
    category: { ar: 'تقنية', en: 'Technology' },
  },
  {
    id: 'evt-dialogue',
    title: { ar: 'أمسية الحوار الثقافي المفتوح', en: 'Open Cultural Dialogue Evening' },
    description: {
      ar: 'لقاء تفاعلي لمناقشة دور الشباب في حفظ الإرث الثقافي وصناعة المستقبل.',
      en: 'Interactive evening discussing youth leadership in cultural heritage and future-making.',
    },
    day: '19',
    month: { ar: 'مايو', en: 'May' },
    year: '2025',
    location: { ar: 'حديقة النادي المفتوحة', en: 'Club Open Courtyard' },
    time: { ar: '6:30 مساءً - 9:00 مساءً', en: '6:30 PM - 9:00 PM' },
    image: IMAGES.outdoorTeam,
    seatsLeft: 30,
    category: { ar: 'ثقافية', en: 'Cultural' },
  },
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'news-tech-win',
    category: 'competitions',
    categoryLabel: { ar: 'نتائج المسابقات', en: 'Competition Results' },
    title: {
      ar: 'فوز فريق نادي إرث بالمركز الأول في مسابقة الإبداع التقني',
      en: 'Erth Club Team Wins First Place at the Tech Innovation Competition',
    },
    summary: {
      ar: 'حقق فريق نادي إرث المركز الأول في مسابقة الإبداع التقني على مستوى الأندية الشبابية وذلك بفضل جهودهم المميزة وإبداعهم في تقديم الحلول التقنية.',
      en: 'Erth Club secured first place among regional youth clubs thanks to outstanding teamwork and innovative technical solutions.',
    },
    body: [
      {
        ar: 'حقق فريق نادي إرث المركز الأول في مسابقة الإبداع التقني على مستوى الأندية الشبابية، وذلك بفضل جهودهم المميزة وإبداعهم في تقديم الحلول التقنية الذكية التي تخدم المبادرات المجتمعية.',
        en: 'The Erth Club team claimed first place in the regional Youth Clubs Tech Innovation Competition, driven by disciplined collaboration and practical software design for community initiatives.',
      },
      {
        ar: 'وقد تم تكريم الفريق خلال الحفل الختامي الذي أقيم في قاعة الابتكار، بحضور عدد من الشخصيات الناشطة في المجال الشبابي والتقني، حيث أشادت لجنة التحكيم بجودة التنفيذ وتكامل الأدوار بين أعضاء الفريق.',
        en: 'The team was honored during the closing ceremony at the Innovation Hall in the presence of youth and technology leaders, with judges praising the execution quality and team synergy.',
      },
    ],
    quote: {
      ar: '« فخر بكم ... وإبداعكم مستمر »',
      en: '"Proud of you ... and your creativity continues"',
    },
    date: { ar: '15 أبريل 2025', en: 'April 15, 2025' },
    author: { ar: 'إدارة النادي', en: 'Club Administration' },
    image: IMAGES.techAward,
    gallery: [IMAGES.techAward, IMAGES.workshopSeminar, IMAGES.clubBuilding, IMAGES.outdoorTeam],
  },
  {
    id: 'news-innovation-trip',
    category: 'gallery',
    categoryLabel: { ar: 'التغطيات المصورة', en: 'Photo Coverage' },
    title: {
      ar: 'تغطية مصورة لرحلة النادي إلى مركز الابتكار',
      en: 'Photo Coverage of the Club Visit to the Innovation Center',
    },
    summary: {
      ar: 'نشر النادي مجموعة من الصور المميزة لرحلة الأعضاء إلى مركز الابتكار، والتي تضمنت جولات تعريفية وورش عمل ملهمة.',
      en: 'Highlights from the members’ guided visit to the Innovation Center featuring interactive labs and workshops.',
    },
    body: [
      {
        ar: 'نظم نادي إرث زيارة ميدانية مميزة لأعضاء اللجنتين التقنية والإعلامية إلى مركز الابتكار الإقليمي، شملت جولة في مختبرات النمذجة السريعة والاستديوهات الرقمية.',
        en: 'Erth Club organized an enriching field visit for members of the Technology and Media committees to the Regional Innovation Center, touring rapid prototyping labs and digital studios.',
      },
      {
        ar: 'وتخلل الزيارة ورشة عمل تطبيقية حول تحويل الأفكار الشبابية إلى مشاريع مستدامة ذات أثر ملموس في المجتمع المحلي.',
        en: 'The visit included a hands-on workshop focused on turning youth ideas into sustainable community-impact projects.',
      },
    ],
    quote: {
      ar: '« المعرفة الميدانية تصنع الفرق الحقيقي »',
      en: '"Hands-on learning creates real impact"',
    },
    date: { ar: '10 أبريل 2025', en: 'April 10, 2025' },
    author: { ar: 'اللجنة الإعلامية', en: 'Media Committee' },
    image: IMAGES.clubBuilding,
    gallery: [IMAGES.clubBuilding, IMAGES.workshopSeminar, IMAGES.heroSunset, IMAGES.techAward],
  },
  {
    id: 'news-coding-achievement',
    category: 'achievements',
    categoryLabel: { ar: 'إنجازات الأعضاء', en: 'Member Achievements' },
    title: {
      ar: 'إنجاز جديد لعضو من النادي في مجال البرمجة',
      en: 'New Programming Achievement by an Erth Club Member',
    },
    summary: {
      ar: 'حقق العضو محمد السبيعي إنجازاً مميزاً بحصوله على المركز الثاني في مسابقة البرمجة التنافسية على مستوى المنطقة.',
      en: 'Club member Mohammed Al-Subaie earned second place in the regional competitive programming championship.',
    },
    body: [
      {
        ar: 'هنأت إدارة نادي إرث العضو محمد السبيعي بمناسبة فوزه بالمركز الثاني في بطولة البرمجة التنافسية، بعد اجتيازه ثلاث مراحل من التحديات الخوارزمية.',
        en: 'Erth Club administration congratulated member Mohammed Al-Subaie on securing second place in the Competitive Programming Championship after clearing three rounds of algorithmic challenges.',
      },
      {
        ar: 'ويأتي هذا الإنجاز ثمرة للاستعداد المستمر في معسكرات اللجنة التقنية بالنادي وجلسات التدريب الأسبوعية.',
        en: 'This milestone reflects ongoing preparation within the club’s Technology Committee bootcamps and weekly peer practice sessions.',
      },
    ],
    quote: {
      ar: '« كل إنجاز فردي هو فخر لجميع أسرة إرث »',
      en: '"Every member achievement is a source of pride for the entire Erth family"',
    },
    date: { ar: '5 أبريل 2025', en: 'April 5, 2025' },
    author: { ar: 'اللجنة التقنية', en: 'Tech Committee' },
    image: IMAGES.workshopSeminar,
    gallery: [IMAGES.workshopSeminar, IMAGES.techAward, IMAGES.clubBuilding, IMAGES.outdoorTeam],
  },
  {
    id: 'news-leadership-course',
    category: 'general',
    categoryLabel: { ar: 'أخبار عامة', en: 'General News' },
    title: {
      ar: 'إعلان عن فتح باب التسجيل في دورة القيادة الشبابية',
      en: 'Registration Open for the Youth Leadership Course',
    },
    summary: {
      ar: 'يعلن نادي إرث عن فتح باب التسجيل في دورة تنمية مهارات القيادة وصناعة التأثير الإيجابي في المجتمع.',
      en: 'Erth Club announces open registration for its intensive program on youth leadership and positive community impact.',
    },
    body: [
      {
        ar: 'أعلن نادي إرث عن إطلاق النسخة الجديدة من برنامج القيادة الشبابية، والذي يمتد على مدار أربعة أسابيع بمشاركة نخبة من المدربين المعتمدين.',
        en: 'Erth Club announced the new edition of its four-week Youth Leadership Program led by certified mentors and community organizers.',
      },
      {
        ar: 'يركز البرنامج على مهارات التخطيط الاستراتيجي، إدارة الفرق التطوعية، وبناء المبادرات الثقافية والاجتماعية.',
        en: 'The curriculum emphasizes strategic planning, volunteer team coordination, and designing cultural and social initiatives.',
      },
    ],
    quote: {
      ar: '« نصنع قادة الغد بوعي ومسؤولية »',
      en: '"Shaping tomorrow’s leaders with awareness and responsibility"',
    },
    date: { ar: '1 أبريل 2025', en: 'April 1, 2025' },
    author: { ar: 'إدارة البرامج', en: 'Programs Office' },
    image: IMAGES.outdoorTeam,
    gallery: [IMAGES.outdoorTeam, IMAGES.heroSunset, IMAGES.campEvent, IMAGES.clubBuilding],
  },
];

export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: 'bm-1',
    name: { ar: 'أ. محمد العتيبي', en: 'Mohammed Al-Otaibi' },
    role: { ar: 'المشرف العام', en: 'General Supervisor' },
    gender: 'male',
    bio: {
      ar: 'يقود التوجه الاستراتيجي لنادي إرث ويشرف على الشراكات المجتمعية.',
      en: 'Leads Erth Club strategic direction and oversees community partnerships.',
    },
  },
  {
    id: 'bm-2',
    name: { ar: 'أ. فهد السبيعي', en: 'Fahad Al-Subaie' },
    role: { ar: 'نائب المشرف', en: 'Deputy Supervisor' },
    gender: 'male',
    bio: {
      ar: 'يشرف على متابعة اللجان التنفيذية وضمان جودة الفعاليات الموسمية.',
      en: 'Oversees executive committees and seasonal event quality.',
    },
  },
  {
    id: 'bm-3',
    name: { ar: 'أ. هند الجهني', en: 'Hind Al-Juhani' },
    role: { ar: 'رئيسة اللجنة الثقافية', en: 'Head of Cultural Committee' },
    gender: 'female',
    bio: {
      ar: 'تدير أندية القراءة والندوات الثقافية والمسابقات الفكرية.',
      en: 'Leads reading circles, cultural seminars, and intellectual contests.',
    },
  },
  {
    id: 'bm-4',
    name: { ar: 'أ. عبدالرحمن الغامدي', en: 'Abdulrahman Al-Ghamdi' },
    role: { ar: 'رئيس اللجنة الإعلامية', en: 'Head of Media Committee' },
    gender: 'male',
    bio: {
      ar: 'مسؤول عن التوثيق الإعلامي والتغطيات المصورة والهوية الرقمية للنادي.',
      en: 'Directs media documentation, visual coverage, and club communications.',
    },
  },
  {
    id: 'bm-5',
    name: { ar: 'أ. سارة القحطاني', en: 'Sara Al-Qahtani' },
    role: { ar: 'رئيسة اللجنة التطوعية', en: 'Head of Volunteer Committee' },
    gender: 'female',
    bio: {
      ar: 'تنسق المبادرات التطوعية وبرامج خدمة المجتمع واستقطاب المتطوعين.',
      en: 'Coordinates volunteer campaigns, outreach programs, and member engagement.',
    },
  },
];

export const INITIAL_REQUESTS: EnrollmentRequest[] = [
  {
    id: 'req-1',
    applicantName: { ar: 'أحمد محمد', en: 'Ahmed Mohammed' },
    activityId: 'act-reading',
    activityTitle: { ar: 'نشاط المطالعة', en: 'Reading Activity' },
    date: '2025/05/10',
    status: 'approved',
    gender: 'male',
  },
  {
    id: 'req-2',
    applicantName: { ar: 'نور خالد', en: 'Noor Khalid' },
    activityId: 'act-seminars',
    activityTitle: { ar: 'الندوات الثقافية', en: 'Cultural Seminars' },
    date: '2025/05/08',
    status: 'pending',
    gender: 'female',
  },
  {
    id: 'req-3',
    applicantName: { ar: 'يوسف علي', en: 'Youssef Ali' },
    activityId: 'act-quiz',
    activityTitle: { ar: 'المسابقات الفكرية', en: 'Intellectual Contests' },
    date: '2025/05/05',
    status: 'rejected',
    gender: 'male',
  },
  {
    id: 'req-4',
    applicantName: { ar: 'ريم عبدالله', en: 'Reem Abdullah' },
    activityId: 'act-volunteer-aid',
    activityTitle: { ar: 'مبادرة إرث للعطاء', en: 'Erth Giving Drive' },
    date: '2025/05/11',
    status: 'pending',
    gender: 'female',
  },
];

export const INITIAL_MEMBERS_LIST: ClubMemberRecord[] = [
  {
    id: 'mem-1',
    name: { ar: 'أحمد العتيبي', en: 'Ahmed Al-Otaibi' },
    email: 'ahmed@erth-club.org',
    role: 'member',
    committee: { ar: 'اللجنة الثقافية', en: 'Cultural Committee' },
    joinedDate: '2024/09/12',
    status: 'active',
    gender: 'male',
  },
  {
    id: 'mem-2',
    name: { ar: 'خالد السالم', en: 'Khalid Al-Salem' },
    email: 'khalid@erth-club.org',
    role: 'supervisor',
    committee: { ar: 'فريق الندوات', en: 'Seminars Team' },
    joinedDate: '2023/02/04',
    status: 'active',
    gender: 'male',
  },
  {
    id: 'mem-3',
    name: { ar: 'سارة الحربي', en: 'Sara Al-Harbi' },
    email: 'sara@erth-club.org',
    role: 'admin',
    committee: { ar: 'الإدارة العليا', en: 'Administration' },
    joinedDate: '2021/01/15',
    status: 'active',
    gender: 'female',
  },
  {
    id: 'mem-4',
    name: { ar: 'نور خالد', en: 'Noor Khalid' },
    email: 'noor@erth-club.org',
    role: 'member',
    committee: { ar: 'اللجنة الإعلامية', en: 'Media Committee' },
    joinedDate: '2025/01/20',
    status: 'active',
    gender: 'female',
  },
  {
    id: 'mem-5',
    name: { ar: 'يوسف علي', en: 'Youssef Ali' },
    email: 'youssef@erth-club.org',
    role: 'member',
    committee: { ar: 'اللجنة التقنية', en: 'Tech Committee' },
    joinedDate: '2024/11/03',
    status: 'active',
    gender: 'male',
  },
];

export const CLUB_CONTACT_INFO = {
  location: { ar: 'مقر النادي - المدينة المنورة', en: 'Club HQ - Al-Madinah Al-Munawwarah' },
  hours: { ar: 'من 4:00 م إلى 10:00 م', en: '4:00 PM to 10:00 PM' },
  phone: '+966 50 123 4567',
  email: 'info@erth-club.org',
};
