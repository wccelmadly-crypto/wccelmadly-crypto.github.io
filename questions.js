const questionBank = [
  // ===== templateA: pron./n. + v. =====
  {
    studyId: "templateA",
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
    reason: "模板 A（pron. + v.）：I 係代名詞（主詞），後面要放動詞。walk（走路）係動詞，所以填 walk。"
  },
  {
    studyId: "templateA",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">walk I.</span> → 輸入正確句子`,
    answer: "I walk",
    sentenceCn: "我走路。",
    words: [
      { word: "walk", pos: "v. 動詞", cn: "走路" },
      { word: "I", pos: "pron. 代名詞", cn: "我" }
    ],
    reason: "模板 A 係 pron. + v.：I（主詞）放句首，walk（動詞）放後面，所以係 I walk。"
  },
  {
    studyId: "templateA",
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
    reason: "模板 A：She 係代名詞（主詞），後面要放動詞。runs（跑）係動詞，所以填 runs。"
  },
  {
    studyId: "templateA",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">runs She.</span> → 輸入正確句子`,
    answer: "She runs",
    sentenceCn: "她跑步。",
    words: [
      { word: "runs", pos: "v. 動詞", cn: "跑" },
      { word: "She", pos: "pron. 代名詞", cn: "她" }
    ],
    reason: "模板 A：She（主詞）放句首，runs（動詞）放後面，所以係 She runs。"
  },

  // ===== templateB: pron./n. + v. + n. =====
  {
    studyId: "templateB",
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
    reason: "模板 B（pron. + v. + n.）：reads 係動詞，後面要放名詞（受詞）。books（書）係名詞，所以填 books。"
  },
  {
    studyId: "templateB",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">books reads She.</span> → 輸入正確句子`,
    answer: "She reads books",
    sentenceCn: "她閱讀書籍。",
    words: [
      { word: "books", pos: "n. 名詞", cn: "書" },
      { word: "reads", pos: "v. 動詞", cn: "閱讀" },
      { word: "She", pos: "pron. 代名詞", cn: "她" }
    ],
    reason: "模板 B 係 pron. + v. + n.：She（主詞）+ reads（動詞）+ books（受詞），所以係 She reads books。"
  },
  {
    studyId: "templateB",
    type: "fill",
    question: `We eat <span class="blank">___</span>.`,
    answer: "apples",
    sentenceCn: "我們吃蘋果。",
    options: [
      { word: "apples", pos: "名詞 n." },
      { word: "eat", pos: "動詞 v." },
      { word: "good", pos: "形容詞 adj." }
    ],
    words: [
      { word: "We", pos: "pron. 代名詞", cn: "我們" },
      { word: "eat", pos: "v. 動詞", cn: "吃" },
      { word: "___", pos: "" }
    ],
    reason: "模板 B：eat 係動詞，後面要放名詞（受詞）。apples（蘋果）係名詞，所以填 apples。"
  },
  {
    studyId: "templateB",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">apples eat We.</span> → 輸入正確句子`,
    answer: "We eat apples",
    sentenceCn: "我們吃蘋果。",
    words: [
      { word: "apples", pos: "n. 名詞", cn: "蘋果" },
      { word: "eat", pos: "v. 動詞", cn: "吃" },
      { word: "We", pos: "pron. 代名詞", cn: "我們" }
    ],
    reason: "模板 B：We（主詞）+ eat（動詞）+ apples（受詞），所以係 We eat apples。"
  },

  // ===== templateC: pron./n. + v. + adj. =====
  {
    studyId: "templateC",
    type: "fill",
    question: `She is <span class="blank">___</span>.`,
    answer: "nice",
    sentenceCn: "她很好。",
    options: [
      { word: "nice", pos: "形容詞 adj." },
      { word: "she", pos: "代名詞 pron." },
      { word: "is", pos: "動詞 v." }
    ],
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "___", pos: "" }
    ],
    reason: "模板 C（pron. + v. + adj.）：be 動詞 is 後面要放形容詞。nice（好）係形容詞，所以填 nice。"
  },
  {
    studyId: "templateC",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">nice is She.</span> → 輸入正確句子`,
    answer: "She is nice",
    sentenceCn: "她很好。",
    words: [
      { word: "nice", pos: "adj. 形容詞", cn: "好" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "She", pos: "pron. 代名詞", cn: "她" }
    ],
    reason: "模板 C：She（主詞）+ is（be 動詞）+ nice（形容詞），所以係 She is nice。"
  },
  {
    studyId: "templateC",
    type: "fill",
    question: `Dogs are <span class="blank">___</span>.`,
    answer: "happy",
    sentenceCn: "狗很開心。",
    options: [
      { word: "happy", pos: "形容詞 adj." },
      { word: "dogs", pos: "名詞 n." },
      { word: "are", pos: "動詞 v." }
    ],
    words: [
      { word: "Dogs", pos: "n. 名詞", cn: "狗" },
      { word: "are", pos: "v. 動詞", cn: "是" },
      { word: "___", pos: "" }
    ],
    reason: "模板 C：are 係 be 動詞，後面要放形容詞。happy（開心）係形容詞，所以填 happy。"
  },
  {
    studyId: "templateC",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">happy are dogs.</span> → 輸入正確句子`,
    answer: "Dogs are happy",
    sentenceCn: "狗很開心。",
    words: [
      { word: "happy", pos: "adj. 形容詞", cn: "開心" },
      { word: "are", pos: "v. 動詞", cn: "是" },
      { word: "dogs", pos: "n. 名詞", cn: "狗" }
    ],
    reason: "模板 C：Dogs（主詞）+ are（be 動詞）+ happy（形容詞），所以係 Dogs are happy。"
  },

  // ===== evo1: pron. + v. + adv. =====
  {
    studyId: "evo1",
    type: "fill",
    question: `She runs <span class="blank">___</span>.`,
    answer: "quickly",
    sentenceCn: "她快速地跑。",
    options: [
      { word: "quickly", pos: "adv. 副詞" },
      { word: "happy", pos: "adj. 形容詞" },
      { word: "books", pos: "n. 名詞" }
    ],
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "runs", pos: "v. 動詞", cn: "跑" },
      { word: "___", pos: "" }
    ],
    reason: "pron. + v. + adv.：動詞 runs 後面要放副詞修飾動作。quickly（快速地）係副詞，所以填 quickly。"
  },

  // ===== evo2: n. + v. + prep. + n. =====
  {
    studyId: "evo2",
    type: "fill",
    question: `We walk <span class="blank">___</span> school.`,
    answer: "to",
    sentenceCn: "我們走路去學校。",
    options: [
      { word: "to", pos: "prep. 介詞" },
      { word: "hot", pos: "adj. 形容詞" },
      { word: "book", pos: "n. 名詞" }
    ],
    words: [
      { word: "We", pos: "pron. 代名詞", cn: "我們" },
      { word: "walk", pos: "v. 動詞", cn: "走路" },
      { word: "___", pos: "" },
      { word: "school", pos: "n. 名詞", cn: "學校" }
    ],
    reason: "n./pron. + v. + prep. + n.：動詞 walk 同地點名詞 school 中間要放介詞 to，所以填 to。"
  },

  // ===== evo3: pron. + v. + art. + n. =====
  {
    studyId: "evo3",
    type: "fill",
    question: `I have <span class="blank">___</span> bag.`,
    answer: "a",
    sentenceCn: "我有一個袋子。",
    options: [
      { word: "a", pos: "art. 冠詞" },
      { word: "cute", pos: "adj. 形容詞" },
      { word: "apple", pos: "n. 名詞" }
    ],
    words: [
      { word: "I", pos: "pron. 代名詞", cn: "我" },
      { word: "have", pos: "v. 動詞", cn: "有" },
      { word: "___", pos: "" },
      { word: "bag", pos: "n. 名詞", cn: "袋" }
    ],
    reason: "pron. + v. + art. + n.：bag 係單數名詞，前面要放冠詞。a 係冠詞，所以填 a。"
  },

  // ===== evo4: pron. + v. + adj. + n. =====
  {
    studyId: "evo4",
    type: "fill",
    question: `They like <span class="blank">___</span> food.`,
    answer: "good",
    sentenceCn: "他們喜歡好嘅食物。",
    options: [
      { word: "good", pos: "adj. 形容詞" },
      { word: "food", pos: "n. 名詞" },
      { word: "like", pos: "v. 動詞" }
    ],
    words: [
      { word: "They", pos: "pron. 代名詞", cn: "他們" },
      { word: "like", pos: "v. 動詞", cn: "喜歡" },
      { word: "___", pos: "" },
      { word: "food", pos: "n. 名詞", cn: "食物" }
    ],
    reason: "pron. + v. + adj. + n.：名詞 food 前面要放形容詞修飾。good（好）係形容詞，所以填 good。"
  },

  // ===== evo5: n. + conj. + n. + v. + n. =====
  {
    studyId: "evo5",
    type: "fill",
    question: `Tom <span class="blank">___</span> Jay play football.`,
    answer: "and",
    sentenceCn: "Tom 和 Jay 踢足球。",
    options: [
      { word: "and", pos: "conj. 連接詞" },
      { word: "play", pos: "v. 動詞" },
      { word: "football", pos: "n. 名詞" }
    ],
    words: [
      { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" },
      { word: "___", pos: "" },
      { word: "Jay", pos: "n. 名詞", cn: "Jay（人名）" },
      { word: "play", pos: "v. 動詞", cn: "玩" },
      { word: "football", pos: "n. 名詞", cn: "足球" }
    ],
    reason: "n. + conj. + n. + v. + n.：兩個名詞之間要用連接詞 and，所以填 and。"
  },

  // ===== evo6: pron. + v. + adv. + adj. =====
  {
    studyId: "evo6",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">She feels tired very.</span> → 輸入正確句子`,
    answer: "She feels very tired",
    sentenceCn: "她感到非常疲倦。",
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "feels", pos: "v. 動詞", cn: "感到" },
      { word: "tired", pos: "adj. 形容詞", cn: "疲倦" },
      { word: "very", pos: "adv. 副詞", cn: "非常" }
    ],
    reason: "pron. + v. + adv. + adj.：副詞 very 修飾形容詞 tired，要放喺形容詞前面：She feels very tired。"
  },

  // ===== pronouns =====
  {
    studyId: "pronouns",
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
    reason: "Tom 係單數男性，放句首做主詞用主格 He。"
  },
  {
    studyId: "pronouns",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">I see he.</span> → 輸入正確句子`,
    answer: "I see him",
    sentenceCn: "我看見他。",
    words: [
      { word: "I", pos: "pron. 代名詞", cn: "我" },
      { word: "see", pos: "v. 動詞", cn: "看見" },
      { word: "he", pos: "pron. 代名詞", cn: "他（主格）" }
    ],
    reason: "動詞 see 後面係受詞，要用受格 him：I see him。"
  },
  {
    studyId: "pronouns",
    type: "fill",
    question: `Amy is tall. <span class="blank">___</span> runs fast.`,
    answer: "She",
    sentenceCn: "Amy 很高。她跑得快。",
    options: [
      { word: "She", pos: "代名詞 pron.（主格）" },
      { word: "Her", pos: "形容詞 adj.（所有格）" },
      { word: "her", pos: "代名詞 pron.（受格）" }
    ],
    words: [
      { word: "Amy", pos: "n. 名詞", cn: "Amy（人名）" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "tall", pos: "adj. 形容詞", cn: "高" },
      { word: "___", pos: "" },
      { word: "runs", pos: "v. 動詞", cn: "跑" },
      { word: "fast", pos: "adv. 副詞", cn: "快地" }
    ],
    reason: "Amy 係單數女性，放句首做主詞用 She。"
  },
  {
    studyId: "pronouns",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">We help they.</span> → 輸入正確句子`,
    answer: "We help them",
    sentenceCn: "我們幫助他們。",
    words: [
      { word: "We", pos: "pron. 代名詞", cn: "我們" },
      { word: "help", pos: "v. 動詞", cn: "幫助" },
      { word: "they", pos: "pron. 代名詞", cn: "他們（主格）" }
    ],
    reason: "動詞 help 後面要用受詞 them：We help them。"
  },

  // ===== reflexive =====
  {
    studyId: "reflexive",
    type: "fill",
    question: `She looks at <span class="blank">___</span>.`,
    answer: "herself",
    sentenceCn: "她看著她自己。",
    options: [
      { word: "herself", pos: "反身代名詞 reflex. pron." },
      { word: "her", pos: "代名詞 pron.（受格）" },
      { word: "she", pos: "代名詞 pron.（主格）" }
    ],
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "looks at", pos: "v. 動詞片語", cn: "看著" },
      { word: "___", pos: "" }
    ],
    reason: "主詞 She 同受詞係同一個人，要用反身代名詞 herself。"
  },
  {
    studyId: "reflexive",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">We enjoy us.</span> → 輸入正確句子`,
    answer: "We enjoy ourselves",
    sentenceCn: "我們玩得很開心。",
    words: [
      { word: "We", pos: "pron. 代名詞", cn: "我們" },
      { word: "enjoy", pos: "v. 動詞", cn: "享受" },
      { word: "us", pos: "pron. 代名詞", cn: "我們（受格）" }
    ],
    reason: "主詞 We 同受詞係同一個人，要用反身代名詞 ourselves：We enjoy ourselves。"
  },

  // ===== possessive =====
  {
    studyId: "possessive",
    type: "fill",
    question: `I like <span class="blank">___</span> bag.`,
    answer: "my",
    sentenceCn: "我喜歡我的袋子。",
    options: [
      { word: "my", pos: "形容詞 adj.（所有格）" },
      { word: "I", pos: "代名詞 pron.（主格）" },
      { word: "me", pos: "代名詞 pron.（受格）" }
    ],
    words: [
      { word: "I", pos: "pron. 代名詞", cn: "我" },
      { word: "like", pos: "v. 動詞", cn: "喜歡" },
      { word: "___", pos: "" },
      { word: "bag", pos: "n. 名詞", cn: "袋" }
    ],
    reason: "I 嘅所有格形容詞係 my，放喺名詞 bag 前面。"
  },
  {
    studyId: "possessive",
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
  },

  // ===== beVerb1 =====
  {
    studyId: "beVerb1",
    type: "fill",
    question: `I <span class="blank">___</span> happy.`,
    answer: "am",
    sentenceCn: "我很開心。",
    options: [
      { word: "am", pos: "動詞 v." },
      { word: "is", pos: "動詞 v." },
      { word: "are", pos: "動詞 v." }
    ],
    words: [
      { word: "I", pos: "pron. 代名詞", cn: "我" },
      { word: "___", pos: "" },
      { word: "happy", pos: "adj. 形容詞", cn: "開心" }
    ],
    reason: "主詞 I 只能配 be 動詞 am：I am happy。"
  },
  {
    studyId: "beVerb1",
    type: "fill",
    question: `Tom and Jay <span class="blank">___</span> students.`,
    answer: "are",
    sentenceCn: "Tom 和 Jay 是學生。",
    options: [
      { word: "are", pos: "動詞 v." },
      { word: "is", pos: "動詞 v." },
      { word: "am", pos: "動詞 v." }
    ],
    words: [
      { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" },
      { word: "and", pos: "conj. 連接詞", cn: "和" },
      { word: "Jay", pos: "n. 名詞", cn: "Jay（人名）" },
      { word: "___", pos: "" },
      { word: "students", pos: "n. 名詞", cn: "學生" }
    ],
    reason: "Tom and Jay 係兩個人（複數），be 動詞用 are。"
  },

  // ===== beVerb2 =====
  {
    studyId: "beVerb2",
    type: "fill",
    question: `Be <span class="blank">___</span>.`,
    answer: "happy",
    sentenceCn: "開心一點。",
    options: [
      { word: "happy", pos: "形容詞 adj." },
      { word: "is", pos: "動詞 v." },
      { word: "book", pos: "名詞 n." }
    ],
    words: [
      { word: "Be", pos: "v. 動詞", cn: "做／保持" },
      { word: "___", pos: "" }
    ],
    reason: "Be + 形容詞：命令／建議句，Be 後面放形容詞 happy。"
  },
  {
    studyId: "beVerb2",
    type: "fill",
    question: `Don't <span class="blank">___</span> sad.`,
    answer: "be",
    sentenceCn: "不要難過。",
    options: [
      { word: "be", pos: "動詞 v.（原形）" },
      { word: "is", pos: "動詞 v." },
      { word: "are", pos: "動詞 v." }
    ],
    words: [
      { word: "Don't", pos: "aux. v. 助動詞", cn: "不要" },
      { word: "___", pos: "" },
      { word: "sad", pos: "adj. 形容詞", cn: "難過" }
    ],
    reason: "Don't be + 形容詞：否定命令句，用原形 be。"
  },

  // ===== modal1 =====
  {
    studyId: "modal1",
    type: "fill",
    question: `He will <span class="blank">___</span> happy.`,
    answer: "be",
    sentenceCn: "他會開心。",
    options: [
      { word: "be", pos: "動詞 v.（原形）" },
      { word: "is", pos: "動詞 v." },
      { word: "are", pos: "動詞 v." }
    ],
    words: [
      { word: "He", pos: "pron. 代名詞", cn: "他" },
      { word: "will", pos: "aux. v. 情態助動詞", cn: "將會" },
      { word: "___", pos: "" },
      { word: "happy", pos: "adj. 形容詞", cn: "開心" }
    ],
    reason: "情態助動詞 will 後面要接原形動詞；be 動詞要用原形 be，唔可以寫 is/am/are。"
  },

  // ===== modal2 =====
  {
    studyId: "modal2",
    type: "fill",
    question: `She can <span class="blank">___</span>.`,
    answer: "swim",
    sentenceCn: "她會游泳。",
    options: [
      { word: "swim", pos: "動詞 v.（原形）" },
      { word: "swims", pos: "動詞 v.（三單）" },
      { word: "swimming", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "can", pos: "aux. v. 情態助動詞", cn: "會／可以" },
      { word: "___", pos: "" }
    ],
    reason: "情態助動詞 can 後面要接原形動詞 swim。"
  },
  {
    studyId: "modal2",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">He can plays.</span> → 輸入正確句子`,
    answer: "He can play",
    sentenceCn: "他會玩。",
    words: [
      { word: "He", pos: "pron. 代名詞", cn: "他" },
      { word: "can", pos: "aux. v. 情態助動詞", cn: "會／可以" },
      { word: "plays", pos: "v. 動詞", cn: "玩（三單）" }
    ],
    reason: "情態助動詞 can 後面接原形動詞 play，唔加 -s：He can play。"
  },

  // ===== verbS1 =====
  {
    studyId: "verbS1",
    type: "fill",
    question: `She <span class="blank">___</span> to school.`,
    answer: "goes",
    sentenceCn: "她去上學。",
    options: [
      { word: "goes", pos: "動詞 v.（三單）" },
      { word: "go", pos: "動詞 v.（原形）" },
      { word: "going", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "___", pos: "" },
      { word: "to", pos: "prep. 介詞", cn: "到" },
      { word: "school", pos: "n. 名詞", cn: "學校" }
    ],
    reason: "主詞 She 係第三人稱單數，動詞 go 要加 -es 變成 goes。"
  },
  {
    studyId: "verbS1",
    type: "fill",
    question: `Tom and Jay <span class="blank">___</span> games.`,
    answer: "play",
    sentenceCn: "Tom 和 Jay 玩遊戲。",
    options: [
      { word: "play", pos: "動詞 v.（原形）" },
      { word: "plays", pos: "動詞 v.（三單）" },
      { word: "playing", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" },
      { word: "and", pos: "conj. 連接詞", cn: "和" },
      { word: "Jay", pos: "n. 名詞", cn: "Jay（人名）" },
      { word: "___", pos: "" },
      { word: "games", pos: "n. 名詞", cn: "遊戲" }
    ],
    reason: "主詞 Tom and Jay 係兩個人（複數），一般動詞唔加 -s，用原形 play。"
  },

  // ===== verbS2 =====
  {
    studyId: "verbS2",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Cats is cute.</span> → 輸入正確句子`,
    answer: "Cats are cute",
    sentenceCn: "貓很可愛。",
    words: [
      { word: "Cats", pos: "n. 名詞（複數）", cn: "貓" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "cute", pos: "adj. 形容詞", cn: "可愛" }
    ],
    reason: "Cats 係複數名詞（等於 they），be 動詞要用 are：Cats are cute。"
  },
  {
    studyId: "verbS2",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Cats sleeps.</span> → 輸入正確句子`,
    answer: "Cats sleep",
    sentenceCn: "貓睡覺。",
    words: [
      { word: "Cats", pos: "n. 名詞（複數）", cn: "貓" },
      { word: "sleeps", pos: "v. 動詞（三單）", cn: "睡覺" }
    ],
    reason: "Cats 係複數名詞，一般動詞唔加 -s，用原形 sleep：Cats sleep。"
  }
];
