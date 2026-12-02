// ==========================================
// 🌟 題庫與學習資訊設定檔 (questions.js)
// ==========================================

const grammarTopic = {
  title: "📖 語法邏輯：掌握 Be 動詞的三大黃金時機",
  content: `
    <p>很多同學會問：「到底什麼時候才要用 is / am / are？」</p>
    <p>請記住：<strong>Be 動詞（is / am / are）的中文是「是」或「在」</strong>。只有在以下三種情況，我們才會用到它：</p>
    <br>
    
    <p><strong>時機 1：描述「身份」或「職業」 (後面接名詞 Noun)</strong></p>
    <p style="color:#aaa; font-size:0.9em;">💡 例子：I <strong>am</strong> a student. (我<strong>是</strong>學生)<br>💡 例子：She <strong>is</strong> a doctor. (她<strong>是</strong>醫生)</p>
    <br>

    <p><strong>時機 2：描述「狀態」或「心情」 (後面接形容詞 Adj)</strong></p>
    <p style="color:#aaa; font-size:0.9em;">💡 例子：They <strong>are</strong> happy. (他們<strong>很</strong>開心)<br>💡 例子：He <strong>is</strong> tired. (他<strong>很</strong>累)</p>
    <br>

    <p><strong>時機 3：描述「位置」或「地點」 (後面接介詞短語)</strong></p>
    <p style="color:#aaa; font-size:0.9em;">💡 例子：The cat <strong>is</strong> on the table. (貓<strong>在</strong>桌上)</p>
    <br>

    <p style="color:#FFC107; font-weight:bold;">🚫 什麼時候「絕對不要」用 Be 動詞？</p>
    <p>如果句子裡已經有一個<strong>「動作動詞」</strong>（例如 run, eat, play, help），就絕對不能再用 is/am/are！</p>
    <p style="color:#aaa; font-size:0.9em;">❌ 錯誤：I am <u>play</u> football.<br>✅ 正確：I <strong>play</strong> football. (我踢足球)</p>
    <br>
    
    <p style="color:#FFC107; font-weight:bold;">🤔 如果句子沒有動作動詞，但又想加「能力/可以」怎麼辦？</p>
    <p>這就是為什麼我們需要 <strong>can</strong>。can 後面永遠跟著動作動詞。</p>
    <p style="color:#aaa; font-size:0.9em;">✅ 正確：I <strong>can</strong> <u>play</u> football. (我<strong>可以</strong>踢足球)</p>

    <br><hr style="border-color:#444;"><br>

    <p><strong>4. 遇到「擁有物 (Possession)」：</strong></p>
    <p>表示「有」某樣實質東西（後面接名詞），就要用 <strong>have / has</strong>。</p>
    <p style="color:#FFC107;">👉 規則：</p>
    <p style="color:#aaa; font-size:0.9em;">• <strong>I / You / We / They</strong> 配 <strong>have</strong><br>• <strong>He / She / It</strong> 配 <strong>has</strong></p>
    <p style="color:#aaa; font-size:0.9em;">💡 例子：I <strong>have</strong> a book. (我<strong>有</strong>一本書)<br>💡 例子：She <strong>has</strong> a cat. (她<strong>有</strong>一隻貓)</p>
  `
};

const questionBank = [
  // ==========================================
  // 模組 A：Be 動詞 (is / am / are) - 測試三大時機
  // ==========================================
  {
    question: 'I <span class="blank">___</span> a <u>student</u>.',
    answer: 'am',
    reason: '描述<strong>身份 (Noun)</strong>。主語是 I，Be 動詞填 <strong>am</strong>。'
  },
  {
    question: 'He <span class="blank">___</span> very <u>tired</u>.',
    answer: 'is',
    reason: '描述<strong>狀態 (Adj)</strong>。主語是 He（單數），Be 動詞填 <strong>is</strong>。'
  },
  {
    question: 'The books <span class="blank">___</span> <u>on the desk</u>.',
    answer: 'are',
    reason: '描述<strong>位置</strong>。主語 The books 是複數，Be 動詞填 <strong>are</strong>。'
  },
  {
    question: 'You <span class="blank">___</span> my best <u>friend</u>.',
    answer: 'are',
    reason: '描述<strong>身份 (Noun)</strong>。主語是 You，Be 動詞填 <strong>are</strong>。'
  },

  // ==========================================
  // 模組 B：助動詞 (can) - 測試動詞前面
  // ==========================================
  {
    question: 'I <span class="blank">___</span> <u>help</u> you.',
    answer: 'can',
    reason: '你看到 <u>help</u> 是 <strong>動詞 (Verb)</strong>。表示能力，動詞前需要助動詞 <strong>can</strong>。'
  },
  {
    question: 'She <span class="blank">___</span> <u>speak</u> English.',
    answer: 'can',
    reason: '<u>speak</u> 是 <strong>動詞 (Verb)</strong>。主語 She 有能力做，前面填 <strong>can</strong>。'
  },
  {
    question: 'We <span class="blank">___</span> <u>go</u> to the park.',
    answer: 'can',
    reason: '<u>go</u> 是 <strong>動詞 (Verb)</strong>。表示允許或能力，填 <strong>can</strong>。'
  },

  // ==========================================
  // 模組 C：擁有動詞 (have / has) - 測試主語一致性
  // ==========================================
  {
    question: 'She <span class="blank">___</span> a <u>cat</u>.',
    answer: 'has',
    reason: '表示「擁有」<u>cat</u>（<strong>名詞</strong>）。主語 She 是單數，所以用 <strong>has</strong>。'
  },
  {
    question: 'I <span class="blank">___</span> two <u>brothers</u>.',
    answer: 'have',
    reason: '表示「擁有」。主語是 I，所以用 <strong>have</strong>。'
  },
  {
    question: 'They <span class="blank">___</span> a <u>big house</u>.',
    answer: 'have',
    reason: '表示「擁有」。主語 They 是複數，所以用 <strong>have</strong>。'
  },
  {
    question: 'It <span class="blank">___</span> a long <u>tail</u>.',
    answer: 'has',
    reason: '表示「擁有」。主語 It 是單數，所以用 <strong>has</strong>。'
  }
];
    reason: '<u>house</u> 是 <strong>名詞 (Noun)</strong>，表示擁有。主語 We 是複數，所以用 <strong>have</strong>。'
  }
];
