// ==========================================
// 🌟 題庫與學習資訊設定檔 (questions.js)
// ==========================================

// 1. 這裡設定這整個章節的學習目標與語法規則
// 為了方便測試，你可以隨時把 title 和 content 改成任何你想教的主題
const grammarTopic = {
  title: "📖 語法小知識：掌握常見動詞 (is / am / are / can / has / have)",
  content: `
    <p><strong>1. Be 動詞 (is / am / are)：</strong> 表示「是」或「狀態」。</p>
    <p>• <strong>I</strong> 配 <span class="highlight-rule">am</span>；<strong>He / She / It</strong> 配 <span class="highlight-rule">is</span>；<strong>You / We / They</strong> 配 <span class="highlight-rule">are</span>。</p>
    <br>
    <p><strong>2. 助動詞 (can)：</strong> 表示「能力」或「可以」。</p>
    <p>• 後面必須接 <strong>動詞原形</strong>（例如：I <span class="highlight-rule">can</span> <u>swim</u>）。</p>
    <br>
    <p><strong>3. 擁有動詞 (has / have)：</strong> 表示「有」。</p>
    <p>• <strong>He / She / It</strong>（單數）配 <span class="highlight-rule">has</span>；<strong>I / You / We / They</strong> 配 <span class="highlight-rule">have</span>。</p>
  `
};

// 2. 這裡是你的題庫，包含不同情境來測試同一個語法點
const questionBank = [
  // --- 測試群組 1：Be 動詞 (is/am/are) ---
  {
    question: 'I <span class="blank">___</span> very hungry.',
    answer: 'am',
    reason: '主語係 <strong>I</strong>，所以 Be 動詞要用 <strong>am</strong>。'
  },
  {
    question: 'They <span class="blank">___</span> playing basketball.',
    answer: 'are',
    reason: '主語係 <strong>They</strong>（複數），所以 Be 動詞要用 <strong>are</strong>。'
  },
  {
    question: 'It <span class="blank">___</span> a sunny day.',
    answer: 'is',
    reason: '主語係 <strong>It</strong>（單數），所以 Be 動詞要用 <strong>is</strong>。'
  },

  // --- 測試群組 2：助動詞 (can) ---
  {
    question: 'I <span class="blank">___</span> help you with your homework.',
    answer: 'can',
    reason: '句子中有動詞 <strong>help</strong>，表示「能力/可以」，所以要用助動詞 <strong>can</strong>。'
  },
  {
    question: 'She <span class="blank">___</span> speak three languages.',
    answer: 'can',
    reason: '句子中有動詞 <strong>speak</strong>，而且主語是 She，表示能力，用 <strong>can</strong>（後面動詞保持原形）。'
  },
  {
    question: 'We <span class="blank">___</span> go to the park tomorrow.',
    answer: 'can',
    reason: '句子中有動詞 <strong>go</strong>，表示「可以」，用 <strong>can</strong>。'
  },

  // --- 測試群組 3：擁有動詞 (has/have) ---
  {
    question: 'She <span class="blank">___</span> a beautiful cat.',
    answer: 'has',
    reason: '主語係 <strong>She</strong>（第三人稱單數），表示「擁有」，動詞要用 <strong>has</strong>。'
  },
  {
    question: 'I <span class="blank">___</span> two brothers.',
    answer: 'have',
    reason: '主語係 <strong>I</strong>，表示「擁有」，動詞要用 <strong>have</strong>。'
  },
  {
    question: 'They <span class="blank">___</span> a big house.',
    answer: 'have',
    reason: '主語係 <strong>They</strong>（複數），表示「擁有」，動詞要用 <strong>have</strong>。'
  }
];
