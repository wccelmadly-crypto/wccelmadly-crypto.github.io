// ==========================================
// 🌟 題庫與學習資訊設定檔 (questions.js)
// ==========================================

const grammarTopic = {
  title: "📖 語法邏輯：看詞性，填動詞！",
  content: `
    <p>英文句子的填空，不是靠死記，而是看<strong>「詞性（Part of Speech）」</strong>！</p>
    <br>
    <p><strong>1. 遇到「動詞 (Verb)」：</strong></p>
    <p>如果句子裡已經有一個動作（例如 <u>help</u>, <u>play</u>, <u>go</u>），前面通常需要一個<strong>助動詞 (can)</strong> 來幫助它。</p>
    <p style="color:#FFC107;">👉 公式：主語 + <span class="highlight-rule">can</span> + <u>動詞原形</u></p>
    <br>
    <p><strong>2. 遇到「名詞 (Noun)」或「形容詞 (Adjective)」：</strong></p>
    <p>如果句子沒有動作，而是描述「是什麼」或「狀態」，就需要用 <strong>Be 動詞 (is / am / are)</strong>。</p>
    <p style="color:#FFC107;">👉 公式：主語 + <span class="highlight-rule">is/am/are</span> + <u>名詞/形容詞</u></p>
    <br>
    <p><strong>3. 遇到「擁有物 (Possession)」：</strong></p>
    <p>如果後面跟著一個名詞，表示「有」這個東西，就要用 <strong>have / has</strong>。</p>
    <p style="color:#FFC107;">👉 公式：主語 + <span class="highlight-rule">have/has</span> + <u>名詞</u></p>
  `
};

const questionBank = [
  // --- 測試群組 1：動詞 (Verb) 前面用 can ---
  {
    question: 'I <span class="blank">___</span> <u>help</u> you with this.',
    answer: 'can',
    reason: '你看到 <u>help</u> 是一個 <strong>動詞 (Verb)</strong>。表示能力或允許，動詞前面需要加助動詞 <strong>can</strong>。'
  },
  {
    question: 'She <span class="blank">___</span> <u>speak</u> English well.',
    answer: 'can',
    reason: '<u>speak</u> 是 <strong>動詞 (Verb)</strong>（說）。主語 She 有能力做這個動作，所以前面填 <strong>can</strong>，後面的動詞保持原形。'
  },
  {
    question: 'They <span class="blank">___</span> <u>play</u> the piano.',
    answer: 'can',
    reason: '<u>play</u> 是 <strong>動詞 (Verb)</strong>（彈奏）。他們有能力做，所以填 <strong>can</strong>。'
  },

  // --- 測試群組 2：名詞 / 形容詞 前面用 Be 動詞 (is/am/are) ---
  {
    question: 'I <span class="blank">___</span> a <u>student</u>.',
    answer: 'am',
    reason: '<u>student</u> 是 <strong>名詞 (Noun)</strong>，句子沒有動作。主語是 I，所以 Be 動詞填 <strong>am</strong>。'
  },
  {
    question: 'She <span class="blank">___</span> very <u>happy</u>.',
    answer: 'is',
    reason: '<u>happy</u> 是 <strong>形容詞 (Adjective)</strong>（開心的）。主語是 She（單數），所以填 <strong>is</strong>。'
  },
  {
    question: 'The apples <span class="blank">___</span> <u>red</u>.',
    answer: 'are',
    reason: '主語 The apples 是複數，<u>red</u> 是<strong>形容詞 (Adjective)</strong>，所以 Be 動詞填 <strong>are</strong>。'
  },

  // --- 測試群組 3：表示擁有，後面接名詞 (has/have) ---
  {
    question: 'She <span class="blank">___</span> a <u>cat</u>.',
    answer: 'has',
    reason: '表示「擁有」一隻 <u>cat</u>（<strong>名詞 Noun</strong>）。主語 She 是第三人稱單數，所以用 <strong>has</strong>。'
  },
  {
    question: 'I <span class="blank">___</span> two <u>brothers</u>.',
    answer: 'have',
    reason: '表示「擁有」<u>brothers</u>（<strong>名詞 Noun</strong>）。主語是 I，所以用 <strong>have</strong>。'
  },
  {
    question: 'We <span class="blank">___</span> a <u>big house</u>.',
    answer: 'have',
    reason: '<u>house</u> 是 <strong>名詞 (Noun)</strong>，表示擁有。主語 We 是複數，所以用 <strong>have</strong>。'
  }
];
