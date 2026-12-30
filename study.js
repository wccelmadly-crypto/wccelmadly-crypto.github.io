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
      <p>• <strong>形容詞 (Adjective)</strong>：放在「名詞前面」，或 <span class="inline-word">is / am / are</span> 後面。</p>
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
      <p>• <span class="inline-word">He</span> (pron.)代名詞 + <span class="inline-word">walks</span> (v.)動詞</p>
    `
  },
  {
    id: "templateB",
    title: "三（2）、模板 B：pron./n. + v. + n.（誰＋做什麼＋什麼對象）",
    content: `
      <p class="example">I drink water.（我喝水。）</p>
      <p>• <span class="inline-word">I</span> (pron.)代名詞 + <span class="inline-word">drink</span> (v.)動詞 + <span class="inline-word">water</span> (n.)名詞</p>
    `
  },
  {
    id: "templateC",
    title: "三（3）、模板 C：pron./n. + v. + adj.（誰＋是／看起來＋怎麼樣）",
    content: `
      <p class="example">Cats are cute.（貓很可愛。）</p>
      <p>• <span class="inline-word">Cats</span> (n.)名詞 + <span class="inline-word">are</span> (v.)動詞 + <span class="inline-word">cute</span> (adj.)形容詞</p>
    `
  },
  {
    id: "evo1",
    title: "三（4）、演變 1：pron. + v. + adv.",
    content: `
      <p><strong>從模板 A 演變（原模板：pron./n. + v.）</strong></p>
      <div class="formula">pron. + v. + adv.<br>　　　　　　 ↑ 新增 adv.</div>
      <p class="example">He walks slowly.（他走得很慢。）</p>
      <p>• <span class="inline-word">He</span> (pron.)代名詞 + <span class="inline-word">walks</span> (v.)動詞 + <span class="inline-word">slowly</span> (adv.)副詞</p>
    `
  },
  {
    id: "evo2",
    title: "三（5）、演變 2：n. + v. + prep. + n.",
    content: `
      <p><strong>從模板 A 演變（原模板：pron./n. + v.）</strong></p>
      <div class="formula">n. + v. + prep. + n.<br>　　　　↑ 新增 prep. + n.（說明地點）</div>
      <p class="example">Tom lives in Hong Kong.（Tom 住在香港。）</p>
      <p>• <span class="inline-word">Tom</span> (n.)名詞 + <span class="inline-word">lives</span> (v.)動詞 + <span class="inline-word">in</span> (prep.)介詞 + <span class="inline-word">Hong Kong</span> (n.)名詞</p>
    `
  },
  {
    id: "evo3",
    title: "三（6）、演變 3：pron. + v. + art. + n.",
    content: `
      <p><strong>從模板 B 演變（原模板：pron./n. + v. + n.）</strong></p>
      <div class="formula">pron. + v. + art. + n.<br>　　　　　　 ↑ 新增 art.</div>
      <p class="example">She reads a book.（她看一本書。）</p>
      <p>• <span class="inline-word">She</span> (pron.)代名詞 + <span class="inline-word">reads</span> (v.)動詞 + <span class="inline-word">a</span> (art.)冠詞 + <span class="inline-word">book</span> (n.)名詞</p>
    `
  },
  {
    id: "evo4",
    title: "三（7）、演變 4：pron. + v. + adj. + n.",
    content: `
      <p><strong>從模板 B 演變（原模板：pron./n. + v. + n.）</strong></p>
      <div class="formula">pron. + v. + adj. + n.<br>　　　　　　 ↑ 新增 adj.</div>
      <p class="example">We like hot tea.（我們喜歡熱茶。）</p>
      <p>• <span class="inline-word">We</span> (pron.)代名詞 + <span class="inline-word">like</span> (v.)動詞 + <span class="inline-word">hot</span> (adj.)形容詞 + <span class="inline-word">tea</span> (n.)名詞</p>
    `
  },
  {
    id: "evo5",
    title: "三（8）、演變 5：n. + conj. + n. + v. + n.",
    content: `
      <p><strong>從模板 B 演變（原模板：pron./n. + v. + n.）</strong></p>
      <div class="formula">n. + conj. + n. + v. + n.<br>↑ 原本 n. 換成 n. + conj. + n.</div>
      <p class="example">John and Amy play games.（John 和 Amy 玩遊戲。）</p>
      <p>• <span class="inline-word">John</span> (n.)名詞 + <span class="inline-word">and</span> (conj.)連接詞 + <span class="inline-word">Amy</span> (n.)名詞 + <span class="inline-word">play</span> (v.)動詞 + <span class="inline-word">games</span> (n.)名詞</p>
    `
  },
  {
    id: "evo6",
    title: "三（9）、演變 6：pron. + v. + adv. + adj.",
    content: `
      <p><strong>從模板 C 演變（原模板：pron./n. + v. + adj.）</strong></p>
      <div class="formula">pron. + v. + adv. + adj.<br>　　　　　　 ↑ 新增 adv.</div>
      <p class="example">You look very happy.（你看起來非常開心。）</p>
      <p>• <span class="inline-word">You</span> (pron.)代名詞 + <span class="inline-word">look</span> (v.)動詞 + <span class="inline-word">very</span> (adv.)副詞 + <span class="inline-word">happy</span> (adj.)形容詞</p>
    `
  },
  {
    id: "pronouns",
    title: "四、代名詞詳解 (Pronouns)",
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
      <p><strong>小提醒</strong>：同一個句子裡<strong>可以同時放兩個代名詞</strong>，<br>
      <span style="display:inline-block; background:linear-gradient(90deg, #FFC107, #FF9800); color:#1a1a1a; font-weight:900; padding:6px 14px; border-radius:20px; box-shadow:0 0 14px rgba(255,193,7,0.75); font-size:1.05em; margin:6px 0; letter-spacing:0.5px;">👉 動詞前＝主詞，動詞後＝受詞 👈</span><br>
      例如 <span class="inline-word">I like him.</span></p>
      <p><strong>造句示範（前 3 句示範同一句裡放兩個代名詞；後 4 句用底線標出互相指代的名詞與代名詞）：</strong></p>
      <p class="example">1. I like him.（我喜歡他。）</p>
      <p>• <span class="inline-word">I</span> (pron.)代名詞（主詞）+ <span class="inline-word">like</span> (v.)動詞 + <span class="inline-word">him</span> (pron.)代名詞（受詞）</p>
      <p class="example">2. She sees me.（她看到我。）</p>
      <p>• <span class="inline-word">She</span> (pron.)代名詞（主詞）+ <span class="inline-word">sees</span> (v.)動詞 + <span class="inline-word">me</span> (pron.)代名詞（受詞）</p>
      <p class="example">3. We help them.（我們幫助他們。）</p>
      <p>• <span class="inline-word">We</span> (pron.)代名詞（主詞）+ <span class="inline-word">help</span> (v.)動詞 + <span class="inline-word">them</span> (pron.)代名詞（受詞）</p>
      <p class="example">4. <u style="text-decoration-color:#FFC107;">Tom</u> is here. <strong><u style="text-decoration-color:#FFC107;">He</u></strong> is happy. I see <strong><u style="text-decoration-color:#FFC107;">him</u></strong>.（Tom 在這裡。他很開心。我看到他。）</p>
      <p>• <span class="inline-word">Tom</span> (n.)名詞 + <span class="inline-word">is</span> (v.)動詞 + <span class="inline-word">here</span> (adv.)副詞 ／ <span class="inline-word">He</span> (pron.)代名詞 + <span class="inline-word">is</span> (v.)動詞 + <span class="inline-word">happy</span> (adj.)形容詞 ／ <span class="inline-word">I</span> (pron.)代名詞 + <span class="inline-word">see</span> (v.)動詞 + <span class="inline-word">him</span> (pron.)代名詞</p>
      <p class="example">5. <u style="text-decoration-color:#FFC107;">Amy</u> is tall. <strong><u style="text-decoration-color:#FFC107;">She</u></strong> runs fast. I know <strong><u style="text-decoration-color:#FFC107;">her</u></strong>.（Amy 很高。她跑得快。我認識她。）</p>
      <p>• <span class="inline-word">Amy</span> (n.)名詞 + <span class="inline-word">is</span> (v.)動詞 + <span class="inline-word">tall</span> (adj.)形容詞 ／ <span class="inline-word">She</span> (pron.)代名詞 + <span class="inline-word">runs</span> (v.)動詞 + <span class="inline-word">fast</span> (adv.)副詞 ／ <span class="inline-word">I</span> (pron.)代名詞 + <span class="inline-word">know</span> (v.)動詞 + <span class="inline-word">her</span> (pron.)代名詞</p>
      <p class="example">6. This is <u style="text-decoration-color:#FFC107;">an</u> <u style="text-decoration-color:#FFC107;">apple</u>. <strong><u style="text-decoration-color:#FFC107;">It</u></strong> is red. I eat <strong><u style="text-decoration-color:#FFC107;">it</u></strong>.（這是一顆蘋果。它是紅色的。我吃它。）</p>
      <p>• <span class="inline-word">This</span> (pron.)代名詞 + <span class="inline-word">is</span> (v.)動詞 + <span class="inline-word">an</span> (art.)冠詞 + <span class="inline-word">apple</span> (n.)名詞 ／ <span class="inline-word">It</span> (pron.)代名詞 + <span class="inline-word">is</span> (v.)動詞 + <span class="inline-word">red</span> (adj.)形容詞 ／ <span class="inline-word">I</span> (pron.)代名詞 + <span class="inline-word">eat</span> (v.)動詞 + <span class="inline-word">it</span> (pron.)代名詞</p>
      <p class="example">7. <u style="text-decoration-color:#FFC107;">Two</u> <u style="text-decoration-color:#FFC107;">cats</u> are sleeping. <strong><u style="text-decoration-color:#FFC107;">They</u></strong> are cute. I love <strong><u style="text-decoration-color:#FFC107;">them</u></strong>.（兩隻貓在睡覺。牠們很可愛。我愛牠們。）</p>
      <p>• <span class="inline-word">Two</span> (adj.)數量形容詞 + <span class="inline-word">cats</span> (n.)名詞 + <span class="inline-word">are sleeping</span> (v.)動詞 ／ <span class="inline-word">They</span> (pron.)代名詞 + <span class="inline-word">are</span> (v.)動詞 + <span class="inline-word">cute</span> (adj.)形容詞 ／ <span class="inline-word">I</span> (pron.)代名詞 + <span class="inline-word">love</span> (v.)動詞 + <span class="inline-word">them</span> (pron.)代名詞</p>
    `
  },
  {
    id: "reflexive",
    title: "四（2）、反身代名詞 (Reflexive Pronouns)",
    content: `
      <p>但如果主詞和受詞是<strong>同一個人</strong>（例如「我想幫我自己」），英文<strong>不能</strong>寫 <span class="inline-word">I want to help me.</span>，要改用反身代名詞 <span class="inline-word">myself</span>（<span class="inline-word">I want to help myself.</span>）。</p>
      <table>
        <tr><th>對應主詞</th><th>反身代名詞</th><th>中文意思</th></tr>
        <tr><td>I（我）</td><td>myself</td><td>我自己</td></tr>
        <tr><td>you（你／你們）</td><td>yourself ／ yourselves</td><td>你自己／你們自己</td></tr>
        <tr><td>he（他）</td><td>himself</td><td>他自己</td></tr>
        <tr><td>she（她）</td><td>herself</td><td>她自己</td></tr>
        <tr><td>it（它／牠）</td><td>itself</td><td>它自己／牠自己</td></tr>
        <tr><td>we（我們）</td><td>ourselves</td><td>我們自己</td></tr>
        <tr><td>they（他們／牠們／它們）</td><td>themselves</td><td>他們自己／牠們自己</td></tr>
      </table>
      <p><strong>小提醒</strong>：<strong>1 個人／物（單數）</strong>後面加 -self（例如 he → him 加 self ＝ himself）；<strong>超過 1 個人／物（複數）</strong>後面加 -selves（例如 they → them 加 selves ＝ themselves）。</p>
      <p class="example">1. I want to help myself.（我想幫我自己。）</p>
      <p>• <span class="inline-word">I</span> (pron.)代名詞 + <span class="inline-word">want to help</span> (v.)動詞 + <span class="inline-word">myself</span> (reflex. pron.)反身代名詞</p>
      <p class="example">2. You should trust yourself.（你應該相信你自己。）</p>
      <p>• <span class="inline-word">You</span> (pron.)代名詞 + <span class="inline-word">should</span> (aux. v.)情態助動詞 + <span class="inline-word">trust</span> (v.)原形動詞 + <span class="inline-word">yourself</span> (reflex. pron.)反身代名詞</p>
      <p class="example">3. He teaches himself.（他自學／教他自己。）</p>
      <p>• <span class="inline-word">He</span> (pron.)代名詞 + <span class="inline-word">teaches</span> (v.)動詞 + <span class="inline-word">himself</span> (reflex. pron.)反身代名詞</p>
      <p class="example">4. She looks at herself.（她看著她自己。）</p>
      <p>• <span class="inline-word">She</span> (pron.)代名詞 + <span class="inline-word">looks at</span> (v.)動詞片語 + <span class="inline-word">herself</span> (reflex. pron.)反身代名詞</p>
      <p class="example">5. The cat cleans itself.（這隻貓清潔牠自己。）</p>
      <p>• <span class="inline-word">The</span> (art.)冠詞 + <span class="inline-word">cat</span> (n.)名詞 + <span class="inline-word">cleans</span> (v.)動詞 + <span class="inline-word">itself</span> (reflex. pron.)反身代名詞</p>
      <p class="example">6. We enjoy ourselves.（我們玩得很開心。）</p>
      <p>• <span class="inline-word">We</span> (pron.)代名詞 + <span class="inline-word">enjoy</span> (v.)動詞 + <span class="inline-word">ourselves</span> (reflex. pron.)反身代名詞</p>
      <p class="example">7. They hurt themselves.（他們傷到他們自己。）</p>
      <p>• <span class="inline-word">They</span> (pron.)代名詞 + <span class="inline-word">hurt</span> (v.)動詞 + <span class="inline-word">themselves</span> (reflex. pron.)反身代名詞</p>
    `
  },
  {
    id: "possessive",
    title: "五、所有格形容詞詳解 (Possessive Adjectives)",
    content: `
      <p><strong>怎麼用？</strong>放在<strong>名詞前面</strong>（所有格形容詞 + 名詞），用來表示「誰的」東西。後面一定要接名詞，而且不需要再加 <span class="inline-word">a / an / the</span>。</p>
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
      <p><strong>小提醒</strong>：只要有「我」在裡面（例如 <span class="inline-word">Tom and I</span>），就用 <span class="inline-word">our</span>；沒有「我」的多個人或物（例如 <span class="inline-word">Tom and Jay</span>），就用 <span class="inline-word">their</span>。</p>
      <p><strong>結構示範：</strong><span class="inline-word">poss. adj.（所有格形容詞）+ n.（名詞）</span> 可以放喺句首當主詞！</p>
      <p class="example">My cat drinks water.（我的貓喝水。）</p>
      <p>• <span class="inline-word">My</span> (poss. adj.)所有格形容詞 + <span class="inline-word">cat</span> (n.)名詞 + <span class="inline-word">drinks</span> (v.)動詞 + <span class="inline-word">water</span> (n.)名詞</p>
      <p><strong>造句示範（粗體＝所有格形容詞＋後面的名詞）：</strong></p>
      <p class="example">1. This is <strong>my book</strong>.（這是<strong>我的書</strong>。）</p>
      <p>• <span class="inline-word">This</span> (pron.)代名詞 + <span class="inline-word">is</span> (v.)動詞 + <span class="inline-word">my</span> (poss. adj.)所有格形容詞 + <span class="inline-word">book</span> (n.)名詞</p>
      <p class="example">2. I like <strong>your bag</strong>.（我喜歡<strong>你的袋子</strong>。）</p>
      <p>• <span class="inline-word">I</span> (pron.)代名詞 + <span class="inline-word">like</span> (v.)動詞 + <span class="inline-word">your</span> (poss. adj.)所有格形容詞 + <span class="inline-word">bag</span> (n.)名詞</p>
      <p class="example">3. Tom washes <strong>his car</strong>.（Tom 洗<strong>他的車</strong>。）</p>
      <p>• <span class="inline-word">Tom</span> (n.)名詞 + <span class="inline-word">washes</span> (v.)動詞 + <span class="inline-word">his</span> (poss. adj.)所有格形容詞 + <span class="inline-word">car</span> (n.)名詞</p>
      <p class="example">4. Amy loves <strong>her cat</strong>.（Amy 愛<strong>她的貓</strong>。）</p>
      <p>• <span class="inline-word">Amy</span> (n.)名詞 + <span class="inline-word">loves</span> (v.)動詞 + <span class="inline-word">her</span> (poss. adj.)所有格形容詞 + <span class="inline-word">cat</span> (n.)名詞</p>
      <p class="example">5. The dog eats <strong>its food</strong>.（這隻狗吃<strong>牠的食物</strong>。）</p>
      <p>• <span class="inline-word">The</span> (art.)冠詞 + <span class="inline-word">dog</span> (n.)名詞 + <span class="inline-word">eats</span> (v.)動詞 + <span class="inline-word">its</span> (poss. adj.)所有格形容詞 + <span class="inline-word">food</span> (n.)名詞</p>
      <p class="example">6. We clean <strong>our room</strong>.（我們打掃<strong>我們的房間</strong>。）</p>
      <p>• <span class="inline-word">We</span> (pron.)代名詞 + <span class="inline-word">clean</span> (v.)動詞 + <span class="inline-word">our</span> (poss. adj.)所有格形容詞 + <span class="inline-word">room</span> (n.)名詞</p>
      <p class="example">7. They visit <strong>their school</strong>.（他們參觀<strong>他們的學校</strong>。）</p>
      <p>• <span class="inline-word">They</span> (pron.)代名詞 + <span class="inline-word">visit</span> (v.)動詞 + <span class="inline-word">their</span> (poss. adj.)所有格形容詞 + <span class="inline-word">school</span> (n.)名詞</p>
    `
  },
  {
    id: "beVerb1",
    title: "六、動詞詳解：be 動詞 (be / is / am / are)",
    content: `
      <p><strong>1. 主詞搭配（現在式 am / is / are）：</strong></p>
      <table>
        <tr><th>主詞</th><th>搭配的 be 動詞</th><th>例子</th></tr>
        <tr><td><strong>I</strong>（我）</td><td><strong>am</strong>（只能配 I）</td><td><strong>I am</strong> happy.（我很開心。）</td></tr>
        <tr><td><strong>you</strong>（你／你們）</td><td><strong>are</strong></td><td><strong>You are</strong> tall.（你很高。）</td></tr>
        <tr><td><strong>he / she / it</strong>、單數名詞</td><td><strong>is</strong></td><td><strong>He is</strong> Tom.（他是 Tom。）</td></tr>
        <tr><td><strong>we / they</strong>、複數名詞</td><td><strong>are</strong></td><td><strong>They are</strong> friends.（他們是朋友。）</td></tr>
      </table>
      <p><strong>小提醒：</strong></p>
      <p>• <strong>you 永遠配 are</strong>：即使 you 只有「一個人」（你），也不能用 is，一定要用 <span class="inline-word">you are</span>。</p>
      <p>• <strong>兩個人或以上永遠配 are</strong>：例如 <span class="inline-word">Tom and Jay are students.</span>；有「我」在裡面（<span class="inline-word">Tom and I</span>）也算兩個人，同樣用 <span class="inline-word">are</span>。</p>
      <p>• <strong>be / is / am / are 本身就是動詞</strong>：如果句子裡已經有其他動作動詞，就不要再加 <span class="inline-word">is / am / are</span>。</p>
      <p>❌ I am like apple.　✅ <strong>I like apple.</strong>（我喜歡蘋果。）</p>
    `
  },
  {
    id: "beVerb2",
    title: "六（2）、什麼時候直接用原形 be？",
    content: `
      <p>當句子裡不是直接配 <span class="inline-word">I / you / he / she / it / we / they</span>，而是用<strong>命令／建議</strong>或<strong>禁止</strong>（後面沒有主詞）時，直接用 <strong>be</strong>（不要變成 is / am / are）：</p>
      <p><strong>Be + adj. / noun（要……／做個……）</strong></p>
      <p class="example">1. Be happy.（開心一點。）</p>
      <p>• <span class="inline-word">Be</span> (v.)動詞 + <span class="inline-word">happy</span> (adj.)形容詞</p>
      <p class="example">2. Be a good student.（做個好學生。）</p>
      <p>• <span class="inline-word">Be</span> (v.)動詞 + <span class="inline-word">a</span> (art.)冠詞 + <span class="inline-word">good</span> (adj.)形容詞 + <span class="inline-word">student</span> (n.)名詞</p>
      <p><strong>Don't be + adj. / noun（不要……／別當……）</strong></p>
      <p class="example">1. Don't be sad.（不要難過。）</p>
      <p>• <span class="inline-word">Don't</span> (aux. v.)助動詞 + <span class="inline-word">be</span> (v.)動詞 + <span class="inline-word">sad</span> (adj.)形容詞</p>
      <p class="example">2. Don't be a lazy boy.（別當個懶惰的男孩。）</p>
      <p>• <span class="inline-word">Don't</span> (aux. v.)助動詞 + <span class="inline-word">be</span> (v.)動詞 + <span class="inline-word">a</span> (art.)冠詞 + <span class="inline-word">lazy</span> (adj.)形容詞 + <span class="inline-word">boy</span> (n.)名詞</p>
    `
  },
  {
    id: "modal1",
    title: "七、情態助動詞詳解 (Modal Auxiliary Verbs / aux. v.)",
    content: `
      <p><strong>1. 什麼是情態助動詞？</strong><br>情態助動詞放在動詞前面，本身沒有動作，而是用來<strong>表達說話人的語氣、態度或可能性</strong>。</p>
      <p><strong>最重要的規則</strong>：情態助動詞後面<strong>必須接「原形動詞」</strong>（不加 s、不加 ed、不加 ing；如果是 be 動詞，就直接寫 <strong>be</strong>，不能寫 is / am / are，因為 <strong>be 是 is / am / are 的原形動詞</strong>）。</p>
      <table>
        <tr><th>情態助動詞</th><th>中文意思</th><th>表達的語氣／態度／可能性</th></tr>
        <tr><td><strong>can</strong></td><td>可以／能夠</td><td>能力、請求（比較直接）</td></tr>
        <tr><td><strong>could</strong></td><td>可以／可能</td><td>禮貌請求、can 的過去式、較小的可能性</td></tr>
        <tr><td><strong>will</strong></td><td>將會／願意</td><td>未來確定會做的事、意願</td></tr>
        <tr><td><strong>would</strong></td><td>會／願意</td><td>禮貌請求、假設語氣</td></tr>
        <tr><td><strong>must</strong></td><td>必須／一定</td><td>非常強烈的義務、高度肯定</td></tr>
        <tr><td><strong>should</strong></td><td>應該</td><td>建議、責任（語氣比 must 溫和）</td></tr>
        <tr><td><strong>may</strong></td><td>可以／也許</td><td>禮貌許可、中等可能性</td></tr>
        <tr><td><strong>might</strong></td><td>也許／可能</td><td>可能性較低（比 may 更不確定）</td></tr>
      </table>
      <p><strong>額外示範（沒加 vs. 有加情態助動詞的差別）：</strong></p>
      <p>• 沒加：You go home.（你回家。）→ <em>單純講一件事</em></p>
      <p>• 有加：You <strong>should</strong> go home.（你<strong>應該</strong>回家。）→ <em>加入「建議」的語氣</em></p>
    `
  },
  {
    id: "modal2",
    title: "七（2）、情態助動詞句子模板與造句示範",
    content: `
      <p><strong>2. 句子模板 (Sentence Templates)</strong></p>
      <p>• <strong>肯定句</strong>：主詞 (pron./n.) + 情態助動詞 (aux. v.) + 原形動詞 (v.)</p>
      <p>• <strong>否定句</strong>：主詞 (pron./n.) + 情態助動詞 (aux. v.) + not + 原形動詞 (v.)</p>
      <p>• <strong>疑問句</strong>：情態助動詞 (aux. v.) + 主詞 (pron./n.) + 原形動詞 (v.) + ...?（疑問句時，把 aux. v. 放到<strong>句首</strong>）</p>
      <p>• <strong>補充說明</strong>：如果句子裡有情態助動詞（aux. v.），同時又有 is / am / are，必須把 is / am / are 改成 <strong>be</strong>。</p>
      <p>❌ He will <strong>is</strong> happy.　✅ <strong>He will be happy.</strong>（他會開心的。）</p>
      <p><strong>3. 造句示範 (Examples)</strong></p>
      <p class="example">1. She can swim.（她會游泳。）</p>
      <p>• <span class="inline-word">She</span> (pron.)代名詞 + <span class="inline-word">can</span> (aux. v.)情態助動詞 + <span class="inline-word">swim</span> (v.)原形動詞</p>
      <p class="example">2. Could I sit here?（我可以坐這裡嗎？）</p>
      <p>• <span class="inline-word">Could</span> (aux. v.)情態助動詞 + <span class="inline-word">I</span> (pron.)代名詞 + <span class="inline-word">sit</span> (v.)原形動詞 + <span class="inline-word">here</span> (adv.)副詞</p>
      <p class="example">3. I will call you.（我會打電話給你。）</p>
      <p>• <span class="inline-word">I</span> (pron.)代名詞 + <span class="inline-word">will</span> (aux. v.)情態助動詞 + <span class="inline-word">call</span> (v.)原形動詞 + <span class="inline-word">you</span> (pron.)代名詞</p>
      <p class="example">4. Would you like tea?（您想要茶嗎？）</p>
      <p>• <span class="inline-word">Would</span> (aux. v.)情態助動詞 + <span class="inline-word">you</span> (pron.)代名詞 + <span class="inline-word">like</span> (v.)原形動詞 + <span class="inline-word">tea</span> (n.)名詞</p>
      <p class="example">5. You must stop here.（你必須停在這裡。）</p>
      <p>• <span class="inline-word">You</span> (pron.)代名詞 + <span class="inline-word">must</span> (aux. v.)情態助動詞 + <span class="inline-word">stop</span> (v.)原形動詞 + <span class="inline-word">here</span> (adv.)副詞</p>
      <p class="example">6. We should be quiet.（我們應該保持安靜。）</p>
      <p>• <span class="inline-word">We</span> (pron.)代名詞 + <span class="inline-word">should</span> (aux. v.)情態助動詞 + <span class="inline-word">be</span> (v.)原形 be 動詞 + <span class="inline-word">quiet</span> (adj.)形容詞</p>
      <p class="example">7. You may come in.（你可以進來。）</p>
      <p>• <span class="inline-word">You</span> (pron.)代名詞 + <span class="inline-word">may</span> (aux. v.)情態助動詞 + <span class="inline-word">come in</span> (v.)原形動詞片語</p>
      <p class="example">8. He might be late.（他可能會遲到。）</p>
      <p>• <span class="inline-word">He</span> (pron.)代名詞 + <span class="inline-word">might</span> (aux. v.)情態助動詞 + <span class="inline-word">be</span> (v.)原形 be 動詞 + <span class="inline-word">late</span> (adj.)形容詞</p>
    `
  },
  {
    id: "verbS1",
    title: "八、一般動詞與第三人稱單數加 -s (Verbs + -s)",
    content: `
      <p><strong>1. 什麼時候動詞要加 -s？</strong></p>
      <p>• <strong>只有「1 個」他人或事物（第三人稱單數：he / she / it）➔ 動詞要加 -s</strong></p>
      <p>He plays.（他，1 個人）／ She plays.（她，1 個人）／ It plays.（牠／它，1 個動物或東西）／ Tom plays.（Tom，1 個人）／ My dog plays.（我的狗，1 隻）</p>
      <p>• <strong>2 個或以上的人或事物（複數：we / they）➔ 動詞「不」加 -s</strong></p>
      <p>We play.（我們）／ They play.（他們）／ Tom and Jay play.（Tom 和 Jay，共 2 個人 ➔ 不加 s！）／ My friends play.（我的朋友們，很多人 ➔ 不加 s！）</p>
      <p>• <strong>特殊的「我（I）」跟「你（You）」➔ 動詞永遠「不」加 -s</strong></p>
      <p>I play. ／ You play.</p>
      <p><strong>2. 常見動詞變化（原形 ／ 第三人稱單數）</strong></p>
      <table>
        <tr><th>中文意思</th><th>原形（I / you / we / they）</th><th>第三人稱單數（he / she / it）</th></tr>
        <tr><td>有</td><td>have</td><td><strong>has</strong></td></tr>
        <tr><td>去</td><td>go</td><td><strong>goes</strong></td></tr>
        <tr><td>吃</td><td>eat</td><td><strong>eats</strong></td></tr>
        <tr><td>喝</td><td>drink</td><td><strong>drinks</strong></td></tr>
        <tr><td>玩</td><td>play</td><td><strong>plays</strong></td></tr>
        <tr><td>閱讀</td><td>read</td><td><strong>reads</strong></td></tr>
        <tr><td>跑</td><td>run</td><td><strong>runs</strong></td></tr>
        <tr><td>睡覺</td><td>sleep</td><td><strong>sleeps</strong></td></tr>
      </table>
    `
  },
  {
    id: "verbS2",
    title: "八（2）、-s 造句示範與重要提醒",
    content: `
      <p><strong>3. 造句示範 (Examples)</strong></p>
      <p class="example">1. He has a dog.（他有一隻狗。）／ They have a dog.（他們有一隻狗。）</p>
      <p class="example">2. She goes to school.（她去上學。）／ We go to school.（我們去上學。）</p>
      <p class="example">3. Tom eats an apple.（Tom 吃一顆蘋果。）／ I eat an apple.（我吃一顆蘋果。）</p>
      <p class="example">4. It drinks water.（牠喝水。）／ You drink water.（你喝水。）</p>
      <p class="example">5. He plays games.（他玩遊戲。）／ Tom and Jay play games.（Tom 和 Jay 玩遊戲。）</p>
      <p class="example">6. Amy reads a book.（Amy 看一本書。）／ My friends read books.（我的朋友們看書。）</p>
      <p class="example">7. My dog runs fast.（我的狗跑得很快。）／ We run fast.（我們跑得很快。）</p>
      <p class="example">8. She sleeps early.（她很早睡。）／ They sleep early.（他們很早睡。）</p>
      <p><strong>重要提醒：</strong></p>
      <p>• <strong>先看名詞有沒有加 -s！</strong>不要只看是不是 you / we / they。只要名詞後面加了 -s（代表「2 個或以上」，例如 <span class="inline-word">Cats</span>、<span class="inline-word">My friends</span>），就等於複數（they）：</p>
      <p>• <strong>複數名詞搭配 be 動詞</strong>（連動第六部分）：要用 <strong>are</strong>，不能用 is。</p>
      <p>❌ Cats <strong>is</strong> cute.　✅ <strong>Cats are cute.</strong>（貓〔複數／很多隻貓〕很可愛。）</p>
      <p>• <strong>複數名詞搭配一般動詞</strong>：動詞<strong>不加 -s</strong>。</p>
      <p>❌ Cats <strong>sleeps</strong>.　✅ <strong>Cats sleep.</strong>（貓〔複數／很多隻貓〕睡覺。）</p>
      <p>• <strong>情態助動詞後不加 -s！</strong>只要句子裡有情態助動詞（can / could / will / would / must / should / may / might），後面必須接「原形動詞」，不加 -s！</p>
      <p>❌ He can <strong>plays</strong>.　✅ <strong>He can play.</strong>（他會玩。）</p>
    `
  }
];
