// تست بارگذاری فایل
console.log('🔥 script.js بارگذاری شد!');

// ---------------- تنظیمات پویا براساس جایگاه انگشت‌ها ----------------
// ترتیب معرفی حروف براساس جایگاه روی کیبورد فارسی (Home Row اول)
const INTRO_ORDER = [
  // مرحله 1: انگشت اشاره راست و چپ (Home Position) - ب, ت
  'ب', 'ت',
  // مرحله 2: انگشت وسط راست و چپ - ی, ن
  'ی', 'ن', 
  // مرحله 3: انگشت حلقه راست و چپ - س, م
  'س', 'م',
  // مرحله 4: انگشت کوچک راست و چپ - ش, ک
  'ش', 'ک',
  // مرحله 5: حروف اضافی Home Row - ل, ا
  'ل', 'ا',
  // مرحله 6: حروف بالایی انگشت اشاره - ق, ع
  'ق', 'ع',
  // مرحله 7: حروف بالایی انگشت وسط - ف, ه
  'ف', 'ه',
  // مرحله 8: حروف بالایی انگشت حلقه - ث, خ
  'ث', 'خ',
  // مرحله 9: حروف بالایی انگشت کوچک - ص, ح
  'ص', 'ح',
  // مرحله 10: حروف بالایی گوشه - ض, غ
  'ض', 'غ',
  // مرحله 11: حروف پایینی انگشت اشاره - ر, د
  'ر', 'د',
  // مرحله 12: حروف پایینی انگشت وسط - ز, و
  'ز', 'و',
  // مرحله 13: حروف پایینی انگشت حلقه - ط, .
  'ط', '.',
  // مرحله 14: حروف پایینی انگشت کوچک - ظ, /
  'ظ', '/',
  // مرحله 15: علائم نگارشی و حروف باقی‌مانده
  '،', 'ج',
  // مرحله 16: حروف گم‌شده - پ, ذ
  'پ', 'ذ',
  // مرحله 17: حروف گم‌شده - چ, گ
  'چ', 'گ'
];

// ---------------- نقشه انگشت‌ها برای هر حرف ----------------
const FINGER_MAPPING = {
  // ردیف اول - انگشت‌های دست چپ
  'ض': { finger: 'little', hand: 'left', description: 'انگشت کوچک چپ' },
  'ص': { finger: 'ring', hand: 'left', description: 'انگشت حلقه چپ' },
  'ث': { finger: 'middle', hand: 'left', description: 'انگشت وسط چپ' },
  'ق': { finger: 'index', hand: 'left', description: 'انگشت اشاره چپ' },
  'ف': { finger: 'index', hand: 'left', description: 'انگشت اشاره چپ' },
  
  // ردیف اول - انگشت‌های دست راست
  'غ': { finger: 'index', hand: 'right', description: 'انگشت اشاره راست' },
  'ع': { finger: 'index', hand: 'right', description: 'انگشت اشاره راست' },
  'ه': { finger: 'middle', hand: 'right', description: 'انگشت وسط راست' },
  'خ': { finger: 'ring', hand: 'right', description: 'انگشت حلقه راست' },
  'ح': { finger: 'little', hand: 'right', description: 'انگشت کوچک راست' },
  
  // ردیف دوم - انگشت‌های دست چپ
  'ش': { finger: 'little', hand: 'left', description: 'انگشت کوچک چپ' },
  'س': { finger: 'ring', hand: 'left', description: 'انگشت حلقه چپ' },
  'ی': { finger: 'middle', hand: 'left', description: 'انگشت وسط چپ' },
  'ب': { finger: 'index', hand: 'left', description: 'انگشت اشاره چپ' },
  'ل': { finger: 'index', hand: 'left', description: 'انگشت اشاره چپ' },
  
  // ردیف دوم - انگشت‌های دست راست
  'ا': { finger: 'index', hand: 'right', description: 'انگشت اشاره راست' },
  'ت': { finger: 'index', hand: 'right', description: 'انگشت اشاره راست' },
  'ن': { finger: 'middle', hand: 'right', description: 'انگشت وسط راست' },
  'م': { finger: 'ring', hand: 'right', description: 'انگشت حلقه راست' },
  'ک': { finger: 'little', hand: 'right', description: 'انگشت کوچک راست' },
  
  // ردیف سوم - انگشت‌های دست چپ
  'ظ': { finger: 'little', hand: 'left', description: 'انگشت کوچک چپ' },
  'ط': { finger: 'ring', hand: 'left', description: 'انگشت حلقه چپ' },
  'ز': { finger: 'middle', hand: 'left', description: 'انگشت وسط چپ' },
  'ر': { finger: 'index', hand: 'left', description: 'انگشت اشاره چپ' },
  'ذ': { finger: 'index', hand: 'left', description: 'انگشت اشاره چپ' },
  
  // ردیف سوم - انگشت‌های دست راست
  'د': { finger: 'index', hand: 'right', description: 'انگشت اشاره راست' },
  'پ': { finger: 'index', hand: 'right', description: 'انگشت اشاره راست' },
  'و': { finger: 'middle', hand: 'right', description: 'انگشت وسط راست' },
  '.': { finger: 'ring', hand: 'right', description: 'انگشت حلقه راست' },
  '/': { finger: 'little', hand: 'right', description: 'انگشت کوچک راست' },
  
  // حروف اضافی
  'ج': { finger: 'little', hand: 'right', description: 'انگشت کوچک راست' },
  'چ': { finger: 'little', hand: 'right', description: 'انگشت کوچک راست' },
  'گ': { finger: 'little', hand: 'right', description: 'انگشت کوچک راست' },
  '،': { finger: 'index', hand: 'left', description: 'انگشت اشاره چپ' }
};

// ---------------- کلمات معنادار برای هر مرحله ----------------
// کلمات دور اول: فقط حروف جدید هر مرحله
const FIRST_ROUND_WORDS = {
  0: ['بب', 'تت', 'بت', 'تب', 'ببت', 'تتب', 'بتب', 'تبت', 'ببتت', 'تتبب', 'بتتب', 'تببت', 'ببت', 'تتب', 'بتبت', 'تبتب'], // مرحله 1: فقط ب, ت
  1: ['یی', 'نن', 'ین', 'نی', 'یین', 'ننی', 'ینی', 'نین', 'یینن', 'ننیی', 'یننی', 'نییی', 'یین', 'ننی', 'ینین', 'نینی'], // مرحله 2: فقط ی, ن
  2: ['سس', 'مم', 'سم', 'مس', 'سسم', 'ممس', 'سمس', 'مسم', 'سسمم', 'ممسس', 'سممس', 'مسسم', 'سسم', 'ممس', 'سمسم', 'مسمس'], // مرحله 3: فقط س, م
  3: ['شش', 'کک', 'شک', 'کش', 'ششک', 'ککش', 'شکش', 'کشک', 'ششکک', 'ککشش', 'شککش', 'کششک', 'ششک', 'ککش', 'شکشک', 'کشکش'], // مرحله 4: فقط ش, ک
  4: ['لل', 'اا', 'لا', 'ال', 'للا', 'اال', 'لال', 'الا', 'للاا', 'االل', 'لاال', 'اللا', 'للا', 'اال', 'لالا', 'الال'], // مرحله 5: فقط ل, ا
  5: ['قق', 'عع', 'قع', 'عق', 'ققع', 'ععق', 'قعق', 'عقع', 'ققعع', 'ععقق', 'قععق', 'عققع', 'ققع', 'ععق', 'قعقع', 'عقعق'], // مرحله 6: فقط ق, ع
  6: ['فف', 'هه', 'فه', 'هف', 'ففه', 'ههف', 'فهف', 'هفه', 'ففهه', 'ههفف', 'فههف', 'هففه', 'ففه', 'ههف', 'فهفه', 'هفهف'], // مرحله 7: فقط ف, ه
  7: ['ثث', 'خخ', 'ثخ', 'خث', 'ثثخ', 'خخث', 'ثخث', 'خثخ', 'ثثخخ', 'خخثث', 'ثخخث', 'خثثخ', 'ثثخ', 'خخث', 'ثخثخ', 'خثخث'], // مرحله 8: فقط ث, خ
  8: ['صص', 'حح', 'صح', 'حص', 'صصح', 'ححص', 'صحص', 'حصح', 'صصحح', 'ححصص', 'صححص', 'حصصح', 'صصح', 'ححص', 'صحصح', 'حصحص'], // مرحله 9: فقط ص, ح
  9: ['ضض', 'غغ', 'ضغ', 'غض', 'ضضغ', 'غغض', 'ضغض', 'غضغ', 'ضضغغ', 'غغضض', 'ضغغض', 'غضضغ', 'ضضغ', 'غغض', 'ضغضغ', 'غضغض'], // مرحله 10: فقط ض, غ
  10: ['رر', 'دد', 'رد', 'در', 'ررد', 'ددر', 'ردر', 'درد', 'رردد', 'ددرر', 'رددر', 'دررد', 'ررد', 'ددر', 'ردرد', 'دردر'], // مرحله 11: فقط ر, د
  11: ['زز', 'وو', 'زو', 'وز', 'ززو', 'ووز', 'زوز', 'وزو', 'ززوو', 'ووزز', 'زووز', 'وززو', 'ززو', 'ووز', 'زوزو', 'وزوز'], // مرحله 12: فقط ز, و
  12: ['طط', '..', 'ط.', '.ط', 'طط.', '..ط', 'ط.ط', '.ط.', 'طط..', '..طط', 'ط..ط', '.طط.', 'طط.', '..ط', 'ط.ط.', '.ط.ط'], // مرحله 13: فقط ط, .
  13: ['ظظ', '//', 'ظ/', '/ظ', 'ظظ/', '//ظ', 'ظ/ظ', '/ظ/', 'ظظ//', '//ظظ', 'ظ//ظ', '/ظظ/', 'ظظ/', '//ظ', 'ظ/ظ/', '/ظ/ظ'], // مرحله 14: فقط ظ, /
  14: ['،،', 'جج', '،ج', 'ج،', '،،ج', 'جج،', '،ج،', 'ج،ج', '،،جج', 'جج،،', '،جج،', 'ج،،ج', '،،ج', 'جج،', '،ج،ج', 'ج،ج،'], // مرحله 15: فقط ،, ج
  15: ['پپ', 'ذذ', 'پذ', 'ذپ', 'پپذ', 'ذذپ', 'پذپ', 'ذپذ', 'پپذذ', 'ذذپپ', 'پذذپ', 'ذپپذ', 'پپذ', 'ذذپ', 'پذپذ', 'ذپذپ'], // مرحله 16: فقط پ, ذ
  16: ['چچ', 'گگ', 'چگ', 'گچ', 'چچگ', 'گگچ', 'چگچ', 'گچگ', 'چچگگ', 'گگچچ', 'چگگچ', 'گچچگ', 'چچگ', 'گگچ', 'چگچگ', 'گچگچ'] // مرحله 17: فقط چ, گ
};

const MEANINGFUL_WORDS = {
  0: ['تب', 'بت', 'تب', 'بت', 'تب', 'بت', 'بتب', 'تبت'],
  1: ['نیت', 'بیت', 'تن', 'بتن', 'بین', 'تین', 'نبی', 'بنی', 'نتی', 'تنی', 'تب', 'بت', 'نیتن', 'بیتن', 'تنبت', 'بتین', 'بینت', 'تینب', 'نبین', 'بنیت', 'نتیت', 'تنیت', 'بیب', 'تیت', 'نین', 'ینی'],
  2: ['سیم', 'سمت', 'تیم', 'مست', 'بمب', 'سینی', 'نسبت', 'تنیس', 'سیب', 'مس', 'اسم', 'میت', 'سمن', 'مبین', 'متین', 'سیمین', 'تسنیم', 'سبت', 'متمم', 'بسم', 'بیسم', 'تیمس', 'منبت', 'نیت', 'بیت', 'تن', 'بتن', 'بین', 'تین', 'نبی', 'بنی', 'نتی', 'تنی', 'تب', 'بت'],
  3: ['شکم', 'کیش', 'مشت', 'کشت', 'شبنم', 'نمک', 'کمک', 'شمس', 'مشک', 'شکست', 'نشست', 'کشک', 'تشک', 'کشمش', 'کشتن', 'مکش', 'شیک', 'کشمکش', 'شکن', 'شب', 'کش', 'شک', 'تمشک', 'مشکی', 'مسکن', 'تسکین', 'مشکین', 'نشیمن', 'میکنم', 'میکنی', 'سیمکش', 'سیم', 'سمت', 'تیم', 'مست', 'بمب', 'سینی', 'نسبت', 'تنیس', 'سیب', 'مس'],
  4: ['کلام', 'مالک', 'کمال', 'شمال', 'سالک', 'کابل', 'ملک', 'ماسک', 'کلاس', 'کلمات', 'اشکال', 'لاک', 'سال', 'کالا', 'املت', 'کامل', 'شامل', 'سلام', 'کلم', 'ملس', 'اسکی', 'کلاسیک', 'مالیات', 'املاک', 'اسکلت', 'اکلیل', 'الکل', 'اشک', 'الک', 'اسکناس', 'کلاس', 'شکم', 'کیش', 'مشت', 'کشت', 'شبنم', 'نمک', 'کمک', 'شمس', 'مشک', 'شکست', 'نشست', 'کشک'],
  5: ['عقل', 'علم', 'عمل', 'عشق', 'قسم', 'شمع', 'عقاب', 'قلم', 'عالم', 'مقنع', 'عکس', 'عمق', 'عقلا', 'علما', 'عملا', 'عاشق',  'قسمت', 'شمعک', 'عقابی', 'قلمی', 'عالمی', 'مقنعه', 'عکاس', 'عمیق', 'علاقه', 'عقعق', 'علق', 'عنق', 'کلام', 'مالک', 'کمال', 'شمال', 'سالک', 'کابل', 'ملک', 'ماسک', 'کلاس'],
  6: ['فهم', 'شفا', 'کافه', 'قله', 'هیکل', 'کشف', 'فلسفه', 'کلمه', 'ملکه', 'هاتف', 'علف', 'فهمی', 'شفاف', 'کافی', 'قلهک', 'هیکلی', 'کاشف', 'فیلسوف', 'کلمات',  'هاتفی', 'علفی', 'شقه', 'قهقهه', 'عقه', 'عقل', 'علم', 'عمل', 'عشق', 'قسم', 'شمع', 'عقاب', 'قلم', 'عالم', 'مقنع', 'عکس', 'عمق'],
  7: [ 'تخت', 'سخت', 'بخت', 'میخ', 'ثبت', 'نسخه', 'مثال', 'خیال', 'خیمه', 'شاخه', 'خفه', 'تخته', 'سختی', 'بختی', 'میخی', 'ثبتی', 'نسخه', 'مثالی', 'خیالی', 'خیمه', 'شاخه', 'فهم', 'شفا', 'کافه', 'قله', 'هیکل', 'کشف', 'فلسفه', 'کلمه', 'ملکه', 'هاتف', 'علف'],
  8: ['صبح', 'صحت', 'شخص', 'حصن', 'صالح', 'حاصل', 'خاص', 'فحص', 'تصحیح', 'صحیح', 'صفحه', 'صحن', 'صلح', 'صبحی', 'صحتک', 'شخصی', 'حصنی', 'صالحه', 'حاصله', 'خاصی', 'فحصی', 'تصحیحی', 'صحیحه', 'صفحه', 'صحنه', 'صلحی', 'بحث', 'تخت', 'سخت', 'بخت', 'میخ', 'ثبت', 'نسخه', 'مثال', 'خیال', 'خیمه', 'شاخه', 'خفه'],
  9: ['بغض', 'ضعف', 'غیبت', 'بعض', 'مبلغ', 'تضمین', 'غصب', 'باغ', 'تیغ', 'شیخ', 'شخص', 'غیض', 'بغضی', 'ضعفی', 'غیبتی', 'بعضی', 'مبلغی', 'تضمینی', 'غصبی', 'باغی', 'تیغی', 'شیخی', 'شخصی', 'غیضی', 'صبح', 'صحت', 'شخص', 'حصن', 'صالح', 'حاصل', 'خاص', 'فحص', 'تصحیح', 'صحیح', 'صفحه', 'صحن', 'صلح'],
  10: ['درس', 'درخت', 'سرد', 'خبر', 'دفتر', 'خرید', 'غرب', 'شخصیت', 'قدرت', 'برق', 'دریا', 'مادر', 'برادر', 'درسی', 'درختی', 'سردی', 'خبری', 'دفتری', 'خریدی', 'غربی', 'شخصیتی', 'قدرتی', 'برقی', 'دریایی', 'مادری', 'برادری', 'بغض', 'ضعف', 'غیبت', 'بعض', 'مبلغ', 'تضمین', 'غصب', 'باغ', 'تیغ', 'شیخ', 'شخص', 'غیض'],
  11: ['وزن', 'زود', 'رویا', 'ورزش', 'موزون', 'زانو', 'روز', 'وزیر', 'زبان', 'موزه', 'زور', 'وزنی', 'زودی', 'رویایی', 'ورزشی', 'موزونی', 'زانویی', 'روزی', 'وزیری', 'زبانی', 'موزهای', 'زوری', 'درس', 'درخت', 'سرد', 'خبر', 'دفتر', 'خرید', 'غرب', 'شخصیت', 'قدرت', 'برق', 'دریا', 'مادر', 'برادر'],
  12: ['طور', 'وطن', 'خطوط', 'وسط', 'طول', 'شرط', 'طوطی', 'سطل', 'طناب', 'قطار', 'خیاط', 'طوری', 'وطنی', 'خطوطی', 'وسطی', 'طولی', 'شرطی', 'طوطیی', 'سطلی', 'طنابی', 'قطاری', 'خیاطی', 'وزن', 'زود', 'رویا', 'ورزش', 'موزون', 'زانو', 'روز', 'وزیر', 'زبان', 'موزه', 'زور'],
  13: ['ظرف', 'نظر', 'حفظ', 'لحظه', 'نظم', 'ظاهر', 'حافظ', 'نظافت', 'منتظر', 'خداحافظی', 'ظرفی', 'نظری', 'حفظی', 'لحظهای', 'نظمی', 'ظاهری', 'حافظی', 'نظافتی', 'منتظری', 'خداحافظ', 'طور', 'وطن', 'خطوط', 'وسط', 'طول', 'شرط', 'طوطی', 'سطل', 'طناب', 'قطار', 'خیاط'],
  14: ['عجیب', 'برج', 'جنس', 'مجلس', 'خارج', 'جدی', 'صبحانه', 'نتیجه', 'جام', 'برنج', 'جوراب', 'جراح', 'عجیبی', 'برجی', 'مجلسی', 'خارجی', 'جدیی', 'صبحانهای', 'نتیجهی', 'جامی', 'برنجی', 'جورابی', 'جراحی', 'ظرف', 'نظر', 'حفظ', 'لحظه', 'نظم', 'ظاهر', 'حافظ', 'نظافت', 'منتظر', 'خداحافظی'],
  15: ['پدر', 'پنج', 'ذات', 'لذت', 'پذیرش', 'پرواز', 'پنجره', 'پاییز', 'پیاز', 'ذرت', 'پزشک', 'پدری', 'پنجی', 'ذاتی', 'لذتی', 'پذیرشی', 'پروازی', 'پنجرهای', 'پاییزی', 'پیازی', 'ذرتی', 'پزشکی', 'عجیب', 'برج', 'جنس', 'مجلس', 'خارج', 'جدی', 'صبحانه', 'نتیجه', 'جام', 'برنج', 'جوراب', 'جراح'],
  16: ['چشم', 'گوش', 'کوچک', 'چراغ', 'گرگ', 'گنج', 'پیچ', 'گچ', 'چگونه', 'چابک', 'گردش', 'گفتگو', 'چوپان', 'گوسفند', 'چشمی', 'گوشی', 'کوچکی', 'چراغی', 'گرگی', 'گنجی', 'پیچی', 'گچی', 'چگونگی', 'چابکی', 'گردشی', 'گفتگویی', 'چوپانی', 'گوسفندی', 'پدر', 'پنج', 'ذات', 'لذت', 'پذیرش', 'پرواز', 'پنجره', 'پاییز', 'پیاز', 'ذرت', 'پزشک']
};

// تولید STAGES به‌صورت تجمعی: مرحله 1 -> 2 حرف اول، مرحله 2 -> 4 حرف اول، ...
const STAGES = [];
const STAGE_DESCRIPTIONS = [];

for (let i = 0; i * 2 < INTRO_ORDER.length; i++) {
  const upTo = Math.min(INTRO_ORDER.length, (i + 1) * 2);
  const stageChars = INTRO_ORDER.slice(0, upTo);
  STAGES.push(stageChars);
  
  // توضیح هر مرحله
  const newChars = INTRO_ORDER.slice(i * 2, upTo);
  let description = `مرحله ${i + 1}`;
  
  if (i === 0) {
    description += ": شروع با حروف پایه (Home Row)";
  } else if (i < 4) {
    description += ": تکمیل ردیف اصلی";
  } else if (i < 8) {
    description += ": ردیف بالایی";
  } else if (i < 12) {
    description += ": ردیف پایینی";
  } else {
    description += ": حروف پیشرفته";
  }
  
  if (newChars.includes('،') || newChars.includes('/') || newChars.includes('.')) {
    description += " + علائم نگارشی";
  }
  
  STAGE_DESCRIPTIONS.push(description);
}

// مراحل جدید پولی که نیاز به ستاره دارند
const PREMIUM_STAGES = [
  {
    id: 'premium_1',
    name: 'چالش کلمات ساده',
    description: 'تایپ کلمات با حروف مراحل 1-4 در 60 ثانیه',
    starCost: 2,
    timeLimit: 60,
    difficulty: 'آسان',
    requiredStage: 4,
    words: ['بت', 'تب', 'یت', 'نت', 'سن', 'من', 'شن', 'کن', 'بنت', 'تنک', 'سیت', 'منت', 'شیت', 'کیت', 'بست', 'تست']
  },
  {
    id: 'premium_2', 
    name: 'چالش کلمات متوسط',
    description: 'تایپ کلمات با حروف مراحل 1-8 در 60 ثانیه',
    starCost: 4,
    timeLimit: 60,
    difficulty: 'متوسط',
    requiredStage: 8,
    words: ['کلا', 'قال', 'عال', 'فال', 'هال', 'ثال', 'خال', 'لاک', 'لاق', 'لاع', 'لاف', 'لاه', 'لاث', 'لاخ', 'کالا', 'قالا']
  },
  {
    id: 'premium_3',
    name: 'چالش کلمات پیشرفته',
    description: 'تایپ کلمات با حروف مراحل 1-12 در 60 ثانیه',
    starCost: 6,
    timeLimit: 60,
    difficulty: 'سخت',
    requiredStage: 12,
    words: ['صحرا', 'ضرر', 'غرور', 'درد', 'زرد', 'ورد', 'صدر', 'حدر', 'ضدر', 'غدر', 'رصد', 'حصر', 'ضصر', 'غصر']
  },
  {
    id: 'premium_4',
    name: 'چالش نهایی',
    description: 'تایپ کلمات پیچیده با تمام حروف شامل پ، ذ، چ، گ در 60 ثانیه',
    starCost: 8,
    timeLimit: 60,
    difficulty: 'خبره',
    requiredStage: 17,
    words: ['پدر', 'پسر', 'پیش', 'پایان', 'ذهن', 'ذکر', 'ذوق', 'چشم', 'چیز', 'چند', 'گل', 'گفت', 'گذشت', 'پذیرش']
  }
];

// کلمات معنادار برای مراحل پولی - مرتبط با حروف آموخته شده
const PREMIUM_WORDS = {
  'premium_1': ['بت', 'تب', 'یت', 'نت', 'سن', 'من', 'شن', 'کن', 'بنت', 'تنک', 'سیت', 'منت', 'شیت', 'کیت', 'بست', 'تست', 'نست', 'مست', 'شست', 'کست', 'بنیت', 'تنیس', 'سنت', 'منیت'], // مرحله 4: ب، ت، ی، ن، س، م، ش، ک
  'premium_2': ['کلا', 'قال', 'عال', 'فال', 'هال', 'ثال', 'خال', 'لاک', 'لاق', 'لاع', 'لاف', 'لاه', 'لاث', 'لاخ', 'کالا', 'قالا', 'عالا', 'فالا', 'هالا', 'ثالا', 'خالا', 'کلاه', 'قلاه', 'علاف'], // مرحله 8: ب، ت، ی، ن، س، م، ش، ک، ل، ا، ق، ع، ف، ه، ث، خ
  'premium_3': ['صحرا', 'ضرر', 'غرور', 'درد', 'زرد', 'ورد', 'صدر', 'حدر', 'ضدر', 'غدر', 'رصد', 'حصر', 'ضصر', 'غصر', 'درز', 'زرع', 'ورق', 'صرح', 'حرص', 'ضرع', 'غرض', 'رضا'], // مرحله 12: ب، ت، ی، ن، س، م، ش، ک، ل، ا، ق، ع، ف، ه، ث، خ، ص، ح، ض، غ، ر، د، ز، و
  'premium_4': ['پدر', 'پسر', 'پیش', 'پایان', 'ذهن', 'ذکر', 'ذوق', 'چشم', 'چیز', 'چند', 'گل', 'گفت', 'گذشت', 'پذیرش', 'چراغ', 'گروه', 'پرواز', 'چگونه', 'گردن', 'پیدا', 'چای', 'گاز', 'پچ‌پچ', 'گچ‌پژ', 'چپ‌گرا', 'پیچیده', 'گذرگاه', 'چشم‌پوشی', 'پیگیری'] // مرحله 17: تمام حروف شامل پ، ذ، چ، گ
};

// پارامترها (بدون تغییر نسبت به تنظیم‌های فعلی)
const ITEMS_PER_STAGE = 8;
const WORD_LENGTH = [3, 6];
const ROUNDS_PER_STAGE = 3;
const ROUNDS_PER_STAGE_ADVANCED = 4; // برای مراحل 4 به بعد
const ERROR_THRESHOLD = 8;

// تابع برای دریافت تعداد دورهای هر مرحله
function getRoundsPerStage(stageIndex) {
  return stageIndex >= 3 ? ROUNDS_PER_STAGE_ADVANCED : ROUNDS_PER_STAGE;
}

// المان‌ها
const stageNumEl = document.getElementById('stageNum');
const totalStagesEl = document.getElementById('totalStages');
const lettersListEl = document.getElementById('lettersList');
const roundNumEl = document.getElementById('roundNum');
const roundsPerStageEl = document.getElementById('roundsPerStage');

const prevStageBtn = document.getElementById('prevStageBtn');
const restartStageBtn = document.getElementById('restartStageBtn');
const restartRoundBtn = document.getElementById('restartRoundBtn');
const restartBtn = document.getElementById('restartBtn');

// عناصر سیستم تایپ جدید
const interactiveTyping = document.getElementById('interactiveTyping');
const typingContent = document.getElementById('typingContent');
const soundToggleBtn = document.getElementById('soundToggle');

// المان‌های حذف شده: checkBtn و resultText
const correctCountEl = document.getElementById('correctCount');
const roundWrongCountEl = document.getElementById('roundWrongCount');
const elapsedEl = document.getElementById('elapsed');
const wpmEl = document.getElementById('wpm');

const bestMinErrorsEl = document.getElementById('bestMinErrors');
const bestWpmEl = document.getElementById('bestWpm');
const starCountEl = document.getElementById('starCount');
const starsPerStageEl = document.getElementById('starsPerStage');

// وضعیت - متغیرهای global
let currentStage = 0;
let currentRound = 0;
let allowedLetters = [];
let sequence = '';
let startedAt = null;
let stageAccumulatedWrong = 0;
let currentRoundErrors = 0; // تعداد خطاهای دور فعلی
let errorFreeRounds = {}; // { stageIndex: count } - تعداد دورهای بدون خطا در هر مرحله
let history = [];
let stars = {}; // { stageIndex: true }

// متغیرهای مراحل پولی
let currentPremiumStage = null;
let premiumStageActive = false;
let timeRemaining = 0;
let filledBoxes = 0;
let totalBoxes = 0;
let premiumWords = [];
let currentWordIndex = 0;
let premiumTimer = null;
let premiumTimerStarted = false;

// قرار دادن متغیرها در window برای دسترسی global
window.currentStage = currentStage;
window.currentRound = currentRound;
window.stageAccumulatedWrong = stageAccumulatedWrong;
window.currentRoundErrors = currentRoundErrors;
window.errorFreeRounds = errorFreeRounds;
window.stars = stars;
window.STAGES = STAGES;
window.STAGE_DESCRIPTIONS = STAGE_DESCRIPTIONS;

// کلیدهای ذخیره‌سازی
const STORAGE_KEY_HISTORY = 'typing_trainer_history_v1';
const STORAGE_KEY_STATE = 'typing_trainer_state_v1';
const STORAGE_KEY_STARS = 'typing_trainer_stars_v1';
const STORAGE_KEY_ERROR_FREE_ROUNDS = 'typing_trainer_error_free_rounds_v1';

// مقداردهی اولیه UI مربوط به تعداد مراحل و دورها
if (stageNumEl && totalStagesEl && roundNumEl && roundsPerStageEl) {
    stageNumEl.textContent = String(currentStage + 1);
    totalStagesEl.textContent = String(STAGES.length);
    roundNumEl.textContent = String(currentRound + 1);
    roundsPerStageEl.textContent = String(getRoundsPerStage(currentStage));
}

// توابع کمکی
function randInt(a,b){ return Math.floor(Math.random()*(b-a+1))+a; }
function nowISO(){ return (new Date()).toLocaleString(); }

// بارگذاری از localStorage
function loadAll(){
  try{ history = JSON.parse(localStorage.getItem(STORAGE_KEY_HISTORY)) || []; }catch(e){ history = []; }
  try{
    const st = JSON.parse(localStorage.getItem(STORAGE_KEY_STATE)) || {};
    currentStage = Number.isInteger(st.currentStage) ? st.currentStage : 0;
    currentRound = Number.isInteger(st.currentRound) ? st.currentRound : 0;
    stageAccumulatedWrong = Number.isInteger(st.stageAccumulatedWrong) ? st.stageAccumulatedWrong : 0;
    currentRoundErrors = Number.isInteger(st.currentRoundErrors) ? st.currentRoundErrors : 0;
    sequence = typeof st.sequence === 'string' ? st.sequence : '';
  }catch(e){ currentStage = 0; currentRound = 0; stageAccumulatedWrong = 0; currentRoundErrors = 0; sequence = ''; }

  try{ stars = JSON.parse(localStorage.getItem(STORAGE_KEY_STARS)) || {}; }catch(e){ stars = {}; }
  try{ errorFreeRounds = JSON.parse(localStorage.getItem(STORAGE_KEY_ERROR_FREE_ROUNDS)) || {}; }catch(e){ errorFreeRounds = {}; }

  // محافظت از محدوده‌ها (در صورت تغییر تعداد مراحل)
  if(currentStage < 0) currentStage = 0;
  if(currentStage >= STAGES.length) currentStage = STAGES.length - 1;
  if(currentRound < 0) currentRound = 0;
  if(currentRound >= getRoundsPerStage(currentStage)) currentRound = getRoundsPerStage(currentStage) - 1;
  
  // آپدیت window variables
  window.currentStage = currentStage;
  window.currentRound = currentRound;
  window.stageAccumulatedWrong = stageAccumulatedWrong;
  window.currentRoundErrors = currentRoundErrors;
  window.errorFreeRounds = errorFreeRounds;
  window.stars = stars;
}

// ذخیره‌سازی
function saveState(){ 
  try{ 
    localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify({ currentStage, currentRound, stageAccumulatedWrong, currentRoundErrors, sequence })); 
    console.log('State saved:', { currentStage, currentRound, stageAccumulatedWrong, currentRoundErrors });
  }catch(e){
    console.error('Error saving state:', e);
  } 
}
function saveHistory(){ try{ localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history)); }catch(e){} }
function saveStars(){ 
  try{ 
    localStorage.setItem(STORAGE_KEY_STARS, JSON.stringify(stars)); 
    console.log('Stars saved:', stars);
  }catch(e){
    console.error('Error saving stars:', e);
  } 
}
function saveErrorFreeRounds(){ 
  try{ 
    localStorage.setItem(STORAGE_KEY_ERROR_FREE_ROUNDS, JSON.stringify(errorFreeRounds)); 
    console.log('Error-free rounds saved:', errorFreeRounds);
  }catch(e){
    console.error('Error saving error-free rounds:', e);
  } 
}

// رکوردها و ستاره‌ها
function computeRecords(){
  if(!history || history.length === 0) return { minWrong: null, bestWpm: null };
  let minWrong = Infinity, bestWpm = 0;
  history.forEach(r=>{
    if(typeof r.wrong === 'number' && r.wrong < minWrong) minWrong = r.wrong;
    if(typeof r.wpm === 'number' && r.wpm > bestWpm) bestWpm = r.wpm;
  });
  if(minWrong === Infinity) minWrong = null;
  return { minWrong, bestWpm: bestWpm || null };
}
function renderRecords(){
  const rec = computeRecords();
  // بررسی وجود المان‌ها قبل از به‌روزرسانی (این المان‌ها در صفحه report.html هستند)
  if(bestMinErrorsEl) bestMinErrorsEl.textContent = rec.minWrong === null ? '—' : String(rec.minWrong);
  if(bestWpmEl) bestWpmEl.textContent = rec.bestWpm === null ? '—' : String(rec.bestWpm.toFixed(1));
  const stageStars = Object.keys(stars).map(k => Number(k)).sort((a,b)=>a-b);
  if(starCountEl) starCountEl.textContent = String(stageStars.length);
  if(starsPerStageEl) starsPerStageEl.textContent = stageStars.length === 0 ? '—' : stageStars.map(i=>`S${i+1}`).join(' ');
}
function awardStar(stageIndex){
  // بررسی اینکه آیا تمام دورهای مرحله بدون خطا تکمیل شده‌اند
  const totalRounds = getRoundsPerStage(stageIndex);
  const errorFreeCount = errorFreeRounds[stageIndex] || 0;
  
  if(!stars[stageIndex] && errorFreeCount >= totalRounds){
    stars[stageIndex] = true;
    window.stars = stars; // آپدیت window
    saveStars();
    renderRecords();
    
    // به‌روزرسانی سطح کاربر
    if (window.navigation && window.navigation.updateUserLevel) {
      window.navigation.updateUserLevel();
    }
    
    // بررسی و نمایش دستاوردهای جدید
    setTimeout(() => {
      if (window.checkAndShowNewAchievements) {
        window.checkAndShowNewAchievements();
      }
    }, 1000); // تاخیر کوتاه برای اطمینان از ذخیره‌سازی
    
    console.log(`⭐ ستاره برای مرحله ${stageIndex + 1} گرفتی ! (${errorFreeCount}/${totalRounds} دور بدون خطا)`);
  }
}

// توابع مدیریت دستاوردها
function getSessionStats() {
  try {
    const historyData = history || [];
    const sessions = historyData.length;
    const totalTime = historyData.reduce((sum, record) => sum + (record.time || 0), 0);
    const averageWPM = sessions > 0 ? 
      Math.round(historyData.reduce((sum, record) => sum + (record.wpm || 0), 0) / sessions) : 0;
    const accuracy = sessions > 0 ? 
      Math.round(historyData.reduce((sum, record) => {
        const total = (record.correct || 0) + (record.wrong || 0);
        return sum + (total > 0 ? (record.correct || 0) / total * 100 : 0);
      }, 0) / sessions) : 0;
    
    return { sessions, totalTime, averageWPM, accuracy };
  } catch (e) {
    return { sessions: 0, totalTime: 0, averageWPM: 0, accuracy: 0 };
  }
}

function getAllAchievements() {
  const completedStages = Object.keys(stars).length;
  const stats = getSessionStats();
  
  return [
    // دستاوردهای مبتنی بر مراحل
    {
      id: 'first_stage',
      icon: '🎯',
      title: 'اولین قدم',
      description: 'اولین مرحله را با موفقیت تکمیل کردید',
      unlocked: completedStages >= 1,
      category: 'stages'
    },
    {
      id: 'five_stages',
      icon: '⭐',
      title: 'پنج ستاره',
      description: '5 مرحله را با موفقیت تکمیل کردید',
      unlocked: completedStages >= 5,
      category: 'stages'
    },
    {
      id: 'ten_stages',
      icon: '🏆',
      title: 'قهرمان',
      description: '10 مرحله را با موفقیت تکمیل کردید',
      unlocked: completedStages >= 10,
      category: 'stages'
    },
    {
      id: 'fifteen_stages',
      icon: '👑',
      title: 'استاد بزرگ',
      description: '15 مرحله را با موفقیت تکمیل کردید',
      unlocked: completedStages >= 15,
      category: 'stages'
    },
    // دستاوردهای مبتنی بر آمار
    {
      id: 'speed_demon',
      icon: '⚡',
      title: 'شیطان سرعت',
      description: 'میانگین سرعت 40 کلمه در دقیقه کسب کردید',
      unlocked: stats.averageWPM >= 40,
      category: 'speed'
    },
    {
      id: 'accuracy_master',
      icon: '🎯',
      title: 'استاد دقت',
      description: 'میانگین دقت 95% کسب کردید',
      unlocked: stats.accuracy >= 95,
      category: 'accuracy'
    }
  ];
}

function checkNewAchievements() {
  const achievements = getAllAchievements();
  const previousAchievements = JSON.parse(localStorage.getItem('typing_trainer_unlocked_achievements')) || [];
  const newUnlockedAchievements = [];
  
  achievements.forEach(achievement => {
    if (achievement.unlocked && !previousAchievements.includes(achievement.id)) {
      newUnlockedAchievements.push(achievement);
    }
  });
  
  // ذخیره دستاوردهای بدست آمده
  const currentUnlocked = achievements.filter(a => a.unlocked).map(a => a.id);
  localStorage.setItem('typing_trainer_unlocked_achievements', JSON.stringify(currentUnlocked));
  
  return newUnlockedAchievements;
}

function showAchievementNotification(achievement) {
  const notification = document.createElement('div');
  notification.className = 'achievement-notification';
  notification.innerHTML = `
    <div class="achievement-notification-content">
      <div class="achievement-icon">${achievement.icon}</div>
      <div class="achievement-info">
        <h3>دستاورد جدید!</h3>
        <h4>${achievement.title}</h4>
        <p>${achievement.description}</p>
      </div>
      <button onclick="this.parentElement.parentElement.remove()" class="close-btn">×</button>
    </div>
  `;
  
  // اضافه کردن استایل
  if (!document.querySelector('#achievement-notification-style')) {
    const style = document.createElement('style');
    style.id = 'achievement-notification-style';
    style.textContent = `
      .achievement-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--card-bg, #fff);
        border: 2px solid var(--primary-color, #007bff);
        border-radius: 12px;
        padding: 20px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        z-index: 10000;
        max-width: 350px;
        animation: slideInRight 0.5s ease-out;
        font-family: 'Vazir', sans-serif;
        direction: rtl;
      }
      
      .achievement-notification-content {
        display: flex;
        align-items: center;
        gap: 15px;
        position: relative;
      }
      
      .achievement-notification .achievement-icon {
        font-size: 2.5rem;
        background: var(--primary-color, #007bff);
        border-radius: 50%;
        width: 60px;
        height: 60px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      
      .achievement-notification .achievement-info h3 {
        margin: 0 0 5px 0;
        color: var(--primary-color, #007bff);
        font-size: 1rem;
        font-weight: bold;
      }
      
      .achievement-notification .achievement-info h4 {
        margin: 0 0 5px 0;
        color: var(--text-color, #333);
        font-size: 1.1rem;
      }
      
      .achievement-notification .achievement-info p {
        margin: 0;
        color: var(--text-secondary, #666);
        font-size: 0.9rem;
        line-height: 1.4;
      }
      
      .achievement-notification .close-btn {
        position: absolute;
        top: -10px;
        left: -10px;
        background: var(--danger-color, #dc3545);
        color: white;
        border: none;
        border-radius: 50%;
        width: 25px;
        height: 25px;
        cursor: pointer;
        font-size: 1rem;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      @keyframes slideInRight {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
    `;
    document.head.appendChild(style);
  }
  
  document.body.appendChild(notification);
  
  // حذف خودکار بعد از 5 ثانیه
  setTimeout(() => {
    if (notification.parentElement) {
      notification.remove();
    }
  }, 5000);
}

// تابع عمومی برای بررسی و نمایش دستاوردهای جدید
window.checkAndShowNewAchievements = function() {
  const newAchievements = checkNewAchievements();
  newAchievements.forEach((achievement, index) => {
    setTimeout(() => showAchievementNotification(achievement), 500 + (index * 1000));
  });
};

// تابع کمکی برای نمایش وضعیت ستاره‌ها
function getStarStatus(stageIndex){
  const totalRounds = getRoundsPerStage(stageIndex);
  const errorFreeCount = errorFreeRounds[stageIndex] || 0;
  const hasStar = stars[stageIndex] || false;
  
  return {
    hasStar,
    errorFreeCount,
    totalRounds,
    progress: Math.round((errorFreeCount / totalRounds) * 100)
  };
}

// تابع کمکی برای نمایش وضعیت کلی ستاره‌ها
function showStarProgress(){
  console.log('=== وضعیت ستاره‌ها ===');
  for(let i = 0; i < STAGES.length; i++){
    const status = getStarStatus(i);
    const starIcon = status.hasStar ? '⭐' : '☆';
    console.log(`مرحله ${i + 1}: ${starIcon} ${status.errorFreeCount}/${status.totalRounds} دور بدون خطا (${status.progress}%)`);
  }
  console.log(`مجموع ستاره‌ها: ${Object.keys(stars).length}/${STAGES.length}`);
}

// توابع مراحل پولی

// تابع کمکی برای دریافت حروف مجاز تا مرحله خاص
function getLettersUpToStage(stageNumber) {
  const upToStage = Math.min(stageNumber, STAGES.length);
  const groups = STAGES.slice(0, upToStage);
  return groups.flat().map(ch => String(ch).toLowerCase()).filter(Boolean);
}

// تابع کمکی برای تولید کلمات مناسب برای مرحله ویژه
function generatePremiumWords(stageId) {
  const stageWords = PREMIUM_WORDS[stageId] || [];
  const stage = PREMIUM_STAGES.find(s => s.id === stageId);
  
  if (!stage) return stageWords;
  
  // دریافت حروف مجاز تا مرحله مورد نیاز
  const allowedLetters = getLettersUpToStage(stage.requiredStage);
  const allowedSet = new Set(allowedLetters);
  
  // فیلتر کلمات بر اساس حروف مجاز
  const validWords = stageWords.filter(word => {
    return word.split('').every(char => {
      const lowerChar = char.toLowerCase();
      return allowedSet.has(lowerChar) || char === ' '; // اجازه فاصله
    });
  });
  
  // اگر کلمات کافی نداریم، از کلمات معنادار مراحل عادی استفاده کنیم
  if (validWords.length < 10) {
    const meaningfulWords = MEANINGFUL_WORDS[stage.requiredStage - 1] || [];
    validWords.push(...meaningfulWords.slice(0, 15 - validWords.length));
  }
  
  return validWords.slice(0, 20); // حداکثر 20 کلمه
}

function startPremiumStage(stageId) {
  const stage = PREMIUM_STAGES.find(s => s.id === stageId);
  if (!stage) return false;
  
  // تعریف شرایط باز شدن هر مرحله ویژه
  const unlockConditions = {
    'premium_1': { requiredStage: 4, description: 'مرحله 4' },
    'premium_2': { requiredStage: 8, description: 'مرحله 8' },
    'premium_3': { requiredStage: 12, description: 'مرحله 12' },
    'premium_4': { requiredStage: 15, description: 'مرحله 15' }
  };
  
  const condition = unlockConditions[stageId];
  if (!condition) return false;
  
  // بررسی تکمیل مرحله مورد نیاز
  const completedStages = currentStage + 1; // currentStage صفر-مبنا است
  
  if (completedStages < condition.requiredStage) {
    alert(`این مرحله ویژه بعد از تکمیل ${condition.description} قابل دسترس است.\nشما ${completedStages} از ${condition.requiredStage} مرحله مورد نیاز را تکمیل کردی.`);
    return false;
  }
  
  const totalStars = Object.keys(stars).length;
  if (totalStars < stage.starCost) {
    alert(`برای باز کردن این مرحله به ${stage.starCost} ستاره نیاز دارید. شما ${totalStars} ستاره دارید.`);
    return false;
  }
  
  // شروع مرحله پولی
  currentPremiumStage = stage;
  premiumStageActive = true;
  timeRemaining = stage.timeLimit;
  filledBoxes = 0;
  totalBoxes = 10; // تعداد جعبه‌ها
  premiumWords = generatePremiumWords(stageId); // استفاده از کلمات مناسب
  currentWordIndex = 0;
  premiumTimerStarted = false; // تایمر هنوز شروع نشده
  
  // نمایش رابط کاربری مرحله پولی
  showPremiumStageUI();
  
  // تایمر با اولین کلید تایپ شروع می‌شود
  
  return true;
}

function showPremiumStageUI() {
  // پنهان کردن رابط کاربری عادی
  document.querySelector('.typing-area').style.display = 'none';
  document.querySelector('.stats').style.display = 'none';
  document.querySelector('.controls').style.display = 'none';
  document.querySelector('.records').style.display = 'none';
  document.querySelector('.stage-info').style.display = 'none';
  
  // ایجاد رابط کاربری مرحله پولی
  const premiumUI = document.createElement('div');
  premiumUI.id = 'premiumStageUI';
  premiumUI.innerHTML = `
    <div class="premium-stage-header">
      <h2>${currentPremiumStage.name}</h2>
      <p>${currentPremiumStage.description}</p>
      <div class="time-display">
        <span>Time Remaining: </span>
        <span id="timeRemaining">${timeRemaining}</span>
        <span> seconds</span>
      </div>
      <div class="start-hint" id="startHint">
        <i class="fas fa-info-circle"></i> Timer starts when you begin typing
      </div>
    </div>
    
    <div class="premium-typing-area">
      <div class="current-word-display">
        <span id="currentWord">${premiumWords[currentWordIndex]}</span>
      </div>
      <div class="word-input">
        <input type="text" id="premiumWordInput" placeholder="Type the word..." autocomplete="off">
      </div>
    </div>
    
    <div class="boxes-container">
      <h3>Filled Boxes: ${filledBoxes}/${totalBoxes}</h3>
      <div class="boxes-grid" id="boxesGrid">
        ${Array.from({length: totalBoxes}, (_, i) => 
          `<div class="box ${i < filledBoxes ? 'filled' : 'empty'}" data-index="${i}"></div>`
        ).join('')}
    </div>
    
    <div class="premium-controls">
      <button id="restartPremiumStage" class="control-btn secondary">Restart Challenge</button>
      <button id="endPremiumStage" class="control-btn danger">End Challenge</button>
    </div>
  `;
  
  // اضافه کردن استایل‌ها
  const style = document.createElement('style');
  style.textContent = `
    #premiumStageUI {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #0f1924, #1a2634);
      z-index: 2000;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: center;
      padding: 20px;
      box-sizing: border-box;
      overflow-y: auto;
    }
    
    .premium-stage-header {
      text-align: center;
      margin-bottom: 40px;
      padding: 30px;
      background: linear-gradient(135deg, #1a2634, #2c3e50);
      border-radius: 20px;
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
      border: 2px solid rgba(52, 152, 219, 0.3);
    }
    
    .premium-stage-header h2 {
      color: #3498db;
      margin-bottom: 15px;
      font-size: 2.2rem;
      font-weight: bold;
    }
    
    .premium-stage-header p {
      color: #bdc3c7;
      margin-bottom: 20px;
      font-size: 1.1rem;
    }
    
    .time-display {
      font-size: 2rem;
      font-weight: bold;
      color: #27ae60;
      text-shadow: 0 0 10px rgba(39, 174, 96, 0.5);
      transition: all 0.3s ease;
    }
    
    .time-display.warning {
      color: #e74c3c;
      text-shadow: 0 0 10px rgba(231, 76, 60, 0.5);
      animation: pulse-warning 1s infinite;
    }
    
    @keyframes pulse-warning {
      0% { transform: scale(1); }
      50% { transform: scale(1.05); }
      100% { transform: scale(1); }
    }
    
    .start-hint {
      margin-top: 15px;
      padding: 10px 20px;
      background: rgba(52, 152, 219, 0.2);
      border-radius: 10px;
      color: #3498db;
      font-size: 1rem;
      border: 1px solid rgba(52, 152, 219, 0.3);
      transition: all 0.3s ease;
    }
    
    .start-hint i {
      margin-left: 8px;
    }
    
    .start-hint.hidden {
      opacity: 0;
      display: none;
    }
    
    .premium-typing-area {
      margin: 30px 0;
      text-align: center;
      width: 100%;
      max-width: 600px;
    }
    
    .current-word-display {
      background: linear-gradient(135deg, #2c3e50, #34495e);
      padding: 30px;
      border-radius: 20px;
      margin-bottom: 30px;
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
      border: 2px solid rgba(52, 152, 219, 0.2);
    }
    
    .current-word-display span {
      font-size: 2.5rem;
      font-weight: bold;
      color: #3498db;
      font-family: 'Courier New', monospace;
      text-shadow: 0 0 10px rgba(52, 152, 219, 0.3);
    }
    
    .word-input input {
      width: 100%;
      max-width: 500px;
      padding: 20px 25px;
      font-size: 1.4rem;
      border: 3px solid #3498db;
      border-radius: 15px;
      background: #1a2634;
      color: #ecf0f1;
      text-align: center;
      font-family: 'Courier New', monospace;
      transition: all 0.3s ease;
    }
    
    .word-input input:focus {
      outline: none;
      box-shadow: 0 0 0 5px rgba(52, 152, 219, 0.3);
      border-color: #2980b9;
    }
    
    .boxes-container {
      margin: 30px 0;
      text-align: center;
      width: 100%;
      max-width: 600px;
    }
    
    .boxes-container h3 {
      color: #3498db;
      margin-bottom: 20px;
      font-size: 1.3rem;
      font-weight: bold;
    }
    
    .boxes-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 15px;
      max-width: 400px;
      margin: 0 auto;
    }
    
    .box {
      width: 60px;
      height: 60px;
      border: 3px solid #3498db;
      border-radius: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.8rem;
      transition: all 0.3s ease;
      background: rgba(52, 152, 219, 0.1);
    }
    
    .box.empty {
      background: rgba(52, 152, 219, 0.1);
      color: #7f8c8d;
    }
    
    .box.filled {
      background: linear-gradient(135deg, #27ae60, #2ecc71);
      color: white;
      box-shadow: 0 8px 20px rgba(39, 174, 96, 0.5);
      animation: boxFill 0.6s ease;
      border-color: #27ae60;
    }
    
    @keyframes boxFill {
      0% { transform: scale(0.8) rotate(0deg); }
      50% { transform: scale(1.2) rotate(5deg); }
      100% { transform: scale(1) rotate(0deg); }
    }
    
    .premium-controls {
      text-align: center;
      margin: 30px 0;
      display: flex;
      gap: 20px;
      justify-content: center;
      flex-wrap: wrap;
      position: sticky;
      bottom: 20px;
      background: rgba(26, 38, 52, 0.9);
      padding: 20px;
      border-radius: 15px;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(52, 152, 219, 0.2);
    }
    
    .premium-controls .control-btn {
      padding: 15px 30px;
      font-size: 1.1rem;
      min-width: 150px;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.3s ease;
      font-family: 'Vazir', Tahoma, Arial, sans-serif;
    }
    
    .premium-controls .control-btn.secondary {
      background: linear-gradient(135deg, #3498db, #2980b9);
      color: white;
    }
    
    .premium-controls .control-btn.secondary:hover {
      background: linear-gradient(135deg, #2980b9, #21618c);
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(52, 152, 219, 0.4);
    }
    
    .premium-controls .control-btn.danger {
      background: linear-gradient(135deg, #e74c3c, #c0392b);
      color: white;
    }
    
    .premium-controls .control-btn.danger:hover {
      background: linear-gradient(135deg, #c0392b, #a93226);
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(231, 76, 60, 0.4);
    }
    
    @media (max-width: 768px) {
      .premium-stage-header h2 {
        font-size: 1.8rem;
      }
      
      .current-word-display span {
        font-size: 2rem;
      }
      
      .word-input input {
        font-size: 1.2rem;
        padding: 15px 20px;
      }
      
      .boxes-grid {
        grid-template-columns: repeat(3, 1fr);
        max-width: 250px;
      }
      
      .box {
        width: 50px;
        height: 50px;
        font-size: 1.5rem;
      }
      
      .premium-controls {
        flex-direction: column;
        align-items: center;
      }
    }
  `;
  
  document.head.appendChild(style);
  document.querySelector('.container').appendChild(premiumUI);
  
  // اضافه کردن event listener
  const input = document.getElementById('premiumWordInput');
  const endBtn = document.getElementById('endPremiumStage');
  const restartBtn = document.getElementById('restartPremiumStage');
  
  input.addEventListener('keypress', handlePremiumWordInput);
  endBtn.addEventListener('click', endPremiumStage);
  restartBtn.addEventListener('click', restartPremiumStage);
  
  // فوکوس روی input
  input.focus();
}

function handlePremiumWordInput(event) {
  // شروع تایمر فقط با اولین کاراکتر واقعی تایپ شده (نه کلیدهای کنترلی)
  if (!premiumTimerStarted && event.key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey) {
    // بررسی اضافی که کاراکتر واقعاً قابل تایپ باشد
    const isTypableChar = /^[a-zA-Z0-9\s\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]$/.test(event.key);
    
    if (isTypableChar) {
      console.log('Timer started with first keystroke:', event.key);
      premiumTimerStarted = true;
      startPremiumTimer();
      
      // پنهان کردن پیام راهنما
      const startHint = document.getElementById('startHint');
      if (startHint) {
        startHint.classList.add('hidden');
      }
    }
  }
  
  if (event.key === 'Enter') {
    const input = event.target;
    const typedWord = input.value.trim();
    const currentWord = premiumWords[currentWordIndex];
    
    if (typedWord === currentWord) {
      // کلمه درست تایپ شده
      filledBoxes++;
      currentWordIndex++;
      
      // به‌روزرسانی UI
      updateBoxesDisplay();
      
      // پاک کردن input
      input.value = '';
      
      // بررسی پایان کلمات
      if (currentWordIndex >= premiumWords.length) {
        // تمام کلمات تمام شده، کلمات جدید اضافه کن
        premiumWords = generatePremiumWords(currentPremiumStage.id);
        currentWordIndex = 0;
      }
      
      // نمایش کلمه بعدی
      document.getElementById('currentWord').textContent = premiumWords[currentWordIndex];
      
      // بررسی پایان چالش
      if (filledBoxes >= totalBoxes) {
        endPremiumStage(true);
      }
    } else {
      // کلمه اشتباه
      input.style.borderColor = '#e74c3c';
      input.style.backgroundColor = 'rgba(231, 76, 60, 0.1)';
      
      setTimeout(() => {
        input.style.borderColor = '#3498db';
        input.style.backgroundColor = '#1a2634';
      }, 500);
    }
  }
}

function updateBoxesDisplay() {
  const boxes = document.querySelectorAll('.box');
  boxes.forEach((box, index) => {
    if (index < filledBoxes) {
      box.classList.add('filled');
      box.classList.remove('empty');
    } else {
      box.classList.add('empty');
      box.classList.remove('filled');
    }
  });
  
  const header = document.querySelector('.boxes-container h3');
  if (header) {
    header.textContent = `Filled Boxes: ${filledBoxes}/${totalBoxes}`;
  }
}


function startPremiumTimer() {
  premiumTimer = setInterval(() => {
    timeRemaining--;
    const timeDisplay = document.getElementById('timeRemaining');
    const timeContainer = timeDisplay.parentElement;
    
    timeDisplay.textContent = timeRemaining;
    
    // تغییر رنگ تایمر به قرمز وقتی کمتر از 10 ثانیه باقی مانده
    if (timeRemaining <= 10) {
      timeContainer.classList.add('warning');
    } else {
      timeContainer.classList.remove('warning');
    }
    
    if (timeRemaining <= 0) {
      endPremiumStage(false);
    }
  }, 1000);
}

function restartPremiumStage() {
  if (!currentPremiumStage) return;
  
  // ریست متغیرها
  timeRemaining = currentPremiumStage.timeLimit;
  filledBoxes = 0;
  currentWordIndex = 0;
  premiumWords = generatePremiumWords(currentPremiumStage.id); // تولید مجدد کلمات مناسب
  premiumTimerStarted = false; // تایمر دوباره باید با تایپ شروع شود
  
  // به‌روزرسانی UI
  const timeDisplay = document.getElementById('timeRemaining');
  const timeContainer = timeDisplay.parentElement;
  timeDisplay.textContent = timeRemaining;
  timeContainer.classList.remove('warning'); // ریست رنگ تایمر
  
  document.getElementById('currentWord').textContent = premiumWords[currentWordIndex];
  document.getElementById('premiumWordInput').value = '';
  updateBoxesDisplay();
  
  // ریست تایمر
  clearInterval(premiumTimer);
  premiumTimer = null;
  
  // نمایش مجدد پیام راهنما
  const startHint = document.getElementById('startHint');
  if (startHint) {
    startHint.classList.remove('hidden');
  }
  
  // فوکوس روی input
  document.getElementById('premiumWordInput').focus();
  
  console.log('Premium stage restarted - timer will start with first keystroke');
}

function endPremiumStage(completed = false) {
  premiumStageActive = false;
  clearInterval(premiumTimer);
  
  // نمایش مودال سفارشی به جای alert
  const score = filledBoxes * 10;
  const stats = {
    correct: filledBoxes,
    wrong: 0,
    wpm: 0,
    score: score
  };
  
  const title = completed ? 
    '🎉 تبریک! چالش کامل شد!' : 
    '⏰ زمان تمام شد!';
    
  const message = completed ? 
    `چالش با موفقیت تکمیل شد!\nامتیاز شما: ${score}` :
    `زمان به پایان رسید.\nامتیاز شما: ${score}`;
  
  const buttons = [
    {
      text: '🔄 تکرار چالش',
      type: 'secondary',
      callback: () => {
        restartPremiumStage();
      }
    },
    {
      text: '📋 رفتن به مراحل',
      type: 'primary',
      callback: () => {
        closePremiumStageAndGoToStages();
      }
    },
    {
      text: '❌ خروج',
      type: 'danger',
      callback: () => {
        closePremiumStageCompletely();
      }
    }
  ];
  
  createModal(title, message, stats, buttons, completed ? 'success' : 'warning');
}

function closePremiumStageAndGoToStages() {
  // حذف رابط کاربری مرحله پولی
  const premiumUI = document.getElementById('premiumStageUI');
  if (premiumUI) {
    premiumUI.remove();
  }
  
  // نمایش رابط کاربری عادی
  document.querySelector('.typing-area').style.display = 'flex';
  document.querySelector('.stats').style.display = 'grid';
  document.querySelector('.controls').style.display = 'flex';
  document.querySelector('.records').style.display = 'block';
  document.querySelector('.stage-info').style.display = 'grid';
  
  // ریست متغیرها
  resetPremiumStageVariables();
  
  // رفتن به صفحه مراحل
  if (window.navigation) {
    window.navigation.navigateToPage('stages');
  }
}

function closePremiumStageCompletely() {
  // حذف رابط کاربری مرحله پولی
  const premiumUI = document.getElementById('premiumStageUI');
  if (premiumUI) {
    premiumUI.remove();
  }
  
  // نمایش رابط کاربری عادی
  document.querySelector('.typing-area').style.display = 'flex';
  document.querySelector('.stats').style.display = 'grid';
  document.querySelector('.controls').style.display = 'flex';
  document.querySelector('.records').style.display = 'block';
  document.querySelector('.stage-info').style.display = 'grid';
  
  // ریست متغیرها
  resetPremiumStageVariables();
}

function resetPremiumStageVariables() {
  currentPremiumStage = null;
  timeRemaining = 0;
  filledBoxes = 0;
  totalBoxes = 0;
  premiumWords = [];
  currentWordIndex = 0;
  premiumTimer = null;
  premiumTimerStarted = false;
}

function canUnlockPremiumStage(stageId) {
  const stage = PREMIUM_STAGES.find(s => s.id === stageId);
  if (!stage) return false;
  
  // تعریف شرایط باز شدن هر مرحله ویژه
  const unlockConditions = {
    'premium_1': { requiredStage: 4, description: 'مرحله 4' },  // بعد از مرحله 4
    'premium_2': { requiredStage: 8, description: 'مرحله 8' },  // بعد از مرحله 8
    'premium_3': { requiredStage: 12, description: 'مرحله 12' }, // بعد از مرحله 12
    'premium_4': { requiredStage: 15, description: 'مرحله 15' }  // بعد از مرحله 15
  };
  
  const condition = unlockConditions[stageId];
  if (!condition) return false;
  
  // بررسی اینکه آیا مرحله مورد نیاز تکمیل شده
  const completedStages = currentStage + 1; // currentStage صفر-مبنا است
  
  if (completedStages < condition.requiredStage) {
    return false; // هنوز مرحله مورد نیاز تکمیل نشده
  }
  
  const totalStars = Object.keys(stars).length;
  return totalStars >= stage.starCost;
}

// تولید allowedLetters تجمعی براساس STAGES (هر مرحله دو حرف جدید)
function computeAllowedLetters(){
  const groups = STAGES.slice(0, Math.max(1, currentStage + 1));
  allowedLetters = groups.flat().map(ch => String(ch).toLowerCase()).filter(Boolean);
  allowedLetters = Array.from(new Set(allowedLetters)); // حذف تکراری‌ها
}

// ساخت sequence با پشتیبانی از علائم نگارشی و کلمات معنادار
function buildSequence(){
  computeAllowedLetters();
  if(!Array.isArray(allowedLetters) || allowedLetters.length === 0){
    allowedLetters = ['ب','ت']; // حروف پایه فارسی
  }
  
  // در دور اول همیشه از کلمات دور اول استفاده کن
  if (currentRound === 0) {
    return buildMeaningfulSequence();
  }
  
  // اگر مرحله 4 به بعد هست و دور 3 یا 4 هست، از کلمات معنادار استفاده کن
  if (currentStage >= 3 && (currentRound === 2 || currentRound === 3)) {
    return buildMeaningfulSequence();
  }
  
  // تعیین حروف جدید و قدیمی برای نسبت 60-40
  const stageStartIndex = currentStage * 2;
  const newLetters = INTRO_ORDER.slice(stageStartIndex, stageStartIndex + 2).map(ch => String(ch).toLowerCase());
  const oldLetters = allowedLetters.filter(ch => !newLetters.includes(ch));
  
  // در غیر این صورت از روش قبلی استفاده کن - با نسبت 60-40
  const parts = [];
  const itemsPerStage = ITEMS_PER_STAGE * 2; // دو برابر تعداد پایه (8 -> 16)
  
  for(let i=0;i<itemsPerStage;i++){
    const len = randInt(WORD_LENGTH[0], WORD_LENGTH[1]); // طول عادی کلمات
    let word = '';
    for(let j=0;j<len;j++){
      let char;
      
      // 60% احتمال انتخاب از حروف جدید، 40% از حروف قدیمی
      if (newLetters.length > 0 && (oldLetters.length === 0 || Math.random() < 0.6)) {
        char = newLetters[randInt(0, newLetters.length - 1)];
      } else if (oldLetters.length > 0) {
        char = oldLetters[randInt(0, oldLetters.length - 1)];
      } else {
        char = allowedLetters[randInt(0, allowedLetters.length - 1)];
      }
      
      // اگر کاراکتر علامت نگارشی باشد، احتمال کمتری برای انتخاب
  if(['،', '/', '.'].includes(char) && Math.random() > 0.3) {
    // 70% احتمال جایگزینی با حرف معمولی
    const letters = allowedLetters.filter(c => !['،', '/', '.'].includes(c));
    if(letters.length > 0) {
      char = letters[randInt(0, letters.length - 1)];
    }
  }
      
      word += char;
    }
    parts.push(word);
  }
  return parts.join(' ');
}

// ساخت sequence با کلمات معنادار
function buildMeaningfulSequence() {
  // در دور اول، فقط از حروف جدید استفاده کن
  if (currentRound === 0) {
    const firstRoundWords = FIRST_ROUND_WORDS[currentStage] || [];
    if (firstRoundWords.length > 0) {
      console.log(`مرحله ${currentStage + 1} - دور اول: تمرین حروف جدید`);
      return firstRoundWords.join(' ');
    }
  }
  
  const meaningfulWords = MEANINGFUL_WORDS[currentStage] || [];
  
  if (meaningfulWords.length === 0) {
    // اگر کلمات معنادار نداریم، از روش قبلی استفاده کن
    return buildSequence();
  }
  
  // تعیین حروف جدید این مرحله
  const stageStartIndex = currentStage * 2;
  const newLetters = INTRO_ORDER.slice(stageStartIndex, stageStartIndex + 2).map(ch => String(ch).toLowerCase());
  
  // محاسبه امتیاز هر کلمه بر اساس تعداد حروف جدید
  const scoredWords = meaningfulWords.map(word => {
    const chars = word.toLowerCase().split('');
    const newLetterCount = chars.filter(ch => newLetters.includes(ch)).length;
    const oldLetterCount = chars.length - newLetterCount;
    const newLetterRatio = chars.length > 0 ? newLetterCount / chars.length : 0;
    
    return {
      word: word,
      score: newLetterRatio, // امتیاز بر اساس نسبت حروف جدید
      newCount: newLetterCount,
      oldCount: oldLetterCount
    };
  });
  
  // مرتب‌سازی بر اساس امتیاز (کلماتی با حروف جدید بیشتر در اولویت)
  scoredWords.sort((a, b) => b.score - a.score);
  
  // تعداد کلمات برای نمایش (دو برابر تعداد پایه)
  const wordsToShow = Math.max(10, Math.min(25, Math.floor(meaningfulWords.length * 0.5)));
  
  // انتخاب کلمات: 60% از کلمات با امتیاز بالا، 40% تصادفی
  const highScoreCount = Math.floor(wordsToShow * 0.6);
  const randomCount = wordsToShow - highScoreCount;
  
  const selectedWords = [];
  
  // انتخاب کلمات با امتیاز بالا
  const highScoreWords = scoredWords.slice(0, Math.min(highScoreCount * 2, scoredWords.length));
  const shuffledHighScore = [...highScoreWords].sort(() => Math.random() - 0.5);
  selectedWords.push(...shuffledHighScore.slice(0, highScoreCount).map(w => w.word));
  
  // انتخاب کلمات تصادفی از بقیه
  const remainingWords = scoredWords.slice(highScoreCount * 2);
  if (remainingWords.length > 0) {
    const shuffledRemaining = [...remainingWords].sort(() => Math.random() - 0.5);
    selectedWords.push(...shuffledRemaining.slice(0, randomCount).map(w => w.word));
  }
  
  // ترکیب نهایی و مخلوط کردن
  const finalWords = selectedWords.sort(() => Math.random() - 0.5);
  
  console.log(`مرحله ${currentStage + 1} - دور ${currentRound + 1}: ${finalWords.length} کلمه معنادار انتخاب شد (60% حروف جدید: ${newLetters.join(', ')})`);
  
  return finalWords.join(' ');
}

// سیستم shadow typing - متن کم‌رنگ که پررنگ می‌شود
function renderInteractiveTyping() {
  console.log('renderInteractiveTyping called');
  if (!sequence || sequence.trim().length === 0) sequence = buildSequence();
  
  console.log('sequence:', sequence);
  currentPosition = 0;
  typingContent.innerHTML = '';
  typingContent.dir = 'rtl';
  
  // ایجاد کانتینر shadow typing
  const shadowContainer = document.createElement('div');
  shadowContainer.className = 'shadow-typing-container';
  
  // تقسیم متن به کلمات
  const words = sequence.split(' ');
  let charIndex = 0;
  
  for (let wordIndex = 0; wordIndex < words.length; wordIndex++) {
    const word = words[wordIndex];
    
    // ایجاد span برای هر کاراکتر در کلمه
    for (let charInWordIndex = 0; charInWordIndex < word.length; charInWordIndex++) {
      const charSpan = document.createElement('span');
      charSpan.className = 'shadow-char shadow';
      charSpan.textContent = word[charInWordIndex];
      charSpan.setAttribute('data-char-index', charIndex);
      charSpan.setAttribute('data-word-index', wordIndex);
      charSpan.setAttribute('data-char-in-word', charInWordIndex);
      
      // اگر اولین کاراکتر است، current کلاس اضافه کن
      if (charIndex === 0) {
        charSpan.classList.add('current');
      }
      
      shadowContainer.appendChild(charSpan);
      charIndex++;
    }
    
    // اضافه کردن فاصله بین کلمات (به جز آخرین کلمه)
    if (wordIndex < words.length - 1) {
      const spaceSpan = document.createElement('span');
      spaceSpan.className = 'shadow-space shadow';
      spaceSpan.textContent = ' ';
      spaceSpan.setAttribute('data-char-index', charIndex);
      
      shadowContainer.appendChild(spaceSpan);
      charIndex++;
    }
  }
  
  typingContent.appendChild(shadowContainer);
}

// توابع کمکی برای سیستم shadow typing
function findElementByPosition(position) {
  const elements = document.querySelectorAll('.shadow-word, .shadow-space');
  for (let element of elements) {
    const startIndex = parseInt(element.getAttribute('data-start-index'));
    const endIndex = parseInt(element.getAttribute('data-end-index'));
    if (position >= startIndex && position <= endIndex) {
      return element;
    }
  }
  return null;
}

function isWordComplete(position) {
  const element = findElementByPosition(position);
  if (!element) return false;
  
  const endIndex = parseInt(element.getAttribute('data-end-index'));
  return position === endIndex;
}

function handleKeyPress(event) {
  // جلوگیری از عملکرد پیش‌فرض کلیدها
  event.preventDefault();
  
  console.log('handleKeyPress called, key:', event.key, 'currentPosition:', currentPosition);
  
  if (typingFinished) return;
  
  const key = event.key;
  const target = sequence;
  
  // شروع زمان‌سنج در صورت عدم شروع
  if (!startedAt && currentPosition === 0) {
    startedAt = performance.now();
  }
  
  // بررسی کلیدهای خاص
  if (key === 'Backspace') {
    handleBackspace();
    return;
  }
  
  if (key === 'Enter') {
    handleEnter();
    return;
  }
  
  // فقط کاراکترهای قابل تایپ
  if (key.length !== 1) return;
  
  if (currentPosition >= target.length) {
    // تایپ اضافی
    soundManager.playErrorSound();
    return;
  }
  
  const expectedChar = target[currentPosition];
  
  if (key === expectedChar) {
    // تایپ درست
    soundManager.playCorrectSound(expectedChar);
    
    // پیدا کردن کاراکتر فعلی
    const currentElement = document.querySelector(`[data-char-index="${currentPosition}"]`);
    
    if (currentElement) {
      currentElement.classList.remove('shadow', 'current');
      currentElement.classList.add('typed');
    }
    
    currentPosition++;
    
    // بررسی تکمیل
    if (currentPosition >= target.length) {
      typingFinished = true;
      handleTypingComplete();
    } else {
      // تنظیم کاراکتر بعدی به عنوان current
      const nextElement = document.querySelector(`[data-char-index="${currentPosition}"]`);
      if (nextElement) {
        // حذف current از همه عناصر
        document.querySelectorAll('.current').forEach(el => el.classList.remove('current'));
        nextElement.classList.add('current');
      }
    }
  } else {
    // تایپ اشتباه
    currentRoundErrors++; // افزایش تعداد خطاهای دور فعلی
    soundManager.playErrorSound();
    
    // ویبریشن در صورت پشتیبانی
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
    
    // نمایش خطا با تغییر رنگ کاراکتر فعلی
    const currentElement = document.querySelector(`[data-char-index="${currentPosition}"]`);
    if (currentElement) {
      currentElement.classList.add('error');
      setTimeout(() => {
        currentElement.classList.remove('error');
      }, 300);
    }
  }
  
  updateStats();
}

function handleBackspace() {
  if (currentPosition > 0) {
    currentPosition--;
    typingFinished = false;
    
    // پیدا کردن کاراکتر فعلی
    const currentElement = document.querySelector(`[data-char-index="${currentPosition}"]`);
    
    // حذف current از همه عناصر
    document.querySelectorAll('.current').forEach(el => el.classList.remove('current'));
    
    // برگرداندن کاراکتر به حالت shadow
    if (currentElement) {
      currentElement.classList.remove('typed', 'error');
      currentElement.classList.add('shadow', 'current');
    }
    
    updateStats();
  }
}

function handleEnter() {
  // اجرای عملکرد بررسی
  if (typingFinished) {
    const stats = computeCurrentStats();
    showCompletionModal(stats);
  }
}

function handleTypingComplete() {
  soundManager.playSuccessSound();
  
  setTimeout(() => {
    const stats = computeCurrentStats();
    showCompletionModal(stats);
  }, 500);
}

// اصلاح تابع computeAllowedLetters برای نمایش صحیح حروف مجاز
function computeAllowedLetters(){
  const groups = STAGES.slice(0, Math.max(1, currentStage + 1));
  allowedLetters = groups.flat().map(ch => String(ch).toLowerCase()).filter(Boolean);
  allowedLetters = Array.from(new Set(allowedLetters)); // حذف تکراری‌ها
  
  // به‌روزرسانی نمایش حروف مجاز در UI
  if (lettersListEl) {
    lettersListEl.textContent = allowedLetters.join(' ');
    lettersListEl.dir = 'rtl'; // تنظیم جهت از راست به چپ برای فارسی
    
    // اطمینان از قابل مشاهده بودن حروف
    if (lettersListEl.scrollWidth > lettersListEl.clientWidth) {
      lettersListEl.style.fontSize = '1rem';
      // حذف letter-spacing برای حروف فارسی
    } else {
      lettersListEl.style.fontSize = '1.2rem';
      // حذف letter-spacing برای حروف فارسی
    }
  }
}

// آمار جدید براساس سیستم تعاملی
function computeCurrentStats() {
  const target = sequence || '';
  let correct = 0, wrong = 0;
  
  // شمارش کاراکترهای تایپ شده
  for (let i = 0; i < currentPosition; i++) {
    const charElement = typingContent.children[i];
    if (charElement) {
      if (charElement.classList.contains('correct')) {
        correct++;
      } else if (charElement.classList.contains('incorrect')) {
        wrong++;
      }
    }
  }
  
  // استفاده از currentRoundErrors به عنوان منبع اصلی تعداد خطاها
  wrong = currentRoundErrors;
  
  const elapsed = startedAt ? (performance.now() - startedAt) / 1000 : 0;
  const wordsTyped = Math.floor(currentPosition / 5); // تخمین کلمات
  const wpm = elapsed > 0 ? (wordsTyped / (elapsed / 60)) : 0;
  
  return { correct, wrong, elapsed, wpm };
}

// تابع آمار قدیمی برای سازگاری
function computeStats(typed) {
  return computeCurrentStats();
}

function updateStats() {
  const stats = computeCurrentStats();
  updateStatsUI(stats);
  
  // بررسی پیشرفت - نمایش در console برای دیباگ
  const progress = currentPosition / sequence.length;
  const progressPercent = Math.round(progress * 100);
  if (progressPercent % 10 === 0) { // نمایش هر 10 درصد
    console.log(`پیشرفت: ${progressPercent}%`);
  }
}
function updateStatsUI(stats){
  // بررسی وجود المان‌ها قبل از به‌روزرسانی (این المان‌ها در صفحه report.html هستند)
  if(correctCountEl) correctCountEl.textContent = String(stats.correct || 0);
  if(roundWrongCountEl) roundWrongCountEl.textContent = String(currentRoundErrors || 0);
  if(elapsedEl) elapsedEl.textContent = (stats.elapsed || 0).toFixed(1);
  if(wpmEl) wpmEl.textContent = (stats.wpm || 0).toFixed(1);
  // stageAccumulatedWrong در UI نمایش داده نمی‌شود اما در منطق برنامه استفاده می‌شود
  
  // ذخیره آمار جلسه فعلی برای نمایش در صفحه report.html
  try {
    localStorage.setItem('typing_trainer_current_session_v1', JSON.stringify({
      correct: stats.correct || 0,
      roundWrong: currentRoundErrors || 0,
      elapsed: stats.elapsed || 0,
      wpm: stats.wpm || 0
    }));
  } catch(e) {
    console.error('Error saving current session stats:', e);
  }
}

// کنترل دور/مرحله (و به‌روزرسانی نمایش مرحله و دور)
function startRound(keepSequence = false){
  computeAllowedLetters();
  
  if(!keepSequence || !sequence || sequence.trim().length === 0){
    sequence = buildSequence();
  }
  if(!sequence || sequence.trim().length === 0){
    sequence = buildSequence();
  }

  // ریست متغیرهای سیستم جدید
  currentPosition = 0;
  typingFinished = false;
  startedAt = null;
  modalShown = false;
  currentRoundErrors = 0; // ریست تعداد خطاهای دور فعلی
  
  // رندر سیستم تایپ جدید
  renderInteractiveTyping();
  
  // نمایش مرحله و دور در UI با توضیح
  stageNumEl.textContent = String(currentStage + 1);
  totalStagesEl.textContent = String(STAGES.length);
  roundNumEl.textContent = String(currentRound + 1);
  roundsPerStageEl.textContent = String(getRoundsPerStage(currentStage));

  updateStatsUI({ correct:0, wrong:0, elapsed:0, wpm:0 });
  
  // فوکوس روی کادر تایپ
  console.log('Setting focus on interactiveTyping');
  interactiveTyping.focus();
  console.log('Focus set, activeElement:', document.activeElement);
  saveState();
  
  // اضافه کردن هایلایت کلیدها
  if (typeof highlightStageKeys === 'function') {
    highlightStageKeys();
  }
}

// تابع شروع مرحله با نمایش راهنمای انگشت‌ها
function startStageWithGuide(stageIndex) {
  // بررسی اینکه آیا این اولین بار است که برنامه استفاده می‌شود
  const isFirstTime = !localStorage.getItem('typing_trainer_first_visit');
  
  if (isFirstTime && stageIndex === 0) {
    // اولین بار - نمایش صفحات راهنمای اولیه
    localStorage.setItem('typing_trainer_first_visit', 'true');
    showIntroPages();
  } else {
    // نمایش راهنمای انگشت‌ها برای مرحله فعلی
    showStageFingerGuide(stageIndex);
  }
}

// تابع نمایش راهنمای مرحله جدید (قبل از شروع مرحله)
function showNewStageGuide(stageIndex) {
  const stageChars = STAGES[stageIndex];
  if (!stageChars) {
    // اگر مرحله‌ای وجود نداشت، مستقیم شروع کن
    startRound(false);
    saveState();
    return;
  }
  
  // تعیین حروف جدید این مرحله
  const stageStartIndex = stageIndex * 2;
  const newLetters = INTRO_ORDER.slice(stageStartIndex, stageStartIndex + 2);
  
  // جمع‌آوری اطلاعات انگشت‌ها برای حروف جدید
  const fingerInfo = [];
  newLetters.forEach(char => {
    const mapping = FINGER_MAPPING[char.toLowerCase()];
    if (mapping) {
      fingerInfo.push({
        letter: char,
        description: mapping.description,
        hand: mapping.hand
      });
    }
  });
  
  // ایجاد HTML راهنما
  let guideHTML = '<div class="new-stage-guide">';
  guideHTML += `<div class="new-letters-section">`;
  guideHTML += `<h3>🎯 حروف جدید این مرحله:</h3>`;
  guideHTML += `<div class="new-letters-display">`;
  newLetters.forEach(letter => {
    guideHTML += `<span class="new-letter-badge">${letter}</span>`;
  });
  guideHTML += `</div></div>`;
  
  guideHTML += `<div class="finger-instructions">`;
  guideHTML += `<h4>راهنمای انگشت‌ها:</h4>`;
  fingerInfo.forEach(info => {
    guideHTML += `
      <div class="finger-instruction-item">
        <span class="instruction-letter">${info.letter}</span>
        <span class="instruction-arrow">←</span>
        <span class="instruction-finger">${info.description}</span>
      </div>`;
  });
  guideHTML += `</div>`;
  
  guideHTML += `<div class="stage-tip">`;
  guideHTML += `<p>💡 در این مرحله، این حروف را با حروف مراحل قبلی ترکیب کنید و تمرین کنید.</p>`;
  guideHTML += `</div>`;
  guideHTML += '</div>';
  
  const title = `🎓 مرحله ${stageIndex + 1} - ${STAGE_DESCRIPTIONS[stageIndex] || ''}`;
  const message = `آماده یادگیری حروف جدید هستید؟`;
  
  const buttons = [
    {
      text: '✨ شروع تمرین',
      type: 'success',
      callback: () => {
        closeModal();
        startRound(false);
        saveState();
      }
    }
  ];
  
  createSimpleGuideModal(title, message, guideHTML, buttons);
}

// تابع نمایش راهنمای انگشت‌ها برای هر مرحله (ساده)
function showStageFingerGuide(stageIndex) {
  const stageChars = STAGES[stageIndex];
  if (!stageChars) return;
  
  // جمع‌آوری اطلاعات انگشت‌ها برای حروف این مرحله
  const fingerGroups = {};
  stageChars.forEach(char => {
    const mapping = FINGER_MAPPING[char.toLowerCase()];
    if (mapping) {
      const key = mapping.description;
      if (!fingerGroups[key]) {
        fingerGroups[key] = [];
      }
      fingerGroups[key].push(char);
    }
  });
  
  // ایجاد HTML ساده
  let guideHTML = '<div class="stage-finger-guide">';
  guideHTML += '<h3>📝 حروف این مرحله و انگشت‌های مربوطه:</h3>';
  
  Object.entries(fingerGroups).forEach(([fingerDesc, letters]) => {
    guideHTML += `
      <div class="finger-group">
        <div class="finger-title">
          <span class="finger-name">${fingerDesc}</span>
        </div>
        <div class="finger-letters">
          ${letters.map(letter => `<span class="letter-badge">${letter}</span>`).join(' ')}
        </div>
      </div>
    `;
  });
  
  guideHTML += '</div>';
  
  const title = `🎯 راهنمای انگشت‌ها - مرحله ${stageIndex + 1}`;
  const message = `برای تایپ حروف فارسی این مرحله، از انگشت‌های زیر استفاده کنید:`;
  
  const buttons = [
    {
      text: '🚀 شروع تمرین',
      type: 'success',
      callback: () => {
        closeModal();
        startRound(false);
      }
    },
    {
      text: '↩️ بازگشت',
      type: 'secondary',
      callback: () => {
        closeModal();
      }
    }
  ];
  
  createSimpleGuideModal(title, message, guideHTML, buttons);
}

// تابع ایجاد مودال راهنمای ساده
function createSimpleGuideModal(title, message, content, buttons) {
  // حذف مودال قبلی اگر وجود داشته باشد
  const existingModal = document.querySelector('.modal-overlay');
  if (existingModal) {
    existingModal.remove();
  }

  // ایجاد overlay
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay simple-guide-modal';

  // ایجاد مودال
  const modal = document.createElement('div');
  modal.className = 'modal simple-guide';

  modal.innerHTML = `
    <div class="modal-header">
      <h2 class="modal-title">${title}</h2>
      <div class="modal-message">${message}</div>
    </div>
    
    <div class="modal-content">${content}</div>
    
    <div class="modal-buttons" id="modalButtons">
    </div>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // اضافه کردن استایل‌های مخصوص
  const style = document.createElement('style');
  style.textContent = `
    .simple-guide-modal .modal {
      max-width: 600px;
      max-height: 80vh;
      overflow-y: auto;
    }
    
    .modal-title, .modal-message {
      text-align: right;
      direction: rtl;
    }
    
    .stage-finger-guide {
      text-align: right;
      direction: rtl;
    }
    
    .stage-finger-guide h3 {
      color: #3498db;
      margin-bottom: 20px;
      text-align: center;
    }
    
    .finger-group {
      background: linear-gradient(135deg, #2c3e50, #34495e);
      padding: 15px;
      border-radius: 10px;
      margin: 15px 0;
      border: 2px solid #3498db;
    }
    
    .finger-title {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
    }
    
    .hand-icon {
      font-size: 1.5rem;
    }
    
    .finger-name {
      color: #ecf0f1;
      font-size: 1.1rem;
      font-weight: bold;
    }
    
    .finger-letters {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    
    .letter-badge {
      background: #3498db;
      color: white;
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 1.1rem;
      font-weight: bold;
      font-family: monospace;
      min-width: 30px;
      text-align: center;
    }
    
    @media (max-width: 768px) {
      .simple-guide-modal .modal {
        max-width: 95vw;
        margin: 10px;
      }
      
      .finger-letters {
        justify-content: center;
      }
    }
  `;
  
  document.head.appendChild(style);

  // اضافه کردن دکمه‌ها با event listener درست
  const buttonsContainer = modal.querySelector('#modalButtons');
  buttons.forEach(btn => {
    const button = document.createElement('button');
    button.className = `modal-button ${btn.type}`;
    button.textContent = btn.text;
    button.addEventListener('click', () => {
      btn.callback();
    });
    buttonsContainer.appendChild(button);
  });

  // کلیک روی overlay برای بستن
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeModal();
    }
  });

  // کلید ESC برای بستن
  const handleEscape = (e) => {
    if (e.key === 'Escape') {
      closeModal();
      document.removeEventListener('keydown', handleEscape);
    }
  };
  document.addEventListener('keydown', handleEscape);
}

function restartCurrentRound(){
  sequence = buildSequence();
  currentPosition = 0;
  typingFinished = false;
  startedAt = null;
  modalShown = false;
  currentRoundErrors = 0; // ریست تعداد خطاهای دور فعلی
  
  renderInteractiveTyping();
  updateStatsUI({ correct:0, wrong:0, elapsed:0, wpm:0 });
  interactiveTyping.focus();
  saveState();
}

function restartCurrentStage(){
  if(!confirm('آیا می‌خواهید همین مرحله را از ابتدا تکرار کنید؟ جمع غلط‌ها و دورها ریست خواهند شد.')) return;
  stageAccumulatedWrong = 0; currentRound = 0; currentRoundErrors = 0; 
  // ریست کردن دورهای بدون خطا برای مرحله فعلی
  errorFreeRounds[currentStage] = 0;
  window.errorFreeRounds = errorFreeRounds;
  saveErrorFreeRounds();
  sequence = buildSequence();
  startRound(false);
  saveState();
}

function finishRound(){
  const stats = computeCurrentStats();
  updateStatsUI(stats);

  const rec = {
    stageLabel: `Stage ${currentStage+1} (${(STAGES[currentStage]||[]).join('')})`,
    stageIndex: currentStage,
    round: currentRound+1,
    wrong: stats.wrong,
    correct: stats.correct,
    elapsed: stats.elapsed,
    wpm: stats.wpm,
    at: nowISO()
  };
  history.unshift(rec); if(history.length > 1000) history.pop();
  saveHistory();
  renderRecords();
  saveState();
  
  // بررسی دستاوردهای مبتنی بر آمار جلسات
  setTimeout(() => {
    if (window.checkAndShowNewAchievements) {
      window.checkAndShowNewAchievements();
    }
  }, 500);

  // بررسی خطاهای دور فعلی (نه مرحله)
  if(currentRoundErrors > ERROR_THRESHOLD){
    alert(`تعداد خطاهای این دور ${currentRoundErrors} است که از حد مجاز (${ERROR_THRESHOLD}) بیشتر است. لطفاً این دور را دوباره بگذرونین.`);
    restartCurrentRound();
    return false; // نشان می‌دهد که دور تکمیل نشده
  }
  
  // اگر دور بدون خطا تکمیل شده، آن را ثبت کن
  if(currentRoundErrors === 0){
    if(!errorFreeRounds[currentStage]){
      errorFreeRounds[currentStage] = 0;
    }
    errorFreeRounds[currentStage]++;
    window.errorFreeRounds = errorFreeRounds;
    saveErrorFreeRounds();
    console.log(`🎯 دور بدون خطا برای مرحله ${currentStage + 1}: ${errorFreeRounds[currentStage]}/${getRoundsPerStage(currentStage)}`);
    
    // بررسی اینکه آیا تمام دورهای مرحله بدون خطا تکمیل شده‌اند
    if(errorFreeRounds[currentStage] >= getRoundsPerStage(currentStage)){
      console.log(`🌟 تمام دورهای مرحله ${currentStage + 1} بدون خطا تکمیل شد! ستاره آماده اعطا است.`);
    }
  }
  
  return true; // دور با موفقیت تکمیل شده
}

function canAdvanceStage(){
  return (currentRound + 1 >= getRoundsPerStage(currentStage));
}
function attemptAdvanceStage(){
  if(canAdvanceStage()){
    // بررسی اینکه آیا تمام دورهای مرحله بدون خطا تکمیل شده‌اند
    const totalRounds = getRoundsPerStage(currentStage);
    const errorFreeCount = errorFreeRounds[currentStage] || 0;
    
    // اعطای ستاره فقط در صورت تکمیل تمام دورهای بدون خطا
    if(errorFreeCount >= totalRounds){
      awardStar(currentStage);
    }
    
    currentStage++;
    if(currentStage >= STAGES.length) currentStage = STAGES.length - 1;
    currentRound = 0; stageAccumulatedWrong = 0; currentRoundErrors = 0; sequence = buildSequence();
    
    // آپدیت window variables
    window.currentStage = currentStage;
    window.currentRound = currentRound;
    window.stageAccumulatedWrong = stageAccumulatedWrong;
    window.currentRoundErrors = currentRoundErrors;
    
    // نمایش راهنمای مرحله جدید قبل از شروع
    showNewStageGuide(currentStage);
  } else {
    if(currentRoundErrors > ERROR_THRESHOLD){
      alert(`تعداد خطاهای دور فعلی (${currentRoundErrors}) بیشتر از حد مجاز (${ERROR_THRESHOLD}) است. ابتدا این دور را تکرار کنید.`);
    } else {
      alert(`ابتدا ${getRoundsPerStage(currentStage)} دور را کامل کنید تا بتوانید به مرحله بعد بروید.`);
    }
  }
}

// رویدادگیرهای سیستم جدید - این کد به DOMContentLoaded منتقل شده است

// دکمه checkBtn حذف شده - عملکرد خودکار با تکمیل تایپ

// دکمه‌های nextRound و nextStage حذف شدند - مودال جایگزین آنها شده

prevStageBtn.addEventListener('click', ()=>{
  if(currentStage > 0){
    currentStage--; currentRound = 0; stageAccumulatedWrong = 0; currentRoundErrors = 0; sequence = buildSequence();
    // آپدیت window variables
    window.currentStage = currentStage;
    window.currentRound = currentRound;
    window.stageAccumulatedWrong = stageAccumulatedWrong;
    window.currentRoundErrors = currentRoundErrors;
    startRound(false); saveState();
  }
});

restartRoundBtn.addEventListener('click', ()=> restartCurrentRound());
restartStageBtn.addEventListener('click', ()=> restartCurrentStage());



// تعریف keyboardStages براساس STAGES موجود
const keyboardStages = {};
for (let i = 0; i < STAGES.length; i++) {
  keyboardStages[i] = STAGES[i];
}

// Function to highlight keys for the current stage
function highlightStageKeys() {
    // بررسی وجود المان‌های کیبورد
    if (!document.querySelector('.key')) return;
    
    // Reset all keys
    document.querySelectorAll('.key').forEach(key => {
        key.classList.remove('current-stage');
        key.classList.remove('completed-stage');
    });
    
    // Highlight completed stages
    for (let i = 0; i < currentStage; i++) {
        const stageKeys = keyboardStages[i];
        if (stageKeys) {
            stageKeys.forEach(key => {
                const keyElement = document.querySelector(`.key[data-key="${key}"]`);
                if (keyElement) {
                    keyElement.classList.add('completed-stage');
                }
            });
        }
    }
    
    // Highlight current stage
    const currentStageKeys = keyboardStages[currentStage];
    if (currentStageKeys) {
        currentStageKeys.forEach(key => {
            const keyElement = document.querySelector(`.key[data-key="${key}"]`);
            if (keyElement) {
                keyElement.classList.add('current-stage');
            }
        });
    }
}

// Function to highlight the key being pressed
function highlightPressedKey(key) {
    const keyElement = document.querySelector(`.key[data-key="${key}"]`);
    if (keyElement) {
        keyElement.classList.add('active');
        setTimeout(() => {
            keyElement.classList.remove('active');
        }, 100);
    }
}

// تابع نمایش مرحله فعلی - کامنت شده
/*
function updateStageDisplay() {
    const stageDisplay = document.getElementById('stage-display');
    if (!stageDisplay && document.querySelector('.container')) {
        const displayDiv = document.createElement('div');
        displayDiv.id = 'stage-display';
        displayDiv.className = 'stage-display';
        document.querySelector('.container').prepend(displayDiv);
    }
    
    if (document.getElementById('stage-display')) {
        document.getElementById('stage-display').textContent = 
            `مرحله ${currentStage + 1}/${STAGES.length} - دور ${currentRound + 1}/${getRoundsPerStage(currentStage)}`;
    }
}
*/

// اضافه کردن آمار کلی
let userStats = {
    totalCharsTyped: 0,
    correctCharsTyped: 0,
    totalTime: 0,
    sessionsCompleted: 0
};

// تابع به‌روزرسانی آمار
function updateStatistics(chars, correct, time) {
    userStats.totalCharsTyped += chars;
    userStats.correctCharsTyped += correct;
    userStats.totalTime += time;
    userStats.sessionsCompleted += 1;
    
    // محاسبه آمار کلی
    const overallAccuracy = Math.round((userStats.correctCharsTyped / userStats.totalCharsTyped) * 100) || 0;
    const overallWPM = Math.round((userStats.totalCharsTyped / 5) / (userStats.totalTime / 60)) || 0;
    
    // به‌روزرسانی نمایش آمار
    const statsDisplay = document.getElementById('statistics');
    if (statsDisplay) {
        statsDisplay.innerHTML = `
            <h3>آمار کلی</h3>
            <p>جلسات تکمیل شده: ${userStats.sessionsCompleted}</p>
            <p>دقت متوسط: ${overallAccuracy}%</p>
            <p>سرعت متوسط: ${overallWPM} WPM</p>
        `;
    }
}

// اضافه کردن یک رویداد DOMContentLoaded واحد
document.addEventListener('DOMContentLoaded', function() {
    // ایجاد نمایش آمار
    if (!document.getElementById('statistics') && document.querySelector('.container')) {
        const statsDiv = document.createElement('div');
        statsDiv.id = 'statistics';
        statsDiv.className = 'statistics';
        document.querySelector('.container').appendChild(statsDiv);
    }
    
    // به‌روزرسانی نمایش مرحله و هایلایت کلیدها
    // updateStageDisplay(); // کامنت شده
    highlightStageKeys();
    
    // رویدادگیرهای سیستم تایپ
    const interactiveTyping = document.getElementById('interactiveTyping');
    if (interactiveTyping) {
        console.log('Adding event listeners to interactiveTyping');
        
        // رویداد کیبورد
        interactiveTyping.addEventListener('keydown', handleKeyPress);
        
        // کلیک روی کادر برای فوکوس
        interactiveTyping.addEventListener('click', () => {
            interactiveTyping.focus();
        });
        
        // جلوگیری از از دست دادن فوکوس
        interactiveTyping.addEventListener('blur', () => {
            setTimeout(() => {
                if (!document.querySelector('.modal-overlay')) {
                    interactiveTyping.focus();
                }
            }, 100);
        });
    } else {
        console.error('interactiveTyping element not found!');
    }
    
    // کنترل صدا
    const soundToggleBtn = document.getElementById('soundToggleBtn');
    if (soundToggleBtn) {
        soundToggleBtn.addEventListener('click', () => {
            const isEnabled = soundManager.toggleSounds();
            soundToggleBtn.textContent = isEnabled ? '🔊 صدا' : '🔇 بی‌صدا';
            soundToggleBtn.classList.toggle('muted', !isEnabled);
        });
    }
});

// تابع نمایش راهنمای انگشت‌ها برای مرحله
function showFingerGuideModal(stageIndex) {
  const stageChars = STAGES[stageIndex];
  if (!stageChars) return;
  
  // جمع‌آوری اطلاعات انگشت‌ها برای حروف این مرحله
  const fingerInfo = {};
  stageChars.forEach(char => {
    const mapping = FINGER_MAPPING[char.toLowerCase()];
    if (mapping) {
      const key = `${mapping.hand}_${mapping.finger}`;
      if (!fingerInfo[key]) {
        fingerInfo[key] = {
          hand: mapping.hand,
          finger: mapping.finger,
          description: mapping.description,
          letters: []
        };
      }
      fingerInfo[key].letters.push(char);
    }
  });
  
  // ایجاد HTML برای نمایش انگشت‌ها
  let fingerGuideHTML = '';
  
  // اضافه کردن کیبورد بصری
  fingerGuideHTML += createVisualKeyboard(stageChars);
  
  Object.values(fingerInfo).forEach(info => {
    const fingerIcon = getFingerIcon(info.finger);
    fingerGuideHTML += `
      <div class="finger-guide-item">
        <div class="finger-info">
          <span class="finger-icon">${fingerIcon}</span>
          <span class="finger-description">${info.description}</span>
        </div>
        <div class="finger-letters">
          ${info.letters.map(letter => `<span class="finger-letter">${letter}</span>`).join(' ')}
        </div>
      </div>
    `;
  });
  
  const title = `راهنمای انگشت‌ها - مرحله ${stageIndex + 1}`;
  const message = `برای تایپ حروف این مرحله، از انگشت‌های زیر استفاده کنید:`;
  
  const buttons = [
    {
      text: 'شروع تمرین',
      type: 'success',
      callback: () => {
        closeModal();
        startRound(false);
      }
    },
    {
      text: 'بازگشت',
      type: 'secondary',
      callback: () => {
        closeModal();
      }
    }
  ];
  
  createInstructionalModal(title, message, fingerGuideHTML, buttons);
}

// تابع نمایش صفحه‌های راهنمای اولیه
function showIntroPages() {
  showIntroPage1();
}

// صفحه اول: فواید تایپ 10 انگشتی و خوش آمد گویی
function showIntroPage1() {
  const title = '🎉 خوش آمدید به تمرین تایپ 10 انگشتی';
  const message = `
    <div class="intro-content">
      
      <h4>🎯 چرا این مهارت زندگیت رو تغییر میده:</h4>
      <ul class="benefits-list">
        <li>⏰ <strong>120 روز بیشتر زندگی:</strong> با سرعت 3 برابری، سالانه 4 ماه وقت صرفه‌جویی می‌کنی!</li>
        <li>🧠 <strong>ذهن ورزیده‌تر:</strong> همزمان از دو نیمکره مغز استفاده می‌کنی - تایپ می‌کنی و فکر می‌کنی!</li>
        <li>🏃‍♂️ <strong>بدون خستگی:</strong> فشار روی همه انگشت‌ها تقسیم میشه، ساعت‌ها راحت تایپ کن!</li>
        <li>🎯 <strong>وضعیت بدن سالم:</strong> دیگه نیازی نیست خم بشی روی کیبورد - کمردرد خداحافظ!</li>
        <li>💰 <strong>پیشرفت شغلی:</strong> در هر شغلی که کامپیوتر داره، جلوتر از بقیه خواهی بود</li>
        <li>🎨 <strong>خلاقیت بیشتر:</strong> وقتی نگران تایپ نیستی، تمام ذهنت روی ایده‌هات متمرکز میشه</li>
      </ul>
      

    </div>
  `;
  
  const buttons = [
    {
      text: 'ادامه',
      type: 'success',
      callback: () => {
        closeModal();
        showIntroPage2();
      }
    }
  ];
  
  createInstructionalModal(title, message, '', buttons);
}

// صفحه دوم: راهنمای حروف اصلی (ت و ب)
function showIntroPage2() {
  const title = '📍 راهنمای حروف اصلی - ت و ب';
  const message = `
    <div class="intro-content">
      <div class="home-row-guide">
        <h3>🎯 حروف راهنما:</h3>
        <div class="home-row-letters">
          <div class="home-letter">
            <span class="letter">ت</span>
            <span class="description">انگشت اشاره راست</span>
            <div class="bump-indicator">🔸 برجستگی (J)</div>
          </div>
          <div class="home-letter">
            <span class="letter">ب</span>
            <span class="description">انگشت اشاره چپ</span>
            <div class="bump-indicator">🔸 برجستگی (F)</div>
          </div>
        </div>
        
        <div class="instruction-text">
          <h4>📝 نحوه قرارگیری دست‌ها:</h4>
          <ol class="instruction-steps">
            <li>انگشت اشاره راست روی حرف <strong>ت</strong> قرار دهید</li>
            <li>انگشت اشاره چپ روی حرف <strong>ب</strong> قرار دهید</li>
            <li>سایر انگشت‌ها را روی کلیدهای مجاور قرار دهید</li>
            <li>برجستگی‌های روی کلیدهای ت و ب را احساس کنید</li>
            <li>این برجستگی‌ها راهنمای شما در طول تایپ فارسی هستند</li>
          </ol>
        </div>
        
        <div class="tip-box">
          <h4>💡 نکته مهم:</h4>
          <p>همیشه موقعیت انگشت‌ها را با لمس برجستگی‌های کلیدهای ت و ب پیدا کنید. این کار به شما کمک می‌کند بدون نگاه کردن به کیبورد، موقعیت صحیح را برای تایپ حروف فارسی پیدا کنید.</p>
        </div>
      </div>
    </div>
  `;
  
  const buttons = [
    {
      text: 'شروع مرحله اول',
      type: 'success',
      callback: () => {
        closeModal();
        showFingerGuideModal(0); // نمایش راهنمای انگشت‌ها برای مرحله اول
      }
    },
    {
      text: 'بازگشت',
      type: 'secondary',
      callback: () => {
        closeModal();
        showIntroPage1();
      }
    }
  ];
  
  createInstructionalModal(title, message, '', buttons);
}

// تابع ایجاد مودال راهنمایی
function createInstructionalModal(title, message, content, buttons) {
  // حذف مودال قبلی اگر وجود داشته باشد
  const existingModal = document.querySelector('.modal-overlay');
  if (existingModal) {
    existingModal.remove();
  }

  // ایجاد overlay
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay instructional-modal';

  // ایجاد مودال
  const modal = document.createElement('div');
  modal.className = 'modal instructional';

  modal.innerHTML = `
    <div class="modal-header">
      <h2 class="modal-title">${title}</h2>
      <div class="modal-message">${message}</div>
    </div>
    
    ${content ? `<div class="modal-content">${content}</div>` : ''}
    
    <div class="modal-buttons" id="modalButtons">
    </div>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // اضافه کردن استایل‌های مخصوص
  const style = document.createElement('style');
  style.textContent = `
    .instructional-modal .modal {
      max-width: 800px;
      max-height: 90vh;
      overflow-y: auto;
    }
    
    .intro-content {
      text-align: right;
      direction: rtl;
    }
    
    .modal-message {
      text-align: right;
      direction: rtl;
    }
    
    .modal-title {
      text-align: right;
      direction: rtl;
    }
    
    .benefits-list {
      list-style: none;
      padding: 0;
      margin: 20px 0;
    }
    
    .benefits-list li {
      padding: 10px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      font-size: 1.1rem;
    }
    
    .welcome-message {
      background: linear-gradient(135deg, #3498db, #2980b9);
      padding: 20px;
      border-radius: 15px;
      margin: 20px 0;
      text-align: center;
    }
    
    .home-row-letters {
      display: flex;
      justify-content: center;
      gap: 40px;
      margin: 30px 0;
    }
    
    .home-letter {
      text-align: center;
      background: linear-gradient(135deg, #2c3e50, #34495e);
      padding: 20px;
      border-radius: 15px;
      border: 2px solid #3498db;
    }
    
    .home-letter .letter {
      font-size: 3rem;
      font-weight: bold;
      color: #3498db;
      display: block;
      margin-bottom: 10px;
    }
    
    .home-letter .description {
      color: #ecf0f1;
      font-size: 1.1rem;
      display: block;
      margin-bottom: 10px;
    }
    
    .bump-indicator {
      color: #f39c12;
      font-size: 0.9rem;
      font-weight: bold;
    }
    
    .instruction-steps {
      text-align: right;
      padding-right: 20px;
    }
    
    .instruction-steps li {
      margin: 10px 0;
      line-height: 1.6;
    }
    
    .tip-box {
      background: linear-gradient(135deg, #f39c12, #e67e22);
      padding: 20px;
      border-radius: 15px;
      margin: 20px 0;
    }
    
    .tip-box h4 {
      margin-top: 0;
      color: white;
    }
    
    .tip-box p {
      color: white;
      margin-bottom: 0;
    }
    
    .finger-guide-item {
      background: linear-gradient(135deg, #2c3e50, #34495e);
      padding: 20px;
      border-radius: 15px;
      margin: 15px 0;
      border: 2px solid #3498db;
    }
    
    .finger-info {
      display: flex;
      align-items: center;
      gap: 15px;
      margin-bottom: 15px;
    }
    
    .finger-icon {
      font-size: 2rem;
    }
    
    .hand-icon {
      font-size: 1.5rem;
    }
    
    .finger-description {
      color: #ecf0f1;
      font-size: 1.2rem;
      font-weight: bold;
    }
    
    .finger-letters {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
    
    .finger-letter {
      background: #3498db;
      color: white;
      padding: 8px 15px;
      border-radius: 8px;
      font-size: 1.2rem;
      font-weight: bold;
      font-family: monospace;
    }
    
    .visual-keyboard {
      background: linear-gradient(135deg, #2c3e50, #34495e);
      padding: 20px;
      border-radius: 15px;
      margin: 20px 0;
      border: 2px solid #3498db;
    }
    
    .visual-keyboard h4 {
      color: #3498db;
      margin-bottom: 15px;
      text-align: center;
    }
    
    .keyboard-grid {
      display: flex;
      flex-direction: column;
      gap: 8px;
      align-items: center;
    }
    
    .keyboard-row {
      display: flex;
      gap: 6px;
    }
    
    .keyboard-key {
      width: 40px;
      height: 40px;
      background: #34495e;
      border: 2px solid #2c3e50;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      transition: all 0.3s ease;
      font-family: monospace;
    }
    
    .keyboard-key.stage-key {
      background: linear-gradient(135deg, #f39c12, #e67e22);
      border-color: #d35400;
      box-shadow: 0 0 10px rgba(243, 156, 18, 0.5);
    }
    
    .keyboard-key.left-index {
      border-color: #3498db;
    }
    
    .keyboard-key.right-index {
      border-color: #e74c3c;
    }
    
    .key-letter {
      color: #ecf0f1;
      font-weight: bold;
      font-size: 1.1rem;
    }
    
    .keyboard-key.stage-key .key-letter {
      color: white;
    }
    
    .key-indicator {
      position: absolute;
      top: -5px;
      right: -5px;
      color: #f39c12;
      font-size: 1.2rem;
      font-weight: bold;
    }
    
    .keyboard-legend {
      margin-top: 15px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      align-items: center;
    }
    
    .legend-item {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #bdc3c7;
      font-size: 0.9rem;
    }
    
    .legend-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      display: inline-block;
    }
    
    .legend-dot.stage-key {
      background: #f39c12;
    }
    
    .legend-dot.left-index {
      background: #3498db;
    }
    
    .legend-dot.right-index {
      background: #e74c3c;
    }
    
    @media (max-width: 768px) {
      .home-row-letters {
        flex-direction: column;
        gap: 20px;
      }
      
      .instructional-modal .modal {
        max-width: 95vw;
        margin: 10px;
      }
      
      .keyboard-key {
        width: 35px;
        height: 35px;
        font-size: 0.9rem;
      }
      
      .keyboard-legend {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `;
  
  document.head.appendChild(style);

  // اضافه کردن دکمه‌ها با event listener درست
  const buttonsContainer = modal.querySelector('#modalButtons');
  buttons.forEach(btn => {
    const button = document.createElement('button');
    button.className = `modal-button ${btn.type}`;
    button.textContent = btn.text;
    button.addEventListener('click', () => {
      closeModal();
      btn.callback();
    });
    buttonsContainer.appendChild(button);
  });

  // کلیک روی overlay برای بستن
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeModal();
    }
  });

  // کلید ESC برای بستن
  const handleEscape = (e) => {
    if (e.key === 'Escape') {
      closeModal();
      document.removeEventListener('keydown', handleEscape);
    }
  };
  document.addEventListener('keydown', handleEscape);
}

// تابع کمکی برای دریافت آیکون انگشت
function getFingerIcon(finger) {
  const icons = {
    'little': '',
    'ring': '',
    'middle': '',
    'index': ''
  };
  return icons[finger] || '';
}

// تابع ایجاد کیبورد بصری
function createVisualKeyboard(stageChars) {
  const keyboardLayout = [
    ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح'],
    ['ش', 'س', 'ی', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ک'],
    ['ظ', 'ط', 'ز', 'ر', 'ذ', 'د', 'پ', 'و', '.', '/']
  ];
  
  let keyboardHTML = '<div class="visual-keyboard">';
  keyboardHTML += '<h4>🎹 کیبورد بصری - حروف فارسی این مرحله:</h4>';
  keyboardHTML += '<div class="keyboard-grid">';
  
  keyboardLayout.forEach((row, rowIndex) => {
    keyboardHTML += '<div class="keyboard-row">';
    row.forEach(key => {
      const isStageKey = stageChars.includes(key);
      const mapping = FINGER_MAPPING[key];
      const fingerClass = mapping ? `${mapping.hand}-${mapping.finger}` : '';
      
      keyboardHTML += `
        <div class="keyboard-key ${isStageKey ? 'stage-key' : ''} ${fingerClass}" data-key="${key}">
          <span class="key-letter">${key}</span>
          ${isStageKey ? '<div class="key-indicator">●</div>' : ''}
        </div>
      `;
    });
    keyboardHTML += '</div>';
  });
  
  keyboardHTML += '</div>';
  keyboardHTML += '<div class="keyboard-legend">';
  keyboardHTML += '<p><span class="legend-item"><span class="legend-dot stage-key"></span> حروف فارسی این مرحله</span></p>';
  keyboardHTML += '<p><span class="legend-item"><span class="legend-dot left-index"></span> انگشت اشاره چپ</span></p>';
  keyboardHTML += '<p><span class="legend-item"><span class="legend-dot right-index"></span> انگشت اشاره راست</span></p>';
  keyboardHTML += '</div>';
  keyboardHTML += '</div>';
  
  return keyboardHTML;
}

// توابع مودال
function createModal(title, message, stats, buttons, iconType = 'success') {
  // حذف مودال قبلی اگر وجود داشته باشد
  const existingModal = document.querySelector('.modal-overlay');
  if (existingModal) {
    existingModal.remove();
  }

  // ایجاد overlay
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';

  // ایجاد مودال
  const modal = document.createElement('div');
  modal.className = 'modal';

  // آیکون
  const iconMap = {
    success: '✅',
    warning: '⚠️',
    error: '❌'
  };

  modal.innerHTML = `
    <div class="modal-header">
      <div class="modal-icon ${iconType}">${iconMap[iconType] || iconMap.success}</div>
      <h2 class="modal-title">${title}</h2>
      <p class="modal-message">${message}</p>
    </div>
    
    ${stats ? `
    <div class="modal-stats">
      <div class="modal-stat">
        <div class="modal-stat-label">درست</div>
        <div class="modal-stat-value success">${stats.correct}</div>
      </div>
      <div class="modal-stat">
        <div class="modal-stat-label">غلط</div>
        <div class="modal-stat-value ${stats.wrong > 8 ? 'error' : ''}">${stats.wrong}</div>
      </div>
      <div class="modal-stat">
        <div class="modal-stat-label">سرعت</div>
        <div class="modal-stat-value">${stats.wpm.toFixed(1)} WPM</div>
      </div>
    </div>
    ` : ''}
    
    <div class="modal-buttons" id="modalButtons">
    </div>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // اضافه کردن دکمه‌ها با event listener درست
  const buttonsContainer = modal.querySelector('#modalButtons');
  buttons.forEach(btn => {
    const button = document.createElement('button');
    button.className = `modal-button ${btn.type}`;
    button.textContent = btn.text;
    button.addEventListener('click', () => {
      closeModal();
      btn.callback();
    });
    buttonsContainer.appendChild(button);
  });

  // کلیک روی overlay برای بستن
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeModal();
    }
  });

  // کلید ESC برای بستن
  const handleEscape = (e) => {
    if (e.key === 'Escape') {
      closeModal();
      document.removeEventListener('keydown', handleEscape);
    }
  };
  document.addEventListener('keydown', handleEscape);
}

function closeModal() {
  const modal = document.querySelector('.modal-overlay');
  if (modal) {
    modal.remove();
  }
}

function showCompletionModal(stats) {
  const errors = currentRoundErrors; // استفاده از currentRoundErrors به جای stats.wrong
  const isLastRound = (currentRound + 1) >= getRoundsPerStage(currentStage);
  
  if (errors <= ERROR_THRESHOLD) {
    // کمتر یا مساوی 8 خطا - موفقیت
    let title, message, buttons;
    
    if (isLastRound) {
      // آخرین دور مرحله
      const starStatus = getStarStatus(currentStage);
      if (starStatus.hasStar) {
        title = 'تبریک! ستاره کسب کردید! ⭐';
        message = `مرحله ${currentStage + 1} با موفقیت تکمیل شد و ستاره کسب کردید!\n\nتمام ${starStatus.totalRounds} دور بدون خطا پشت سر گذاشته شد.`;
      } else {
        title = 'تبریک! مرحله کامل شد! 🎉';
        message = `مرحله ${currentStage + 1} با موفقیت تکمیل شد!\n\nدورهای بدون خطا: ${starStatus.errorFreeCount}/${starStatus.totalRounds}\nبرای کسب ستاره، تمام دورها باید بدون خطا باشند.`;
      }
      
      const nextDesc = STAGE_DESCRIPTIONS[currentStage + 1] || `مرحله ${currentStage + 2}`;
      message += `\n\nمرحله بعد: ${nextDesc}`;
      
      buttons = [
        {
          text: 'مرحله بعد',
          type: 'success',
          callback: goToNextStage
        },
        {
          text: 'تکرار مرحله',
          type: 'secondary',
          callback: restartCurrentStage
        }
      ];
    } else {
      // دورهای میانی
      title = 'دور کامل شد! ✅';
      message = `دور ${currentRound + 1} از ${getRoundsPerStage(currentStage)} مرحله ${currentStage + 1} با موفقیت کامل شد. آماده رفتن به دور ${currentRound + 2} هستید.`;
      buttons = [
        {
          text: 'دور بعد',
          type: 'success',
          callback: goToNextRound
        },
        {
          text: 'تکرار دور',
          type: 'secondary',
          callback: repeatCurrentRound
        }
      ];
    }
    
    createModal(title, message, stats, buttons, 'success');
  } else {
    // بیش از 8 خطا - نیاز به تکرار
    createModal(
      'نیاز به تمرین بیشتر ⚠️',
      `شما ${errors} خطا داشتید که بیش از حد مجاز (${ERROR_THRESHOLD} خطا) است. لطفا این دور را دوباره بگذرونین.`,
      stats,
      [
        {
          text: 'تکرار دور',
          type: 'primary',
          callback: repeatCurrentRound
        }
      ],
      'warning'
    );
  }
}

function goToNextStage() {
  // اول ثبت آمار دور فعلی
  const roundCompleted = finishRound();
  
  // فقط اگر دور با موفقیت تکمیل شده باشد، به مرحله بعد برو
  if(roundCompleted) {
    // سپس رفتن به مرحله بعد با بررسی محدودیت freemium
    attemptAdvanceStageWithFreemiumCheck();
  }
}

function goToNextRound() {
  // انجام تابع finishRound برای ثبت آمار
  const roundCompleted = finishRound();
  
  // فقط اگر دور با موفقیت تکمیل شده باشد، به دور بعد برو
  if(roundCompleted && currentRound + 1 < getRoundsPerStage(currentStage)){
    currentRound++;
    window.currentRound = currentRound; // آپدیت window
    startRound(false);
  }
  saveState();
}

function repeatCurrentRound() {
  restartCurrentRound();
}

// متغیر برای جلوگیری از نمایش مکرر مودال
let modalShown = false;

// این تابع دیگر لازم نیست چون handleTypingComplete جایگزین آن شده
// function checkAutoCompletion متروکه

// تابع کمکی برای تست مودال (اختیاری)
function testModal() {
  const testStats = { correct: 10, wrong: 2, wpm: 25.5 };
  showCompletionModal(testStats);
}

// تابع تست برای صفحه مراحل
function testStagesPage() {
  console.log('Testing stages page...');
  
  // اجبار باز کردن صفحه مراحل
  const stagesPage = document.getElementById('stagesPage');
  const typingPage = document.getElementById('typingPage');
  
  if (stagesPage && typingPage) {
    typingPage.classList.remove('active');
    stagesPage.classList.add('active');
    
    // اجبار بارگذاری محتوا
    setTimeout(() => {
      if (window.navigation) {
        window.navigation.loadStages();
      }
    }, 100);
  }
}

// تابع تست برای مراحل ویژه
function testPremiumStages() {
  console.log('=== وضعیت مراحل ویژه ===');
  const premiumStatus = getPremiumStageStatus();
  
  premiumStatus.forEach((stage, index) => {
    console.log(`مرحله ویژه ${index + 1} (${stage.name}):`);
    console.log(`  - مرحله مورد نیاز: ${stage.requiredStage} (پیشرفت: ${stage.stageProgress})`);
    console.log(`  - ستاره مورد نیاز: ${stage.starCost} (پیشرفت: ${stage.starProgress})`);
    console.log(`  - وضعیت مرحله: ${stage.stageUnlocked ? '✅ باز' : '🔒 قفل'}`);
    console.log(`  - وضعیت ستاره: ${stage.starsUnlocked ? '⭐ کافی' : '☆ ناکافی'}`);
    console.log(`  - قابل دسترس: ${stage.isUnlocked ? '✅ بله' : '❌ خیر'}`);
    console.log('---');
  });
  
  return premiumStatus;
}

// تابع مدیریت کلیک روی مراحل
function selectStageHandler(stageIndex) {
  console.log('Stage clicked:', stageIndex);
  
  if (window.navigation) {
    window.navigation.selectStage(stageIndex);
  } else if (navigation) {
    navigation.selectStage(stageIndex);
  }
}

// تابع تست ساده برای نمایش محتوا
function forceShowStages() {
  console.log('=== FORCE SHOW STAGES ===');
  
  const stagesPage = document.getElementById('stagesPage');
  const typingPage = document.getElementById('typingPage');
  
  if (stagesPage && typingPage) {
    // تغییر صفحه با style اجباری
    typingPage.style.display = 'none';
    typingPage.style.visibility = 'hidden';
    typingPage.style.opacity = '0';
    typingPage.classList.remove('active');
    
    stagesPage.style.display = 'block';
    stagesPage.style.visibility = 'visible';
    stagesPage.style.opacity = '1';
    stagesPage.classList.add('active');
    
    // اجبار نمایش محتوا
    const content = stagesPage.querySelector('.page-content');
    if (content) {
      content.style.display = 'block';
      content.style.visibility = 'visible';
      content.style.opacity = '1';
      
      content.innerHTML = `
        <div class="stages-summary" style="display: flex; gap: 30px; margin: 20px 0; flex-wrap: wrap;">
          <div class="summary-item" style="background: #2c3e50; padding: 15px; border-radius: 10px; color: white;">
            <span class="summary-label">مراحل تکمیل شده:</span>
            <span class="summary-value" id="completedStages">${currentStage}</span>
          </div>
          <div class="summary-item" style="background: #2c3e50; padding: 15px; border-radius: 10px; color: white;">
            <span class="summary-label">ستاره‌های کسب شده:</span>
            <span class="summary-value" id="totalStars">${Object.keys(stars).length}</span>
          </div>
          <div class="summary-item" style="background: #2c3e50; padding: 15px; border-radius: 10px; color: white;">
            <span class="summary-label">مرحله فعلی:</span>
            <span class="summary-value" id="currentStageDisplay">${currentStage + 1}</span>
          </div>
        </div>
        <div class="stages-grid" id="stagesGrid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; margin-top: 30px; min-height: 200px; visibility: visible; opacity: 1;">
          <div class="stage-card current" onclick="selectStageHandler(0)" style="background: linear-gradient(135deg, #1a2634, #2c3e50); border-radius: 15px; padding: 25px; text-align: center; border: 2px solid #3498db; color: white; cursor: pointer;">
            <div class="stage-star not-earned">☆</div>
            <div class="stage-number" style="width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, #3498db, #2980b9); display: flex; align-items: center; justify-content: center; margin: 0 auto 15px; font-size: 1.5rem; font-weight: bold; color: white;">1</div>
            <h3 class="stage-title" style="color: #ecf0f1; font-size: 1.2rem; font-weight: 600; margin-bottom: 10px;">مرحله 1</h3>
            <p class="stage-description" style="color: #bdc3c7; font-size: 0.9rem; line-height: 1.4; margin-bottom: 15px;">آموزش حروف f و j</p>
            <div class="stage-letters" style="background: rgba(255, 255, 255, 0.05); padding: 10px; border-radius: 8px; font-family: monospace; font-size: 1.2rem; direction: ltr; color: #3498db; font-weight: bold;">f j</div>
            <div class="stage-status current" style="margin-top: 15px; padding: 5px 10px; border-radius: 20px; background: #3498db; color: white; font-size: 0.8rem;">اینجام</div>
          </div>
          <div class="stage-card locked" style="background: linear-gradient(135deg, #34495e, #2c3e50); border-radius: 15px; padding: 25px; text-align: center; opacity: 0.5; cursor: not-allowed; color: white;">
            <div class="stage-star not-earned">☆</div>
            <div class="lock-icon" style="position: absolute; top: 15px; right: 15px; color: #7f8c8d;"><i class="fas fa-lock"></i></div>
            <div class="stage-number" style="width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, #7f8c8d, #95a5a6); display: flex; align-items: center; justify-content: center; margin: 0 auto 15px; font-size: 1.5rem; font-weight: bold; color: white;">2</div>
            <h3 class="stage-title" style="color: #7f8c8d; font-size: 1.2rem; font-weight: 600; margin-bottom: 10px;">مرحله 2</h3>
            <p class="stage-description" style="color: #7f8c8d; font-size: 0.9rem; line-height: 1.4; margin-bottom: 15px;">آموزش حروف d و k</p>
            <div class="stage-letters" style="background: rgba(127, 140, 141, 0.1); padding: 10px; border-radius: 8px; font-family: monospace; font-size: 1.2rem; direction: ltr; color: #7f8c8d; font-weight: bold;">d k</div>
            <div class="stage-status locked" style="margin-top: 15px; padding: 5px 10px; border-radius: 20px; background: #7f8c8d; color: white; font-size: 0.8rem;">قفل</div>
          </div>
        </div>
      `;
      
      console.log('Content forced to show with inline styles');
    }
  }
}

// تابع دیباگ CSS
function debugStagesCSS() {
  console.log('=== CSS DEBUG ===');
  
  const stagesPage = document.getElementById('stagesPage');
  const stagesGrid = document.getElementById('stagesGrid');
  
  if (stagesPage) {
    const pageStyle = window.getComputedStyle(stagesPage);
    console.log('Stages Page CSS:', {
      display: pageStyle.display,
      visibility: pageStyle.visibility,
      opacity: pageStyle.opacity,
      height: pageStyle.height,
      offsetHeight: stagesPage.offsetHeight
    });
  }
  
  if (stagesGrid) {
    const gridStyle = window.getComputedStyle(stagesGrid);
    console.log('Stages Grid CSS:', {
      display: gridStyle.display,
      visibility: gridStyle.visibility,
      opacity: gridStyle.opacity,
      height: gridStyle.height,
      offsetHeight: stagesGrid.offsetHeight,
      gridTemplateColumns: gridStyle.gridTemplateColumns
    });
  }
  
  // اجبار نمایش
  if (stagesPage) {
    stagesPage.style.display = 'block';
    stagesPage.style.visibility = 'visible';
    stagesPage.style.opacity = '1';
  }
  
  if (stagesGrid) {
    stagesGrid.style.display = 'grid';
    stagesGrid.style.visibility = 'visible';
    stagesGrid.style.opacity = '1';
  }
  
  console.log('Forced visibility applied');
}


// قرار دادن توابع در window
window.testStagesPage = testStagesPage;
window.testPremiumStages = testPremiumStages;
window.selectStageHandler = selectStageHandler;
window.forceShowStages = forceShowStages;
window.debugStagesCSS = debugStagesCSS;

// سیستم صداهای نرم‌افزار
class SoundManager {
  constructor() {
    this.audioContext = null;
    this.soundsEnabled = true;
    this.volume = 70;
    this.currentPackage = 'default';
    this.initAudioContext();
    this.loadSettings();
    this.initSoundPackages();
  }

  initAudioContext() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.warn('Audio not supported:', e);
      this.soundsEnabled = false;
    }
  }

  // تعریف پکیج‌های صدا
  initSoundPackages() {
    this.soundPackages = {
      default: {
        correctFreq: [800, 600],
        errorFreq: [400, 300],
        correctDuration: 0.1,
        errorDuration: 0.2,
        type: 'simple'
      },
      mechanical: {
        correctFreq: [1200, 800],
        errorFreq: [600, 400],
        correctDuration: 0.08,
        errorDuration: 0.15,
        type: 'mechanical'
      },
      piano: {
        type: 'piano',
        correctDuration: 0.4,
        errorDuration: 0.5
      }
    };
    
    // نقشه نت‌های پیانو برای حروف
    this.pianoNotes = {
      // ردیف اول کیبورد
      'q': 261.63, // C4
      'w': 293.66, // D4
      'e': 329.63, // E4
      'r': 349.23, // F4
      't': 392.00, // G4
      'y': 440.00, // A4
      'u': 493.88, // B4
      'i': 523.25, // C5
      'o': 587.33, // D5
      'p': 659.25, // E5
      
      // ردیف دوم کیبورد
      'a': 698.46, // F5
      's': 783.99, // G5
      'd': 880.00, // A5
      'f': 987.77, // B5
      'g': 1046.50, // C6
      'h': 1174.66, // D6
      'j': 1318.51, // E6
      'k': 1396.91, // F6
      'l': 1567.98, // G6
      
      // ردیف سوم کیبورد
      'z': 1760.00, // A6
      'x': 1975.53, // B6
      'c': 2093.00, // C7
      'v': 2349.32, // D7
      'b': 2637.02, // E7
      'n': 2793.83, // F7
      'm': 3135.96, // G7
      
      // اعداد
      '1': 220.00, // A3
      '2': 246.94, // B3
      '3': 261.63, // C4
      '4': 293.66, // D4
      '5': 329.63, // E4
      '6': 349.23, // F4
      '7': 392.00, // G4
      '8': 440.00, // A4
      '9': 493.88, // B4
      '0': 523.25, // C5
      
      // کاراکترهای خاص
      ' ': 174.61, // F3 (برای اسپیس)
      '.': 196.00, // G3
      ',': 207.65, // G#3
      ';': 233.08, // A#3
      ':': 246.94, // B3
      '!': 130.81, // C3
      '?': 146.83, // D3
      
      // نت غلط (دیسونانس)
      'error': 138.59 // C#3
    };
  }

  // بارگذاری تنظیمات از localStorage
  loadSettings() {
    try {
      const saved = localStorage.getItem('typing_sound_settings');
      if (saved) {
        const settings = JSON.parse(saved);
        this.soundsEnabled = settings.soundEnabled !== false;
        this.volume = settings.volume || 70;
        this.currentPackage = settings.soundPackage || 'default';
      }
    } catch (e) {
      console.warn('Error loading sound settings:', e);
    }
  }

  // تولید صدای تایپ درست
  playCorrectSound(typedChar = null) {
    if (!this.soundsEnabled || !this.audioContext) return;
    this.playPackageSound(true, typedChar);
  }

  // تولید صدای تایپ غلط
  playErrorSound(typedChar = null) {
    if (!this.soundsEnabled || !this.audioContext) return;
    this.playPackageSound(false, typedChar);
  }

  // پخش صدا براساس پکیج انتخاب شده
  playPackageSound(isCorrect, typedChar = null) {
    const soundPackage = this.soundPackages[this.currentPackage] || this.soundPackages.default;
    
    if (soundPackage.type === 'piano') {
      this.playPianoSound(soundPackage, isCorrect, typedChar);
    } else if (soundPackage.type === 'mechanical') {
      this.playMechanicalSound(soundPackage, isCorrect);
    } else {
      this.playSimpleSound(soundPackage, isCorrect);
    }
  }

  // پخش صدای ساده
  playSimpleSound(soundPackage, isCorrect) {
    const freqs = isCorrect ? soundPackage.correctFreq : soundPackage.errorFreq;
    const duration = isCorrect ? soundPackage.correctDuration : soundPackage.errorDuration;
    const volume = (this.volume / 100) * 0.15;
    
    // برای صدای غلط، صدای قوی‌تر و واضح‌تر
    const finalVolume = isCorrect ? volume : volume * 2.0;
    
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    // تنظیم فرکانس
    oscillator.frequency.setValueAtTime(freqs[0], this.audioContext.currentTime);
    
    // برای صدای غلط از linearRamp استفاده می‌کنیم
    if (isCorrect) {
      oscillator.frequency.exponentialRampToValueAtTime(freqs[1], this.audioContext.currentTime + duration);
    } else {
      oscillator.frequency.linearRampToValueAtTime(freqs[1], this.audioContext.currentTime + duration);
    }
    
    // تنظیم حجم
    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(finalVolume, this.audioContext.currentTime + 0.02);
    
    if (isCorrect) {
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
    } else {
      // برای صدای غلط، fade out آهسته‌تر
      gainNode.gain.linearRampToValueAtTime(finalVolume * 0.8, this.audioContext.currentTime + duration * 0.3);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
    }
    
    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  // پخش صدای ماشین تایپ واقعی با TypeIt.js
  playMechanicalSound(soundPackage, isCorrect) {
    const volume = (this.volume / 100) * 0.3;
    const finalVolume = isCorrect ? volume : volume * 2.0;
    
    // استفاده از صدای واقعی ماشین تایپ
    this.playTypewriterSound(isCorrect, finalVolume);
  }

  // صدای واقعی ماشین تایپ
  playTypewriterSound(isCorrect, volume) {
    // ایجاد صدای ماشین تایپ با ترکیب چندین فرکانس
    const frequencies = isCorrect ? 
      [800, 1200, 600] : // صدای درست: فرکانس‌های بالاتر
      [400, 600, 300];   // صدای غلط: فرکانس‌های پایین‌تر
    
    const duration = isCorrect ? 0.08 : 0.12;
    
    // ایجاد چندین لایه صدا برای صدای واقعی‌تر
    frequencies.forEach((freq, index) => {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      const filter = this.audioContext.createBiquadFilter();
      
      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      // تنظیم نوع موج براساس فرکانس
      oscillator.type = index === 0 ? 'square' : 'sawtooth';
      oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
      
      // فیلتر برای صدای طبیعی‌تر
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, this.audioContext.currentTime);
      filter.Q.setValueAtTime(1.5, this.audioContext.currentTime);
      
      // envelope برای صدای ماشین تایپ
      const layerVolume = volume * (1 - index * 0.3);
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(layerVolume, this.audioContext.currentTime + 0.005);
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
      
      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    });
    
    // اضافه کردن نویز برای صدای مکانیکی
    const noiseBuffer = this.createNoiseBuffer(duration);
    const noiseSource = this.audioContext.createBufferSource();
    const noiseGain = this.audioContext.createGain();
    const noiseFilter = this.audioContext.createBiquadFilter();
    
    noiseSource.buffer = noiseBuffer;
    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.audioContext.destination);
    
    // فیلتر نویز
    noiseFilter.type = 'highpass';
    noiseFilter.frequency.setValueAtTime(300, this.audioContext.currentTime);
    
    noiseGain.gain.setValueAtTime(volume * 0.1, this.audioContext.currentTime);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
    
    noiseSource.start(this.audioContext.currentTime);
  }

  // ایجاد بافر نویز برای صدای ماشین تایپ
  createNoiseBuffer(duration) {
    const sampleRate = this.audioContext.sampleRate;
    const bufferSize = sampleRate * duration;
    const buffer = this.audioContext.createBuffer(1, bufferSize, sampleRate);
    const output = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    
    return buffer;
  }

  // پخش صدای پیانو با نت‌های واقعی موسیقی
  playPianoSound(soundPackage, isCorrect, typedChar = null) {
    const duration = isCorrect ? soundPackage.correctDuration : soundPackage.errorDuration;
    const volume = (this.volume / 100) * 0.12;
    
    let mainFreq;
    
    if (isCorrect && typedChar && this.pianoNotes[typedChar.toLowerCase()]) {
      // برای تایپ درست، نت مربوط به حرف
      mainFreq = this.pianoNotes[typedChar.toLowerCase()];
    } else {
      // برای تایپ غلط، نت دیسونانس
      mainFreq = this.pianoNotes['error'];
    }
    
    // برای صدای غلط، حجم بیشتر
    const finalVolume = isCorrect ? volume : volume * 2.5;
    
    // هارمونیک‌های گرند پیانو (طبیعی‌تر و پیچیده‌تر)
    const harmonics = [
      { freq: mainFreq, gain: 1.0, type: 'sine' },           // فرکانس اصلی
      { freq: mainFreq * 2, gain: 0.6, type: 'sine' },       // اکتاو
      { freq: mainFreq * 3, gain: 0.3, type: 'sine' },       // پنجم کامل
      { freq: mainFreq * 4, gain: 0.15, type: 'sine' },      // اکتاو دوم
      { freq: mainFreq * 5, gain: 0.08, type: 'sine' },      // سوم بزرگ
      { freq: mainFreq * 6, gain: 0.04, type: 'sine' },      // پنجم دوم
      { freq: mainFreq * 7, gain: 0.02, type: 'sine' },      // هفتم
      { freq: mainFreq * 8, gain: 0.01, type: 'sine' }       // اکتاو سوم
    ];
    
    harmonics.forEach((harmonic, index) => {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
      // اضافه کردن فیلتر برای صدای گرم‌تر پیانو
      const filter = this.audioContext.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(harmonic.freq * 2, this.audioContext.currentTime);
      filter.Q.setValueAtTime(0.5, this.audioContext.currentTime);
      
      oscillator.connect(filter);
      filter.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
      oscillator.type = harmonic.type;
      oscillator.frequency.setValueAtTime(harmonic.freq, this.audioContext.currentTime);
      
      // envelope گرند پیانو (attack بسیار سریع، sustain کوتاه، decay طولانی)
      const harmonicVolume = finalVolume * harmonic.gain;
      const attackTime = 0.01; // attack بسیار سریع
      const decayTime = isCorrect ? 0.1 : 0.05;
      const sustainLevel = harmonicVolume * (isCorrect ? 0.4 : 0.2);
    
    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      // Attack: سریع به حداکثر
      gainNode.gain.linearRampToValueAtTime(harmonicVolume, this.audioContext.currentTime + attackTime);
      // Decay: کاهش سریع به سطح sustain
      gainNode.gain.exponentialRampToValueAtTime(sustainLevel, this.audioContext.currentTime + attackTime + decayTime);
      // Release: کاهش آهسته تا انتها
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
      
      // اضافه کردن vibrato خفیف برای هارمونیک‌های بالاتر
      if (index > 2) {
        const lfo = this.audioContext.createOscillator();
        const lfoGain = this.audioContext.createGain();
        
        lfo.frequency.setValueAtTime(4 + Math.random() * 2, this.audioContext.currentTime); // 4-6 Hz
        lfoGain.gain.setValueAtTime(harmonic.freq * 0.002, this.audioContext.currentTime); // خیلی خفیف
        
        lfo.connect(lfoGain);
        lfoGain.connect(oscillator.frequency);
        
        lfo.start(this.audioContext.currentTime);
        lfo.stop(this.audioContext.currentTime + duration);
      }
    
    oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    });
  }

  // صدای تکمیل دور موفق
  playSuccessSound() {
    if (!this.soundsEnabled || !this.audioContext) return;
    
    const frequencies = [523, 659, 784]; // C5, E5, G5
    frequencies.forEach((freq, index) => {
      setTimeout(() => {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, this.audioContext.currentTime + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.3);
      }, index * 100);
    });
  }

  toggleSounds() {
    this.soundsEnabled = !this.soundsEnabled;
    return this.soundsEnabled;
  }

  // آپدیت تنظیمات از صفحه تنظیمات
  updateSettings(settings) {
    this.soundsEnabled = settings.soundEnabled !== false;
    this.volume = settings.volume || 70;
    this.currentPackage = settings.soundPackage || 'default';
  }
}

// ایجاد instance از sound manager
const soundManager = new SoundManager();
window.soundManager = soundManager;

// تابع global برای آپدیت تنظیمات صدا از صفحه تنظیمات
window.updateSoundSettings = function(settings) {
  if (soundManager) {
    soundManager.updateSettings(settings);
  }
};

// تابع بارگذاری تم
function loadTheme() {
  const saved = localStorage.getItem('typing_sound_settings');
  if (saved) {
    try {
      const settings = JSON.parse(saved);
      if (settings.theme) {
        applyTheme(settings.theme);
      }
    } catch (e) {
      console.warn('Error loading theme:', e);
    }
  }
}

// تابع اعمال تم
function applyTheme(theme) {
  // Remove all theme classes
  document.body.classList.remove('theme-dark', 'theme-light', 'theme-purple');
  
  // Add new theme class
  document.body.classList.add(`theme-${theme}`);
  
  // Save to localStorage
  const saved = localStorage.getItem('typing_sound_settings');
  let settings = saved ? JSON.parse(saved) : {};
  settings.theme = theme;
  localStorage.setItem('typing_sound_settings', JSON.stringify(settings));
}

// تابع اعمال اندازه فونت
function applyFontSize(size) {
  // Remove all font size classes
  document.body.classList.remove('font-small', 'font-medium', 'font-large');
  
  // Add new font size class
  document.body.classList.add(`font-${size}`);
  
  // Save to localStorage
  const saved = localStorage.getItem('typing_sound_settings');
  let settings = saved ? JSON.parse(saved) : {};
  settings.fontSize = size;
  localStorage.setItem('typing_sound_settings', JSON.stringify(settings));
}

// Global functions for theme and font size application
window.applyTheme = applyTheme;
window.applyFontSize = applyFontSize;

// متغیرهای سیستم تایپ جدید
let currentPosition = 0;
let typingFinished = false;

// سیستم ناوبری و صفحات
class NavigationManager {
  constructor() {
    this.currentPage = 'typing';
    this.sidebar = document.getElementById('sidebar');
    this.sidebarToggle = document.getElementById('sidebarToggle');
    this.mainContent = document.getElementById('mainContent');
    this.menuItems = document.querySelectorAll('.menu-item');
    this.pages = document.querySelectorAll('.page');
    
    this.init();
    
    // بررسی وضعیت منو از صفحات دیگر
    this.checkSidebarState();
  }
  
  init() {
    // Sidebar toggle
    if (this.sidebarToggle) {
    this.sidebarToggle.addEventListener('click', () => {
      this.toggleSidebar();
    });
    }
    
    // Menu items click
    this.menuItems.forEach(item => {
      item.addEventListener('click', () => {
        const pageId = item.dataset.page;
        this.navigateToPage(pageId);
      });
    });
    
    // Close sidebar when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.sidebar.contains(e.target) && !this.sidebarToggle.contains(e.target)) {
        this.closeSidebar();
      }
    });
  }
  
  toggleSidebar() {
    this.sidebar.classList.toggle('open');
    this.mainContent.classList.toggle('sidebar-open');
  }
  
  closeSidebar() {
    this.sidebar.classList.remove('open');
    this.mainContent.classList.remove('sidebar-open');
  }
  
  // بررسی وضعیت منو از sessionStorage
  checkSidebarState() {
    const openSidebar = sessionStorage.getItem('open_sidebar');
    if (openSidebar === 'true') {
      // باز کردن منو
      this.sidebar.classList.add('open');
      this.mainContent.classList.add('sidebar-open');
      // پاک کردن وضعیت از sessionStorage
      sessionStorage.removeItem('open_sidebar');
    }
  }
  
  navigateToPage(pageId) {
    console.log('Navigating to page:', pageId);
    
    // Update active menu item
    this.menuItems.forEach(item => {
      item.classList.remove('active');
      if (item.dataset.page === pageId) {
        item.classList.add('active');
      }
    });
    
    // Switch pages
    this.pages.forEach(page => {
      page.classList.remove('active');
      page.style.display = 'none';
      page.style.visibility = 'hidden';
      page.style.opacity = '0';
      
      if (page.id === pageId + 'Page') {
        page.classList.add('active');
        page.style.display = 'block';
        page.style.visibility = 'visible';
        page.style.opacity = '1';
        console.log('Page activated:', page.id);
      }
    });
    
    this.currentPage = pageId;
    this.closeSidebar();
    
    // Load page specific content
    this.loadPageContent(pageId);
  }
  
  loadPageContent(pageId) {
    switch(pageId) {
      case 'stages':
        this.loadStages();
        break;
      case 'statistics':
        this.loadStatistics();
        break;
      case 'achievements':
        this.loadAchievements();
        break;
      case 'settings':
        this.loadSettings();
        break;
    }
  }
  
  
  loadStatistics() {
    const stats = this.calculateStatistics();
    document.getElementById('totalSessions').textContent = stats.sessions;
    document.getElementById('totalTime').textContent = Math.round(stats.totalTime / 60);
    document.getElementById('averageWPM').textContent = stats.averageWPM;
    document.getElementById('accuracy').textContent = stats.accuracy + '%';
  }
  
  loadAchievements() {
    const achievements = this.getAchievements();
    const container = document.getElementById('achievementsList');
    
    container.innerHTML = achievements.map(achievement => `
      <div class="achievement-card ${achievement.unlocked ? 'unlocked' : ''}">
        <div class="achievement-icon">${achievement.icon}</div>
        <h4>${achievement.title}</h4>
        <p>${achievement.description}</p>
        ${achievement.unlocked ? '<div style="color: #f1c40f; margin-top: 10px;">✓ بدست آمده</div>' : ''}
      </div>
    `).join('');
  }
  
  loadSettings() {
    const settings = this.getSettings();
    document.getElementById('typingSoundToggle').checked = settings.soundEnabled;
    document.getElementById('volumeSlider').value = settings.volume;
    document.getElementById('darkModeToggle').checked = settings.darkMode;
    document.getElementById('fontSizeSelect').value = settings.fontSize;
  }
  
  getUserData() {
    try {
      return JSON.parse(localStorage.getItem('user_profile')) || {};
    } catch {
      return {};
    }
  }
  
  saveUserData(data) {
    localStorage.setItem('user_profile', JSON.stringify(data));
    
    // Update sidebar display with calculated level
    const calculatedLevel = this.calculateUserLevel();
    document.getElementById('userName').textContent = data.name || 'کاربر';
    document.getElementById('userLevel').textContent = calculatedLevel;
  }
  
  calculateUserLevel() {
    // محاسبه سطح کاربر بر اساس پیشرفت
    const completedStages = Object.keys(stars || {}).length;
    const totalStages = STAGES.length;
    
    // بررسی مراحل ویژه
    let completedPremiumStages = 0;
    if (window.PREMIUM_STAGES) {
      completedPremiumStages = window.PREMIUM_STAGES.filter(stage => {
        const status = window.getPremiumStageStatus ? window.getPremiumStageStatus(stage.id) : null;
        return status && status.unlocked;
      }).length;
    }
    
    const totalPremiumStages = window.PREMIUM_STAGES ? window.PREMIUM_STAGES.length : 0;
    
    // اگر همه مراحل عادی و ویژه را تکمیل کرده باشد
    if (completedStages >= totalStages && completedPremiumStages >= totalPremiumStages && totalPremiumStages > 0) {
      return 'استاد بزرگ';
    }
    
    // اگر همه مراحل عادی را تکمیل کرده باشد
    if (completedStages >= totalStages) {
      return 'استاد';
    }
    
    // اگر بیش از نصف مراحل را تکمیل کرده باشد
    if (completedStages >= totalStages / 2) {
      return 'پر تلاش';
    }
    
    // در غیر این صورت
    return 'تازه وارد';
  }
  
  getLevelText(level) {
    const levels = {
      beginner: 'تازه وارد',
      intermediate: 'پر تلاش', 
      advanced: 'استاد',
      expert: 'استاد بزرگ'
    };
    return levels[level] || 'تازه وارد';
  }
  
  updateUserLevel() {
    // به‌روزرسانی سطح کاربر در sidebar
    const levelText = this.calculateUserLevel();
    const userLevelEl = document.getElementById('userLevel');
    if (userLevelEl) {
      userLevelEl.textContent = levelText;
    }
  }
  
  calculateStatistics() {
    const historyData = history || [];
    
    return {
      sessions: historyData.length,
      totalTime: historyData.reduce((sum, record) => sum + (record.elapsed || 0), 0),
      averageWPM: historyData.length > 0 ? 
        Math.round(historyData.reduce((sum, record) => sum + (record.wpm || 0), 0) / historyData.length) : 0,
      accuracy: historyData.length > 0 ?
        Math.round(historyData.reduce((sum, record) => {
          const total = (record.correct || 0) + (record.wrong || 0);
          return sum + (total > 0 ? (record.correct || 0) / total * 100 : 0);
        }, 0) / historyData.length) : 0
    };
  }
  
  getAchievements() {
    const stats = this.calculateStatistics();
    const achievements = [
      {
        icon: '⚡',
        title: 'سریع',
        description: 'سرعت 30 WPM را بدست آورید',
        unlocked: stats.averageWPM >= 30
      },
      {
        icon: '🎯',
        title: 'دقیق',
        description: 'دقت 90% را حفظ کنید',
        unlocked: stats.accuracy >= 90
      },
      {
        icon: '🚀',
        title: 'استاد',
        description: 'سرعت 50 WPM را بدست آورید',
        unlocked: stats.averageWPM >= 50
      },
      {
        icon: '👑',
        title: 'قهرمان',
        description: '100 جلسه تمرین کامل کنید',
        unlocked: stats.sessions >= 100
      }
    ];
    
    return achievements;
  }
  
  getSettings() {
    try {
      return JSON.parse(localStorage.getItem('typing_sound_settings')) || {
        soundEnabled: true,
        volume: 50,
        darkMode: true,
        fontSize: 'medium',
        theme: 'dark'
      };
    } catch {
      return {
        soundEnabled: true,
        volume: 50,
        darkMode: true,
        fontSize: 'medium',
        theme: 'dark'
      };
    }
  }
  
  saveSettings(settings) {
    localStorage.setItem('typing_sound_settings', JSON.stringify(settings));
  }
  
  loadStages() {
    console.log('=== LOADING STAGES ===');
    
    // پیدا کردن container
    let stagesContainer = document.getElementById('stagesGrid');
    console.log('Container found:', !!stagesContainer);
    
    if (!stagesContainer) {
      console.log('Container not found, creating...');
      const stagesPage = document.getElementById('stagesPage');
      if (stagesPage) {
        const content = stagesPage.querySelector('.page-content');
        if (content) {
          content.innerHTML = `
            <div class="stages-summary">
              <div class="summary-item">
                <span class="summary-label">مراحل تکمیل شده:</span>
                <span class="summary-value" id="completedStages">0</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">ستاره‌های کسب شده:</span>
                <span class="summary-value" id="totalStars">0</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">مرحله فعلی:</span>
                <span class="summary-value" id="currentStageDisplay">1</span>
              </div>
            </div>
            <div class="stages-grid" id="stagesGrid"></div>
          `;
          stagesContainer = document.getElementById('stagesGrid');
        }
      }
    }
    
    if (!stagesContainer) {
      console.error('Still no container!');
      return;
    }
    
    // آپدیت آمار
    this.updateStagesSummary();
    
    // دیتا 
    const stages = STAGES;
    const stageDescriptions = STAGE_DESCRIPTIONS;
    const currentStageIndex = currentStage;
    const userStars = stars;
    
    console.log('Data check:', {
      stages: stages.length,
      descriptions: stageDescriptions.length,
      currentStage: currentStageIndex,
      stars: Object.keys(userStars).length
    });
    
    // تولید HTML
    let stageCards = '';
    
    for (let index = 0; index < stages.length; index++) {
      const stageChars = stages[index];
      const isCompleted = index < currentStageIndex;
      const isCurrent = index === currentStageIndex;
      const isLocked = index > currentStageIndex;
      const hasStar = userStars[index] === true;
      
      const stageDescription = stageDescriptions[index] || `مرحله ${index + 1}`;
      const stageLetters = stageChars.join(' ');
      
      let statusClass = '';
      let statusText = '';
      let cardClass = '';
      
      if (isLocked) {
        statusClass = 'locked';
        statusText = 'قفل';
        cardClass = 'locked';
      } else if (isCurrent) {
        statusClass = 'current';
        statusText = 'اینجام';
        cardClass = 'current';
      } else if (isCompleted) {
        statusClass = 'completed';
        statusText = 'تکمیل';
        cardClass = 'completed';
      }
      
      stageCards += `
        <div class="stage-card ${cardClass}" data-stage="${index}">
          ${hasStar ? '<div class="stage-star earned">⭐</div>' : '<div class="stage-star not-earned">☆</div>'}
          ${isLocked ? '<div class="lock-icon"><i class="fas fa-lock"></i></div>' : ''}
          
          <div class="stage-number">${index + 1}</div>
          
          <h3 class="stage-title">مرحله ${index + 1}</h3>
          <p class="stage-description">${stageDescription}</p>
          
          <div class="stage-letters">${stageLetters}</div>
          
          <div class="stage-status ${statusClass}">${statusText}</div>
          
          <div class="stage-actions">
            ${!isLocked ? `
              <button class="stage-btn primary" onclick="selectStageHandler(${index})">
                <i class="fas fa-play"></i> شروع
              </button>
              <button class="stage-btn secondary" onclick="showStageFingerGuide(${index})">
                <i class="fas fa-hand-paper"></i> راهنمای انگشت‌ها
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }
    
    console.log('HTML generated, length:', stageCards.length);
    stagesContainer.innerHTML = stageCards;
    console.log('HTML inserted into container');
    
    // اجبار نمایش فوری
    stagesContainer.style.display = 'grid';
    stagesContainer.style.visibility = 'visible';
    stagesContainer.style.opacity = '1';
    stagesContainer.style.minHeight = '200px';
    
    // اضافه کردن استایل‌های جدید برای دکمه‌های مرحله
    const additionalStyle = document.createElement('style');
    additionalStyle.textContent = `
      .stage-actions {
        margin-top: 15px;
        display: flex;
        gap: 10px;
        justify-content: center;
        flex-wrap: wrap;
      }
      
      .stage-btn {
        padding: 8px 16px;
        border: none;
        border-radius: 8px;
        font-size: 0.9rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 5px;
        font-family: 'Vazir', Tahoma, Arial, sans-serif;
      }
      
      .stage-btn.primary {
        background: linear-gradient(135deg, #27ae60, #2ecc71);
        color: white;
      }
      
      .stage-btn.primary:hover {
        background: linear-gradient(135deg, #229954, #27ae60);
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(39, 174, 96, 0.4);
      }
      
      .stage-btn.secondary {
        background: linear-gradient(135deg, #3498db, #2980b9);
        color: white;
      }
      
      .stage-btn.secondary:hover {
        background: linear-gradient(135deg, #2980b9, #21618c);
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(52, 152, 219, 0.4);
      }
      
      .stage-btn i {
        font-size: 0.8rem;
      }
      
      @media (max-width: 768px) {
        .stage-actions {
          flex-direction: column;
          gap: 8px;
        }
        
        .stage-btn {
          width: 100%;
          justify-content: center;
        }
      }
    `;
    document.head.appendChild(additionalStyle);
    
    // تست نمایش
    setTimeout(() => {
      const cards = stagesContainer.querySelectorAll('.stage-card');
      console.log('Cards found after insertion:', cards.length);
      console.log('Container visible:', stagesContainer.offsetHeight > 0);
      console.log('Container style:', window.getComputedStyle(stagesContainer).display);
    }, 100);
  }
  
  updateStagesSummary() {
    const completedStagesEl = document.getElementById('completedStages');
    const totalStarsEl = document.getElementById('totalStars');
    const currentStageDisplayEl = document.getElementById('currentStageDisplay');
    
    const currentStageIndex = window.currentStage !== undefined ? window.currentStage : currentStage;
    const userStars = window.stars || stars || {};
    const totalStars = Object.keys(userStars).length;
    
    if (completedStagesEl) completedStagesEl.textContent = currentStageIndex;
    if (totalStarsEl) totalStarsEl.textContent = totalStars;
    if (currentStageDisplayEl) currentStageDisplayEl.textContent = (currentStageIndex + 1);
  }
  
  selectStage(stageIndex) {
    console.log('Selecting stage:', stageIndex); // Debug log
    
    // بررسی اینکه آیا کاربر مجاز به انتخاب این مرحله هست
    if (!hasAccessToStage(stageIndex)) {
      showFreemiumLimitModal();
      return;
    }
    
    // تنظیم مرحله جدید
    const oldStage = window.currentStage;
    const oldRound = window.currentRound;
    
    window.currentStage = stageIndex;
    window.currentRound = 0; // شروع از دور اول
    window.stageAccumulatedWrong = 0; // ریست خطاهای مرحله
    window.currentRoundErrors = 0; // ریست خطاهای دور فعلی
    // آپدیت متغیرهای محلی
    currentStage = stageIndex;
    currentRound = 0;
    stageAccumulatedWrong = 0;
    currentRoundErrors = 0;
    
    // بازگشت به صفحه تمرین
    this.navigateToPage('typing');
    
    // نمایش راهنمای انگشت‌ها قبل از شروع مرحله
    if (typeof window.startStageWithGuide === 'function') {
      window.startStageWithGuide(stageIndex);
    } else {
      // fallback به روش قدیمی
      if (typeof window.startRound === 'function') {
        window.startRound(false);
      }
    }
    
    // نمایش پیام موفقیت
    if (stageIndex !== oldStage) {
      this.showMessage(`مرحله ${stageIndex + 1} انتخاب شد`, 'success');
    }
  }
  
  showMessage(text, type = 'info') {
    // ایجاد toast notification
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = text;
    
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'error' ? '#e74c3c' : type === 'success' ? '#27ae60' : '#3498db'};
      color: white;
      padding: 15px 20px;
      border-radius: 10px;
      z-index: 10000;
      font-family: 'Vazir', Tahoma, Arial, sans-serif;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      transform: translateX(100%);
      transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    // انیمیشن ورود
    setTimeout(() => {
      toast.style.transform = 'translateX(0)';
    }, 100);
    
    // حذف خودکار
    setTimeout(() => {
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300);
    }, 3000);
  }
}

// تابع کمکی برای نمایش وضعیت مراحل ویژه
function getPremiumStageStatus() {
  const completedStages = currentStage + 1;
  const totalStars = Object.keys(stars).length;
  
  return PREMIUM_STAGES.map(stage => {
    const isUnlocked = completedStages >= stage.requiredStage && totalStars >= stage.starCost;
    const stageUnlocked = completedStages >= stage.requiredStage;
    const starsUnlocked = totalStars >= stage.starCost;
    
    return {
      ...stage,
      isUnlocked,
      stageUnlocked,
      starsUnlocked,
      completedStages,
      totalStars,
      stageProgress: `${Math.min(completedStages, stage.requiredStage)}/${stage.requiredStage}`,
      starProgress: `${Math.min(totalStars, stage.starCost)}/${stage.starCost}`
    };
  });
}

// قرار دادن توابع مهم در window
window.startRound = startRound;
window.startStageWithGuide = startStageWithGuide;
window.showFingerGuideModal = showFingerGuideModal;
window.showStageFingerGuide = showStageFingerGuide;
window.showNewStageGuide = showNewStageGuide;
window.showIntroPages = showIntroPages;
window.showIntroPagesManually = showIntroPagesManually;
window.resetFirstVisit = resetFirstVisit;
window.saveState = saveState;
window.showStarProgress = showStarProgress;
window.getStarStatus = getStarStatus;
window.startPremiumStage = startPremiumStage;
window.canUnlockPremiumStage = canUnlockPremiumStage;
window.getPremiumStageStatus = getPremiumStageStatus;
window.generatePremiumWords = generatePremiumWords;
window.PREMIUM_STAGES = PREMIUM_STAGES;

// مقداردهی اولیه
loadAll();
renderRecords();

// Load and apply saved theme and font size
try {
  const savedSettings = localStorage.getItem('typing_sound_settings');
  if (savedSettings) {
    const settings = JSON.parse(savedSettings);
    if (settings.theme) {
      applyTheme(settings.theme);
    }
    if (settings.fontSize) {
      applyFontSize(settings.fontSize);
    }
  }
} catch (e) {
  console.warn('Error loading theme settings:', e);
}

// بررسی اینکه آیا کاربر برای اولین بار از برنامه استفاده می‌کند
const isFirstTime = !localStorage.getItem('typing_trainer_first_visit');
if (isFirstTime && currentStage === 0 && currentRound === 0) {
  // اولین بار - نمایش صفحات راهنمای اولیه
  setTimeout(() => {
    showIntroPages();
  }, 500);
} else {
  // شروع عادی
  startRound(!!(sequence && sequence.trim().length > 0));
}

// تابع برای ریست کردن وضعیت اولیه (برای تست)
function resetFirstVisit() {
  localStorage.removeItem('typing_trainer_first_visit');
  location.reload();
}

// تابع برای نمایش دستی صفحات راهنما
function showIntroPagesManually() {
  showIntroPages();
}

// Event listeners برای فرم‌ها
document.addEventListener('DOMContentLoaded', function() {
  // ایجاد سیستم ناوبری پس از آماده شدن DOM
  const navigation = new NavigationManager();
  window.navigation = navigation;
  
  // بارگذاری تم از localStorage
  loadTheme();
  
  // به‌روزرسانی سطح کاربر در ابتدای بارگذاری
  if (navigation && navigation.updateUserLevel) {
    navigation.updateUserLevel();
  }
  
  // اجبار بارگذاری داده‌ها
  setTimeout(() => {
    window.currentStage = currentStage;
    window.currentRound = currentRound;
    window.stageAccumulatedWrong = stageAccumulatedWrong;
    window.currentRoundErrors = currentRoundErrors;
    window.errorFreeRounds = errorFreeRounds;
    window.stars = stars;
    window.STAGES = STAGES;
    window.STAGE_DESCRIPTIONS = STAGE_DESCRIPTIONS;
    
    console.log('Window variables updated:', {
      currentStage: window.currentStage,
      stagesLength: window.STAGES.length,
      starsCount: Object.keys(window.stars).length
    });
    
    // چک کردن مرحله انتخاب شده از صفحه مراحل
    const selectedStage = localStorage.getItem('selectedStage');
    if (selectedStage !== null) {
      const stageIndex = parseInt(selectedStage);
      if (stageIndex >= 0 && stageIndex < STAGES.length) {
        currentStage = stageIndex;
        currentRound = 0;
        stageAccumulatedWrong = 0;
        currentRoundErrors = 0;
        // آپدیت window variables
        window.currentStage = currentStage;
        window.currentRound = currentRound;
        window.stageAccumulatedWrong = stageAccumulatedWrong;
        window.currentRoundErrors = currentRoundErrors;
        saveState();
        localStorage.removeItem('selectedStage'); // حذف بعد از استفاده
        
        // شروع مرحله جدید
        startRound(false);
        
        // نمایش پیام
        if (window.navigation) {
          window.navigation.showMessage(`مرحله ${stageIndex + 1} انتخاب شد`, 'success');
        }
      }
    }
    
    // چک کردن مرحله پولی انتخاب شده
    const selectedPremiumStage = localStorage.getItem('selectedPremiumStage');
    if (selectedPremiumStage !== null) {
      const success = startPremiumStage(selectedPremiumStage);
      if (success) {
        localStorage.removeItem('selectedPremiumStage'); // حذف بعد از استفاده
        if (window.navigation) {
          window.navigation.showMessage(`مرحله پولی ${selectedPremiumStage} شروع شد`, 'success');
        }
      } else {
        localStorage.removeItem('selectedPremiumStage'); // حذف در صورت عدم موفقیت
      }
    }
    
    // شروع اولیه اگر هیچ مرحله‌ای انتخاب نشده
    if (!selectedStage && !selectedPremiumStage) {
      startRound(false);
    }
  }, 100);
  
  // Settings event listeners
  const settingsToggle = document.getElementById('typingSoundToggle');
  const volumeSlider = document.getElementById('volumeSlider');
  const darkModeToggle = document.getElementById('darkModeToggle');
  const fontSizeSelect = document.getElementById('fontSizeSelect');
  
  if (settingsToggle) {
    settingsToggle.addEventListener('change', () => {
      const settings = navigation.getSettings();
      settings.soundEnabled = settingsToggle.checked;
      navigation.saveSettings(settings);
      
      // Update sound manager
      if (soundManager) {
        soundManager.soundsEnabled = settingsToggle.checked;
      }
    });
  }
  
  if (volumeSlider) {
    volumeSlider.addEventListener('input', () => {
      const settings = navigation.getSettings();
      settings.volume = parseInt(volumeSlider.value);
      navigation.saveSettings(settings);
    });
  }
  
  if (darkModeToggle) {
    darkModeToggle.addEventListener('change', () => {
      const settings = navigation.getSettings();
      settings.darkMode = darkModeToggle.checked;
      navigation.saveSettings(settings);
      
      // Apply theme based on dark mode toggle
      applyTheme(darkModeToggle.checked ? 'dark' : 'light');
    });
  }
  
  if (fontSizeSelect) {
    fontSizeSelect.addEventListener('change', () => {
      const settings = navigation.getSettings();
      settings.fontSize = fontSizeSelect.value;
      navigation.saveSettings(settings);
      
      // Apply font size
      applyFontSize(fontSizeSelect.value);
    });
  }
  
  // Apply saved theme and font size on load
  const savedSettings = navigation.getSettings();
  if (savedSettings.theme) {
    applyTheme(savedSettings.theme);
  }
  if (savedSettings.fontSize) {
    applyFontSize(savedSettings.fontSize);
  }
});

// ==================== سیستم Freemium ====================

// بررسی وضعیت کاربر (رایگان یا پریمیوم)
function getUserStatus() {
  console.log('=== DEBUG getUserStatus ===');
  console.log('window.userStatus:', window.userStatus);
  console.log('localStorage freemium_mode:', localStorage.getItem('freemium_mode'));
  
  // اولویت با window.userStatus که در index.html تنظیم شده
  if (window.userStatus) {
    console.log('Using window.userStatus');
    if (window.userStatus.isPremium) {
      console.log('User is premium');
      return 'premium';
    } else if (window.userStatus.isLoggedIn) {
      console.log('User is logged in (free)');
      return 'free';
    } else {
      console.log('User is freemium');
      return 'freemium'; // کاربر لاگین نکرده - حالت freemium
    }
  }
  
  // fallback به localStorage برای سازگاری
  const userData = localStorage.getItem('userData');
  console.log('Fallback to localStorage, userData:', userData);
  if (!userData) {
    console.log('No userData, returning freemium');
    return 'freemium'; // کاربر لاگین نکرده - حالت freemium
  }
  
  try {
    const user = JSON.parse(userData);
    console.log('Parsed user:', user);
    return user.isPremium ? 'premium' : 'free';
  } catch (e) {
    console.log('Error parsing userData:', e);
    return 'freemium';
  }
}

// بررسی اینکه آیا کاربر به مرحله خاصی دسترسی دارد
function hasAccessToStage(stageNumber) {
  const userStatus = getUserStatus();
  console.log('=== DEBUG hasAccessToStage ===');
  console.log('stageNumber:', stageNumber);
  console.log('userStatus:', userStatus);
  
  // کاربران پریمیوم به همه مراحل دسترسی دارند
  if (userStatus === 'premium') {
    console.log('Premium user - access granted');
    return true;
  }
  
  // کاربران لاگین شده (free) تا مرحله 4 (شامل مراحل 0, 1, 2, 3) دسترسی دارند
  if (userStatus === 'free') {
    const hasAccess = stageNumber <= 3;
    console.log('Free user - access:', hasAccess);
    return hasAccess;
  }
  
  // کاربران freemium (لاگین نکرده) تا مرحله 4 (شامل مراحل 0, 1, 2, 3) دسترسی دارند
  if (userStatus === 'freemium') {
    const hasAccess = stageNumber <= 3;
    console.log('Freemium user - access:', hasAccess);
    return hasAccess;
  }
  
  console.log('No access granted');
  return false;
}

// نمایش مودال محدودیت نسخه رایگان
function showFreemiumLimitModal() {
  const userStatus = getUserStatus();
  let title, message;
  
  if (userStatus === 'freemium') {
    // کاربر لاگین نکرده
    title = '🔑 برای ادامه ابتدا وارد شوید';
    message = `
      <div class="freemium-limit-content">
        <div class="limit-icon">
          <i class="fas fa-user-plus" style="font-size: 48px; color: #4CAF50; margin-bottom: 20px;"></i>
        </div>
        
        <h3>🎉 تبریک! 4 مرحله اول را تکمیل کردید!</h3>
        
<div class="limit-message">
          <p><strong>🎉 تبریک! با ورود به حساب کاربری، اکانت پریمیوم شما فعال شده و به تمامی امکانات و بازی‌ها دسترسی دارید!</strong></p>
          <p>لطفاً نسخه کامل را خریداری کنید تا اکانت پریمیوم برای شما فعال شود و از امکانات زیر بهره‌مند شوید:</p>
          
          <ul class="premium-features">
            <li>✨ تمامی 16 مرحله آموزشی</li>
            <li>🎮 دسترسی کامل به بازی‌ها</li>
            <li>🏆 سیستم کامل دستاوردها</li>
            <li>📊 گزارش‌های تفصیلی پیشرفت</li>
            <li>🎯 مراحل ویژه و چالش‌های پیشرفته</li>
            <li>💾 ذخیره‌سازی نامحدود پیشرفت</li>
            <li>🎨 تم‌ها و شخصی‌سازی کامل</li>
          </ul>
          
          <p><strong> نحوه فعال سازی:</strong> از طریق منوی "ارتباط با من" می‌توانید از هر کدام از راه‌های ارتباطی (ایمیل، لینکدین، گیت‌هاب) پیام دهید و محصول کامل را فعال کنید.</p>
        </div>
 </div>
    `;
  } else {
    // کاربر لاگین کرده اما premium نیست
    title = '🔒 محدودیت دسترسی';
    message = `
      <div class="freemium-limit-content">
        <div class="limit-icon">
          <i class="fas fa-lock" style="font-size: 48px; color: #ff6b6b; margin-bottom: 20px;"></i>
        </div>
        
        <h3>🎉 تبریک! 4 مرحله اول را با موفقیت تکمیل کردید!</h3>
        
<div class="limit-message">
          <p><strong>🎉 تبریک! با ورود به حساب کاربری، اکانت پریمیوم شما فعال شده و به تمامی امکانات و بازی‌ها دسترسی دارید!</strong></p>
          <p>لطفاً نسخه کامل را خریداری کنید تا اکانت پریمیوم برای شما فعال شود و از امکانات زیر بهره‌مند شوید:</p>
          
          <ul class="premium-features">
            <li>✨ تمامی 16 مرحله آموزشی</li>
            <li>🎮 دسترسی کامل به بازی‌ها</li>
            <li>🏆 سیستم کامل دستاوردها</li>
            <li>📊 گزارش‌های تفصیلی پیشرفت</li>
            <li>🎯 مراحل ویژه و چالش‌های پیشرفته</li>
            <li>💾 ذخیره‌سازی نامحدود پیشرفت</li>
            <li>🎨 تم‌ها و شخصی‌سازی کامل</li>
          </ul>
          
          <p><strong>📞 نحوه خرید:</strong> از طریق منوی "ارتباط با من" می‌توانید از هر کدام از راه‌های ارتباطی (ایمیل، لینکدین، گیت‌هاب) پیام دهید و محصول کامل را فعال کنید.</p>
        </div>
        
        <div class="upgrade-benefits">
          <h4>🚀 چرا ارزش خرید دارد؟</h4>
          <p>با فقط یک خرید، مهارت تایپ 10 انگشتی رو کاملاً یاد بگیرید و <strong>سالانه 120 روز</strong> از زندگیتون رو ذخیره کنید!</p>
        </div>
      </div>
    `;
  }
  
  let buttons;
  
  if (userStatus === 'freemium') {
    // دکمه‌های مخصوص کاربران لاگین نکرده
    buttons = [
      {
        text: '🔑 ورود / ثبت نام',
        type: 'success',
        callback: () => {
          navigateToPage('login.html');
          closeModal();
        }
      },
      {
        text: '🔄 تمرین مجدد',
        type: 'secondary',
        callback: () => {
          // بازگشت به مرحله اول
          currentStage = 0;
          currentRound = 0;
          window.currentStage = currentStage;
          window.currentRound = currentRound;
          closeModal();
          startRound(false);
        }
      }
    ];
  } else {
    // دکمه‌های مخصوص کاربران لاگین شده
    buttons = [
      {
        text: '💎 خرید نسخه کامل',
        type: 'success',
        callback: () => {
          navigateToPage('login.html');
          closeModal();
        }
      },
      {
        text: '🔄 تمرین مجدد مراحل قبلی',
        type: 'secondary',
        callback: () => {
          // بازگشت به مرحله اول
          currentStage = 0;
          currentRound = 0;
          window.currentStage = currentStage;
          window.currentRound = currentRound;
          closeModal();
          startRound(false);
        }
      }
    ];
  }
  
  createInstructionalModal(title, message, '', buttons);
}

// تغییر تابع attemptAdvanceStage برای بررسی محدودیت freemium
function attemptAdvanceStageWithFreemiumCheck() {
  if(canAdvanceStage()){
    // بررسی محدودیت freemium قبل از انتقال به مرحله بعدی
    const nextStage = currentStage + 1;
    
    if (!hasAccessToStage(nextStage)) {
      // نمایش مودال محدودیت
      showFreemiumLimitModal();
      return;
    }
    
    // ادامه منطق عادی انتقال به مرحله بعدی
    const totalRounds = getRoundsPerStage(currentStage);
    const errorFreeCount = errorFreeRounds[currentStage] || 0;
    
    // اعطای ستاره فقط در صورت تکمیل تمام دورهای بدون خطا
    if(errorFreeCount >= totalRounds){
      awardStar(currentStage);
    }
    
    currentStage++;
    if(currentStage >= STAGES.length) currentStage = STAGES.length - 1;
    currentRound = 0; 
    stageAccumulatedWrong = 0; 
    currentRoundErrors = 0; 
    sequence = buildSequence();
    
    // آپدیت window variables
    window.currentStage = currentStage;
    window.currentRound = currentRound;
    window.stageAccumulatedWrong = stageAccumulatedWrong;
    window.currentRoundErrors = currentRoundErrors;
    
    // نمایش راهنمای مرحله جدید قبل از شروع
    showNewStageGuide(currentStage);
  } else {
    if(currentRoundErrors > ERROR_THRESHOLD){
      alert(`تعداد خطاهای دور فعلی (${currentRoundErrors}) بیشتر از حد مجاز (${ERROR_THRESHOLD}) است. ابتدا این دور را تکرار کنید.`);
    } else {
      alert(`ابتدا ${getRoundsPerStage(currentStage)} دور را کامل کنید تا بتوانید به مرحله بعد بروید.`);
    }
  }
}
