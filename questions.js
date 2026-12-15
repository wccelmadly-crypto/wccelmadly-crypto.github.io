const knowledgePoints = [
  {
    title: "一、基礎詞性介紹 (Parts of Speech)",
    content: `
      <table>
        <tr><th>詞性</th><th>英文名稱 (縮寫)</th><th>簡單說明</th></tr>
        <tr><td><strong>名詞</strong></td><td>Noun (n.)</td><td>人、事、物、地點的名稱</td></tr>
        <tr><td><strong>代名詞</strong></td><td>Pronoun (pron.)</td><td>用來代替名詞</td></tr>
        <tr><td><strong>動詞</strong></td><td>Verb (v.)</td><td>表示動作或狀態</td></tr>
        <tr><td><strong>形容詞</strong></td><td>Adjective (adj.)</td><td>形容名詞的樣子或特徵</td></tr>
        <tr><td><strong>副詞</strong></td><td>Adverb (adv.)</td><td>修飾動詞或形容詞的方式、程度</td></tr>
        <tr><td><strong>介詞</strong></td><td>Preposition (prep.)</td><td>表示地點、時間或位置</td></tr>
        <tr><td><strong>冠詞</strong></td><td>Article (art.)</td><td>放在單數名詞前，表示「一個」或「這個」</td></tr>
        <tr><td><strong>連接詞</strong></td><td>Conjunction (conj.)</td><td>用來連接字詞或句子</td></tr>
      </table>
    `,
    practices: []
  },
  {
    title: "二、怎麼用詞性放進句子裡 (How to Use Them)",
    content: `
      <p>• <strong>名詞 (Noun)／代名詞 (Pronoun)</strong>：放句首當「主詞」（誰），或放動詞後當「受詞」（對象）。</p>
      <p>• <strong>動詞 (Verb)</strong>：放在主詞後面，表示動作或狀態。</p>
      <p>• <strong>形容詞 (Adjective)</strong>：放在「名詞前面」，或 <span class="highlight">is / am / are</span> 後面。</p>
      <p>• <strong>副詞 (Adverb)</strong>：放在「動詞後面」或「形容詞前面」。</p>
      <p>• <strong>冠詞 (Article)</strong>：放在「單數名詞前面」。</p>
      <p>• <strong>介詞 (Preposition)</strong>：放在「時間或地點名詞前面」。</p>
      <p>• <strong>連接詞 (Conjunction)</strong>：放在兩個詞或兩個句子中間。</p>
    `,
    practices: [
      {
        type: "fill",
        question: `Cats <span class="blank">___</span> cute. (be 動詞)`,
        answer: "are",
        words: [
          { word: "Cats", pos: "n." },
          { word: "are", pos: "v." },
          { word: "cute", pos: "adj." }
        ],
        reason: "Cats 係複數主詞，be 動詞用 are。"
      },
      {
        type: "correction",
        question: `改錯：<span class="wrong-sentence">She a nice girl is</span> → 輸入正確句子`,
        answer: "She is a nice girl",
        words: [
          { word: "She", pos: "pron." },
          { word: "is", pos: "v." },
          { word: "a", pos: "art." },
          { word: "nice", pos: "adj." },
          { word: "girl", pos: "n." }
        ],
        reason: "形容詞 nice 放喺名詞 girl 前面，be 動詞 is 放主詞 She 後面：She is a nice girl。"
      }
    ]
  },
  {
    title: "三、句型分類：基礎模板 A/B/C",
    content: `
      <p><strong>模板 A：pron./n. + v.</strong>（誰＋做什麼）</p>
      <p class="example">He walks.（他走路。）</p>
      <p><strong>模板 B：pron./n. + v
