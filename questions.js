const questionBank = [
  // ===== 模板 A (studyId: templateA) =====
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
    reason: "呢句係模板 A（pron. + v.）。I 係代名詞（主詞），後面要放動詞。walk（走路）係動詞，所以填 walk。"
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
    reason: "呢句係模板 A（pron. + v.）。I 係代名詞（主詞），要放句首；walk 係動詞，要放主詞後面，所以係 I walk。"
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
    reason: "呢句係模板 A（pron. + v.）。She 係代名詞（主詞），後面要放動詞。runs（跑）係動詞，所以填 runs。"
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
    reason: "呢句係模板 A（pron. + v.）。She 係代名詞（主詞），要放句首；runs 係動詞，要放主詞後面，所以係 She runs。"
  },

  // ===== 模板 B (studyId: templateB) =====
  {
    studyId: "templateB",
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
    studyId: "templateB",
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
    reason: "呢句係模板 B（pron. + v. + n.）。She 係代名詞（主詞），reads 係動詞，動詞後面要放名詞（受詞）。books（書）係名詞，所以填 books。"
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
    reason: "模板 B 係 pron. + v. + n.：She（主詞）+ reads（動詞）+ books（受詞）。所以係 She reads books。"
  },

  // ===== 模板 C (studyId: templateC) =====
  {
    studyId: "templateC",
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
    studyId: "templateC",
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
    reason: "呢句係模板 C（pron. + v. + adj.）。She 係代名詞（主詞），is 係 be 動詞，be 動詞後面要放形容詞。nice（好）係形容詞，所以填 nice。"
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
    reason: "呢句係模板 C（pron. + v. + adj.）。She 係代名詞（主詞）要放句首；is 係 be 動詞放主詞後面；nice 係形容詞放最後，所以係 She is nice。"
  },

  // ===== 五（1）evo1: pron. + v. + adv. =====
  {
    studyId: "evo1",
    type: "fill",
    question: `She runs <span class="blank">___</span>.`,
    answer: "slowly",
    sentenceCn: "她慢慢地跑。",
    options: [
      { word: "slowly", pos: "adv. 副詞" },
      { word: "happy", pos: "adj. 形容詞" },
      { word: "books", pos: "n. 名詞" }
    ],
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "runs", pos: "v. 動詞", cn: "跑" },
      { word: "___", pos: "" }
    ],
    reason: "呢句係 pron. + v. + adv.：She（代名詞）＋ runs（動詞）＋ 副詞。動詞 runs 後面要放副詞修飾動作，slowly（慢慢地）係副詞，所以填 slowly。"
  },

  // ===== 五（2）evo2: n./pron. + v. + prep. + n. =====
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
    reason: "呢句係 n./pron. + v. + prep. + n.：We（代名詞）＋ walk（動詞）＋ to（介詞）＋ school（名詞）。動詞同地點名詞中間要放介詞 to，所以填 to。"
  },

  // ===== 五（3）evo3: pron. + v. + art. + n. =====
  {
    studyId: "evo3",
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
    reason: "呢句係 pron. + v. + art. + n.：I（代名詞）＋ read（動詞）＋ a（冠詞）＋ book（名詞）。book 係單數名詞，前面要放冠詞 a。"
  },

  // ===== 五（4）evo4: pron. + v. + adj. + n. =====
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
    reason: "呢句係 pron. + v. + adj. + n.：They（代名詞）＋ like（動詞）＋ good（形容詞）＋ food（名詞）。名詞 food 前面要放形容詞修飾，所以填 good。"
  },

  // ===== 五（5）evo5: n. + conj. + n. + v. + n. =====
  {
    studyId: "evo5",
    type: "fill",
    question: `John <span class="blank">___</span> Tom play football.`,
    answer: "and",
    sentenceCn: "John 和 Tom 踢足球。",
    options: [
      { word: "and", pos: "conj. 連接詞" },
      { word: "play", pos: "v. 動詞" },
      { word: "football", pos: "n. 名詞" }
    ],
    words: [
      { word: "John", pos: "n. 名詞", cn: "John（人名）" },
      { word: "___", pos: "" },
      { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" },
      { word: "play", pos: "v. 動詞", cn: "玩" },
      { word: "football", pos: "n. 名詞", cn: "足球" }
    ],
    reason: "呢句係 n. + conj. + n. + v. + n.：John（名詞）＋ and（連接詞）＋ Tom（名詞）＋ play（動詞）＋ football（名詞）。兩個名詞之間要用連接詞 and，所以填 and。"
  },

  // ===== 五（6）evo6: pron. + v. + adv. + adj. =====
  {
    studyId: "evo6",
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
    reason: "呢句係 pron. + v. + adv. + adj.：You（代名詞）＋ look（動詞）＋ very（副詞）＋ happy（形容詞）。副詞 very 修飾形容詞 happy，要放喺形容詞前面：You look very happy。"
  },

  // ===== 代名詞 (studyId: pronouns) =====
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
    reason: "Tom 係單數男性，放句首當主詞用 He。"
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
    reason: "he 放動詞 see 後面當受詞，要用受詞格 him：I see him。"
  },

  // ===== 所有格形容詞 (studyId: possessive) =====
  {
    studyId: "possessive",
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
  }
];
