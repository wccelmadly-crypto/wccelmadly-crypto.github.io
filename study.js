const studyPoints = [
  {
    id: "basics",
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
    `
  },
  {
    id: "templateA",
    title: "二、模板 A：pron./n. + v.（誰＋做什麼）",
    content: `
      <p class="example">I exercise.（我運動。）</p>
      <p>• <strong>代名詞 (Pronoun)／名詞 (Noun)</strong>：放句首當「主詞」（誰）。</p>
      <p>• <strong>動詞 (Verb)</strong>：放在主詞後面，表示動作或狀態。</p>
    `
  },
  {
    id: "templateB",
    title: "三、模板 B：pron./n. + v. + n.（誰＋做什麼＋什麼對象）",
    content: `
      <p class="example">I eat apples.（我吃蘋果。）</p>
      <p>• <strong>代名詞 (Pronoun)／名詞 (Noun)</strong>：放句首當「主詞」。</p>
      <p>• <strong>動詞 (Verb)</strong>：放在主詞後面。</p>
      <p>• <strong>名詞 (Noun)</strong>：放動詞後面當「受詞」（對象）。</p>
    `
  },
  {
    id: "templateC",
    title: "四、模板 C：pron./n. + v. + adj.（誰＋是／看起來＋怎麼樣）",
    content: `
      <p class="example">He is tall.（他很高。）</p>
      <p>• <strong>代名詞 (Pronoun)／名詞 (Noun)</strong>：放句首當「主詞」。</p>
      <p>• <strong>動詞 (Verb)</strong>：放在主詞後面（be 動詞 is / am / are）。</p>
      <p>• <strong>形容詞 (Adjective)</strong>：放在 is / am / are 後面。</p>
    `
  },
  {
    id: "evo1",
    title: "五（1）、演變模板：pron. + v. + adv.（代名詞＋動詞＋副詞）",
    content: `
      <p class="example">I run quickly.（我快速地跑。）</p>
      <p>• <strong>pron.（代名詞）</strong>：做主詞（誰）。</p>
      <p>• <strong>v.（動詞）</strong>：表示動作。</p>
      <p>• <strong>adv.（副詞）</strong>：修飾動詞，講動作「點樣做」。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：I（代名詞）＋ run（動詞）＋ quickly（副詞）</p>
    `
  },
  {
    id: "evo2",
    title: "五（2）、演變模板：n./pron. + v. + prep. + n.（主詞＋動詞＋介詞＋名詞）",
    content: `
      <p class="example">I live in Hong Kong.（我住在香港。）</p>
      <p>• <strong>n./pron.（名詞／代名詞）</strong>：做主詞。</p>
      <p>• <strong>v.（動詞）</strong>：表示動作或狀態。</p>
      <p>• <strong>prep.（介詞）</strong>：表示地點／位置（in / on / at / to…）。</p>
      <p>• <strong>n.（名詞）</strong>：介詞後面嘅地點／對象。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：I（代名詞，做主詞）＋ live（動詞）＋ in（介詞）＋ Hong Kong（名詞）</p>
    `
  },
  {
    id: "evo3",
    title: "五（3）、演變模板：pron. + v. + art. + n.（代名詞＋動詞＋冠詞＋名詞）",
    content: `
      <p class="example">I eat an apple.（我吃一個蘋果。）</p>
      <p>• <strong>pron.（代名詞）</strong>：主詞。</p>
      <p>• <strong>v.（動詞）</strong>：動作。</p>
      <p>• <strong>art.（冠詞）</strong>：放喺單數名詞前面（a / an / the）。</p>
      <p>• <strong>n.（名詞）</strong>：受詞。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：I（代名詞）＋ eat（動詞）＋ an（冠詞）＋ apple（名詞）</p>
    `
  },
  {
    id: "evo4",
    title: "五（4）、演變模板：pron. + v. + adj. + n.（代名詞＋動詞＋形容詞＋名詞）",
    content: `
      <p class="example">We like hot tea.（我們喜歡熱茶。）</p>
      <p>• <strong>pron.（代名詞）</strong>：主詞。</p>
      <p>• <strong>v.（動詞）</strong>：動作。</p>
      <p>• <strong>adj.（形容詞）</strong>：放喺名詞前面，修飾名詞。</p>
      <p>• <strong>n.（名詞）</strong>：受詞。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：We（代名詞）＋ like（動詞）＋ hot（形容詞）＋ tea（名詞）</p>
    `
  },
  {
    id: "evo5",
    title: "五（5）、演變模板：n. + conj. + n. + v. + n.（名詞＋連接詞＋名詞＋動詞＋名詞）",
    content: `
      <p class="example">John and Amy play games.（John 和 Amy 玩遊戲。）</p>
      <p>• <strong>n.（名詞）</strong>：主詞（人物）。</p>
      <p>• <strong>conj.（連接詞）</strong>：連接兩個名詞（and / but / or）。</p>
      <p>• <strong>v.（動詞）</strong>：動作。</p>
      <p>• <strong>n.（名詞）</strong>：受詞。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：John（名詞）＋ and（連接詞）＋ Amy（名詞）＋ play（動詞）＋ games（名詞）</p>
    `
  },
  {
    id: "evo6",
    title: "五（6）、演變模板：pron. + v. + adv. + adj.（代名詞＋動詞＋副詞＋形容詞）",
    content: `
      <p class="example">She feels very tired.（她感到很疲倦。）</p>
      <p>• <strong>pron.（代名詞）</strong>：主詞。</p>
      <p>• <strong>v.（動詞）</strong>：表示狀態／看起來（feel / look）。</p>
      <p>• <strong>adv.（副詞）</strong>：修飾形容詞，放喺形容詞前面（very）。</p>
      <p>• <strong>adj.（形容詞）</strong>：放喺動詞後面。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：She（代名詞）＋ feels（動詞）＋ very（副詞）＋ tired（形容詞）</p>
    `
  },
  {
    id: "pronouns",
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
    `
  },
  {
    id: "possessive",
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
    `
  }
];
