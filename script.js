// Supabase configuration. The publishable/anon key is intended for browser use.
// NEVER put a service_role or secret key in this file.
const SUPABASE_URL = "https://uogckssolwkmvtyqslqm.supabase.co";
const SUPABASE_KEY = "sb_publishable_gLmUH3fZ9eWOO_TRflgnQw_ZGdfmknQ";

// Confirm the exact student email domain(s) with Waseda before deployment.
// This is a user-interface check; database policies below also restrict review writes.
const ALLOWED_EMAIL_DOMAINS = ["waseda.jp"];

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});
const $ = (id) => document.getElementById(id);

const translations = {
  en: {
    languagePreferencesButton:"Language Preferences", languagePreferencesTitle:"Language Preferences", interfaceLanguage:"Interface Language", interfaceLanguageHelp:"Controls menus, buttons, and other website text.", courseInformationLanguage:"Course Information", courseInformationLanguageHelp:"Controls course names and instructor names only.", unnamedCourse:"Unnamed course", unknownInstructor:"Unknown", brand:"CJL Compass", documentTitle:"Course Reviews | CJL Compass", heroTagline:"Find your course. Find your way.", loginButton:"Login", heroEyebrow:"CJL course review guide", heroDescription:"A community-built guide to Waseda CJL courses. Explore student reviews, compare workload, grading leniency and course difficulty, and share your own experience.", courseList:"Course List", courseListHelp:"Select a course to view details and write a review", courseListBadge:"Courses & Reviews", subtitle:"Course feedback platform", search:"Search courses or instructors...", browseReviews:"Browse reviews",
    filterTitle:"Filter courses", resetFilters:"Reset filters",
    allCategories:"All categories", catGrammar:"Grammar", catWrittenExpression:"Written Expression", catReadingComprehension:"Reading Comprehension", catListeningComprehension:"Listening Comprehension", catSocietyCulture:"Society and Culture", catOralExpression:"Oral Expression", catVocabulary:"Vocabulary", catBusinessJapanese:"Business Japanese", catAcademicJapanese:"Academic Japanese", catZeroBeginners:"Japanese for 'Zero' Beginners", catKanji:"Skill-based Japanese(Kanji)", catConversation:"Skill-based Japanese(Conversation)", catNihongo:"Nihongo", catComprehensiveJapanese:"Comprehensive Japanese",
    instructor:"Instructor", noResults:"No matching courses found.", noReviews:"No reviews yet", firstReview:"No reviews yet. Be the first to review this course.",
    reviews:"Reviews", back:"← Back to courses", addReview:"Add a review", reviewEditorTitle:"Write a course review", backToCourseDetails:"← Back to course details", workload:"Workload", easiness:"Grading leniency", easinessDefinition:"How leniently the instructor grades", perceivedDifficulty:"Perceived Level", perceivedLevel:"Perceived Level", syllabusLevel:"Official Level", level:"Perceived Level", anonymousLabel:"Publish anonymously", anonymousHelp:"Your email and account identity will not be shown with this review.", anonymousName:"Anonymous", levelHint:"Choose based on your experience · 1–8", workloadMin:"Very heavy", workloadMax:"Very light", easinessMin:"Very strict", easinessMax:"Very lenient", shareExperience:"Share your experience", shareExperienceHelp:"Specific details are more helpful to other students", anonymousDefault:"Enabled by default", profile:"Profile", nickname:"Nickname", nicknamePlaceholder:"Enter a nickname", saveNickname:"Save nickname", nicknameHelp:"This name appears on reviews that are not anonymous.", myReviews:"My reviews", editReview:"Edit review", deleteReview:"Delete review", deleteReviewConfirm:"Delete this review? This cannot be undone.", deleteReviewError:"Could not delete review. Check permissions.", noMyReviews:"You have not written any reviews yet.", saveChanges:"Save changes", editMode:"Editing your review", nicknameSaved:"Nickname saved.", nicknameError:"Could not save nickname. Check database permissions.", reviewUpdated:"Review updated.", reviewUpdateError:"Could not update review. Check database permissions.",
    workloadScale:"1 = heavy · 10 = light", easinessScale:"1 = strict · 10 = lenient", difficultyScale:"1 = very easy · 8 = very difficult", comment:"Comment",
    commentPlaceholder:"Share your experience (optional)", veryLight:"1 — Very light", light:"2 — Light", moderate:"3 — Moderate", heavy:"4 — Heavy", veryHeavy:"5 — Very heavy",
    veryDifficult:"1 — Very difficult", difficult:"2 — Difficult", easy:"4 — Easy", veryEasy:"5 — Very easy", veryLow:"1 — Very low", low:"2 — Low", average:"3 — Average", high:"4 — High", veryHigh:"5 — Very high",
    submit:"Submit review", noRatings:"No reviews yet", ratingSummary:"Perceived Level", reviewSingular:"review", reviewPlural:"reviews",
    loadError:"Could not load courses. Please check the connection and permissions.", invalidRating:"Workload and easiness must be 1–10; perceived difficulty must be 1–8.",
    loginTitle:"Student login", loginDescription:"Enter your Waseda email and click the sign-in link sent to your inbox.", emailLabel:"Waseda email", sendCode:"Send sign-in link",
    codeLabel:"Email verification code", verifyCode:"Verify and log in", changeEmail:"Use another email", signedInAs:"Signed in as", signOut:"Sign out",
    emailDomainError:"Use an approved Waseda email address.", codeSent:"A code was sent if the address is eligible. Check your inbox and spam folder.",
    loginRequired:"Sign in with your Waseda email to submit a review.", alreadyReviewed:"You have already reviewed this course with this account.",
    reviewLoadError:"Could not load reviews. Check the Supabase table and RLS policies.", reviewSaveError:"Could not save review. Check the database setup and try again.",
    reviewSaved:"Your review has been submitted.", oneReviewRule:"Each signed-in account can submit one review per course.",
    sendCodeError:"Could not send the code. Check the email settings and try again.", verifyCodeError:"That code is invalid or expired. Request a new code.",
    signedOut:"You have signed out.", signOutError:"Could not sign out. Please try again.", otpPrompt:"Enter the code from your email.",
    duplicateReview:"This account already has a review for this course.", reviewDate:"Submitted", externalReview:"Imported review", loginLinkSent:"If the address is eligible, a sign-in link has been sent. Open the email and click the link.", like:"Like", liked:"Liked", loginToLike:"Sign in to like reviews.", likeError:"Could not update like. Please try again.", genericError:"Something went wrong. Please try again.",
  },
  zh: {
    languagePreferencesButton:"语言偏好设置", languagePreferencesTitle:"语言偏好设置", interfaceLanguage:"界面语言", interfaceLanguageHelp:"控制网站菜单、按钮及其他界面文字。", courseInformationLanguage:"课程信息语言", courseInformationLanguageHelp:"仅控制课程名称和教员姓名的显示语言。", unnamedCourse:"未命名课程", unknownInstructor:"未知", brand:"CJL Compass", documentTitle:"课程评价指南 | CJL Compass", heroTagline:"找到适合你的课程，找到自己的方向。", loginButton:"登录", heroEyebrow:"CJL院系课程评价指南", heroDescription:"面向早稻田大学CJL课程的学生评价指南。浏览真实课程评价，比较课程工作量、给分宽松度与体感难度，也可以分享自己的修课体验。", courseList:"课程列表", courseListHelp:"选择课程查看详情并撰写评价", courseListBadge:"课程与评价", subtitle:"课程反馈平台", search:"搜索课程名称或教员姓名……", browseReviews:"浏览评价",
    filterTitle:"筛选条件", resetFilters:"重置筛选",
    allCategories:"所有类别", catGrammar:"语法", catWrittenExpression:"书面表达", catReadingComprehension:"阅读理解", catListeningComprehension:"听力理解", catSocietyCulture:"社会与文化", catOralExpression:"口语表达", catVocabulary:"词汇", catBusinessJapanese:"商务日语", catAcademicJapanese:"学术日语", catZeroBeginners:"日语零基础入门", catKanji:"专项日语（汉字）", catConversation:"专项日语（会话）", catNihongo:"日本语（Nihongo）", catComprehensiveJapanese:"综合日语",
    instructor:"教员", noResults:"没有找到符合条件的课程。", noReviews:"暂无评价", firstReview:"暂无评价，成为第一个评价这门课程的人吧。",
    reviews:"课程评价", back:"← 返回课程列表", addReview:"添加课程评价", reviewEditorTitle:"撰写课程评价", backToCourseDetails:"← 返回课程详情", workload:"工作量", easiness:"给分宽松度", easinessDefinition:"教员给分松不松", perceivedDifficulty:"学生感知难度", perceivedLevel:"学生感知难度", syllabusLevel:"官方课程等级", level:"学生感知难度", anonymousLabel:"以匿名方式公开", anonymousHelp:"公开评价时不显示你的邮箱或账号身份。", anonymousName:"匿名用户", levelHint:"根据你的体感选择 1–8", workloadMin:"非常繁重", workloadMax:"非常轻", easinessMin:"非常严格", easinessMax:"非常宽松", shareExperience:"分享课程心得", shareExperienceHelp:"内容越具体，对其他同学越有帮助", anonymousDefault:"默认开启", profile:"个人主页", nickname:"昵称", nicknamePlaceholder:"请输入昵称", saveNickname:"保存昵称", nicknameHelp:"该昵称会显示在你未匿名公开的评价中。", myReviews:"我写过的评价", editReview:"编辑评价", deleteReview:"删除评价", deleteReviewConfirm:"确定删除这条评价吗？此操作无法撤销。", deleteReviewError:"删除失败，请检查数据库权限。", noMyReviews:"你还没有写过评价。", saveChanges:"保存修改", editMode:"正在编辑你的评价", nicknameSaved:"昵称已保存。", nicknameError:"昵称保存失败，请检查数据库权限。", reviewUpdated:"评价已更新。", reviewUpdateError:"评价更新失败，请检查数据库权限。",
    workloadScale:"1 = 很重 · 10 = 很轻", easinessScale:"1 = 很严格 · 10 = 很宽松", difficultyScale:"1 = 简单 · 8 = 困难", comment:"评论",
    commentPlaceholder:"分享你的课程体验（选填）", veryLight:"1 — 非常轻松", light:"2 — 轻松", moderate:"3 — 适中", heavy:"4 — 较重", veryHeavy:"5 — 非常重",
    veryDifficult:"1 — 非常困难", difficult:"2 — 困难", easy:"4 — 容易", veryEasy:"5 — 非常容易", veryLow:"1 — 非常低", low:"2 — 低", average:"3 — 一般", high:"4 — 高", veryHigh:"5 — 非常高",
    submit:"提交评价", noRatings:"暂无评价", ratingSummary:"学生感知难度", reviewSingular:"条评价", reviewPlural:"条评价",
    loadError:"课程加载失败，请检查网络连接和读取权限。", invalidRating:"工作量和容易程度必须为 1–10，体感难度必须为 1–8。",
    loginTitle:"学生登录", loginDescription:"输入早稻田邮箱，点击邮件中的登录链接即可登录。", emailLabel:"早稻田邮箱", sendCode:"发送登录链接",
    codeLabel:"邮箱验证码", verifyCode:"验证并登录", changeEmail:"更换邮箱", signedInAs:"当前登录账号：", signOut:"退出登录",
    emailDomainError:"请输入获准使用的早稻田邮箱地址。", codeSent:"如果该邮箱符合要求，验证码已发送。请检查收件箱和垃圾邮件。",
    loginRequired:"请使用早稻田邮箱登录后再提交评价。", alreadyReviewed:"你已使用当前账号评价过这门课程。",
    reviewLoadError:"评价加载失败，请检查 Supabase 数据表和 RLS 策略。", reviewSaveError:"评价保存失败，请检查数据库配置后重试。",
    reviewSaved:"评价已提交。", oneReviewRule:"每个登录账号对每门课程只能提交一条评价。",
    sendCodeError:"验证码发送失败，请检查邮箱设置后重试。", verifyCodeError:"验证码无效或已过期，请重新获取验证码。",
    signedOut:"已退出登录。", signOutError:"退出登录失败，请重试。", otpPrompt:"请输入邮件中的验证码。",
    duplicateReview:"当前账号已经评价过这门课程。", reviewDate:"提交时间", externalReview:"导入评价", loginLinkSent:"如果邮箱符合要求，登录链接已发送。请打开邮件并点击链接。", like:"点赞", liked:"已点赞", loginToLike:"请先登录后再点赞。", likeError:"点赞失败，请重试。", genericError:"发生错误，请重试。",
  }
};

const simplifiedToTraditional = {
  "课程评价指南真实学生浏览比较工作量给分宽松度体感难度分享体验筛选条件所有类别语法书面表达阅读理解听力理解社会与文化口语表达词汇商务学术零基础专项综合日语教员未知未命名课程列表选择查看撰写课程反馈平台搜索名称课程详情评论添加撰写返回个人主页昵称请输入保存该显示匿名公开默认开启轻松较重非常超严苛容易困难非常低高一般提交登录邮箱发送验证更换退出当前账号已验证码无效过期重新获取失败检查连接权限数据表策略账号每个只能课程一条点赞已点赞发布删除编辑确定此操作无法撤销更新失败成功无法找到符合条件调整范围时间排序热度课程类别浏览评价加载发布于匿名用户仅浏览控制菜单按钮其他网站文字仅控制课程名称姓名界面语言偏好设置工作学习评论你学到了作业考试如何评分教学风格选填具体细节内容越具体其他同学帮助更有显示邮箱身份中英文课程信息日本语超少超多非常轻松轻松适中较重非常重非常困难困难容易非常容易非常低低平均高非常高" : ""
};
const tradMap = {
  "课程":"課程","评价":"評價","指南":"指南","真实":"真實","学生":"學生","浏览":"瀏覽","比较":"比較","工作量":"工作量","给":"給","宽松":"寬鬆","度":"度","体感":"體感","难度":"難度","分享":"分享","体验":"體驗","筛":"篩","选":"選","条件":"條件","所有":"所有","类别":"類別","语法":"語法","书面":"書面","表达":"表達","阅读":"閱讀","理解":"理解","听力":"聽力","社会":"社會","与":"與","文化":"文化","口语":"口語","词汇":"詞彙","商务":"商務","学术":"學術","零基础":"零基礎","专项":"專項","综合":"綜合","日语":"日語","教员":"教員","未知":"未知","未命名":"未命名","列表":"列表","选择":"選擇","查看":"查看","撰写":"撰寫","反馈":"回饋","平台":"平台","搜索":"搜尋","名称":"名稱","详情":"詳情","评论":"評論","添加":"添加","返回":"返回","个人主页":"個人主頁","昵称":"暱稱","请输入":"請輸入","保存":"保存","该":"該","显示":"顯示","匿名":"匿名","公开":"公開","默认":"預設","开启":"開啟","轻松":"輕鬆","较重":"較重","非常":"非常","严苛":"嚴苛","容易":"容易","困难":"困難","低":"低","高":"高","一般":"一般","提交":"提交","登录":"登入","邮箱":"郵箱","发送":"發送","验证":"驗證","更换":"更換","退出":"退出","当前":"當前","账号":"帳號","已":"已","无效":"無效","过期":"過期","重新":"重新","获取":"取得","失败":"失敗","检查":"檢查","连接":"連線","权限":"權限","数据":"資料","表":"表","策略":"策略","每个":"每個","只能":"只能","一条":"一條","点赞":"按讚","发布":"發布","删除":"刪除","编辑":"編輯","确定":"確定","此":"此","操作":"操作","撤销":"撤銷","更新":"更新","成功":"成功","无法":"無法","找到":"找到","符合":"符合","调整":"調整","范围":"範圍","时间":"時間","排序":"排序","热度":"熱度","课程类别":"課程類別","评价加载":"評價載入","发布于":"發布於","用户":"使用者","仅浏览":"僅瀏覽","控制":"控制","菜单":"選單","按钮":"按鈕","其他":"其他","网站":"網站","文字":"文字","课程名称":"課程名稱","姓名":"姓名","界面":"介面","语言":"語言","偏好":"偏好","设置":"設定","工作":"工作","学习":"學習","你学到了":"你學到了","作业":"作業","考试":"考試","如何":"如何","评分":"評分","教学":"教學","风格":"風格","选填":"選填","具体":"具體","细节":"細節","内容":"內容","越":"越","帮助":"幫助","邮箱身份":"郵箱身分","中英文":"中英文","日本语":"日本語","超少":"超少","超多":"超多","非常轻松":"非常輕鬆","适中":"適中","非常困难":"非常困難","非常容易":"非常容易","平均":"平均"
};
Object.assign(tradMap, {"个人主页":"個人主頁","昵称":"暱稱","请输入":"請輸入","退出登录":"登出","登录":"登入","课程信息":"課程資訊","课程类别":"課程類別","教员":"教師","教学":"教學","真实":"真實","更适合":"更適合","帮助":"幫助","筛选条件":"篩選條件","重置筛选":"重設篩選","符合条件":"符合條件","评价加载":"評價載入","数据库":"資料庫","权限":"權限","策略":"政策","邮箱":"電子郵件","账户":"帳戶","身份":"身分","撤销":"復原","保存修改":"儲存修改","课程心得":"課程心得","课程评价":"課程評價","学生":"學生","匿名用户":"匿名使用者","分享体验":"分享體驗","教学风格":"教學風格","评分宽松程度":"評分寬鬆程度","教师评分":"教師評分","热门程度":"熱門程度","时间排序":"時間排序","语言偏好设置":"語言偏好設定","界面语言":"介面語言","课程名称":"課程名稱","搜索":"搜尋","发布":"發布","点赞":"按讚","宽松":"寬鬆","设置":"設定","菜单":"選單","按钮":"按鈕","其他":"其他","网站":"網站","文字":"文字","显示":"顯示","默认":"預設","启用":"啟用","作业":"作業","考试":"考試","评分":"評分","具体":"具體","细节":"細節","内容":"內容","账号":"帳號","导入":"匯入","课程信息语言":"課程資訊語言","教师姓名":"教師姓名","支持":"支援","模糊搜索":"模糊搜尋","没有":"沒有","尝试":"嘗試","调整":"調整","范围":"範圍","仅浏览":"僅瀏覽","发布于":"發布於","编辑":"編輯","删除":"刪除","确定":"確定","操作":"操作","无法":"無法","找到":"找到","排序":"排序","评估":"評估"});
const simpToTradConverter = window.OpenCc
  ? window.OpenCc.Converter({ from: "cn", to: "tw" })
  : null;
function toTraditional(text) { if (!text) return "";
  const str = String(text);
  if (simpToTradConverter) {
    return simpToTradConverter(str);
  }
  let out = str;
  for (const [a, b] of Object.entries(tradMap)) {
    out = out.split(a).join(b);
  }
  return out; }
translations["zh-TW"] = Object.fromEntries(Object.entries(translations.zh).map(([k,v]) => [k, typeof v === "string" ? toTraditional(v) : v]));
translations["zh-TW"].reviewSingular = "條評價"; translations["zh-TW"].reviewPlural = "條評價";
Object.assign(translations["zh-TW"], {
  heroEyebrow:"早稻田大學CJL課程評價指南", ratingSummary:"學生感知難度", courseList:"課程列表", courseListHelp:"選擇課程查看詳情並撰寫評價", courseListBadge:"課程與評價", noReviews:"暫無評價", firstReview:"暫無評價，成為第一個評價這門課程的人吧。", noRatings:"暫無評價", loadError:"課程載入失敗，請檢查網路連線和讀取權限。", invalidRating:"工作量和容易程度必須為 1–10，體感難度必須為 1–8。", sendCodeError:"驗證碼發送失敗，請檢查電子郵件設定後重試。", verifyCodeError:"驗證碼無效或已過期，請重新取得驗證碼。", otpPrompt:"請輸入郵件中的驗證碼。", duplicateReview:"目前帳戶已經評價過這門課程。", loginLinkSent:"如果電子郵件符合要求，登入連結已寄出。請開啟郵件並點擊連結。", likeError:"按讚失敗，請重試。",
  languagePreferencesButton:"語言偏好設定", languagePreferencesTitle:"語言偏好設定", interfaceLanguage:"介面語言", interfaceLanguageHelp:"控制網站選單、按鈕及其他介面文字。", courseInformationLanguage:"課程資訊語言", courseInformationLanguageHelp:"僅控制課程名稱和教師姓名的顯示語言。", documentTitle:"課程評價指南 | CJL Compass", heroTagline:"找到適合你的課程，找到自己的方向。", profile:"個人主頁", nickname:"暱稱", nicknamePlaceholder:"請輸入暱稱", saveNickname:"儲存暱稱", nicknameHelp:"此暱稱會顯示在你未匿名發布的評價中。", myReviews:"我的評價", editReview:"編輯評價", deleteReview:"刪除評價", deleteReviewConfirm:"確定刪除這條評價嗎？此操作無法復原。", deleteReviewError:"刪除失敗，請檢查資料庫權限。", noMyReviews:"你還沒有撰寫任何評價。", saveChanges:"儲存修改", editMode:"正在編輯你的評價", nicknameSaved:"暱稱已儲存。", nicknameError:"暱稱儲存失敗，請檢查資料庫權限。", reviewUpdated:"評價已更新。", reviewUpdateError:"評價更新失敗，請檢查資料庫權限。", workload:"工作量", easiness:"給分寬鬆度", easinessDefinition:"教師給分寬鬆程度", perceivedDifficulty:"學生感知難度", perceivedLevel:"學生感知難度", syllabusLevel:"官方課程級別", level:"學生感知難度", anonymousLabel:"以匿名方式公開", anonymousHelp:"公開評價時不會顯示你的電子郵件或帳戶身分。", anonymousName:"匿名使用者", levelHint:"根據你的體驗選擇 1–8", workloadMin:"非常繁重", workloadMax:"非常輕", easinessMin:"非常嚴格", easinessMax:"非常寬鬆", shareExperience:"分享課程心得", shareExperienceHelp:"內容越具體，對其他同學越有幫助", anonymousDefault:"預設啟用", comment:"評論", commentPlaceholder:"分享你的課程體驗（選填）", workloadScale:"1 = 很重 · 10 = 很輕", easinessScale:"1 = 很嚴格 · 10 = 很寬鬆", difficultyScale:"1 = 簡單 · 8 = 困難", resetFilters:"重設篩選", allCategories:"所有類別", instructor:"教師", noResults:"沒有找到符合條件的課程。", firstReview:"尚無評價，成為第一個評價這門課程的人吧。", reviews:"課程評價", back:"← 返回課程列表", addReview:"新增課程評價", reviewEditorTitle:"撰寫課程評價", backToCourseDetails:"← 返回課程詳情", submit:"提交評價", loginRequired:"請使用早稻田電子郵件登入後再提交評價。", alreadyReviewed:"你已使用目前帳戶評價過這門課程。", signOut:"登出", signedInAs:"目前登入帳戶：", search:"搜尋課程名稱或教師姓名…", heroDescription:"面向早稻田大學CJL課程的學生評價指南。瀏覽真實課程評價，比較課程工作量、給分寬鬆度與體感難度，也可以分享自己的修課體驗。", courseList:"課程列表", courseListHelp:"選擇課程查看詳情並撰寫評價", courseListBadge:"課程與評價", subtitle:"課程回饋平台", filterTitle:"篩選條件", resetFilters:"重設篩選", catGrammar:"語法", catWrittenExpression:"書面表達", catReadingComprehension:"閱讀理解", catListeningComprehension:"聽力理解", catSocietyCulture:"社會與文化", catOralExpression:"口語表達", catVocabulary:"詞彙", catBusinessJapanese:"商務日語", catAcademicJapanese:"學術日語", catZeroBeginners:"日語零基礎入門", catKanji:"專項日語（漢字）", catConversation:"專項日語（會話）", catNihongo:"日本語（Nihongo）", catComprehensiveJapanese:"綜合日語", loginButton:"登入", loginTitle:"學生登入", loginDescription:"輸入早稻田電子郵件，點擊郵件中的登入連結即可登入。", emailLabel:"早稻田電子郵件", sendCode:"發送登入連結", codeLabel:"電子郵件驗證碼", verifyCode:"驗證並登入", changeEmail:"更換電子郵件", emailDomainError:"請輸入允許使用的早稻田電子郵件地址。", codeSent:"如果此電子郵件符合要求，驗證碼已寄出。請檢查收件匣和垃圾郵件。", loginToLike:"請先登入後再按讚。", reviewLoadError:"評價載入失敗，請檢查 Supabase 資料表和 RLS 政策。", reviewSaveError:"評價儲存失敗，請檢查資料庫設定後重試。", reviewSaved:"評價已提交。", oneReviewRule:"每個登入帳戶對每門課只能提交一條評價。", signOutError:"登出失敗，請重試。", signedOut:"已登出。", genericError:"發生錯誤，請重試。", footerNote:"課程資訊僅供選課參考，請結合個人情況判斷。"
});
translations["zh-TW"].workloadMin = "非常繁重"; translations["zh-TW"].workloadMax = "非常輕"; translations["zh-TW"].workloadScale = "1 = 很重 · 10 = 很輕";
const ariaTranslations = {
  en:{close:"Close",closeLogin:"Close login",courseFilters:"Course filters",levelRange:"Official level range",levelRating:"Perceived level rating",minimumWorkload:"Minimum workload",maximumWorkload:"Maximum workload",minimumEasiness:"Minimum easiness",maximumEasiness:"Maximum easiness",filterByCategory:"Filter by category",searchCourses:"Search courses or instructors"},
  zh:{close:"关闭",closeLogin:"关闭登录窗口",courseFilters:"课程筛选",levelRange:"官方课程等级范围",levelRating:"学生感知难度评分",minimumWorkload:"最低工作量",maximumWorkload:"最高工作量",minimumEasiness:"最低给分宽松度",maximumEasiness:"最高给分宽松度",filterByCategory:"按类别筛选",searchCourses:"搜索课程或教员"},
  "zh-TW":{close:"關閉",closeLogin:"關閉登入視窗",courseFilters:"課程篩選",levelRange:"官方課程級別範圍",levelRating:"學生感知難度評分",minimumWorkload:"最低工作量",maximumWorkload:"最高工作量",minimumEasiness:"最低給分寬鬆度",maximumEasiness:"最高給分寬鬆度",filterByCategory:"按類別篩選",searchCourses:"搜尋課程或教師"}
};
let currentLanguage = localStorage.getItem("interface-language") || localStorage.getItem("course-review-language") || "en";
let courseInformationLanguage = localStorage.getItem("course-information-language") || "en";
let courses = [];
let reviews = [];
let currentCourse = null;
let currentUser = null;
let pendingEmail = "";
let editingReviewId = null;
let reviewLikeCounts = new Map();
let likedReviewKeys = new Set();
const reviewLikeKey = (review) => `${review.source ? "imported" : "user"}:${String(review.id)}`;
const t = (key) => translations[currentLanguage][key] || key;

function applyLanguage() {
  document.documentElement.lang = currentLanguage === "zh-TW" ? "zh-TW" : (currentLanguage === "zh" ? "zh-CN" : "en");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[currentLanguage][key]) element.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => { element.setAttribute("aria-label", ariaTranslations[currentLanguage][element.dataset.i18nAriaLabel] || t(element.dataset.i18nAriaLabel)); });
  const preferencesButton = $("languagePreferencesButton");
  if (preferencesButton) preferencesButton.textContent = t("languagePreferencesButton");
  syncLanguagePreferenceControls();
  renderCourses();
  if (currentCourse) renderCourseDetails();
  updateAuthUI();
}

function syncLanguagePreferenceControls() {
  const interfaceSelect = $("interfaceLanguageSelect");
  const courseSelect = $("courseInformationLanguageSelect");
  if (interfaceSelect) interfaceSelect.value = currentLanguage;
  if (courseSelect) courseSelect.value = courseInformationLanguage;
}
function openLanguagePreferences() {
  const modal = $("languagePreferencesModal");
  if (!modal) return;
  syncLanguagePreferenceControls();
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("language-preferences-open");
}
function closeLanguagePreferences() {
  const modal = $("languagePreferencesModal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("language-preferences-open");
}
function courseField(course, englishField, japaneseField, fallback) {
  const preferred = courseInformationLanguage === "ja" ? course?.[japaneseField] : course?.[englishField];
  const alternate = courseInformationLanguage === "ja" ? course?.[englishField] : course?.[japaneseField];
  return { main: String(preferred || alternate || fallback || ""), secondary: preferred && alternate ? String(alternate) : "" };
}
function courseNameFields(course) { return courseField(course, "Course Name", "Japanese course name", t("unnamedCourse")); }
function instructorFields(course) { return courseField(course, "Instructor", "Japanese instructor", t("unknownInstructor")); }
function bindLanguagePreferences() {
  $("languagePreferencesButton")?.addEventListener("click", openLanguagePreferences);
  $("closeLanguagePreferences")?.addEventListener("click", closeLanguagePreferences);
  $("languagePreferencesModal")?.addEventListener("click", (event) => { if (event.target === $("languagePreferencesModal")) closeLanguagePreferences(); });
  $("interfaceLanguageSelect")?.addEventListener("change", (event) => {
    currentLanguage = event.target.value;
    localStorage.setItem("interface-language", currentLanguage);
    localStorage.setItem("course-review-language", currentLanguage);
    applyLanguage();
  });
  $("courseInformationLanguageSelect")?.addEventListener("change", (event) => {
    courseInformationLanguage = event.target.value;
    localStorage.setItem("course-information-language", courseInformationLanguage);
    renderCourses();
    if (currentCourse) renderCourseDetails();
  });
}

function courseKey(course) {
  // Keep the course ID as text to match the SQL table's course_id column.
  return String(course["Course ID"] ?? course["Course Name"] ?? "");
}
function getCourseCategory(course) {
  return String(course["Category"] ?? course["Course Category"] ?? course["Course Type"] ?? course["カテゴリー"] ?? "").trim();
}
function normalizeCategory(value) {
  return String(value ?? "").trim().toLowerCase().replace(/\s+/g, "");
}
function average(items, field) {
  const valid = items.filter((item) => item[field] !== null && item[field] !== undefined && item[field] !== "" && Number.isFinite(Number(item[field])));
  if (!valid.length) return null;
  return (valid.reduce((sum, item) => sum + Number(item[field]), 0) / valid.length).toFixed(1);
}
function getSyllabusLevelRange(course) {
  if (!course) return null;
  const minValue = course.syllabus_level_min;
  const maxValue = course.syllabus_level_max;
  if (minValue !== null && minValue !== undefined && minValue !== "" && maxValue !== null && maxValue !== undefined && maxValue !== "") {
    const min = Number(minValue), max = Number(maxValue);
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
  const range = getSyllabusLevelRange(course);
  if (!range) return "—";
  return range.min === range.max ? String(range.min) : `${range.min}–${range.max}`;
}
function normalizeCourseName(value) {
  return String(value ?? "").trim().toLowerCase().replace(/\s+/g, " ");
}
function getCourseReviews(course) {
  const key = courseKey(course);
  const courseNames = new Set([
    course["Course Name"], course["English Title"], course["English Course Name"]
  ].map(normalizeCourseName).filter(Boolean));
  return reviews.filter((review) => {
    if (review.source === "external" || review.source) {
      const importedName = normalizeCourseName(review.course_name);
      return String(review.course_id ?? "") === key || (importedName && courseNames.has(importedName));
    }
    return String(review.course_id) === key;
  });
}
function myReviewForCourse(course) {
  if (!currentUser) return null;
  return getCourseReviews(course).find((review) => review.user_id === currentUser.id) || null;
}

async function loadCourses() {
  const { data, error } = await supabaseClient.from("CJL Courses").select("*");
  if (error) {
    console.error("Failed to load courses:", error);
    $("course-list").textContent = t("loadError");
    return;
  }
  courses = data || [];
  renderCourses();
}

async function loadReviewLikes() {
  const { data, error } = await supabaseClient.from("review_likes").select("review_id, user_id");
  if (error) { console.error("Failed to load review likes:", error); return; }
  reviewLikeCounts = new Map();
  likedReviewKeys = new Set();
  (data || []).forEach((row) => {
    const key = String(row.review_id);
    reviewLikeCounts.set(key, (reviewLikeCounts.get(key) || 0) + 1);
    if (currentUser && row.user_id === currentUser.id) likedReviewKeys.add(key);
  });
}

async function toggleCourseReviewLike(review, button) {
  if (!currentUser) { alert(t("loginToLike")); return; }
  const key = reviewLikeKey(review);
  const liked = likedReviewKeys.has(key);
  button.disabled = true;
  try {
    if (liked) {
      const { error } = await supabaseClient.from("review_likes").delete().eq("review_id", key).eq("user_id", currentUser.id);
      if (error) throw error;
      likedReviewKeys.delete(key);
      reviewLikeCounts.set(key, Math.max(0, (reviewLikeCounts.get(key) || 0) - 1));
    } else {
      const { error } = await supabaseClient.from("review_likes").insert({ review_id: key, user_id: currentUser.id });
      if (error) throw error;
      likedReviewKeys.add(key);
      reviewLikeCounts.set(key, (reviewLikeCounts.get(key) || 0) + 1);
    }
    renderCourseDetails();
  } catch (error) {
    console.error("Could not update review like:", error);
    alert(t("likeError"));
    button.disabled = false;
  }
}

async function loadReviews() {
  const [userResult, externalResult] = await Promise.all([
    supabaseClient
      .from("reviews")
      .select("id, course_id, user_id, workload, easiness, level, comment, created_at, is_anonymous, display_name, translations")
      .order("created_at", { ascending: true }),

    supabaseClient
      .from("external_reviews_with_courses")
      .select("id:review_id, course_id, course_name, instructor, category, display_name, workload, easiness, level, perceived_level, level_label, comment, created_at:imported_at, is_anonymous, source")
      .order("imported_at", { ascending: true })
  ]);

  if (userResult.error) {
    console.error("Failed to load user reviews:", userResult.error);
  }

  if (externalResult.error) {
    console.error("Failed to load external reviews:", externalResult.error);
  }

  if (userResult.error && externalResult.error) {
    console.error("Both review queries failed.");
    if (currentCourse) {
      $("reviewList").textContent = t("reviewLoadError");
    }
    return false;
  }

  const userReviews = (userResult.data || []).map(row => ({
    ...row,
    source: null
  }));

  const externalReviews = (externalResult.data || []).map(row => ({
    ...row,
    // Imported reviews use the derived one-decimal Perceived Level from the view.
    level: row.perceived_level ?? row.level,
    workload: row.workload,
    course_id: row.course_id || row.course_name || "",
    created_at: row.created_at || null,
    source: row.source || "external",
    is_anonymous: row.is_anonymous ?? true
  }));

  reviews = [...userReviews, ...externalReviews].sort(
    (a, b) => new Date(a.created_at || 0) - new Date(b.created_at || 0)
  );

  renderCourses();

  if (currentCourse) {
    renderCourseDetails();
  }

  if (currentUser) {
    renderMyReviews();
  }

  return true;
}

function getVisibleCourses() {
  const query = $("searchInput").value.trim().toLowerCase();
  const selectedCategory = $("categoryFilter").value;
  const syllabusBounds = [Number($("levelMinFilter").value), Number($("levelMaxFilter").value)];
  const bounds = {
    workload: [Number($("workloadMinFilter").value), Number($("workloadMaxFilter").value)],
    easiness: [Number($("easinessMinFilter").value), Number($("easinessMaxFilter").value)]
  };
  return courses.filter((course) => {
    const searchableFields = [course["Course Name"], course["Japanese course name"]];
    if (currentUser) searchableFields.push(course["Instructor"], course["Japanese instructor"]);
    const matchesSearch = searchableFields.some((value) => String(value ?? "").toLowerCase().includes(query));
    const matchesCategory = !selectedCategory || normalizeCategory(getCourseCategory(course)) === normalizeCategory(selectedCategory);
    if (!matchesSearch || !matchesCategory) return false;

    // Official syllabus level is a course attribute, not an average of student reviews.
    const syllabusRange = getSyllabusLevelRange(course);
    const [levelMin, levelMax] = syllabusBounds;
    const fullLevelRange = levelMin === 1 && levelMax === 8;
    if (!syllabusRange && !fullLevelRange) return false;
    if (syllabusRange && (syllabusRange.max < levelMin || syllabusRange.min > levelMax)) return false;

    const courseReviews = getCourseReviews(course);
    for (const field of ["workload", "easiness"]) {
      const [min, max] = bounds[field];
      // Keep courses with no reviews visible only while the review metric is unrestricted.
      if (!courseReviews.length) {
        if (min !== 1 || max !== 10) return false;
        continue;
      }
      const score = average(courseReviews, field);
      if (score == null) continue;
      if (Number(score) < min || Number(score) > max) return false;
    }
    return true;
  });
}
function updateFilterLabels() {
  for (const key of ["level", "workload", "easiness"]) {
    const min = $(key + "MinFilter"), max = $(key + "MaxFilter");
    if (Number(min.value) > Number(max.value)) {
      if (document.activeElement === min) max.value = min.value;
      else min.value = max.value;
    }
    $(key + "MinValue").textContent = min.value;
    $(key + "MaxValue").textContent = max.value;
  }
  document.querySelectorAll("#indexLevelChipFilter button").forEach((button) => {
    const n = Number(button.dataset.level);
    const active = n >= Number($("levelMinFilter").value) && n <= Number($("levelMaxFilter").value);
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function renderCourses() {
  const list = $("course-list");
  if (!list) return;
  list.replaceChildren();
  const visibleCourses = getVisibleCourses();
  if (!visibleCourses.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = t("noResults");
    list.appendChild(empty);
    return;
  }
  visibleCourses.sort((a, b) => {
    const aReviewCount = getCourseReviews(a).length;
    const bReviewCount = getCourseReviews(b).length;
    const aReviewed = aReviewCount > 0 ? 1 : 0;
    const bReviewed = bReviewCount > 0 ? 1 : 0;
    if (aReviewed !== bReviewed) return bReviewed - aReviewed;
    if (aReviewCount !== bReviewCount) return bReviewCount - aReviewCount;
    return String(courseNameFields(a).main || "").localeCompare(String(courseNameFields(b).main || ""));
  });
  visibleCourses.forEach((course) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "course-card";
    card.addEventListener("click", () => openCourse(course));
    const name = document.createElement("h3");
    name.textContent = courseNameFields(course).main;
    const instructor = document.createElement("p");
    instructor.className = "course-card-instructor";
    instructor.textContent = `${t("instructor")}: ${instructorFields(course).main}`;
    instructor.classList.toggle("hidden", !currentUser);
    const courseReviews = getCourseReviews(course);
    const ratings = document.createElement("div");
    ratings.className = "course-card-ratings";
    const ratingItems = [
      { field: "workload", label: t("workload"), value: average(courseReviews, "workload") ?? "—" },
      { field: "easiness", label: t("easiness"), value: average(courseReviews, "easiness") ?? "—" },
      { field: "perceivedLevel", label: t("perceivedLevel"), value: average(courseReviews, "level") ?? "—" }
    ];
    ratingItems.forEach(({ label, value }) => {
      const item = document.createElement("div");
      item.className = "course-card-rating";
      const ratingLabel = document.createElement("span");
      ratingLabel.className = "course-card-rating-label";
      ratingLabel.textContent = label;
      const ratingValue = document.createElement("strong");
      ratingValue.className = "course-card-rating-value";
      ratingValue.textContent = value;
      item.append(ratingLabel, ratingValue);
      ratings.appendChild(item);
    });
    const stats = document.createElement("p");
    stats.className = "course-card-stats";
    stats.textContent = courseReviews.length
      ? `${courseReviews.length} ${courseReviews.length === 1 ? t("reviewSingular") : t("reviewPlural")}`
      : t("noReviews");
    card.append(name, instructor, ratings, stats);
    list.appendChild(card);
  });
}
function openCourse(course) {
  currentCourse = course;
  showCourseOverview();
  renderCourseDetails();
  $("courseDetails").classList.remove("hidden");
  document.body.classList.add("modal-open");
  $("backButton").focus();
}
function showCourseOverview() {
  $("courseOverviewPanel").classList.remove("hidden");
  $("reviewEditorPanel").classList.add("hidden");
  editingReviewId = null;
}
function showReviewEditor(review = null) {
  if (!currentCourse) return;
  $("courseOverviewPanel").classList.add("hidden");
  $("reviewEditorPanel").classList.remove("hidden");
  $("reviewAccessMessage").classList.add("hidden");
  $("reviewForm").reset();
  editingReviewId = review ? review.id : null;
  if (review) {
    $("workloadInput").value = String(review.workload); $("easinessInput").value = String(review.easiness); $("perceivedDifficultyInput").value = String(review.level);
    $("workloadSlider").value = String(review.workload); $("workloadValue").textContent = String(review.workload);
    $("easinessSlider").value = String(review.easiness); $("easinessValue").textContent = String(review.easiness);
    document.querySelectorAll(".level-button").forEach((button) => { const active = button.dataset.level === String(review.level); button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active)); });
    $("commentInput").value = review.comment || ""; $("anonymousInput").checked = Boolean(review.is_anonymous);
  }
  $("submitReviewButton").textContent = t(review ? "saveChanges" : "submit");
  $("submitReviewButton").disabled = false;
  $("commentInput").focus();
}
function closeCourse() {
  $("courseDetails").classList.add("hidden");
  document.body.classList.remove("modal-open");
  currentCourse = null;
  editingReviewId = null;
}
function renderCourseDetails() {
  if (!currentCourse) return;
  const nameFields = courseNameFields(currentCourse);
  const instructorNameFields = instructorFields(currentCourse);
  $("detailCourseName").textContent = nameFields.main;
  $("detailCourseNameSecondary").textContent = nameFields.secondary;
  $("detailCourseNameSecondary").classList.toggle("hidden", !nameFields.secondary);
  const instructorLine = $("detailInstructor");
  instructorLine.replaceChildren();
  instructorLine.classList.toggle("hidden", !currentUser);
  if (currentUser) {
    const instructorLabel = document.createElement("span");
    instructorLabel.textContent = `${t("instructor")}: ${instructorNameFields.main}`;
    instructorLine.appendChild(instructorLabel);
    if (instructorNameFields.secondary) {
      const secondaryInstructor = document.createElement("span");
      secondaryInstructor.className = "instructor-secondary-name";
      secondaryInstructor.textContent = instructorNameFields.secondary;
      instructorLine.appendChild(secondaryInstructor);
    }
  }
  const courseReviews = getCourseReviews(currentCourse);
  $("detailWorkload").textContent = average(courseReviews, "workload") ?? "—";
  $("detailEasiness").textContent = average(courseReviews, "easiness") ?? "—";
  $("detailPerceivedDifficulty").textContent = average(courseReviews, "level") ?? "—";
  const list = $("reviewList");
  list.replaceChildren();
  if (!courseReviews.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = t("firstReview");
    list.appendChild(empty);
  } else {
    // Show the seven most recent reviews for this course, including imported reviews.
    [...courseReviews].reverse().slice(0, 7).forEach((review) => {
      const article = document.createElement("article");
      article.className = "review-item";
      const ratings = document.createElement("p");
      ratings.className = "review-ratings";
      const ratingParts = [];
      if (review.workload !== null && review.workload !== undefined && review.workload !== "") ratingParts.push(`${t("workload")}: ${review.workload}/10`);
      if (review.easiness !== null && review.easiness !== undefined && review.easiness !== "") ratingParts.push(`${t("easiness")}: ${review.easiness}/10`);
      if (review.level !== null && review.level !== undefined && review.level !== "") ratingParts.push(`${t("perceivedLevel")}: ${review.level}/8`);
      ratings.textContent = ratingParts.join(" · ");
      if (ratingParts.length) article.appendChild(ratings);
      if (review.comment) {
  const comment = document.createElement("p");
  if (review.translations && review.translations[currentLanguage]) {
    comment.textContent = review.translations[currentLanguage];
  } else {
    comment.textContent = review.comment;
    const currentLangSnapshot = currentLanguage;
    translateText(review.comment, currentLangSnapshot).then(async (translated) => {
      if (currentLanguage === currentLangSnapshot) {
        comment.textContent = translated;
      }
      review.translations = { ...(review.translations || {}), [currentLangSnapshot]: translated };
      const table = review.source ? "imported_reviews" : "reviews";
      await supabaseClient.from(table).update({ translations: review.translations }).eq("id", review.id);
    });
  }
  article.appendChild(comment);
}
      const author = document.createElement("small");
      author.className = "muted review-author";
      author.textContent = review.is_anonymous ? t("anonymousName") : (review.display_name || (review.source ? t("externalReview") : t("reviewDate")));
      article.appendChild(author);
      const date = document.createElement("small");
      date.className = "muted";
      date.textContent = review.created_at ? `${t("reviewDate")}: ${new Date(review.created_at).toLocaleString(currentLanguage === "zh-TW" ? "zh-TW" : (currentLanguage === "zh" ? "zh-CN" : "en-US"))}` : "";
      article.appendChild(date);
      const likeKey = reviewLikeKey(review);
      const likeButton = document.createElement("button");
      likeButton.type = "button";
      likeButton.className = "course-review-like-button";
      const isLiked = likedReviewKeys.has(likeKey);
      likeButton.textContent = `${isLiked ? "♥" : "♡"} ${reviewLikeCounts.get(likeKey) || 0} ${t(isLiked ? "liked" : "like")}`;
      likeButton.classList.toggle("is-liked", isLiked);
      likeButton.setAttribute("aria-pressed", String(isLiked));
      likeButton.addEventListener("click", () => toggleCourseReviewLike(review, likeButton));
      article.appendChild(likeButton);
      list.appendChild(article);
    });
  }

  const ownReview = myReviewForCourse(currentCourse);
  $("addReviewButton").classList.toggle("hidden", Boolean(ownReview));
  if (!currentUser) {
    $("reviewAccessMessage").textContent = t("loginRequired");
    $("reviewAccessMessage").classList.remove("hidden");
  } else if (ownReview && !editingReviewId) {
    $("reviewAccessMessage").textContent = t("alreadyReviewed");
    $("reviewAccessMessage").classList.remove("hidden");
  } else {
    $("reviewAccessMessage").textContent = "";
    $("reviewAccessMessage").classList.add("hidden");
  }
}
function updateAuthUI() {
  const signedIn = Boolean(currentUser);
  $("signedOutView").classList.toggle("hidden", signedIn);
  $("signedInView").classList.toggle("hidden", !signedIn);
  $("signedInEmail").textContent = currentUser?.email || "";
  $("profileButton").classList.toggle("hidden", !signedIn);
  $("loginOpenButton").classList.toggle("hidden", signedIn);
  if (signedIn) closeLoginModal();
  renderCourses();
  if (currentCourse) renderCourseDetails();
}

function isAllowedEmail(email) {
  const parts = String(email || "").trim().toLowerCase().split("@");
  if (parts.length !== 2) return false;
  const domain = parts[1];
  return ALLOWED_EMAIL_DOMAINS.some((allowed) => domain === allowed || domain.endsWith("." + allowed));
}

function openLoginModal() {
  $("loginModal").classList.remove("hidden");
  document.body.classList.add("login-modal-open");
  window.setTimeout(() => $("emailInput")?.focus(), 0);
}
function closeLoginModal() {
  $("loginModal").classList.add("hidden");
  document.body.classList.remove("login-modal-open");
}
$("loginOpenButton").addEventListener("click", openLoginModal);
$("loginCloseButton").addEventListener("click", closeLoginModal);
$("loginModal").addEventListener("click", (event) => {
  if (event.target.matches("[data-close-login]")) closeLoginModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !$("loginModal").classList.contains("hidden")) closeLoginModal();
});

$("sendCodeForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = $("emailInput").value.trim().toLowerCase();
  const message = $("authMessage");
  message.textContent = "";
  if (!isAllowedEmail(email)) {
    message.textContent = t("emailDomainError");
    return;
  }
  $("sendCodeButton").disabled = true;
  try {
    // Must be served through Live Server / a web host, not file://.
    const redirectTo = window.location.origin + window.location.pathname;
    const { error } = await supabaseClient.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
        emailRedirectTo: redirectTo
      }
    });
    if (error) throw error;
    message.textContent = t("loginLinkSent");
  } catch (error) {
    console.error("Magic Link send failed:", error);
    message.textContent = t("sendCodeError");
  } finally {
    $("sendCodeButton").disabled = false;
  }
});


$("signOutButton").addEventListener("click", async () => {
  const { error } = await supabaseClient.auth.signOut();
  if (error) {
    console.error("Sign-out failed:", error);
    $("authMessage").textContent = t("signOutError");
    return;
  }
  currentUser = null;
  closeProfile();
  $("authMessage").textContent = t("signedOut");
  updateAuthUI();
  await loadReviews();
});
$("reviewForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!currentCourse || !currentUser) {
    alert(t("loginRequired"));
    return;
  }
  if (!editingReviewId && myReviewForCourse(currentCourse)) {
    alert(t("alreadyReviewed"));
    renderCourseDetails();
    return;
  }
  const review = {
    course_id: courseKey(currentCourse),
    user_id: currentUser.id,
    workload: Number($("workloadInput").value),
    easiness: Number($("easinessInput").value),
    level: Number($("perceivedDifficultyInput").value),
    comment: $("commentInput").value.trim() || null,
    is_anonymous: $("anonymousInput").checked,
    display_name: currentUser.user_metadata?.nickname || null
  };
  if ((review.workload < 1 || review.workload > 10 || review.easiness < 1 || review.easiness > 10 || review.level < 1 || review.level > 8)) {
    alert(t("invalidRating"));
    return;
  }
  $("submitReviewButton").disabled = true;
  try {
    let result;
    if (editingReviewId) {
      result = await supabaseClient.from("reviews").update(review).eq("id", editingReviewId).eq("user_id", currentUser.id);
    } else {
      result = await supabaseClient.from("reviews").insert(review);
    }
    const { error } = result;
    if (error) {
      if (error.code === "23505") throw new Error("DUPLICATE_REVIEW");
      throw error;
    }
    const wasEditing = Boolean(editingReviewId);
    editingReviewId = null;
    $("submitReviewButton").textContent = t("submit");
    $("commentInput").value = "";
    $("anonymousInput").checked = true;
    $("reviewForm").reset();
    await loadReviews();
    if (wasEditing) { closeCourse(); renderMyReviews(); }
    else { showCourseOverview(); }
    renderCourseDetails();
    renderCourses();
    alert(wasEditing ? t("reviewUpdated") : t("reviewSaved"));
  } catch (error) {
    console.error("Review submission failed:", error);
    alert(error.message === "DUPLICATE_REVIEW" ? t("duplicateReview") : (editingReviewId ? t("reviewUpdateError") : t("reviewSaveError")));
  } finally {
    $("submitReviewButton").disabled = false;
  }
});

// Keep the visual sliders and segmented Level buttons synchronized with the form values.
function syncRatingControl(sliderId, selectId, valueId) {
  const slider = $(sliderId), select = $(selectId), value = $(valueId);
  const sync = (next) => { select.value = String(next); slider.value = String(next); value.textContent = String(next); };
  slider.addEventListener("input", () => sync(slider.value));
  select.addEventListener("change", () => sync(select.value));
  sync(select.value);
}
syncRatingControl("workloadSlider", "workloadInput", "workloadValue");
syncRatingControl("easinessSlider", "easinessInput", "easinessValue");
document.querySelectorAll(".level-button").forEach((button) => {
  button.addEventListener("click", () => {
    $("perceivedDifficultyInput").value = button.dataset.level;
    document.querySelectorAll(".level-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
  });
});
$("reviewForm").addEventListener("reset", () => {
  setTimeout(() => {
    $("workloadSlider").value = $("workloadInput").value;
    $("workloadValue").textContent = $("workloadInput").value;
    $("easinessSlider").value = $("easinessInput").value;
    $("easinessValue").textContent = $("easinessInput").value;
    const level = $("perceivedDifficultyInput").value;
    document.querySelectorAll(".level-button").forEach((button) => {
      const active = button.dataset.level === level;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }, 0);
});

function openProfile() {
  if (!currentUser) return;
  $("profilePanel").classList.remove("hidden");
  $("profileBackdrop").classList.remove("hidden");
  $("profileEmail").textContent = currentUser.email || "";
  $("nicknameInput").value = currentUser.user_metadata?.nickname || "";
  $("nicknameMessage").textContent = "";
  renderMyReviews();
}
function closeProfile() { $("profilePanel").classList.add("hidden"); $("profileBackdrop").classList.add("hidden"); }
function renderMyReviews() {
  const list = $("myReviewsList"); if (!list) return; list.replaceChildren();
  const mine = reviews.filter((review) => currentUser && review.user_id === currentUser.id).sort((a,b) => new Date(b.created_at) - new Date(a.created_at));
  if (!mine.length) { const empty = document.createElement("p"); empty.className = "muted"; empty.textContent = t("noMyReviews"); list.appendChild(empty); return; }
  mine.forEach((review) => {
    const card = document.createElement("article"); card.className = "my-review-card";
    const course = courses.find((item) => courseKey(item) === String(review.course_id));
    const title = document.createElement("strong"); title.textContent = course?.["Course Name"] || String(review.course_id); card.appendChild(title);
    const score = document.createElement("p"); score.className = "muted"; score.textContent = `${t("workload")}: ${review.workload}/10 · ${t("easiness")}: ${review.easiness}/10 · ${t("perceivedLevel")}: ${review.level}/8`; card.appendChild(score);
    const body = document.createElement("p"); body.textContent = review.comment || "—"; card.appendChild(body);
    const actions = document.createElement("div"); actions.className = "my-review-actions";
    const button = document.createElement("button"); button.type = "button"; button.className = "secondary-button"; button.textContent = t("editReview");
    button.addEventListener("click", () => startEditingReview(review));
    const remove = document.createElement("button"); remove.type = "button"; remove.className = "secondary-button delete-review-button"; remove.textContent = t("deleteReview");
    remove.addEventListener("click", () => deleteOwnReviewFromProfile(review, remove));
    actions.append(button, remove); card.appendChild(actions); list.appendChild(card);
  });
}
async function deleteOwnReviewFromProfile(review, button) {
  if (!currentUser || review.user_id !== currentUser.id) return;
  if (!window.confirm(t("deleteReviewConfirm"))) return;
  button.disabled = true;
  try {
    const { data: authData, error: authError } = await supabaseClient.auth.getUser();
    if (authError || !authData.user || authData.user.id !== currentUser.id) throw authError || new Error("Authentication changed");
    const { data, error } = await supabaseClient.from("reviews").delete().eq("id", review.id).eq("user_id", currentUser.id).select("id");
    if (error) throw error; if (!data || !data.length) throw new Error("No row deleted; verify DELETE RLS policy.");
    reviews = reviews.filter(item => !(String(item.id) === String(review.id) && item.user_id === currentUser.id));
    renderMyReviews(); renderCourses(); if (currentCourse) renderCourseDetails();
  } catch (error) { console.error(error); alert(t("deleteReviewError")); button.disabled = false; }
}
function startEditingReview(review) {
  currentCourse = courses.find((item) => courseKey(item) === String(review.course_id));
  if (!currentCourse) return;
  closeProfile();
  $("courseDetails").classList.remove("hidden"); document.body.classList.add("modal-open");
  renderCourseDetails();
  showReviewEditor(review);
  window.scrollTo({top:0, behavior:"smooth"});
}
$("profileButton").addEventListener("click", openProfile);
$("closeProfileButton").addEventListener("click", closeProfile);
$("profileBackdrop").addEventListener("click", closeProfile);
$("nicknameForm").addEventListener("submit", async (event) => {
  event.preventDefault(); if (!currentUser) return;
  const nickname = $("nicknameInput").value.trim();
  if (nickname.length > 40) return;
  const { data, error } = await supabaseClient.auth.updateUser({ data: { nickname: nickname || null } });
  if (error) { $("nicknameMessage").textContent = t("nicknameError"); console.error(error); return; }
  currentUser = data.user || currentUser;
  const { error: updateError } = await supabaseClient.from("reviews").update({display_name: nickname || null}).eq("user_id", currentUser.id);
  if (updateError) { console.error(updateError); $("nicknameMessage").textContent = t("nicknameError"); return; }
  reviews = reviews.map((review) => review.user_id === currentUser.id ? {...review, display_name: nickname || null} : review);
  $("nicknameMessage").textContent = t("nicknameSaved"); renderMyReviews(); if (currentCourse) renderCourseDetails();
});

document.querySelectorAll("#indexLevelChipFilter button").forEach((button) => {
  button.addEventListener("click", () => {
    const n = Number(button.dataset.level);
    let min = Number($("levelMinFilter").value), max = Number($("levelMaxFilter").value);
    if (min === 1 && max === 8) { min = n; max = n; }
    else if (n < min) min = n;
    else if (n > max) max = n;
    else if (min === max && n === min) { min = 1; max = 8; }
    else if (n - min <= max - n) min = n; else max = n;
    $("levelMinFilter").value = String(min); $("levelMaxFilter").value = String(max);
    updateFilterLabels(); renderCourses();
  });
});
$("searchInput").addEventListener("input", renderCourses);
$("categoryFilter").addEventListener("change", renderCourses);
for (const id of ["levelMinFilter", "levelMaxFilter", "workloadMinFilter", "workloadMaxFilter", "easinessMinFilter", "easinessMaxFilter"]) {
  $(id).addEventListener("input", () => { updateFilterLabels(); renderCourses(); });
}
$("resetFiltersButton").addEventListener("click", () => {
  $("levelMinFilter").value = 1; $("levelMaxFilter").value = 8;
  $("workloadMinFilter").value = 1; $("workloadMaxFilter").value = 10;
  $("easinessMinFilter").value = 1; $("easinessMaxFilter").value = 10;
  $("categoryFilter").value = ""; $("searchInput").value = "";
  updateFilterLabels(); renderCourses();
});
updateFilterLabels();
$("backButton").addEventListener("click", closeCourse);
$("addReviewButton").addEventListener("click", () => {
  if (!currentUser) { openLoginModal(); return; }
  if (myReviewForCourse(currentCourse)) { alert(t("alreadyReviewed")); return; }
  showReviewEditor();
});
$("editorBackButton").addEventListener("click", () => { showCourseOverview(); renderCourseDetails(); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && currentCourse) closeCourse();
});

supabaseClient.auth.onAuthStateChange((_event, session) => {
  // Defer database calls to avoid doing additional Supabase work inside the auth callback.
  queueMicrotask(async () => {
    currentUser = session?.user || null;
    updateAuthUI();
    await loadReviews();
    await loadReviewLikes();
    if (currentCourse) renderCourseDetails();
  });
});

async function init() {
  bindLanguagePreferences();
  applyLanguage();
  const { data: { session } } = await supabaseClient.auth.getSession();
  currentUser = session?.user || null;
  updateAuthUI();
  await Promise.all([loadCourses(), loadReviews()]);
  await loadReviewLikes();
  if (currentCourse) renderCourseDetails();
}
init();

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
    
    return targetLang === "zh-TW" ? toTraditional(translated) : translated;
  } catch (err) {
    console.warn("Translation failed, fallback to original:", err);
    return text;
  }
}