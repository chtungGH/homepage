/**
 * 智柏數位教育 (Smart Cypress Digital Education)
 * 網站設定與課程架構資料檔
 * --------------------------------------------------------------------------
 * 使用說明：
 * 1. 將 googleFormUrl 替換為您的實際 Google 表單網址，全站所有表單連結會自動同步。
 * 2. 若要開放新學科或新課程，只需將對應項目的 enabled 改為 true 即可自動顯示
 *    （包含上方的橢圓分類標籤 OVAL 與下方的課程卡片）。
 */

window.SITE_CONFIG = {
  brandName: '智柏數位教育',
  brandEn: 'Smart Cypress Digital Education',
  lineId: '@787ubyzm',
  email: 'robertung.edu@gmail.com',
  googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeeFHKWNehMDGA6ub_pkeyoDJJaMpeou_jku093Zt31Rec1BQ/viewform',
  // 若要讓 contact.html 的表單直接寫入 Google 試算表，請填入 Apps Script Web App 網址
  googleSheetWebhookUrl: 'https://script.google.com/macros/s/AKfycbyZjZ1FAbBhLjMual-3pigfidGqNlWmDMFHW7Qj0NG8vDIiWWIwL7BQUWvvKBSRMkfAXA/exec'
};

/**
 * 課程分類（上方 OVAL 橢圓篩選標籤）
 * enabled: true 會顯示在上方 OVAL 篩選列；false 則暫時隱藏
 */
window.COURSE_CATEGORIES = [
  { id: 'features', label: '四大特色', enabled: true },
  { id: 'all', label: '全部課程', enabled: true },
  { id: 'chinese', label: '國語文', enabled: true },
  { id: 'english', label: '英語', enabled: true },
  { id: 'math', label: '數學', enabled: false },       // 目前保留架構，暫不掛上
  { id: 'science', label: '理化', enabled: false },    // 目前保留架構，暫不掛上
  { id: 'social', label: '社會', enabled: false },     // 目前保留架構，暫不掛上
  { id: 'free', label: '免費資源區', enabled: true }
];

/**
 * 智柏學習四大特色（點擊「四大特色」OVAL 標籤時顯示於下方）
 */
window.LEARNING_FEATURES = [
  {
    num: '一',
    tag: '科學記憶理論・萊特納系統',
    tagType: 'hot',
    title: '科學記憶理論（Leitner System）',
    description:
      '一次硬背 2,000 個詞彙是不可能的，傳統從頭背到尾只會一直在前面打轉或中途而廢、永遠只熟前面那一小部分。我們採用萊特納系統（Leitner System）、間隔重複與深度處理理論，讓記憶更科學且長久。',
    features: [
      '<strong>間隔重複追蹤：</strong>依遺忘曲線在快忘記時精準提醒複習，熟練的拉長週期、不熟的多練幾次',
      '<strong>深度處理連結：</strong>結合典故、圖像與生活例句，取代死背硬記'
    ]
  },
  {
    num: '二',
    tag: '因材施教・彈性範圍',
    tagType: 'new',
    title: '客製化學習與專屬題庫',
    description:
      '每個孩子的程度不同，需要應付的場景也不同。我們不強迫所有人套用同一份進度，而是提供高彈性的「客製化題庫」，依實際需求自由調整學習範圍與難度。',
    features: [
      '<strong>多元學習場景：</strong>無論是平時打底、考前衝刺，或搭配老師指定題庫皆可適用',
      '<strong>精準補強弱點：</strong>針對不熟的單元或詞彙獨立練習，不浪費時間在已精熟的題目上'
    ]
  },
  {
    num: '三',
    tag: '同儕陪伴・正向習慣',
    tagType: 'sage',
    title: '呼朋引伴的共學小組',
    description:
      '學習不該是孤單的獨行。孩子可以邀請同學或好友組成「共學小組」，彼此打卡陪伴、互相打氣，在溫暖的正向同儕氛圍中養成穩定學習的好習慣。',
    features: [
      '<strong>組隊共學打卡：</strong>好友一起設定目標，讓每天 15 分鐘的練習更有動力',
      '<strong>互相鼓勵打氣：</strong>用同儕的正向陪伴取代家長單方面的催促'
    ]
  },
  {
    num: '四',
    tag: '遊戲化機制・提高黏著度',
    tagType: 'plan',
    title: '線上對戰遊戲與卡牌收集',
    description:
      '融入線上即時對戰與收集卡牌的遊戲化設計，讓孩子在共學中產生良性競爭與彼此鼓勵，大幅提升學習黏著度與主動性，把「要我學」變成「我想挑戰」！',
    features: [
      '<strong>線上即時對戰：</strong>把複習變成刺激有趣的知識對決，在互動中加深印象',
      '<strong>卡牌收集與成就感：</strong>累積答題與共學成果解鎖卡牌，建立持續學習的正向回饋'
    ]
  }
];

/**
 * 課程與免費資源項目清單
 * enabled: true 會顯示於課程頁面；false 則暫時隱藏，待日後推出時改為 true 即可
 */
window.COURSE_ITEMS = [
  // ==================== 國語文 ====================
  {
    id: 'idiom-digital',
    category: 'chinese',
    enabled: true,
    tag: '國語文主打・目前開放中',
    tagType: 'hot',
    title: '成語數位學習系統',
    description:
      '打破傳統死記硬背！結合典故故事、字義拆解與生活情境造句，幫助國小與國中孩子真正理解成語背後的文化與邏輯，提升閱讀理解與寫作表達力。',
    features: [
      '<strong>典故與圖像記憶：</strong>從故事源頭理解，印象更深刻',
      '<strong>易錯字與近反義詞：</strong>針對考場高頻陷阱精準練習',
      '<strong>寫作應用示範：</strong>學會如何把成語自然放進作文裡'
    ],
    isFree: false
  },

  // ==================== 英語 ====================
  {
    id: 'gept-elementary',
    category: 'english',
    enabled: true,
    tag: '英語檢定主打・目前開放中',
    tagType: 'new',
    title: 'GEPT 全民英檢初級',
    description:
      '專為準備全民英檢初級的學生量身打造，系統性整合單字、文法、聽力與閱讀題型，搭配清楚友善的中文詳解，讓孩子在家也能穩健建立英語自信。',
    features: [
      '<strong>聽力與閱讀分階演練：</strong>從基礎句型到實戰篇幅循序漸進',
      '<strong>初級高頻字彙庫：</strong>搭配例句與發音練習，累積實用字彙量',
      '<strong>模擬測驗與弱點追蹤：</strong>即時找出不熟的文法與聽力盲點'
    ],
    isFree: false
  },
  {
    id: 'gept-intermediate',
    category: 'english',
    enabled: false, // 未來開放
    tag: '英語檢定・即將推出',
    tagType: 'plan',
    title: 'GEPT 全民英檢中級',
    description: '銜接初級能力，針對高中程度與進階閱讀、聽力及寫作進行系統化訓練。',
    features: [
      '中級核心字彙與片語搭配練習',
      '長篇閱讀推論與主題式聽力訓練'
    ],
    isFree: false
  },
  {
    id: 'gept-high-intermediate',
    category: 'english',
    enabled: false, // 未來開放
    tag: '英語檢定・即將推出',
    tagType: 'plan',
    title: 'GEPT 全民英檢中高級',
    description: '強化學術與多元議題英語理解能力，適合進階備戰與高階素養培養。',
    features: [
      '進階閱讀理解與邏輯分析',
      '高階聽力與口說寫作架構訓練'
    ],
    isFree: false
  },
  {
    id: 'cambridge-starters-movers-flyers',
    category: 'english',
    enabled: false, // 未來開放
    tag: '劍橋兒童英語・即將推出',
    tagType: 'plan',
    title: 'Cambridge Beginner / Movers / Flyers',
    description: '循序漸進接軌國際劍橋兒童英語認證，在溫暖有趣的互動中培養道地語感。',
    features: [
      '分級對應 Beginner、Movers、Flyers 能力指標',
      '情境對話與圖文互動練習'
    ],
    isFree: false
  },

  // ==================== 數學（目前保留架構，暫不顯示） ====================
  {
    id: 'math-core',
    category: 'math',
    enabled: false,
    tag: 'K-12 數學輔助・籌備中',
    tagType: 'plan',
    title: '數學邏輯思維數位輔學',
    description: '視覺化步驟拆解與生活素養應用題，幫助孩子建立代數與幾何解題信心。',
    features: [
      '步驟化提示引導思考',
      '貼近 108 課綱素養題型'
    ],
    isFree: false
  },

  // ==================== 理化（目前保留架構，暫不顯示） ====================
  {
    id: 'science-core',
    category: 'science',
    enabled: false,
    tag: 'K-12 理化輔助・籌備中',
    tagType: 'plan',
    title: '理化觀念探究數位輔學',
    description: '結合實驗原理與圖表判讀，把抽象的物理與化學觀念變得直覺好懂。',
    features: [
      '實驗數據與圖表判讀訓練',
      '核心觀念與生活現象連結'
    ],
    isFree: false
  },

  // ==================== 社會（目前保留架構，暫不顯示） ====================
  {
    id: 'social-core',
    category: 'social',
    enabled: false,
    tag: 'K-12 社會輔助・籌備中',
    tagType: 'plan',
    title: '社會人文脈絡數位輔學',
    description: '串聯歷史時間軸、地理環境與公民議題，告別死背年份與地名。',
    features: [
      '跨單元心智脈絡統整',
      '時事與素養閱讀題演練'
    ],
    isFree: false
  },

  // ==================== 免費資源區 ====================
  {
    id: 'free-periodic-table',
    category: 'free',
    enabled: true,
    tag: '免費學習資源',
    tagType: 'sage',
    title: '互動式元素週期表',
    description:
      '專為國高中理化與自然科打造的免費互動學習工具！完整收錄 118 種元素，點擊即可檢視詳細物化性質、電子組態與應用，還可透過溫度模擬觀察物質三態變化。',
    features: [
      '<strong>10 大元素分類與即時搜尋：</strong>色彩區分金屬、非金屬與惰性氣體，支援原子序、符號及中英文名稱搜尋',
      '<strong>即時溫度模擬（0 K – 6000 K）：</strong>拖曳滑桿即可動態觀察各元素在不同溫度下的固、液、氣態變化',
      '<strong>詳盡物化性質與電子組態：</strong>點擊任意元素即可展開詳細視窗，一次掌握原子量、電子組態與實際應用'
    ],
    isFree: true,
    externalUrl: 'https://chtunggh.github.io/boshen-study2/periodic_table.html'
  },
  {
    id: 'free-irregular-verbs',
    category: 'free',
    enabled: true,
    tag: '免費學習資源',
    tagType: 'sage',
    title: '英語動詞三態互動記憶',
    description:
      '整理國中與 GEPT 初級必考的不規則動詞三態變化（原形、過去式、過去分詞），透過規律分組與自我檢測，輕鬆記住不再混淆。',
    features: [
      '<strong>AAA / ABA / ABB / ABC 分組：</strong>用規律取代死背',
      '<strong>即時自我測驗：</strong>考前快速複習高頻必考動詞'
    ],
    isFree: true
  },
  {
    id: 'free-24-solar-terms',
    category: 'free',
    enabled: true,
    tag: '免費學習資源',
    tagType: 'sage',
    title: '24 節氣探索樂園（四季小達人）',
    description:
      '專為國小中高年級打造的免費互動百科！透過四季大圓盤與插畫圖鑑認識 24 節氣的氣候、習俗美食與台灣農諺，還可挑戰 30 題互動測驗。',
    features: [
      '<strong>互動四季大圓盤與圖鑑：</strong>點擊圓盤或依春夏秋冬分類，輕鬆掌握 24 節氣順序與節氣歌',
      '<strong>30 題挑戰與錯題重練：</strong>支援 30 題完整挑戰與 10 題快問快答，附詳細解析與錯題複習',
      '<strong>中英雙語與字體切換：</strong>支援中文／英文雙語學習及小、中、大三段字體調整，護眼好讀'
    ],
    isFree: true,
    externalUrl: 'https://chtunggh.github.io/Misc/24SolarTerms.html'
  }
];
