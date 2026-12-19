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
      <p class="example">I exercise.（我運動。）</p>
      <p>• <strong>代名詞 (Pronoun)／名詞 (Noun)</strong>：放句首當「主詞」（誰）。</p>
      <p>• <strong>動詞 (Verb)</strong>：放在主詞後面，表示動作或狀態。</p>
    `,
    practices: [
      {
        type: "fill",
        question: `I <span class="blank">___</span>.`,
        answer: "walk",
        sentenceCn: "我走路。",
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
        question: `改錯：<span class="wrong-sentence">walk I.</span> → 輸入正確句子`,
        answer: "I walk",
        sentenceCn: "我走路。",
        words: [
          { word: "walk", pos: "v. 動詞", cn: "走路" },
          { word: "I", pos: "pron. 代名詞", cn: "我" }
        ],
        reason: "呢句係模板 A（pron. + v.）。I 係代名詞（主詞），要放句首；walk 係動詞，要放主詞後面，所以係 I walk。"
      },
      {
        type: "fill",
        question: `She <span class="blank">___</span>.`,
        answer: "runs",
        sentenceCn: "她跑步。",
        options: [
          { word: "runs", pos: "動詞 v." },
          { word: "happy", pos: "形容詞 adj." },
          { word: "book", pos: "名詞 n." }
        ],
        words: [
          { word: "She", pos: "pron. 代名詞", cn: "她" },
          { word: "___", pos: "" }
        ],
        reason: "呢句係模板 A（pron. + v.）。She 係代名詞（主詞），後面要放動詞。runs（跑）係動詞，所以填 runs。"
      },
      {
        type: "correction",
        question: `改錯：<span class="wrong-sentence">runs She.</span> → 輸入正確句子`,
        answer: "She runs",
        sentenceCn: "她跑步。",
        words: [
          { word: "runs", pos: "v. 動詞", cn: "跑" },
          { word: "She", pos: "pron. 代名詞", cn: "她" }
        ],
        reason: "呢句係模板 A（pron. + v.）。She 係代名詞（主詞），要放句首；runs 係動詞，要放主詞後面，所以係 She runs。"
      }
    ]
  },
  {
    title: "三、模板 B：pron./n. + v. + n.（誰＋做什麼＋什麼對象）",
    content: `
      <p class="example">I eat apples.（我吃蘋果。）</p>
      <p>• <strong>代名詞 (Pronoun)／名詞 (Noun)</strong>：放句首當「主詞」。</p>
      <p>• <strong>動詞 (Verb)</strong>：放在主詞後面。</p>
      <p>• <strong>名詞 (Noun)</strong>：放動詞後面當「受詞」（對象）。</p>
    `,
    practices: [
      {
        type: "fill",
        question: `I <span class="blank">___</span> water.`,
        answer: "drink",
        sentenceCn: "我喝水。",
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
        question: `改錯：<span class="wrong-sentence">I water drink.</span> → 輸入正確句子`,
        answer: "I drink water",
        sentenceCn: "我喝水。",
        words: [
          { word: "I", pos: "pron. 代名詞", cn: "我" },
          { word: "water", pos: "n. 名詞", cn: "水" },
          { word: "drink", pos: "v. 動詞", cn: "喝" }
        ],
        reason: "模板 B 係 pron. + v. + n.：I（主詞）+ drink（動詞）+ water（受詞）。動詞要放喺主詞同受詞中間，所以係 I drink water。"
      },
      {
        type: "fill",
        question: `She reads <span class="blank">___</span>.`,
        answer: "books",
        sentenceCn: "她閱讀書籍。",
        options: [
          { word: "books", pos: "名詞 n." },
          { word: "reads", pos: "動詞 v." },
          { word: "happy", pos: "形容詞 adj." }
        ],
        words: [
          { word: "She", pos: "pron. 代名詞", cn: "她" },
          { word: "reads", pos: "v. 動詞", cn: "閱讀" },
          { word: "___", pos: "" }
        ],
        reason: "呢句係模板 B（pron. + v. + n.）。She 係代名詞（主詞），reads 係動詞，動詞後面要放名詞（受詞）。books（書）係名詞，所以填 books。"
      },
      {
        type: "correction",
        question: `改錯：<span class="wrong-sentence">books reads She.</span> → 輸入正確句子`,
        answer: "She reads books",
        sentenceCn: "她閱讀書籍。",
        words: [
          { word: "books", pos: "n. 名詞", cn: "書" },
          { word: "reads", pos: "v. 動詞", cn: "閱讀" },
          { word: "She", pos: "pron. 代名詞", cn: "她" }
        ],
        reason: "模板 B 係 pron. + v. + n.：She（主詞）+ reads（動詞）+ books（受詞）。所以係 She reads books。"
      }
    ]
  },
  {
    title: "四、模板 C：pron./n. + v. + adj.（誰＋是／看起來＋怎麼樣）",
    content: `
      <p class="example">He is tall.（他很高。）</p>
      <p>• <strong>代名詞 (Pronoun)／名詞 (Noun)</strong>：放句首當「主詞」。</p>
      <p>• <strong>動詞 (Verb)</strong>：放在主詞後面（be 動詞 is / am / are）。</p>
      <p>• <strong>形容詞 (Adjective)</strong>：放在 is / am / are 後面。</p>
    `,
    practices: [
      {
        type: "fill",
        question: `Cats are <span class="blank">___</span>.`,
        answer: "cute",
        sentenceCn: "貓很可愛。",
        options: [
          { word: "cute", pos: "形容詞 adj." },
          { word: "cat", pos: "名詞 n." },
          { word: "are", pos: "動詞 v." }
        ],
        words: [
          { word: "Cats", pos: "n. 名詞", cn: "貓" },
          { word: "are", pos: "v. 動詞", cn: "是" },
          { word: "___", pos: "" }
        ],
        reason: "呢句係模板 C（n. + v. + adj.）。Cats 係名詞（主詞），are 係 be 動詞，be 動詞後面要放形容詞。cute（可愛）係形容詞，所以填 cute。"
      },
      {
        type: "correction",
        question: `改錯：<span class="wrong-sentence">happy are cats.</span> → 輸入正確句子`,
        answer: "Cats are happy",
        sentenceCn: "貓很開心。",
        words: [
          { word: "happy", pos: "adj. 形容詞", cn: "開心" },
          { word: "are", pos: "v. 動詞", cn: "是" },
          { word: "cats", pos: "n. 名詞", cn: "貓" }
        ],
        reason: "呢句係模板 C（n. + v. + adj.）。Cats 係名詞（主詞）要放句首；are 係 be 動詞放主詞後面；happy 係形容詞放最後，所以係 Cats are happy。"
      },
      {
        type: "fill",
        question: `He is <span class="blank">___</span>.`,
        answer: "tall",
        sentenceCn: "他很高。",
        options: [
          { word: "tall", pos: "形容詞 adj." },
          { word: "he", pos: "代名詞 pron." },
          { word: "is", pos: "動詞 v." }
        ],
        words: [
          { word: "He", pos: "pron. 代名詞", cn: "他" },
          { word: "is", pos: "v. 動詞", cn: "是" },
          { word: "___", pos: "" }
        ],
        reason: "呢句係模板 C（pron. + v. + adj.）。He 係代名詞（主詞），is 係 be 動詞，be 動詞後面要放形容詞。tall（高）係形容詞，所以填 tall。"
      },
      {
        type: "correction",
        question: `改錯：<span class="wrong-sentence">tall is He.</span> → 輸入正確句子`,
        answer: "He is tall",
        sentenceCn: "他很高。",
        words: [
          { word: "tall", pos: "adj. 形容詞", cn: "高" },
          { word: "is", pos: "v. 動詞", cn: "是" },
          { word: "He", pos: "pron. 代名詞", cn: "他" }
        ],
        reason: "呢句係模板 C（pron. + v. + adj.）。He 係代名詞（主詞）要放句首；is 係 be 動詞放主詞後面；tall 係形容詞放最後，所以係 He is tall。"
      }
    ]
  },
  {
    title: "五、演變模板（加入 adj/adv/art/prep/conj）",
    content: `
      <p><strong>先睇詞性縮寫：</strong></p>
      <p>• <strong>pron.</strong> = 代名詞（I / you / he / she…）　<strong>n.</strong> = 名詞（人、事、物）　<strong>v.</strong> = 動詞（動作或狀態）</p>
      <p>• <strong>adj.</strong> = 形容詞（修飾名詞）　<strong>adv.</strong> = 副詞（修飾動詞或形容詞）</p>
      <p>• <strong>art.</strong> = 冠詞（放在名詞前）　<strong>prep.</strong> = 介詞（in / on / at / to…）　<strong>conj.</strong> = 連接詞（and / but / or…）</p>

      <p><strong>從模板 A 演變：</strong></p>
      <p>1. pron.（代名詞）+ v.（動詞）+ adv.（副詞）：<span class="example">I run quickly.</span><br><span style="color:#aaa;font-size:0.9em;">I（代名詞）＋ run（動詞）＋ quickly（副詞）</span></p>
      <p>2. n.（名詞／主詞）+ v.（動詞）+ prep.（介詞）+ n.（名詞）：<span class="example">I live in Hong Kong.</span><br><span style="color:#aaa;font-size:0.9em;">I（代名詞，做句首主詞）＋ live（動詞）＋ in（介詞）＋ Hong Kong（名詞）</span></p>

      <p><strong>從模板 B 演變：</strong></p>
      <p>3. pron.（代名詞）+ v.（動詞）+ art.（冠詞）+ n.（名詞）：<span class="example">I eat an apple.</span><br><span style="color:#aaa;font-size:0.9em;">I（代名詞）＋ eat（動詞）＋ an（冠詞）＋ apple（名詞）</span></p>
      <p>4. pron.（代名詞）+ v.（動詞）+ adj.（形容詞）+ n.（名詞）：<span class="example">We like hot tea.</span><br><span style="color:#aaa;font-size:0.9em;">We（代名詞）＋ like（動詞）＋ hot（形容詞）＋ tea（名詞）</span></p>
      <p>5. n.（名詞）+ conj.（連接詞）+ n.（名詞）+ v.（動詞）+ n.（名詞）：<span class="example">John and Amy play games.</span><br><span style="color:#aaa;font-size:0.9em;">John（名詞）＋ and（連接詞）＋ Amy（名詞）＋ play（動詞）＋ games（名詞）</span></p>

      <p><strong>從模板 C 演變：</strong></p>
      <p>6. pron.（代名詞）+ v.（動詞）+ adv.（副詞）+ adj.（形容詞）：<span class="example">She feels very tired.</span><br><span style="color:#aaa;font-size:0.9em;">She（代名詞）＋ feels（動詞）＋ very（副詞）＋ tired（形容詞）</span></p>
    `,
    practices: [
      {
        type: "fill",
        question: `I run <span class="blank">___</span>.`,
        answer: "quickly",
        sentenceCn: "我快速地跑。",
        options: [
          { word: "quickly", pos: "adv. 副詞" },
          { word: "happy", pos: "adj. 形容詞" },
          { word: "books", pos: "n. 名詞" }
        ],
        words: [
          { word: "I", pos: "pron. 代名詞", cn: "我" },
          { word: "run", pos: "v. 動詞", cn: "跑" },
          { word: "___", pos: "" }
        ],
        reason: "呢句係模板 A 演變：pron.（代名詞）+ v.（動詞）+ adv.（副詞）。run 係動詞，後面要放副詞修飾動作。quickly（快速地）係副詞，所以填 quickly。"
      },
      {
        type: "fill",
        question: `I live <span class="blank">___</span> Hong Kong.`,
        answer: "in",
        sentenceCn: "我住在香港。",
        options: [
          { word: "in", pos: "prep. 介詞" },
          { word: "hot", pos: "adj. 形容詞" },
          { word: "book", pos: "n. 名詞" }
        ],
        words: [
          { word: "I", pos: "pron. 代名詞", cn: "我" },
          { word: "live", pos: "v. 動詞", cn: "居住" },
          { word: "___", pos: "" },
          { word: "Hong Kong", pos: "n. 名詞", cn: "香港" }
        ],
        reason: "呢句係模板 A 演變：n.（名詞）+ v.（動詞）+ prep.（介詞）+ n.（名詞）。live 係動詞，Hong Kong 係名詞（地點），中間要放介詞 in，所以填 in。"
      },
      {
        type: "fill",
        question: `I read <span class="blank">___</span> book.`,
        answer: "a",
        sentenceCn: "我閱讀一本書。",
        options: [
          { word: "a", pos: "art. 冠詞" },
          { word: "cute", pos: "adj. 形容詞" },
          { word: "apple", pos: "n. 名詞" }
        ],
        words: [
          { word: "I", pos: "pron. 代名詞", cn: "我" },
          { word: "read", pos: "v. 動詞", cn: "閱讀" },
          { word: "___", pos: "" },
          { word: "book", pos: "n. 名詞", cn: "書" }
        ],
        reason: "呢句係模板 B 演變：pron.（代名詞）+ v.（動詞）+ art.（冠詞）+ n.（名詞）。book 係名詞，前面要放冠詞。a 係冠詞，所以填 a。"
      },
      {
        type: "fill",
        question: `We like <span class="blank">___</span> tea.`,
        answer: "hot",
        sentenceCn: "我們喜歡熱茶。",
        options: [
          { word: "hot", pos: "adj. 形容詞" },
          { word: "tea", pos: "n. 名詞" },
          { word: "like", pos: "v. 動詞" }
        ],
        words: [
          { word: "We", pos: "pron. 代名詞", cn: "我們" },
          { word: "like", pos: "v. 動詞", cn: "喜歡" },
          { word: "___", pos: "" },
          { word: "tea", pos: "n. 名詞", cn: "茶" }
        ],
        reason: "呢句係模板 B 演變：pron.（代名詞）+ v.（動詞）+ adj.（形容詞）+ n.（名詞）。tea 係名詞，前面要放形容詞修飾。hot（熱）係形容詞，所以填 hot。"
      },
      {
        type: "fill",
        question: `John <span class="blank">___</span> Amy play games.`,
        answer: "and",
        sentenceCn: "John 和 Amy 玩遊戲。",
        options: [
          { word: "and", pos: "conj. 連接詞" },
          { word: "play", pos: "v. 動詞" },
          { word: "games", pos: "n. 名詞" }
        ],
        words: [
          { word: "John", pos: "n. 名詞", cn: "John（人名）" },
          { word: "___", pos: "" },
          { word: "Amy", pos: "n. 名詞", cn: "Amy（人名）" },
          { word: "play", pos: "v. 動詞", cn: "玩" },
          { word: "games", pos: "n. 名詞", cn: "遊戲" }
        ],
        reason: "呢句係模板 B 演變：n.（名詞）+ conj.（連接詞）+ n.（名詞）+ v.（動詞）+ n.（名詞）。John 同 Amy 係兩個名詞，要用連接詞 and 連接，所以填 and。"
      },
      {
        type: "correction",
        question: `改錯：<span class="wrong-sentence">You look happy very.</span> → 輸入正確句子`,
        answer: "You look very happy",
        sentenceCn: "你看起來非常開心。",
        words: [
          { word: "You", pos: "pron. 代名詞", cn: "你" },
          { word: "look", pos: "v. 動詞", cn: "看起來" },
          { word: "happy", pos: "adj. 形容詞", cn: "開心" },
          { word: "very", pos: "adv. 副詞", cn: "非常" }
        ],
        reason: "呢句係模板 C 演變：pron.（代名詞）+ v.（動詞）+ adv.（副詞）+ adj.（形容詞）。副詞 very 修飾形容詞 happy，應該放喺形容詞前面：You look very happy。"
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
        answer: "He",
        sentenceCn: "Tom 在這裡。他很開心。",
        options: [
          { word: "He", pos: "代名詞 pron.（主格）" },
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
        reason: "Tom 係單數男性，放句首當主詞用 He。"
      },
      {
        type: "correction",
        question: `改錯：<span class="wrong-sentence">I see he.</span> → 輸入正確句子`,
        answer: "I see him",
        sentenceCn: "我看見他。",
        words: [
          { word: "I", pos: "pron. 代名詞", cn: "我" },
          { word: "see", pos: "v. 動詞", cn: "看見" },
          { word: "he", pos: "pron. 代名詞", cn: "他（主格）" }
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
        sentenceCn: "這是我的書。",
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
        question: `改錯：<span class="wrong-sentence">This is it food.</span> → 輸入正確句子`,
        answer: "This is its food",
        sentenceCn: "這是它的食物。",
        words: [
          { word: "This", pos: "pron. 代名詞", cn: "這" },
          { word: "is", pos: "v. 動詞", cn: "是" },
          { word: "it", pos: "pron. 代名詞", cn: "它" },
          { word: "food", pos: "n. 名詞", cn: "食物" }
        ],
        reason: "it 嘅所有格形容詞係 its（唔係 it），放喺名詞 food 前面：This is its food。"
      }
    ]
  }
];
