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
    title: "二、模板 A：pron./n. + v.（誰＋做什麼）",
    content: `
      <p class="example">He walks.（他走路。）</p>
      <p>• <strong>名詞 (Noun)／代名詞 (Pronoun)</strong>：放句首當「主詞」（誰）。</p>
      <p>• <strong>動詞 (Verb)</strong>：放在主詞後面，表示動作或狀態。</p>
    `,
    practices: [
      {
        type: "fill",
        question: `I <span class="blank">___</span>.`,
        answer: "walk",
        options: [
          { word: "walk", pos: "動詞 v." },
          { word: "good", pos: "形容詞 adj." },
          { word: "apple", pos: "名詞 n." }
        ],
        words: [
          { word: "I", pos: "pron. 代名詞", cn: "我" },
          { word: "___", pos: "" }
        ],
        reason: "呢句係模板 A（pron. + v.）。I 係代名詞（主詞），後面要放動詞。walk（走路）係動詞，所以填 walk。"
      },
      {
        type: "correction",
        question: `改錯：<span class="wrong-sentence">Tom walk.</span> → 輸入正確句子`,
        answer: "Tom walks",
        words: [
          { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" },
          { word: "___", pos: "" }
        ],
        reason: "Tom 係名詞（主詞），後面要放動詞。呢句用第三人稱單數，動詞要加 s：Tom walks。"
      }
    ]
  },
  {
    title: "三、模板 B：pron./n. + v. + n.（誰＋做什麼＋什麼對象）",
    content: `
      <p class="example">I drink water.（我喝水。）</p>
      <p>• <strong>名詞 (Noun)／代名詞 (Pronoun)</strong>：放句首當「主詞」。</p>
      <p>• <strong>動詞 (Verb)</strong>：放在主詞後面。</p>
      <p>• <strong>名詞 (Noun)</strong>：放動詞後面當「受詞」（對象）。</p>
    `,
    practices: [
      {
        type: "fill",
        question: `I <span class="blank">___</span> water.`,
        answer: "drink",
        options: [
          { word: "drink", pos: "動詞 v." },
          { word: "good", pos: "形容詞 adj." },
          { word: "book", pos: "名詞 n." }
        ],
        words: [
          { word: "I", pos: "pron. 代名詞", cn: "我" },
          { word: "___", pos: "" },
          { word: "water", pos: "n. 名詞", cn: "水" }
        ],
        reason: "呢句係模板 B（pron. + v. + n.）。I 係代名詞（主詞），water 係名詞（受詞），中間要放動詞。drink（喝）係動詞，所以填 drink。"
      },
      {
        type: "correction",
        question: `改錯：<span class="wrong-sentence">Tom play football.</span> → 輸入正確句子`,
        answer: "Tom plays football",
        words: [
          { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" },
          { word: "___", pos: "" },
          { word: "football", pos: "n. 名詞", cn: "足球" }
        ],
        reason: "Tom 係名詞（主詞），動詞要配合第三人稱單數加 s：plays。football 係名詞（受詞）：Tom plays football。"
      }
    ]
  },
  {
    title: "四、模板 C：pron./n. + v. + adj.（誰＋是／看起來＋怎麼樣）",
    content: `
      <p class="example">Cats are cute.（貓很可愛。）</p>
      <p>• <strong>名詞 (Noun)／代名詞 (Pronoun)</strong>：放句首當「主詞」。</p>
      <p>• <strong>動詞 (Verb)</strong>：放在主詞後面（be 動詞 is / am / are）。</p>
      <p>• <strong>形容詞 (Adjective)</strong>：放在 is / am / are 後面。</p>
    `,
    practices: [
      {
        type: "fill",
        question: `Cats <span class="blank">___</span> cute.`,
        answer: "are",
        options: [
          { word: "are", pos: "動詞 v." },
          { word: "cat", pos: "名詞 n." },
          { word: "cute", pos: "形容詞 adj." }
        ],
        words: [
          { word: "Cats", pos: "n. 名詞", cn: "貓" },
          { word: "___", pos: "" },
          { word: "cute", pos: "adj. 形容詞", cn: "可愛" }
        ],
        reason: "呢句係模板 C（n. + v. + adj.）。Cats 係名詞（主詞），cute 係形容詞，中間要放 be 動詞。Cats 係複數，所以用 are。"
      },
      {
        type: "correction",
        question: `改錯：<span class="wrong-sentence">She are happy.</span> → 輸入正確句子`,
        answer: "She is happy",
        words: [
          { word: "She", pos: "pron. 代名詞", cn: "她" },
          { word: "___", pos: "" },
          { word: "happy", pos: "adj. 形容詞", cn: "開心" }
        ],
        reason: "She 係第三人稱單數代名詞，be 動詞要用 is：She is happy。"
      }
    ]
  },
  {
    title: "五、演變模板（加入 adj/adv/art/prep/conj）",
    content: `
      <p><strong>從模板 A 演變：</strong></p>
      <p>1. pron. + v. + adv.：<span class="example">He walks slowly.</span></p>
      <p>2. n. + v. + prep. + n.：<span class="example">Tom lives in Hong Kong.</span></p>
      <p><strong>從模板 B 演變：</strong></p>
      <p>3. pron. + v. + art. + n.：<span class="example">She reads a book.</span></p>
      <p>4. pron. + v. + adj. + n.：<span class="example">We like hot tea.</span></p>
      <p>5. n. + conj. + n. + v. + n.：<span class="example">John and Amy play games.</span></p>
      <p><strong>從模板 C 演變：</strong></p>
      <p>6. pron. + v. + adv. + adj.：<span class="example">You look very happy.</span></p>
    `,
    practices: [
      {
        type: "fill",
        question: `She reads <span class="blank">___</span> book.`,
        answer: "a",
        options: [
          { word: "a", pos: "冠詞 art." },
          { word: "an", pos: "冠詞 art." },
          { word: "the", pos: "冠詞 art." }
        ],
        words: [
          { word: "She", pos: "pron. 代名詞", cn: "她" },
          { word: "reads", pos: "v. 動詞", cn: "閱讀" },
          { word: "___", pos: "" },
          { word: "book", pos: "n. 名詞", cn: "書" }
        ],
        reason: "book 係單數名詞，冠詞用 a（唔係 an，因為 book 開頭係輔音）。"
      },
      {
        type: "correction",
        question: `改錯：<span class="wrong-sentence">You look happy very.</span> → 輸入正確句子`,
        answer: "You look very happy",
        words: [
          { word: "You", pos: "pron. 代名詞", cn: "你" },
          { word: "look", pos: "v. 動詞", cn: "看" },
          { word: "___", pos: "" },
          { word: "happy", pos: "adj. 形容詞", cn: "開心" }
        ],
        reason: "副詞 very 修飾形容詞 happy，應該放喺形容詞前面：You look very happy。"
      }
    ]
  },
  {
    title: "六、代名詞詳解 (Pronouns)",
    content: `
      <p>只要在指「我、你」，或是前面已經提過同一個人／物品，第二次起就會用代名詞代替，避免重複講一樣的名詞。</p>
      <table>
        <tr><th>名詞類型</th><th>對應代名詞（主詞 ／ 受詞）</th></tr>
        <tr><td>自己（說話的人）</td><td>I ／ me</td></tr>
        <tr><td>對方（聽話的人）</td><td>you ／ you</td></tr>
        <tr><td>單數男性</td><td>he ／ him</td></tr>
        <tr><td>單數女性</td><td>she ／ her</td></tr>
        <tr><td>單數物品、動物、地點</td><td>it ／ it</td></tr>
        <tr><td>我＋其他人（我們）</td><td>we ／ us</td></tr>
        <tr><td>複數人、物品、動物</td><td>they ／ them</td></tr>
      </table>
    `,
    practices: [
      {
        type: "fill",
        question: `Tom is here. <span class="blank">___</span> is happy.`,
        answer: "he",
        options: [
          { word: "he", pos: "代名詞 pron.（主格）" },
          { word: "him", pos: "代名詞 pron.（受格）" },
          { word: "his", pos: "形容詞 adj.（所有格）" }
        ],
        words: [
          { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" },
          { word: "is", pos: "v. 動詞", cn: "是" },
          { word: "here", pos: "adv. 副詞", cn: "這裡" },
          { word: "___", pos: "" },
          { word: "is", pos: "v. 動詞", cn: "是" },
          { word: "happy", pos: "adj. 形容詞", cn: "開心" }
        ],
        reason: "Tom 係單數男性，放句首當主詞用 he。"
      },
      {
        type: "correction",
        question: `改錯：<span class="wrong-sentence">I see he.</span> → 輸入正確句子`,
        answer: "I see him",
        words: [
          { word: "I", pos: "pron. 代名詞", cn: "我" },
          { word: "see", pos: "v. 動詞", cn: "看見" },
          { word: "___", pos: "" }
        ],
        reason: "he 放動詞 see 後面當受詞，要用受詞格 him：I see him。"
      }
    ]
  },
  {
    title: "七、所有格形容詞詳解 (Possessive Adjectives)",
    content: `
      <p>放在<strong>名詞前面</strong>（所有格形容詞 + 名詞），用來表示「誰的」東西。後面一定要接名詞，而且不需要再加 a / an / the。</p>
      <table>
        <tr><th>對應對象</th><th>所有格形容詞</th><th>中文意思</th></tr>
        <tr><td>I（我）</td><td>my</td><td>我的</td></tr>
        <tr><td>you（你／你們）</td><td>your</td><td>你的／你們的</td></tr>
        <tr><td>he（他）</td><td>his</td><td>他的</td></tr>
        <tr><td>she（她）</td><td>her</td><td>她的</td></tr>
        <tr><td>it（它／牠）</td><td>its</td><td>它的／牠的</td></tr>
        <tr><td>we（我們）</td><td>our</td><td>我們的</td></tr>
        <tr><td>they（他們／牠們／它們）</td><td>their</td><td>他們的／牠們的／它們的</td></tr>
      </table>
    `,
    practices: [
      {
        type: "fill",
        question: `This is <span class="blank">___</span> book.`,
        answer: "my",
        options: [
          { word: "my", pos: "形容詞 adj.（所有格）" },
          { word: "I", pos: "代名詞 pron.（主格）" },
          { word: "me", pos: "代名詞 pron.（受格）" }
        ],
        words: [
          { word: "This", pos: "pron. 代名詞", cn: "這" },
          { word: "is", pos: "v. 動詞", cn: "是" },
          { word: "___", pos: "" },
          { word: "book", pos: "n. 名詞", cn: "書" }
        ],
        reason: "I 嘅所有格形容詞係 my，放喺名詞 book 前面。"
      },
      {
        type: "correction",
        question: `改錯：<span class="wrong-sentence">The dog eats it food.</span> → 輸入正確句子`,
        answer: "The dog eats its food",
        words: [
          { word: "The", pos: "art. 冠詞", cn: "這個" },
          { word: "dog", pos: "n. 名詞", cn: "狗" },
          { word: "eats", pos: "v. 動詞", cn: "吃" },
          { word: "___", pos: "" },
          { word: "food", pos: "n. 名詞", cn: "食物" }
        ],
        reason: "it 嘅所有格形容詞係 its（唔係 it），放喺名詞 food 前面：The dog eats its food。"
      }
    ]
  }
];
