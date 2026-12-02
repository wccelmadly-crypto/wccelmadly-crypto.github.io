// ==========================================
// 🌟 題庫與學習資訊設定檔 (questions.js)
// ==========================================

const grammarTopic = {
  title: "📖 語法邏輯總整理",
  tab1: `
    <h4 style="color:#3498db; margin-top:0;">1. Be 動詞的變化 (am / is / are)</h4>
    <p style="color:#aaa; font-size:0.9em;">
      • 描述<strong>身份</strong> (I am a student)<br>
      • 描述<strong>狀態</strong> (He is happy)<br>
      • 描述<strong>位置</strong> (They are at home)
    </p>
    <p style="color:#FFC107;">👉 配對：I 配 am；He/She/It 配 is；You/We/They 配 are。</p>
    <br>
    <h4 style="color:#3498db;">2. Be 動詞的原形 (be)</h4>
    <p style="color:#aaa; font-size:0.9em;">
      • 跟在 <strong>to</strong> 後面：I want to <strong>be</strong> a doctor.<br>
      • 跟在助動詞 (will/can) 後面：He will <strong>be</strong> happy.<br>
      • 命令句開頭：Please <strong>be</strong> quiet.
    </p>
  `,
  tab2: `
    <h4 style="color:#3498db; margin-top:0;">3. 助動詞 (can)</h4>
    <p style="color:#aaa; font-size:0.9em;">表示能力或允許。看到<strong>動作動詞</strong> (help, play)，前面就放 can。</p>
    <p style="color:#FFC107;">👉 公式：主語 + can + 動詞原形</p>
    <br>
    <h4 style="color:#3498db;">4. 擁有動詞 (have / has)</h4>
    <p style="color:#aaa; font-size:0.9em;">表示「有」某樣實質東西（後面接名詞）。</p>
    <p style="color:#FFC107;">👉 配對：I/You/We/They 配 have；He/She/It 配 has。</p>
    <br>
    <p style="color:#4CAF50; font-size:1em; font-weight:bold;">💡 小提示：</p>
    <p>你可以直接點擊題目中的 <strong>英文單字</strong>，系統會顯示中文意思！</p>
  `
};

const questionBank = [
  // ==========================================
  // 模組 A：Be 動詞原形 (be)
  // ==========================================
  {
    question: 'I want to <span class="blank">___</span> a <span class="word" data-cn="醫生">doctor</span>.',
    answer: 'be',
    reason: '看到 <strong>to</strong> 後面，動詞必須用原形 <strong>be</strong>。'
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
