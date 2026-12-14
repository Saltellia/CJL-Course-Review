const SUPABASE_URL = "https://uogckssolwkmvtyqslqm.supabase.co";
const SUPABASE_KEY = "sb_publishable_gLmUH3fZ9eWOO_TRflgnQw_ZGdfmknQ";
const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});
const $ = (id) => document.getElementById(id);
const copy = {
  zh: {
    brand:"CJL Compass", close:"关闭", closeLogin:"关闭登录窗口", courseFilters:"课程筛选", levelRange:"官方课程等级范围", levelRating:"学生感知难度评分", syllabusLevel:"官方课程等级", minimumWorkload:"最低工作量", maximumWorkload:"最高工作量", minimumEasiness:"最低给分宽松度", maximumEasiness:"最高给分宽松度", filterByCategory:"按类别筛选", searchCourses:"搜索课程或教员", profile:"个人主页", nickname:"昵称", nicknameHelp:"该昵称会显示在你未匿名公开的评价中。", saveNickname:"保存昵称", myReviews:"我写过的评价", signOut:"退出登录", nicknamePlaceholder:"请输入昵称", nicknameSaved:"昵称已保存。", nicknameSaveFailed:"昵称保存失败，请检查数据库权限。", emptyMyReviews:"你还没有发表评价。", previousPage:"上一页", nextPage:"下一页", languagePreferencesButton:"语言偏好设置", languagePreferencesTitle:"语言偏好设置", interfaceLanguage:"界面语言", interfaceLanguageHelp:"控制网站菜单、按钮及其他界面文字。", courseInformationLanguage:"课程信息语言", courseInformationLanguageHelp:"仅控制课程名称和教员姓名的显示语言。", backToCourses:"浏览课程", about:"关于我们", documentTitle:"课程评价 | CJL Compass", heroTagline:"找到适合你的课程，找到自己的方向。", heroEyebrow:"CJL院系课程评价指南", heroDescription:"面向早稻田大学CJL课程的学生评价指南。浏览真实课程评价，比较课程工作量、给分宽松度与体感难度，也可以分享自己的修课体验。", searchPlaceholder:"搜索课程名称或教员姓名……", filterTitle:"筛选条件", level:"学生感知难度", syllabusLevel:"官方课程等级", workload:"工作量", easiness:"给分宽松度", veryLight:"超多", veryHeavy:"超少", veryStrict:"严格", veryEasy:"宽松", category:"课程类别", allCategories:"所有类别", catGrammar:"语法", catWrittenExpression:"书面表达", catReadingComprehension:"阅读理解", catListeningComprehension:"听力理解", catSocietyCulture:"社会与文化", catOralExpression:"口语表达", catVocabulary:"词汇", catBusinessJapanese:"商务日语", catAcademicJapanese:"学术日语", catZeroBeginners:"日语零基础入门", catKanji:"专项日语（汉字）", catConversation:"专项日语（会话）", catNihongo:"日本语（Nihongo）", catComprehensiveJapanese:"综合日语", resetFilters:"重置筛选", allReviews:"课程评价", viewOnly:"仅浏览", loading:"正在加载评价…", reviewCount:(n)=>`共 ${n} 条评价`, noResults:"没有找到符合条件的评价。请尝试调整筛选范围。", loadError:"评价加载失败。请检查 Supabase reviews 表的 SELECT 权限与 RLS 策略。", workloadLabel:"工作量", easinessLabel:"给分宽松度", levelLabel:"学生感知难度", reviewTag:"评价", courseFallback:"课程", studentFallback:"学生", anonymous:"匿名用户", submitted:"发布于", instructor:"教员", footerNote:"课程信息仅供选课参考，请结合个人情况判断。", searchButton:"搜索", reviewPages:"评价分页", sortLabel:"排序", sortHot:"按热度排序", sortTime:"按时间排序", like:"点赞", liked:"已点赞", loginToLike:"请登录后点赞", likeError:"点赞操作失败，请重试", editReview:"编辑评价", deleteReview:"删除评价", deleteReviewConfirm:"确定删除这条评价吗？此操作无法撤销。", deleteReviewError:"删除失败，请检查数据库权限。", saveChanges:"保存修改", cancel:"取消", shareExperience:"分享课程心得", shareExperienceHelp:"具体细节能帮助其他学生更好地了解课程", comment:"课程评价", commentPlaceholder:"你学到了什么？作业和考试如何评分？教员的教学风格如何？", anonymousLabel:"以匿名方式公开", anonymousHelp:"评价不会显示你的邮箱或账户身份。", anonymousDefault:"默认启用", levelHint:"根据你的体验选择 · 1–8", easinessDefinition:"教员评分宽松程度", workloadMin:"非常繁重", workloadMax:"非常轻", easinessMin:"非常严格", easinessMax:"非常宽松", reviewUpdateError:"评价更新失败，请检查数据库权限。", translatedFrom:"翻译自 {language}"
  },
  en: {
    brand:"CJL Compass", close:"Close", closeLogin:"Close login", courseFilters:"Course filters", levelRange:"Official level range", levelRating:"Perceived level rating", syllabusLevel:"Official Level", minimumWorkload:"Minimum workload", maximumWorkload:"Maximum workload", minimumEasiness:"Minimum easiness", maximumEasiness:"Maximum easiness", filterByCategory:"Filter by category", searchCourses:"Search courses or instructors", profile:"Profile", nickname:"Nickname", nicknameHelp:"This name appears on reviews that are not anonymous.", saveNickname:"Save nickname", myReviews:"My reviews", signOut:"Sign out", nicknamePlaceholder:"Enter a nickname", nicknameSaved:"Nickname saved.", nicknameSaveFailed:"Nickname save failed. Check database permissions.", emptyMyReviews:"You have not written any reviews yet.", previousPage:"Previous", nextPage:"Next", languagePreferencesButton:"Language Preferences", languagePreferencesTitle:"Language Preferences", interfaceLanguage:"Interface Language", interfaceLanguageHelp:"Controls menus, buttons, and other website text.", courseInformationLanguage:"Course Information", courseInformationLanguageHelp:"Controls course names and instructor names only.", backToCourses:"Browse Courses", about:"About", documentTitle:"Course Reviews | CJL Compass", heroTagline:"Find your course. Find your way.", heroEyebrow:"CJL course review guide", heroDescription:"A community-built guide to Waseda CJL courses. Explore student reviews, compare workload, grading leniency and course difficulty, and share your own experience.", searchPlaceholder:"Search courses or instructors", filterTitle:"Filters", level:"Perceived Level", syllabusLevel:"Official Level", workload:"Workload", easiness:"Grading leniency", veryLight:"Very heavy", veryHeavy:"Very light", veryStrict:"Strict", veryEasy:"Lenient", category:"Course category", allCategories:"All categories", catGrammar:"Grammar", catWrittenExpression:"Written Expression", catReadingComprehension:"Reading Comprehension", catListeningComprehension:"Listening Comprehension", catSocietyCulture:"Society and Culture", catOralExpression:"Oral Expression", catVocabulary:"Vocabulary", catBusinessJapanese:"Business Japanese", catAcademicJapanese:"Academic Japanese", catZeroBeginners:"Japanese for 'Zero' Beginners", catKanji:"Skill-based Japanese (Kanji)", catConversation:"Skill-based Japanese (Conversation)", catNihongo:"Nihongo", catComprehensiveJapanese:"Comprehensive Japanese", resetFilters:"Reset filters", allReviews:"Course reviews", viewOnly:"View only", loading:"Loading reviews…", reviewCount:(n)=>`${n} reviews`, noResults:"No reviews match these filters. Try broadening your range.", loadError:"Could not load reviews. Check SELECT permissions and RLS policies on the Supabase reviews table.", workloadLabel:"Workload", easinessLabel:"Grading leniency", levelLabel:"Perceived Level", reviewTag:"Review", courseFallback:"Course", studentFallback:"Student", anonymous:"Anonymous", submitted:"Posted", instructor:"Instructor", footerNote:"Course reviews are a guide only; consider your own learning needs.", searchButton:"Search", reviewPages:"Review pages", sortLabel:"Sort", sortHot:"Most popular", sortTime:"Newest first", like:"Like", liked:"Liked", loginToLike:"Sign in to like a review", likeError:"Could not update like. Please try again.", editReview:"Edit review", deleteReview:"Delete review", deleteReviewConfirm:"Delete this review? This action cannot be undone.", deleteReviewError:"Could not delete review. Check permissions.", saveChanges:"Save changes", cancel:"Cancel", shareExperience:"Share your experience", shareExperienceHelp:"Specific details are more helpful to other students", comment:"Course review", commentPlaceholder:"What did you learn? How were assignments and exams graded? What was the instructor’s teaching style like?", anonymousLabel:"Publish anonymously", anonymousHelp:"Your email and account identity will not be shown with this review.", anonymousDefault:"Default enabled", levelHint:"Choose based on your experience · 1–8", easinessDefinition:"How leniently the instructor grades", workloadMin:"Very heavy", workloadMax:"Very light", easinessMin:"Very strict", easinessMax:"Very lenient", reviewUpdateError:"Could not update review. Check permissions."
  }
};
const tradMap = {"课程":"課程","评价":"評價","语言":"語言","偏好":"偏好","设置":"設定","界面":"介面","控制":"控制","网站":"網站","菜单":"選單","按钮":"按鈕","其他":"其他","文字":"文字","课程名称":"課程名稱","教员":"教員","真实":"真實","学生":"學生","浏览":"瀏覽","方向":"方向","搜索":"搜尋","名称":"名稱","模糊":"模糊","筛选":"篩選","条件":"條件","类别":"類別","所有":"所有","工作量":"工作量","给分":"給分","宽松度":"寬鬆度","容易":"容易","严格":"嚴格","课程评价":"課程評價","仅浏览":"僅瀏覽","加载":"載入","失败":"失敗","检查":"檢查","权限":"權限","策略":"策略","评价":"評價","符合":"符合","调整":"調整","范围":"範圍","学生":"學生","课程":"課程","发布":"發布","匿名":"匿名","用户":"使用者","时间":"時間","排序":"排序","点赞":"按讚","登录":"登入","已点赞":"已按讚","请":"請","更新":"更新","成功":"成功","删除":"刪除","编辑":"編輯","确定":"確定","此":"此","操作":"操作","无法":"無法","撤销":"撤銷","保存":"保存","修改":"修改","分享":"分享","体验":"體驗","具体":"具體","细节":"細節","帮助":"幫助","评论":"評論","你学到了":"你學到了","作业":"作業","考试":"考試","如何":"如何","评分":"評分","教员":"教員","教学":"教學","风格":"風格","匿名方式":"匿名方式","公开":"公開","邮箱":"郵箱","身份":"身分","不会":"不會","显示":"顯示","默认":"預設","启用":"啟用","选择":"選擇","根据":"根據","超少":"超少","超多":"超多","容易":"容易","严苛":"嚴苛","非常":"非常","困难":"困難","学生":"學生","你还没有":"你還沒有","发表":"發表","昵称":"暱稱","失败":"失敗","已保存":"已保存","上一页":"上一頁","下一页":"下一頁"};
Object.assign(tradMap, {"个人主页":"個人主頁","昵称":"暱稱","请输入":"請輸入","保存":"儲存","退出登录":"登出","登录":"登入","课程信息":"課程資訊","课程类别":"課程類別","教师":"教師","教员":"教師","教学":"教學","风格":"風格","真实":"真實","更适合":"更適合","帮助":"幫助","筛选条件":"篩選條件","重置筛选":"重設篩選","符合条件":"符合條件","评价加载":"評價載入","数据库":"資料庫","权限":"權限","策略":"政策","邮箱":"電子郵件","账户":"帳戶","身份":"身分","撤销":"復原","更新":"更新","失败":"失敗","保存修改":"儲存修改","课程心得":"課程心得","课程评价":"課程評價","学生":"學生","匿名用户":"匿名使用者","分享体验":"分享體驗","教学风格":"教學風格","评分宽松程度":"評分寬鬆程度","教师评分":"教師評分","热门程度":"熱門程度","时间排序":"時間排序","语言偏好设置":"語言偏好設定","界面语言":"介面語言","课程名称":"課程名稱","搜索":"搜尋","发布":"發布","按赞":"按讚","点赞":"按讚","复原":"復原","教员":"教師","评价":"評價","宽松":"寬鬆","设置":"設定","菜单":"選單","按钮":"按鈕","其他":"其他","网站":"網站","文字":"文字","显示":"顯示","默认":"預設","启用":"啟用","作业":"作業","考试":"考試","评分":"評分","具体":"具體","细节":"細節","内容":"內容","邮箱":"電子郵件","账号":"帳號","导入":"匯入","课程信息语言":"課程資訊語言","教师姓名":"教師姓名","支持":"支援","模糊搜索":"模糊搜尋","没有":"沒有","尝试":"嘗試","调整":"調整","范围":"範圍","仅浏览":"僅瀏覽","发布于":"發布於","编辑":"編輯","删除":"刪除","确定":"確定","操作":"操作","无法":"無法","找到":"找到","排序":"排序","评估":"評估","帮助":"幫助"});
function toTraditional(text){let out=String(text);for(const [a,b] of Object.entries(tradMap))out=out.split(a).join(b);return out;}
copy.zh.emptyMyReviews="你还没有发表评价。"; copy.zh.nicknameSaved="昵称已保存。"; copy.zh.nicknameSaveFailed="昵称保存失败，请检查数据库权限。"; copy.zh.previousPage="上一页"; copy.zh.nextPage="下一页";
copy["zh-TW"] = Object.fromEntries(Object.entries(copy.zh).map(([k,v])=>[k,typeof v==="string"?toTraditional(v):v]));
Object.assign(copy["zh-TW"], {
  brand:"CJL Compass", close:"關閉", closeLogin:"關閉登入視窗", courseFilters:"課程篩選", levelRange:"官方課程級別範圍", levelRating:"學生感知難度評分", syllabusLevel:"官方課程級別", minimumWorkload:"最低工作量", maximumWorkload:"最高工作量", minimumEasiness:"最低給分寬鬆度", maximumEasiness:"最高給分寬鬆度", filterByCategory:"按類別篩選", searchCourses:"搜尋課程或教師", profile:"個人主頁", nickname:"暱稱", nicknameHelp:"此暱稱會顯示在你未匿名公開的評價中。", saveNickname:"儲存暱稱", myReviews:"我的評價", signOut:"登出", previousPage:"上一頁", nextPage:"下一頁", nicknamePlaceholder:"請輸入暱稱", nicknameSaved:"暱稱已儲存。", nicknameSaveFailed:"暱稱儲存失敗，請檢查資料庫權限。", emptyMyReviews:"你還沒有發表評價。",
  languagePreferencesButton:"語言偏好設定", languagePreferencesTitle:"語言偏好設定", interfaceLanguage:"介面語言", interfaceLanguageHelp:"控制網站選單、按鈕及其他介面文字。", courseInformationLanguage:"課程資訊語言", courseInformationLanguageHelp:"僅控制課程名稱和教師姓名的顯示語言。",
  backToCourses:"瀏覽課程", about:"關於我們", documentTitle:"課程評價 | CJL Compass", heroTagline:"找到適合你的課程，找到自己的方向。", heroEyebrow:"早稻田大學CJL課程評價指南", heroDescription:"面向早稻田大學CJL課程的學生評價指南。瀏覽真實課程評價，比較課程工作量、給分寬鬆度與體感難度，也可以分享自己的修課體驗。", searchPlaceholder:"搜尋課程名稱或教師姓名…", filterTitle:"篩選條件", level:"學生感知難度", syllabusLevel:"官方課程級別", levelLabel:"學生感知難度", easinessMin:"非常嚴格", easinessMax:"非常寬鬆", allCategories:"所有類別", catGrammar:"語法", catWrittenExpression:"書面表達", catReadingComprehension:"閱讀理解", catListeningComprehension:"聽力理解", catSocietyCulture:"社會與文化", catOralExpression:"口語表達", catVocabulary:"詞彙", catBusinessJapanese:"商務日語", catAcademicJapanese:"學術日語", catZeroBeginners:"日語零基礎入門", catKanji:"專項日語（漢字）", catConversation:"專項日語（會話）", catNihongo:"日本語（Nihongo）", catComprehensiveJapanese:"綜合日語", resetFilters:"重設篩選", allReviews:"課程評價", viewOnly:"僅瀏覽", loading:"正在載入評價…", noResults:"沒有找到符合條件的評價。請嘗試調整篩選範圍。", loadError:"評價載入失敗。請檢查 Supabase reviews 表的 SELECT 權限與 RLS 政策。",
  workload:"工作量", easiness:"給分寬鬆度", veryLight:"非常繁重", veryHeavy:"非常輕", workloadMin:"非常繁重", workloadMax:"非常輕", veryStrict:"非常嚴格", veryEasy:"非常寬鬆", category:"課程類別", reviewTag:"評價", courseFallback:"課程", studentFallback:"學生", anonymous:"匿名使用者", submitted:"發布於", instructor:"教師", footerNote:"課程資訊僅供選課參考，請結合個人情況判斷。", searchButton:"搜尋", reviewPages:"評價分頁", sortLabel:"排序", sortHot:"按熱門程度排序", sortTime:"按時間排序", like:"按讚", liked:"已按讚", loginToLike:"請登入後按讚", likeError:"按讚操作失敗，請重試", editReview:"編輯評價", deleteReview:"刪除評價", deleteReviewConfirm:"確定刪除這條評價嗎？此操作無法復原。", deleteReviewError:"刪除失敗，請檢查資料庫權限。", saveChanges:"儲存修改", cancel:"取消", shareExperience:"分享課程心得", shareExperienceHelp:"具體細節能幫助其他學生更了解課程", comment:"課程評價", commentPlaceholder:"你學到了什麼？作業和考試如何評分？教師的教學風格如何？", anonymousLabel:"以匿名方式公開", anonymousHelp:"評價不會顯示你的電子郵件或帳戶身分。", anonymousDefault:"預設啟用", levelHint:"根據你的體驗選擇 · 1–8", easinessDefinition:"教師評分寬鬆程度", easinessMin:"非常嚴格", easinessMax:"非常寬鬆", reviewUpdateError:"評價更新失敗，請檢查資料庫權限。", translatedFrom:"翻譯自 {language}", emptyMyReviews:"你還沒有發表評價。"
});
copy["zh-TW"].reviewCount=(n)=>`共 ${n} 條評價`;copy["zh-TW"].reviewSingular="條評價";copy["zh-TW"].reviewPlural="條評價";copy["zh-TW"].veryLight="非常繁重";copy["zh-TW"].veryHeavy="非常輕";copy["zh-TW"].workloadMin="非常繁重";copy["zh-TW"].workloadMax="非常輕";
let language = localStorage.getItem("interface-language") || localStorage.getItem("course-review-language") || "en";
let courseInformationLanguage = localStorage.getItem("course-information-language") || "en";
let allCourses = [];
let allReviews = [];
let categories = [];
let levelMin = 1, levelMax = 8;
const REVIEWS_PER_PAGE = 10;
let currentReviewPage = 1;
let currentSort = "hot";
let currentUserId = null;
let likesByReview = new Map();
let likedReviewIds = new Set();
const likeKey = (reviewId) => `user:${String(reviewId)}`;
const tr = (key) => copy[language][key] ?? key;
const avg = (rows, key) => rows.length ? rows.reduce((sum, row) => sum + Number(row[key] || 0), 0) / rows.length : null;
const keyOf = (course) => String(course["Course ID"] ?? course["Course Name"] ?? "").trim();
const normalizeCourseId = (value) => {
  const text = String(value ?? "").trim();
  if (!text) return "";
  // Treat numeric IDs such as 173 and "173.0" as the same ID.
  const numeric = Number(text);
  return Number.isFinite(numeric) && text !== "" ? String(numeric) : text.toLowerCase();
};
const resolveCourse = (review, coursesById, coursesByName) => {
  const id = normalizeCourseId(review.course_id);
  if (id && coursesById.has(id)) return coursesById.get(id);
  const name = norm(review.course_name);
  if (name && coursesByName.has(name)) return coursesByName.get(name);
  return {};
};
const categoryOf = (course) => String(course["Category"] ?? course["Course Category"] ?? course["Course Type"] ?? course["カテゴリー"] ?? "").trim();
const norm = (v) => String(v || "").trim().toLowerCase().replace(/\s+/g, "");
function syllabusLevelRange(course) {
  if (!course || typeof course !== "object") return null;
  const rawMin = course.syllabus_level_min, rawMax = course.syllabus_level_max;
  if (rawMin !== null && rawMin !== undefined && rawMin !== "" && rawMax !== null && rawMax !== undefined && rawMax !== "") {
    const min = Number(rawMin), max = Number(rawMax);
    if (Number.isFinite(min) && Number.isFinite(max) && min <= max) return { min, max };
  }
  const label = String(course.syllabus_level_label ?? "").trim();
  const match = label.match(/^(\d+)\s*(?:[-–—]\s*(\d+))?$/);
  if (match) {
    const min = Number(match[1]), max = match[2] ? Number(match[2]) : min;
    if (Number.isFinite(min) && Number.isFinite(max) && min <= max) return { min, max };
  }
  return null;
}
function formatSyllabusLevel(course) {
  const range = syllabusLevelRange(course);
  if (!range) return "";
  return range.min === range.max ? String(range.min) : `${range.min}–${range.max}`;
}

function applyLanguage() {
  document.documentElement.lang = language === "zh-TW" ? "zh-TW" : (language === "zh" ? "zh-CN" : "en");
  document.querySelectorAll("[data-i18n]").forEach(el => { const val = copy[language][el.dataset.i18n]; if (typeof val === "string") el.textContent = val; });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = tr(el.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(el => el.setAttribute("aria-label", tr(el.dataset.i18nAriaLabel)));
  const preferencesButton = $("languagePreferencesButton");
  if (preferencesButton) preferencesButton.textContent = tr("languagePreferencesButton");
  syncLanguagePreferenceControls();
  populateCategories();
  renderFeed();
}
function syncLanguagePreferenceControls() {
  if ($("interfaceLanguageSelect")) $("interfaceLanguageSelect").value = language;
  if ($("courseInformationLanguageSelect")) $("courseInformationLanguageSelect").value = courseInformationLanguage;
}
function openLanguagePreferences() {
  const modal = $("languagePreferencesModal"); if (!modal) return;
  syncLanguagePreferenceControls(); modal.classList.remove("hidden"); modal.setAttribute("aria-hidden", "false"); document.body.classList.add("language-preferences-open"); $("closeLanguagePreferences")?.focus();
}
function closeLanguagePreferences() {
  const modal = $("languagePreferencesModal"); if (!modal) return;
  modal.classList.add("hidden"); modal.setAttribute("aria-hidden", "true"); document.body.classList.remove("language-preferences-open");
}
function bindLanguagePreferences() {
  $("languagePreferencesButton")?.addEventListener("click", openLanguagePreferences);
  $("closeLanguagePreferences")?.addEventListener("click", closeLanguagePreferences);
  $("languagePreferencesModal")?.addEventListener("click", event => { if (event.target === $("languagePreferencesModal")) closeLanguagePreferences(); });
  $("interfaceLanguageSelect")?.addEventListener("change", event => { language = event.target.value; localStorage.setItem("interface-language", language); localStorage.setItem("course-review-language", language); applyLanguage(); });
  $("courseInformationLanguageSelect")?.addEventListener("change", event => { courseInformationLanguage = event.target.value; localStorage.setItem("course-information-language", courseInformationLanguage); renderFeed(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeLanguagePreferences(); });
}
function localizedCourseField(course, englishField, japaneseField, fallback) {
  const preferred = courseInformationLanguage === "ja" ? course?.[japaneseField] : course?.[englishField];
  const alternate = courseInformationLanguage === "ja" ? course?.[englishField] : course?.[japaneseField];
  return { main: String(preferred || alternate || fallback || ""), secondary: preferred && alternate ? String(alternate) : "" };
}
function localizedCategory(raw){const normalized=String(raw||"").toLowerCase().replace(/[\s()\'’–-]/g,"");const keys={grammar:"catGrammar",writtenexpression:"catWrittenExpression",readingcomprehension:"catReadingComprehension",listeningcomprehension:"catListeningComprehension",societyandculture:"catSocietyCulture",oralexpression:"catOralExpression",vocabulary:"catVocabulary",businessjapanese:"catBusinessJapanese",academicjapanese:"catAcademicJapanese",japaneseforzerobeginners:"catZeroBeginners",skillbasedjapanesekanji:"catKanji",skillbasedjapaneseconversation:"catConversation",nihongo:"catNihongo",comprehensivejapanese:"catComprehensiveJapanese"};return keys[normalized]?tr(keys[normalized]):raw;}
function populateCategories() { const select=$("reviewCategoryFilter"); if(!select)return; const chosen=select.value; const cats=[...new Set(allCourses.map(categoryOf).filter(Boolean))].sort((a,b)=>a.localeCompare(b)); select.replaceChildren(new Option(tr("allCategories"),"")); cats.forEach(c=>select.add(new Option(localizedCategory(c),c))); if(cats.includes(chosen))select.value=chosen; }
function selectedBounds() {
  const wMin = Number($("workloadMin").value), wMax = Number($("workloadMax").value);
  const eMin = Number($("easinessMin").value), eMax = Number($("easinessMax").value);
  return { wMin, wMax, eMin, eMax };
}
function clampRanges() {
  for (const [minId,maxId] of [["workloadMin","workloadMax"],["easinessMin","easinessMax"]]) {
    const min = $(minId), max = $(maxId);
    if (+min.value > +max.value) {
      if (document.activeElement === min) max.value = min.value; else min.value = max.value;
    }
    $(minId+"Label").textContent = min.value;
    $(maxId+"Label").textContent = max.value;
  }
  $("levelCurrent").textContent = `${levelMin}–${levelMax}`;
  document.querySelectorAll("#levelChipFilter button").forEach(button => {
    const n = Number(button.dataset.level);
    button.classList.toggle("selected", n >= levelMin && n <= levelMax);
    button.setAttribute("aria-pressed", String(n >= levelMin && n <= levelMax));
  });
}
function matchesFilters(review, course, query, bounds, category) {
  // Search only public course metadata. Never search review text or author fields: this prevents an account ID entered in the search box from surfacing anonymous reviews.
  const courseName = course?.["Course Name"] || review.course_name || "";
  const instructorName = currentUserId ? (course?.["Instructor"] || review.instructor || "") : "";
  const haystack = `${courseName} ${instructorName}`.toLowerCase();
  if (query && !haystack.includes(query)) return false;
  if (category && norm(categoryOf(course || {})) !== norm(category)) return false;
  // The level filter is based on the official syllabus range for the course.
  // Reviews' own level values remain Perceived Level and are displayed on cards,
  // but are deliberately not used for filtering by syllabus level.
  const syllabusRange = syllabusLevelRange(course);
  const fullSyllabusRange = levelMin === 1 && levelMax === 8;
  if (!fullSyllabusRange && (!syllabusRange || syllabusRange.max < levelMin || syllabusRange.min > levelMax)) return false;
  const workload = Number(review.workload), easiness = Number(review.easiness);
  if (!Number.isFinite(workload) || workload < bounds.wMin || workload > bounds.wMax) return false;
  if (!Number.isFinite(easiness) || easiness < bounds.eMin || easiness > bounds.eMax) return false;
  return true;
}
const detectedSourceLanguageCache = new Map();
const sourceLanguageNames = {
  "zh-CN": { en: "Simplified Chinese", zh: "简体中文", "zh-TW": "簡體中文" },
  "zh-TW": { en: "Traditional Chinese", zh: "繁体中文", "zh-TW": "繁體中文" },
  "ja": { en: "Japanese", zh: "日语", "zh-TW": "日語" },
  "en": { en: "English", zh: "英语", "zh-TW": "英語" },
  "ko": { en: "Korean", zh: "韩语", "zh-TW": "韓語" },
  "fr": { en: "French", zh: "法语", "zh-TW": "法語" },
  "de": { en: "German", zh: "德语", "zh-TW": "德語" },
  "es": { en: "Spanish", zh: "西班牙语", "zh-TW": "西班牙語" },
  "ru": { en: "Russian", zh: "俄语", "zh-TW": "俄語" }
};
function languageDisplayName(code) {
  const locale = language === "zh-TW" ? "zh-TW" : (language === "zh" ? "zh" : "en");
  return sourceLanguageNames[code]?.[locale] || code || "Unknown language";
}
async function detectSourceLanguage(text) {
  if (!text) return null;
  if (detectedSourceLanguageCache.has(text)) return detectedSourceLanguageCache.get(text);
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=${encodeURIComponent(text)}`;
    const response = await fetch(url);
    const data = await response.json();
    const detected = data?.[2] || null;
    detectedSourceLanguageCache.set(text, detected);
    return detected;
  } catch (error) {
    console.warn("Source language detection failed:", error);
    return null;
  }
}
function appendTranslationNotice(comment, sourceLanguage) {
  if (!sourceLanguage) return;
  const targetLanguage = language === "zh-TW" || language === "zh" ? "zh-CN" : "en";
  if (sourceLanguage === targetLanguage) return;
  const note = document.createElement("small");
  note.className = "translation-note";
  note.textContent = tr("translatedFrom").replace("{language}", languageDisplayName(sourceLanguage));
  comment.appendChild(note);
}

function renderFeed() {
  const feed = $("reviewFeed");
  if (!feed) return;
  feed.replaceChildren();
  const query = $("reviewSearchInput").value.trim().toLowerCase();
  const category = $("reviewCategoryFilter")?.value || "";
  const bounds = selectedBounds();
  const coursesById = new Map();
  const coursesByName = new Map();
  allCourses.forEach(course => {
    const id = normalizeCourseId(course["Course ID"]);
    const name = norm(course["Course Name"]);
    if (id) coursesById.set(id, course);
    if (name) coursesByName.set(name, course);
  });
  const visible = allReviews.filter(review => matchesFilters(review, resolveCourse(review, coursesById, coursesByName), query, bounds, category));
  visible.sort((a, b) => {
    if (currentSort === "hot") {
      const diff = (likesByReview.get(reviewLikeKey(b)) || 0) - (likesByReview.get(reviewLikeKey(a)) || 0);
      if (diff !== 0) return diff;
    }
    return new Date(b.created_at || 0) - new Date(a.created_at || 0);
  });
  const totalPages = Math.max(1, Math.ceil(visible.length / REVIEWS_PER_PAGE));
  if (currentReviewPage > totalPages) currentReviewPage = totalPages;
  $("reviewCount").textContent = tr("reviewCount")(visible.length);
  if (!visible.length) {
    const empty = document.createElement("div"); empty.className = "feed-empty"; empty.textContent = tr("noResults"); feed.appendChild(empty); renderPagination(0); return;
  }
  const pageStart = (currentReviewPage - 1) * REVIEWS_PER_PAGE;
  const pageReviews = visible.slice(pageStart, pageStart + REVIEWS_PER_PAGE);
  pageReviews.forEach(review => {
    const course = resolveCourse(review, coursesById, coursesByName);
    const courseName = localizedCourseField(course, "Course Name", "Japanese course name", review.course_name || String(review.course_id || tr("courseFallback"))).main;
    const instructor = localizedCourseField(course, "Instructor", "Japanese instructor", review.instructor || "—").main;
    const related = allReviews.filter(r => String(r.course_id) === String(review.course_id));
    const article = document.createElement("article"); article.className = "feed-review-card";
    const avatar = document.createElement("div"); avatar.className = "review-avatar"; avatar.textContent = review.is_anonymous ? "?" : (review.display_name || tr("studentFallback")).trim().slice(0,1).toUpperCase();
    const main = document.createElement("div"); main.className = "feed-review-main";
    const meta = document.createElement("div"); meta.className = "feed-review-meta";
    const author = document.createElement("span"); author.className = "feed-review-author"; author.textContent = review.is_anonymous ? tr("anonymous") : (review.display_name || tr("studentFallback"));
    const date = document.createElement("span"); date.className = "feed-review-date"; date.textContent = review.created_at ? `${tr("submitted")} · ${new Date(review.created_at).toLocaleDateString(language === "zh-TW" ? "zh-TW" : (language === "zh" ? "zh-CN" : "en-US"), {year:"numeric",month:"short",day:"numeric"})}` : "";
    meta.append(author,date);
    const title = document.createElement("h3"); title.className = "feed-course-title"; title.textContent = courseName;
    const instructorLine = document.createElement("p"); instructorLine.className = "feed-instructor"; instructorLine.textContent = `${tr("instructor")}: ${instructor}`;
    instructorLine.classList.toggle("hidden", !currentUserId);
    const tags = document.createElement("div"); tags.className = "feed-tags";
    const tagValues = [review.level !== null && review.level !== undefined ? `${tr("levelLabel")} ${review.level}/8` : "", localizedCategory(categoryOf(course)), review.source ? (language === "zh-TW" ? "匯入評價" : (language === "zh" ? "导入评价" : "Imported review")) : tr("reviewTag")].filter(Boolean);
    tagValues.forEach(value => { const tag = document.createElement("span"); tag.textContent = value; tags.appendChild(tag); });
    const comment = document.createElement("p");
comment.className = "feed-review-comment";
const rawComment = review.comment || "—";
const currentLangSnapshot = language;
if (review.translations && review.translations[language]) {
  comment.textContent = review.translations[language];
  if (review.comment) {
    detectSourceLanguage(review.comment).then(sourceLanguage => {
      if (language === currentLangSnapshot && comment.isConnected) appendTranslationNotice(comment, sourceLanguage);
    });
  }
} else {
  comment.textContent = rawComment;
  if (review.comment) {
    translateText(review.comment, currentLangSnapshot).then(async (translated) => {
      if (language === currentLangSnapshot && comment.isConnected) {
        comment.textContent = translated;
        const sourceLanguage = await detectSourceLanguage(review.comment);
        if (language === currentLangSnapshot && comment.isConnected) appendTranslationNotice(comment, sourceLanguage);
      }
      review.translations = { ...(review.translations || {}), [currentLangSnapshot]: translated };
      const table = review.source ? "imported_reviews" : "reviews";
      await client.from(table).update({ translations: review.translations }).eq("id", review.id);
    });
  }
}
    const stats = document.createElement("div"); stats.className = "feed-review-stats";
    const score1 = document.createElement("div"); score1.className = "feed-score workload-score"; score1.innerHTML = `<span>${tr("workloadLabel")}</span><strong>${Number(review.workload).toFixed(1)} / 10</strong>`;
    const score2 = document.createElement("div"); score2.className = "feed-score easiness-score"; score2.innerHTML = `<span>${tr("easinessLabel")}</span><strong>${Number(review.easiness).toFixed(1)} / 10</strong>`;
    if (review.level !== null && review.level !== undefined && review.level !== "") {
      const score3 = document.createElement("div"); score3.className = "feed-score level-score"; score3.innerHTML = `<span>${tr("levelLabel")}</span><strong>${Number(review.level).toFixed(1)} / 8</strong>`;
      stats.append(score1,score2,score3);
    } else { stats.append(score1,score2); }
    const actions = document.createElement("div");
    actions.className = "feed-review-actions";
    const likeButton = document.createElement("button");
    likeButton.type = "button";
    likeButton.className = "review-like-button";
    const key = reviewLikeKey(review);
    const liked = likedReviewIds.has(key);
    likeButton.textContent = `${liked ? "♥" : "♡"} ${likesByReview.get(key) || 0} ${tr(liked ? "liked" : "like")}`;
    likeButton.classList.toggle("is-liked", liked);
    likeButton.addEventListener("click", () => toggleReviewLike(review, likeButton));
    actions.appendChild(likeButton);
    if (currentUserId) main.append(meta,title,instructorLine,tags,comment,actions);
    else main.append(meta,title,tags,comment,actions);
    article.append(avatar,main,stats); feed.appendChild(article);
  });
  renderPagination(visible.length);
}
function reviewLikeKey(review) { return `${review.source ? "imported" : "user"}:${String(review.id)}`; }

async function toggleReviewLike(review, button) {
  const { data: { user }, error: authError } = await client.auth.getUser();
  if (authError || !user) {
    alert(tr("loginToLike"));
    return;
  }
  const key = reviewLikeKey(review);
  const alreadyLiked = likedReviewIds.has(key);
  button.disabled = true;
  try {
    if (alreadyLiked) {
      const { error } = await client.from("review_likes").delete()
        .eq("review_id", key).eq("user_id", user.id);
      if (error) throw error;
      likedReviewIds.delete(key);
      likesByReview.set(key, Math.max(0, (likesByReview.get(key) || 0) - 1));
    } else {
      const { error } = await client.from("review_likes").insert({ review_id: key, user_id: user.id });
      if (error) throw error;
      likedReviewIds.add(key);
      likesByReview.set(key, (likesByReview.get(key) || 0) + 1);
    }
    renderFeed();
  } catch (error) {
    console.error("Like update failed:", error);
    alert(tr("likeError"));
  } finally {
    button.disabled = false;
  }
}

async function loadLikes() {
  const { data: { user } } = await client.auth.getUser();
  currentUserId = user?.id || null;
  const { data, error } = await client.from("review_likes").select("review_id, user_id");
  if (error) {
    console.error("Likes query failed:", error);
    return;
  }
  likesByReview = new Map();
  likedReviewIds = new Set();
  (data || []).forEach(row => {
    const key = String(row.review_id);
    likesByReview.set(key, (likesByReview.get(key) || 0) + 1);
    if (currentUserId && row.user_id === currentUserId) likedReviewIds.add(key);
  });
}

function renderPagination(totalItems) {
  const nav = $("reviewPagination");
  if (!nav) return;
  nav.replaceChildren();
  const totalPages = Math.max(1, Math.ceil(totalItems / REVIEWS_PER_PAGE));
  if (totalPages <= 1) return;
  const makeButton = (label, page, disabled = false, active = false) => {
    const button = document.createElement("button");
    button.type = "button"; button.textContent = label; button.disabled = disabled;
    button.className = active ? "active" : "";
    if (active) button.setAttribute("aria-current", "page");
    button.addEventListener("click", () => { currentReviewPage = page; renderFeed(); window.scrollTo({top: document.querySelector(".review-feed-area").offsetTop - 20, behavior:"smooth"}); });
    nav.appendChild(button);
  };
  makeButton(tr("previousPage"), Math.max(1, currentReviewPage - 1), currentReviewPage === 1);
  for (let page = 1; page <= totalPages; page++) makeButton(String(page), page, false, page === currentReviewPage);
  makeButton(tr("nextPage"), Math.min(totalPages, currentReviewPage + 1), currentReviewPage === totalPages);
}


let editingMyReviewId = null;
function openProfile(){if(!currentUserId)return;$("profilePanel").classList.remove("hidden");$("profileBackdrop").classList.remove("hidden");client.auth.getUser().then(({data})=>{if(!data.user)return;$("profileEmail").textContent=data.user.email||"";$("nicknameInput").value=data.user.user_metadata?.nickname||"";renderMyReviews();});}
function closeProfile(){$("profilePanel").classList.add("hidden");$("profileBackdrop").classList.add("hidden");closeMyReviewEditor();}
function renderMyReviews(){const list=$("myReviewsList");if(!list)return;list.replaceChildren();const mine=allReviews.filter(r=>!r.source&&currentUserId&&r.user_id===currentUserId).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));if(editingMyReviewId&&!mine.some(r=>String(r.id)===String(editingMyReviewId))){editingMyReviewId=null;$("myReviewEditor")?.classList.add("hidden");moveMyReviewEditorHome();}if(!mine.length){const empty=document.createElement("p");empty.className="muted";empty.textContent=tr("emptyMyReviews");list.append(empty);moveMyReviewEditorHome();return;}mine.forEach(review=>{const card=document.createElement("article");card.className="my-review-card";card.dataset.myReviewId=String(review.id);const course=resolveCourse(review,new Map(allCourses.map(c=>[normalizeCourseId(c["Course ID"]),c])),new Map());const title=document.createElement("strong");title.textContent=localizedCourseField(course,"Course Name","Japanese course name",review.course_name||String(review.course_id)).main;const score=document.createElement("p");score.className="muted";score.textContent=`${tr("workloadLabel")}: ${review.workload}/10 · ${tr("easinessLabel")}: ${review.easiness}/10 · ${tr("levelLabel")}: ${review.level}/8`;const body=document.createElement("p");body.textContent=review.comment||"—";const actions=document.createElement("div");actions.className="my-review-actions";const edit=document.createElement("button");edit.className="secondary-button";edit.textContent=tr("editReview");edit.addEventListener("click",()=>openMyReviewEditor(review));const del=document.createElement("button");del.className="secondary-button delete-review-button";del.textContent=tr("deleteReview");del.addEventListener("click",()=>deleteMyReview(review,del));actions.append(edit,del);card.append(title,score,body,actions);if(String(editingMyReviewId)===String(review.id)){const editor=$("myReviewEditor");const courseName=title.textContent;$("myReviewEditCourseTitle").textContent=courseName;card.append(editor);editor.classList.remove("hidden");}list.append(card);});if(!editingMyReviewId)moveMyReviewEditorHome();}
function moveMyReviewEditorHome(){const editor=$("myReviewEditor"),list=$("myReviewsList");if(editor&&list&&editor.parentElement!==$("profilePanel"))$("profilePanel").insertBefore(editor,$("signOutButton"));}
function openMyReviewEditor(review){if(!currentUserId||review.user_id!==currentUserId||review.source)return;editingMyReviewId=review.id;$("myReviewEditId").value=review.id;$("myReviewEditWorkload").value=review.workload??5;$("myReviewEditWorkloadValue").textContent=review.workload??5;$("myReviewEditEasiness").value=review.easiness??5;$("myReviewEditEasinessValue").textContent=review.easiness??5;$("myReviewEditLevel").value=review.level??1;document.querySelectorAll("[data-edit-level]").forEach(btn=>btn.classList.toggle("active",Number(btn.dataset.editLevel)===Number(review.level??1)));$("myReviewEditComment").value=review.comment||"";$("myReviewEditAnonymous").checked=!!review.is_anonymous;$("myReviewEditMessage").textContent="";$("myReviewEditor").classList.remove("hidden");$("profilePanel").classList.add("editing-review");renderMyReviews();const target=[...document.querySelectorAll("[data-my-review-id]")].find(node=>node.dataset.myReviewId===String(review.id));target?.scrollIntoView({behavior:"smooth",block:"nearest"});}
function closeMyReviewEditor(){editingMyReviewId=null;$("myReviewEditor")?.classList.add("hidden");$("profilePanel")?.classList.remove("editing-review");moveMyReviewEditorHome();renderMyReviews();}
async function saveMyReviewEdit(e){e.preventDefault();if(!currentUserId)return;const id=$("myReviewEditId").value;const payload={workload:Number($("myReviewEditWorkload").value),easiness:Number($("myReviewEditEasiness").value),level:Number($("myReviewEditLevel").value),comment:$("myReviewEditComment").value.trim()||null,is_anonymous:$("myReviewEditAnonymous").checked};const submit=$("myReviewEditForm").querySelector('button[type="submit"]');submit.disabled=true;try{const {data:userData,error:authError}=await client.auth.getUser();if(authError||userData.user?.id!==currentUserId)throw authError||new Error("Auth mismatch");const {data,error}=await client.from("reviews").update(payload).eq("id",id).eq("user_id",currentUserId).select("id,course_id,user_id,workload,easiness,level,comment,created_at,is_anonymous,display_name");if(error)throw error;if(!data?.length)throw new Error("No row updated; check UPDATE RLS");const updatedRow={...data[0]};allReviews=allReviews.map(r=>!r.source&&String(r.id)===String(id)&&r.user_id===currentUserId?{...r,...updatedRow}:r);editingMyReviewId=null;$("myReviewEditor").classList.add("hidden");$("profilePanel").classList.remove("editing-review");moveMyReviewEditorHome();renderMyReviews();renderFeed();}catch(err){console.error(err);$("myReviewEditMessage").textContent=tr("reviewUpdateError");}finally{submit.disabled=false;}}
async function deleteMyReview(review,button){if(!currentUserId||review.user_id!==currentUserId||review.source)return;if(!confirm(tr("deleteReviewConfirm")))return;button.disabled=true;try{const {data:userData,error:authError}=await client.auth.getUser();if(authError||userData.user?.id!==currentUserId)throw authError||new Error("Auth mismatch");const {data,error}=await client.from("reviews").delete().eq("id",review.id).eq("user_id",currentUserId).select("id");if(error)throw error;if(!data?.length)throw new Error("No row deleted; check DELETE RLS");allReviews=allReviews.filter(r=>!(String(r.id)===String(review.id)&&r.user_id===currentUserId));renderMyReviews();renderFeed();}catch(err){console.error(err);alert(tr("deleteReviewError"));button.disabled=false;}}
function bindProfile(){document.querySelectorAll("[data-edit-level]").forEach(btn=>btn.addEventListener("click",()=>{$("myReviewEditLevel").value=btn.dataset.editLevel;document.querySelectorAll("[data-edit-level]").forEach(b=>b.classList.toggle("active",b===btn));}));$("profileButton")?.addEventListener("click",openProfile);$("closeProfileButton")?.addEventListener("click",closeProfile);$("profileBackdrop")?.addEventListener("click",closeProfile);$("myReviewEditForm")?.addEventListener("submit",saveMyReviewEdit);$("cancelMyReviewEdit")?.addEventListener("click",closeMyReviewEditor);$("myReviewEditWorkload")?.addEventListener("input",e=>$("myReviewEditWorkloadValue").textContent=e.target.value);$("myReviewEditEasiness")?.addEventListener("input",e=>$("myReviewEditEasinessValue").textContent=e.target.value);$("nicknameForm")?.addEventListener("submit",async e=>{e.preventDefault();const nickname=$("nicknameInput").value.trim();const {data,error}=await client.auth.updateUser({data:{nickname:nickname||null}});if(error){$("nicknameMessage").textContent=tr("nicknameSaveFailed");return;}const {error:dbError}=await client.from("reviews").update({display_name:nickname||null}).eq("user_id",currentUserId);if(dbError){console.error(dbError);return;}allReviews=allReviews.map(r=>r.user_id===currentUserId?{...r,display_name:nickname||null}:r);$("nicknameMessage").textContent=tr("nicknameSaved");renderMyReviews();renderFeed();});$("signOutButton")?.addEventListener("click",async()=>{await client.auth.signOut();currentUserId=null;$("profileButton").classList.add("hidden");closeProfile();});client.auth.onAuthStateChange((event,session)=>{currentUserId=session?.user?.id||null;$("profileButton")?.classList.toggle("hidden",!currentUserId);renderFeed();});client.auth.getUser().then(({data})=>{currentUserId=data.user?.id||null;$("profileButton")?.classList.toggle("hidden",!currentUserId);renderFeed();});}

async function init() {
  applyLanguage();
  const [courseResult, reviewResult, importedResult, importedLevelResult] = await Promise.all([
    client.from("CJL Courses").select("*"),
    client.from("reviews").select("id, course_id, user_id, workload, easiness, level, comment, created_at, is_anonymous, display_name, translations").order("created_at", {ascending:false}),
    client.from("imported_reviews").select("id, course_id, course_name, instructor, display_name, workload, easiness, level, level_label, comment, is_anonymous, source, imported_at, translations").order("imported_at", {ascending:false}),
    client.from("external_reviews_with_courses").select("review_id, perceived_level, level_label")
  ]);
  if (courseResult.error) console.error("Courses query failed", courseResult.error);
  if (reviewResult.error) console.error("Reviews query failed", reviewResult.error);
  if (importedResult.error) console.error("Imported reviews query failed", importedResult.error);
  if (importedLevelResult.error) console.error("Imported Perceived Level query failed", importedLevelResult.error);
  if (reviewResult.error && importedResult.error) {
    $("reviewsStatus").textContent = tr("loadError");
    $("reviewCount").textContent = "";
    return;
  }
  allCourses = courseResult.data || [];
  await loadLikes();
  const userReviews = (reviewResult.data || []).map(row => ({...row, source: null}));
  const importedLevelsById = new Map((importedLevelResult.data || []).map(row => [String(row.review_id), row]));
  const importedReviews = (importedResult.data || []).map(row => {
    const derivedLevel = importedLevelsById.get(String(row.id))?.perceived_level;
    return {
      ...row,
      // Keep imported source text, but use the view's one-decimal value for display/filter data.
      level: derivedLevel ?? row.level ?? null,
      perceived_level: derivedLevel ?? row.level ?? null,
      workload: row.workload,
      created_at: row.imported_at,
      source: row.source || "external"
    };
  });
  allReviews = [...userReviews, ...importedReviews].sort((a,b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
  if ($("reviewCategoryFilter")) populateCategories();
  clampRanges(); renderFeed();
  $("reviewsStatus").textContent = "";
}

bindLanguagePreferences();
bindProfile();
$("reviewSearchForm").addEventListener("submit", event => { event.preventDefault(); currentReviewPage = 1; renderFeed(); });
$("reviewSearchInput").addEventListener("input", () => { currentReviewPage = 1; renderFeed(); });
$("reviewSort")?.addEventListener("change", () => { currentSort = $("reviewSort").value; currentReviewPage = 1; renderFeed(); });
$("reviewCategoryFilter")?.addEventListener("change", () => { currentReviewPage = 1; renderFeed(); });
for (const id of ["workloadMin","workloadMax","easinessMin","easinessMax"]) {
  const control = $(id);
  control.addEventListener("pointerdown", () => { control.style.zIndex = "6"; });
  control.addEventListener("blur", () => { control.style.zIndex = ""; });
  control.addEventListener("input", () => { currentReviewPage = 1; clampRanges(); renderFeed(); });
}
document.querySelectorAll("#levelChipFilter button").forEach(button => button.addEventListener("click", () => {
  const n = Number(button.dataset.level);
  if (n < levelMin || (levelMin === 1 && levelMax === 8)) { levelMin = n; levelMax = n; }
  else if (n < levelMax && n >= levelMin) { if (n - levelMin < levelMax - n) levelMin = n; else levelMax = n; }
  else if (n > levelMax) levelMax = n;
  else if (n < levelMin) levelMin = n;
  if (levelMin > levelMax) [levelMin,levelMax] = [levelMax,levelMin];
  currentReviewPage = 1; clampRanges(); renderFeed();
}));
$("resetReviewFilters").addEventListener("click", () => {
  currentReviewPage = 1; levelMin = 1; levelMax = 8; $("workloadMin").value = 1; $("workloadMax").value = 10; $("easinessMin").value = 1; $("easinessMax").value = 10; if ($("reviewCategoryFilter")) $("reviewCategoryFilter").value = ""; $("reviewSearchInput").value = ""; clampRanges(); renderFeed();
});
init().catch(error => { console.error("Review page initialization failed:", error); const status = $("reviewsStatus"); if (status) status.textContent = tr("loadError"); const count = $("reviewCount"); if (count) count.textContent = ""; });

const translationCache = new Map();

async function translateText(text, targetLang) {
  if (!text || !text.trim()) return text;
  
  const apiTarget = targetLang === "zh-TW" ? "zh-CN" : (targetLang === "zh" ? "zh-CN" : "en");
  const cacheKey = `${apiTarget}:${text}`;
  
  if (translationCache.has(cacheKey)) {
    const res = translationCache.get(cacheKey);
    return targetLang === "zh-TW" ? toTraditional(res) : res;
  }

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${apiTarget}&dt=t&q=${encodeURIComponent(text)}`;
    const response = await fetch(url);
    const data = await response.json();
    
    const translated = data[0].map(item => item[0]).join("");
    translationCache.set(cacheKey, translated);
    if (data?.[2]) detectedSourceLanguageCache.set(text, data[2]);
    
    return targetLang === "zh-TW" ? toTraditional(translated) : translated;
  } catch (err) {
    console.warn("Translation failed, fallback to original:", err);
    return text;
  }
}