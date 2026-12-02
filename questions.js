// 1. 這裡設定這整個章節的學習目標與語法規則
const grammarTopic = {
  title: "📖 語法小知識：Be 動詞 (is / am / are)",
  content: `
    <p>Be 動詞會根據主語改變：</p>
    <p>• <strong>I</strong> 配搭 <span class="highlight-rule">am</span></p>
    <p>• <strong>He / She / It</strong> (單數) 配搭 <span class="highlight-rule">is</span></p>
    <p>• <strong>You / We / They</strong> (複數) 配搭 <span class="highlight-rule">are</span></p>
  `
};

// 2. 這裡是你的題庫，你可以無限增加
const questionBank = [
  {
    question: 'I <span class="blank">___</span> a student.',
    answer: 'am',
    reason: '主語係 <strong>I</strong>（第一人稱單數），所以 Be 動詞要用 am。'
  },
  {
    question: 'She <span class="blank">___</span> very happy.',
    answer: 'is',
    reason: '主語係 <strong>She</strong>（第三人稱單數），所以 Be 動詞要用 is。'
  },
  {
    question: 'They <span class="blank">___</span> playing football.',
    answer: 'are',
    reason: '主語係 <strong>They</strong>（複數），所以 Be 動詞要用 are。'
  },
  {
    question: 'It <span class="blank">___</span> a cat.',
    answer: 'is',
    reason: '主語係 <strong>It</strong>（單數），所以用 is。'
  }
];