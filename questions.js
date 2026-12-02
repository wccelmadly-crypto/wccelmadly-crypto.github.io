// ==========================================
// 🌟 題庫與學習資訊設定檔 (questions.js)
// ==========================================

const grammarTopic = {
  title: "📖 語法邏輯：Be 動詞的變化與原形 (be)",
  content: `
    <p>你知道嗎？<strong>Be 動詞</strong>其實會「變身」！</p>
    <p>它的原形是 <strong>be</strong>，但根據主語和時態，它會變成 <strong>am / is / are / was / were</strong>。</p>
    <br>

    <p><strong>1. 什麼時候用 am / is / are？</strong></p>
    <p style="color:#aaa; font-size:0.9em;">當它是句子的<strong>主要動詞</strong>時（描述身份、狀態、位置）。<br>💡 例子：I <strong>am</strong> a student. (我是學生)</p>
    <br>

    <p><strong>2. 什麼時候用原形 be？</strong></p>
    <p style="color:#FFC107;">👉 時機 A：跟在「助動詞」或「不定詞 to」後面時，必須用原形 be。</p>
    <p style="color:#aaa; font-size:0.9em;">💡 例子：I want to <strong>be</strong> a doctor. (我想<strong>成為</strong>醫生 - to 後面用 be)<br>💡 例子：He <strong>will be</strong> happy. (他將會開心 - will 後面用 be)<br>💡 例子：You <strong>can be</strong> anything. (你可以成為任何事物)</p>
    <br>
    <p style="color:#FFC107;">👉 時機 B：命令句（祈使句）的開頭。</p>
    <p style="color:#aaa; font-size:0.9em;">💡 例子：Please <strong>be</strong> quiet. (請安靜 - 命令語氣用 be)</p>

    <br><hr style="border-color:#444;"><br>
    <p style="color:#4CAF50; font-size:1.1em; font-weight:bold;">💡 小提示：</p>
    <p>你可以直接點擊題目中的 <strong>英文單字</strong>（有藍色虛線的），系統會顯示它的中文意思幫助你理解！</p>
  `
};

const questionBank = [
  // ==========================================
  // 模組 A：Be 動詞原形 (be)
  // ==========================================
  {
    question: 'I want to <span class="blank">___</span> a <span class="word" data-cn="醫生">doctor</span>.',
    answer: 'be',
    reason: '看到 <strong>to</strong> 後面，動詞必須用原形 <strong>be</strong>。這裡的 be 意思是「成為」。'
  },
  {
    question: 'Please <span class="blank">___</span> <span class="word" data-cn="安靜的">quiet</span>.',
    answer: 'be',
    reason: '這是一句命令句（祈使句），開頭直接用原形 <strong>be</strong>。'
  },
  {
    question: 'They will <span class="blank">___</span> <span class="word" data-cn="開心的">happy</span>.',
    answer: 'be',
    reason: '看到助動詞 <strong>will</strong>，後面的動詞要用原形 <strong>be</strong>。'
  },

  // ==========================================
  // 模組 B：Be 動詞變化 (is / am / are)
  // ==========================================
  {
    question: 'I <span class="blank">___</span> a <span class="word" data-cn="學生">student</span>.',
    answer: 'am',
    reason: '描述身份。主語是 I，Be 動詞用 <strong>am</strong>。'
  },
  {
    question: 'He <span class="blank">___</span> very <span class="word" data-cn="疲倦的">tired</span>.',
    answer: 'is',
    reason: '描述狀態。主語 He 是單數，Be 動詞用 <strong>is</strong>。'
  },
  {
    question: 'The <span class="word" data-cn="書">books</span> <span class="blank">___</span> on the <span class="word" data-cn="書桌">desk</span>.',
    answer: 'are',
    reason: '描述位置。主語 books 是複數，Be 動詞用 <strong>are</strong>。'
  },

  // ==========================================
  // 模組 C：助動詞 (can)
  // ==========================================
  {
    question: 'I <span class="blank">___</span> <span class="word" data-cn="幫助">help</span> you.',
    answer: 'can',
    reason: 'help 是動詞。表示能力，動詞前用助動詞 <strong>can</strong>。'
  },
  {
    question: 'She <span class="blank">___</span> <span class="word" data-cn="說">speak</span> English.',
    answer: 'can',
    reason: 'speak 是動詞。主語 She 有能力做，前面填 <strong>can</strong>。'
  },

  // ==========================================
  // 模組 D：擁有動詞 (have / has)
  // ==========================================
  {
    question: 'She <span class="blank">___</span> a <span class="word" data-cn="貓">cat</span>.',
    answer: 'has',
    reason: '表示擁有。主語 She 是單數，所以用 <strong>has</strong>。'
  },
  {
    question: 'I <span class="blank">___</span> two <span class="word" data-cn="兄弟">brothers</span>.',
    answer: 'have',
    reason: '表示擁有。主語是 I，所以用 <strong>have</strong>。'
  },
  {
    question: 'They <span class="blank">___</span> a big <span class="word" data-cn="房子">house</span>.',
    answer: 'have',
    reason: '表示擁有。主語 They 是複數，所以用 <strong>have</strong>。'
  }
];
