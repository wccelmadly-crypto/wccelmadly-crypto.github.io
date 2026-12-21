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
    id: "howToUse",
    title: "二、怎麼用詞性放進句子裡 (How to Use Them)",
    content: `
      <p>• <strong>名詞 (Noun)／代名詞 (Pronoun)</strong>：放句首當「主詞」（誰），或放動詞後當「受詞」（對象）。</p>
      <p>• <strong>動詞 (Verb)</strong>：放在主詞後面，表示動作或狀態。</p>
      <p>• <strong>形容詞 (Adjective)</strong>：放在「名詞前面」，或 <code>is / am / are</code> 後面。</p>
      <p>• <strong>副詞 (Adverb)</strong>：放在「動詞後面」或「形容詞前面」。</p>
      <p>• <strong>冠詞 (Article)</strong>：放在「單數名詞前面」。</p>
      <p>• <strong>介詞 (Preposition)</strong>：放在「時間或地點名詞前面」。</p>
      <p>• <strong>連接詞 (Conjunction)</strong>：放在兩個詞或兩個句子中間。</p>
    `
  },
  {
    id: "templateA",
    title: "三（1）、模板 A：pron./n. + v.（誰＋做什麼）",
    content: `
      <p class="example">He walks.（他走路。）</p>
      <p>• <strong>pron.（代名詞）／n.（名詞）</strong>：放句首當主詞。</p>
      <p>• <strong>v.（動詞）</strong>：放主詞後面。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：He（代名詞）＋ walks（動詞）</p>
    `
  },
  {
    id: "templateB",
    title: "三（2）、模板 B：pron./n. + v. + n.（誰＋做什麼＋什麼對象）",
    content: `
      <p class="example">I drink water.（我喝水。）</p>
      <p>• <strong>pron./n.</strong>：主詞。</p>
      <p>• <strong>v.</strong>：動作。</p>
      <p>• <strong>n.</strong>：動詞後面當受詞。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：I（代名詞）＋ drink（動詞）＋ water（名詞）</p>
    `
  },
  {
    id: "templateC",
    title: "三（3）、模板 C：pron./n. + v. + adj.（誰＋是／看起來＋怎麼樣）",
    content: `
      <p class="example">Cats are cute.（貓很可愛。）</p>
      <p>• <strong>pron./n.</strong>：主詞。</p>
      <p>• <strong>v.</strong>：be 動詞（is / am / are）。</p>
      <p>• <strong>adj.</strong>：放 be 動詞後面。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：Cats（名詞）＋ are（動詞）＋ cute（形容詞）</p>
    `
  },
  {
    id: "evo1",
    title: "三（4）、演變 1：pron. + v. + adv.（代名詞＋動詞＋副詞）",
    content: `
      <p class="example">He walks slowly.（他走得很慢。）</p>
      <p>• 原模板：pron. + v.</p>
      <p>• <strong>adv.（副詞）</strong>：放動詞後面，講動作「點樣做」。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：He（代名詞）＋ walks（動詞）＋ slowly（副詞）</p>
    `
  },
  {
    id: "evo2",
    title: "三（5）、演變 2：n. + v. + prep. + n.（主詞＋動詞＋介詞＋名詞）",
    content: `
      <p class="example">Tom lives in Hong Kong.（Tom 住在香港。）</p>
      <p>• 原模板：pron./n. + v.</p>
      <p>• <strong>prep. + n.</strong>：說明地點。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：Tom（名詞）＋ lives（動詞）＋ in（介詞）＋ Hong Kong（名詞）</p>
    `
  },
  {
    id: "evo3",
    title: "三（6）、演變 3：pron. + v. + art. + n.（代名詞＋動詞＋冠詞＋名詞）",
    content: `
      <p class="example">She reads a book.（她看一本書。）</p>
      <p>• 原模板：pron. + v. + n.</p>
      <p>• <strong>art.（冠詞）</strong>：放喺單數名詞前面。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：She（代名詞）＋ reads（動詞）＋ a（冠詞）＋ book（名詞）</p>
    `
  },
  {
    id: "evo4",
    title: "三（7）、演變 4：pron. + v. + adj. + n.（代名詞＋動詞＋形容詞＋名詞）",
    content: `
      <p class="example">We like hot tea.（我們喜歡熱茶。）</p>
      <p>• 原模板：pron. + v. + n.</p>
      <p>• <strong>adj.（形容詞）</strong>：放名詞前面修飾名詞。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：We（代名詞）＋ like（動詞）＋ hot（形容詞）＋ tea（名詞）</p>
    `
  },
  {
    id: "evo5",
    title: "三（8）、演變 5：n. + conj. + n. + v. + n.（名詞＋連接詞＋名詞＋動詞＋名詞）",
    content: `
      <p class="example">John and Amy play games.（John 和 Amy 玩遊戲。）</p>
      <p>• 原模板：n. + v. + n.</p>
      <p>• <strong>conj.（連接詞）</strong>：連接兩個名詞。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：John（名詞）＋ and（連接詞）＋ Amy（名詞）＋ play（動詞）＋ games（名詞）</p>
    `
  },
  {
    id: "evo6",
    title: "三（9）、演變 6：pron. + v. + adv. + adj.（代名詞＋動詞＋副詞＋形容詞）",
    content: `
      <p class="example">You look very happy.（你看起來非常開心。）</p>
      <p>• 原模板：pron. + v. + adj.</p>
      <p>• <strong>adv.（副詞）</strong>：放形容詞前面修飾形容詞。</p>
      <p style="color:#aaa;font-size:0.9em;">拆解：You（代名詞）＋ look（動詞）＋ very（副詞）＋ happy（形容詞）</p>
    `
  },
  {
    id: "pronouns",
    title: "四、代名詞詳解 (Pronouns)",
    content: `
      <p>用嚟代替前面提過嘅名詞，避免重複。</p>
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
      <p><strong>例句：</strong></p>
      <p class="example">I like him.（我喜歡他。）</p>
      <p style="color:#aaa;font-size:0.9em;">I（代名詞，主詞）＋ like（動詞）＋ him（代名詞，受詞）</p>
      <p class="example">Tom is here. He is happy. I see him.（Tom 在這裡。他很開心。我看到他。）</p>
      <p style="color:#aaa;font-size:0.9em;">Tom（名詞）→ He（主格）；I（主詞）＋ see（動詞）＋ him（受詞）</p>
    `
  },
  {
    id: "reflexive",
    title: "四（2）、反身代名詞 (Reflexive Pronouns)",
    content: `
      <p>如果主詞同受詞係<strong>同一個人</strong>，英文要用反身代名詞（例如 myself）。</p>
      <table>
        <tr><th>主詞</th><th>反身代名詞</th><th>中文</th></tr>
        <tr><td>I</td><td>myself</td><td>我自己</td></tr>
        <tr><td>you</td><td>yourself / yourselves</td><td>你自己／你們自己</td></tr>
        <tr><td>he</td><td>himself</td><td>他自己</td></tr>
        <tr><td>she</td><td>herself</td><td>她自己</td></tr>
        <tr><td>it</td><td>itself</td><td>它自己</td></tr>
        <tr><td>we</td><td>ourselves</td><td>我們自己</td></tr>
        <tr><td>they</td><td>themselves</td><td>他們自己</td></tr>
      </table>
      <p><strong>例句：</strong></p>
      <p class="example">I want to help myself.（我想幫我自己。）</p>
      <p class="example">He teaches himself.（他自學。）</p>
      <p class="example">We enjoy ourselves.（我們玩得很開心。）</p>
    `
  },
  {
    id: "possessive",
    title: "五、所有格形容詞詳解 (Possessive Adjectives)",
    content: `
      <p>放喺名詞前面，表示「誰的」：<strong>所有格形容詞 + 名詞</strong>。後面一定要有名詞，唔使再加 a / an / the。</p>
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
      <p><strong>例句：</strong></p>
      <p class="example">This is my book.（這是我的書。）</p>
      <p class="example">Tom washes his car.（Tom 洗他的車。）</p>
      <p class="example">We clean our room.（我們打掃我們的房間。）</p>
    `
  },
  {
    id: "beVerb1",
    title: "六、be 動詞（am / is / are）",
    content: `
      <table>
        <tr><th>主詞</th><th>be 動詞</th><th>例子</th></tr>
        <tr><td>I</td><td>am</td><td>I am happy.（我很開心。）</td></tr>
        <tr><td>you</td><td>are</td><td>You are tall.（你很高。）</td></tr>
        <tr><td>he / she / it／單數名詞</td><td>is</td><td>He is Tom.（他是 Tom。）</td></tr>
        <tr><td>we / they／複數名詞</td><td>are</td><td>They are friends.（他們是朋友。）</td></tr>
      </table>
      <p><strong>小提醒：</strong>句子已有動作動詞，就唔好再加 is / am / are（❌ I am like apple. ✅ I like apple.）</p>
    `
  },
  {
    id: "beVerb2",
    title: "六（2）、原形 be：命令／建議／禁止",
    content: `
      <p>冇主詞、直接用命令或建議時，用原形 <strong>be</strong>：</p>
      <p class="example">Be happy.（開心一點。）</p>
      <p class="example">Don't be sad.（不要難過。）</p>
      <p style="color:#aaa;font-size:0.9em;">Be（動詞）＋ happy（形容詞）；Don't（助動詞）＋ be（動詞）＋ sad（形容詞）</p>
    `
  },
  {
    id: "modal1",
    title: "七、情態助動詞 (Modal Auxiliary Verbs)",
    content: `
      <p>情態助動詞放喺動詞前面，表達語氣、態度或可能性。後面<strong>必須接原形動詞</strong>（be 動詞要寫 <strong>be</strong>，唔寫 is/am/are）。</p>
      <table>
        <tr><th>助動詞</th><th>意思</th></tr>
        <tr><td>can / could</td><td>可以／能夠／禮貌請求</td></tr>
        <tr><td>will / would</td><td>將會／願意／禮貌請求</td></tr>
        <tr><td>must / should</td><td>必須／應該</td></tr>
        <tr><td>may / might</td><td>可以／也許／可能</td></tr>
      </table>
      <p style="color:#aaa;font-size:0.9em;">模板：主詞 + aux. v. + 原形動詞</p>
    `
  },
  {
    id: "modal2",
    title: "七（2）、情態助動詞造句示範",
    content: `
      <p class="example">She can swim.（她會游泳。）</p>
      <p class="example">He will be happy.（他會開心。）</p>
      <p class="example">We should be quiet.（我們應該保持安靜。）</p>
      <p style="color:#aaa;font-size:0.9em;">❌ He will is happy. ✅ He will be happy.</p>
    `
  },
  {
    id: "verbS1",
    title: "八、一般動詞第三人稱單數加 -s",
    content: `
      <p>主詞係 <strong>he / she / it／單數名詞</strong> ➔ 動詞要加 <strong>-s</strong>。</p>
      <p>主詞係 <strong>I / you / we / they／複數名詞</strong> ➔ 動詞唔加 -s。</p>
      <table>
        <tr><th>原形</th><th>第三人稱單數</th></tr>
        <tr><td>have</td><td>has</td></tr>
        <tr><td>go</td><td>goes</td></tr>
        <tr><td>eat</td><td>eats</td></tr>
        <tr><td>drink</td><td>drinks</td></tr>
        <tr><td>play</td><td>plays</td></tr>
        <tr><td>read</td><td>reads</td></tr>
        <tr><td>run</td><td>runs</td></tr>
        <tr><td>sleep</td><td>sleeps</td></tr>
      </table>
    `
  },
  {
    id: "verbS2",
    title: "八（2）、-s 造句示範與重要提醒",
    content: `
      <p class="example">He has a dog. / They have a dog.</p>
      <p class="example">She goes to school. / We go to school.</p>
      <p class="example">Tom eats an apple. / I eat an apple.</p>
      <p class="example">My dog runs fast. / We run fast.</p>
      <p><strong>重要提醒：</strong>複數名詞（例如 Cats）當 they 用：be 動詞用 are；一般動詞唔加 -s。</p>
      <p style="color:#aaa;font-size:0.9em;">❌ Cats is cute. ✅ Cats are cute.　❌ Cats sleeps. ✅ Cats sleep.</p>
    `
  }
];
