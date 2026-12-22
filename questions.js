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
  {
    studyId: "templateA",
    type: "fill",
    question: `He <span class="blank">___</span>.`,
    answer: "plays",
    sentenceCn: "他玩。",
    options: [
      { word: "plays", pos: "動詞 v." },
      { word: "good", pos: "形容詞 adj." },
      { word: "book", pos: "名詞 n." }
    ],
    words: [
      { word: "He", pos: "pron. 代名詞", cn: "他" },
      { word: "___", pos: "" }
    ],
    reason: "模板 A：He 係代名詞（主詞），後面要放動詞。plays（玩）係動詞，所以填 plays。"
  },
  {
    studyId: "templateA",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">read They.</span> → 輸入正確句子`,
    answer: "They read",
    sentenceCn: "他們閱讀。",
    words: [
      { word: "read", pos: "v. 動詞", cn: "閱讀" },
      { word: "They", pos: "pron. 代名詞", cn: "他們" }
    ],
    reason: "模板 A：They（主詞）放句首，read（動詞）放後面，所以係 They read。"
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
  {
    studyId: "templateB",
    type: "fill",
    question: `He drinks <span class="blank">___</span>.`,
    answer: "tea",
    sentenceCn: "他喝茶。",
    options: [
      { word: "tea", pos: "名詞 n." },
      { word: "drinks", pos: "動詞 v." },
      { word: "hot", pos: "形容詞 adj." }
    ],
    words: [
      { word: "He", pos: "pron. 代名詞", cn: "他" },
      { word: "drinks", pos: "v. 動詞", cn: "喝" },
      { word: "___", pos: "" }
    ],
    reason: "模板 B：drinks 係動詞，後面要放名詞（受詞）。tea（茶）係名詞，所以填 tea。"
  },
  {
    studyId: "templateB",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">football plays Tom.</span> → 輸入正確句子`,
    answer: "Tom plays football",
    sentenceCn: "Tom 踢足球。",
    words: [
      { word: "football", pos: "n. 名詞", cn: "足球" },
      { word: "plays", pos: "v. 動詞", cn: "玩" },
      { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" }
    ],
    reason: "模板 B：Tom（主詞）+ plays（動詞）+ football（受詞），所以係 Tom plays football。"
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
  {
    studyId: "templateC",
    type: "fill",
    question: `The car is <span class="blank">___</span>.`,
    answer: "red",
    sentenceCn: "這輛車是紅色的。",
    options: [
      { word: "red", pos: "形容詞 adj." },
      { word: "car", pos: "名詞 n." },
      { word: "is", pos: "動詞 v." }
    ],
    words: [
      { word: "The", pos: "art. 冠詞", cn: "這個" },
      { word: "car", pos: "n. 名詞", cn: "車" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "___", pos: "" }
    ],
    reason: "模板 C：is 係 be 動詞，後面要放形容詞。red（紅色）係形容詞，所以填 red。"
  },
  {
    studyId: "templateC",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">tall is Tom.</span> → 輸入正確句子`,
    answer: "Tom is tall",
    sentenceCn: "Tom 很高。",
    words: [
      { word: "tall", pos: "adj. 形容詞", cn: "高" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" }
    ],
    reason: "模板 C：Tom（主詞）+ is（be 動詞）+ tall（形容詞），所以係 Tom is tall。"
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
  {
    studyId: "evo1",
    type: "fill",
    question: `She sleeps <span class="blank">___</span>.`,
    answer: "early",
    sentenceCn: "她很早睡。",
    options: [
      { word: "early", pos: "adv. 副詞" },
      { word: "happy", pos: "adj. 形容詞" },
      { word: "book", pos: "n. 名詞" }
    ],
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "sleeps", pos: "v. 動詞", cn: "睡覺" },
      { word: "___", pos: "" }
    ],
    reason: "pron. + v. + adv.：動詞 sleeps 後面要放副詞修飾動作。early（早）係副詞，所以填 early。"
  },
  {
    studyId: "evo1",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">She runs quick.</span> → 輸入正確句子`,
    answer: "She runs quickly",
    sentenceCn: "她快速地跑。",
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "runs", pos: "v. 動詞", cn: "跑" },
      { word: "quick", pos: "adj. 形容詞", cn: "快" }
    ],
    reason: "動詞 runs 後面要用副詞修飾動作，quick 要改成副詞 quickly：She runs quickly。"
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
  {
    studyId: "evo2",
    type: "fill",
    question: `She lives <span class="blank">___</span> Hong Kong.`,
    answer: "in",
    sentenceCn: "她住在香港。",
    options: [
      { word: "in", pos: "prep. 介詞" },
      { word: "hot", pos: "adj. 形容詞" },
      { word: "book", pos: "n. 名詞" }
    ],
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "lives", pos: "v. 動詞", cn: "居住" },
      { word: "___", pos: "" },
      { word: "Hong Kong", pos: "n. 名詞", cn: "香港" }
    ],
    reason: "pron. + v. + prep. + n.：live 同地點 Hong Kong 中間要放介詞 in，所以填 in。"
  },
  {
    studyId: "evo2",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Tom lives Hong Kong.</span> → 輸入正確句子`,
    answer: "Tom lives in Hong Kong",
    sentenceCn: "Tom 住在香港。",
    words: [
      { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" },
      { word: "lives", pos: "v. 動詞", cn: "居住" },
      { word: "Hong Kong", pos: "n. 名詞", cn: "香港" }
    ],
    reason: "live 後面要加介詞 in 再接地點：Tom lives in Hong Kong。"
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
  {
    studyId: "evo3",
    type: "fill",
    question: `I see <span class="blank">___</span> cat.`,
    answer: "a",
    sentenceCn: "我看見一隻貓。",
    options: [
      { word: "a", pos: "art. 冠詞" },
      { word: "happy", pos: "adj. 形容詞" },
      { word: "book", pos: "n. 名詞" }
    ],
    words: [
      { word: "I", pos: "pron. 代名詞", cn: "我" },
      { word: "see", pos: "v. 動詞", cn: "看見" },
      { word: "___", pos: "" },
      { word: "cat", pos: "n. 名詞", cn: "貓" }
    ],
    reason: "pron. + v. + art. + n.：cat 係單數名詞，前面要放冠詞 a。"
  },
  {
    studyId: "evo3",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">We have book.</span> → 輸入正確句子`,
    answer: "We have a book",
    sentenceCn: "我們有一本書。",
    words: [
      { word: "We", pos: "pron. 代名詞", cn: "我們" },
      { word: "have", pos: "v. 動詞", cn: "有" },
      { word: "book", pos: "n. 名詞", cn: "書" }
    ],
    reason: "book 係單數可數名詞，前面要加冠詞 a：We have a book。"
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
  {
    studyId: "evo4",
    type: "fill",
    question: `He likes <span class="blank">___</span> tea.`,
    answer: "hot",
    sentenceCn: "他喜歡熱茶。",
    options: [
      { word: "hot", pos: "adj. 形容詞" },
      { word: "tea", pos: "n. 名詞" },
      { word: "likes", pos: "v. 動詞" }
    ],
    words: [
      { word: "He", pos: "pron. 代名詞", cn: "他" },
      { word: "likes", pos: "v. 動詞", cn: "喜歡" },
      { word: "___", pos: "" },
      { word: "tea", pos: "n. 名詞", cn: "茶" }
    ],
    reason: "pron. + v. + adj. + n.：名詞 tea 前面要放形容詞修飾。hot（熱）係形容詞，所以填 hot。"
  },
  {
    studyId: "evo4",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">She drinks water hot.</span> → 輸入正確句子`,
    answer: "She drinks hot water",
    sentenceCn: "她喝熱水。",
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "drinks", pos: "v. 動詞", cn: "喝" },
      { word: "water", pos: "n. 名詞", cn: "水" },
      { word: "hot", pos: "adj. 形容詞", cn: "熱" }
    ],
    reason: "形容詞 hot 要放喺名詞 water 前面修飾：She drinks hot water。"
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
  {
    studyId: "evo5",
    type: "fill",
    question: `John <span class="blank">___</span> Jay read books.`,
    answer: "and",
    sentenceCn: "John 和 Jay 閱讀書籍。",
    options: [
      { word: "and", pos: "conj. 連接詞" },
      { word: "read", pos: "v. 動詞" },
      { word: "books", pos: "n. 名詞" }
    ],
    words: [
      { word: "John", pos: "n. 名詞", cn: "John（人名）" },
      { word: "___", pos: "" },
      { word: "Jay", pos: "n. 名詞", cn: "Jay（人名）" },
      { word: "read", pos: "v. 動詞", cn: "閱讀" },
      { word: "books", pos: "n. 名詞", cn: "書" }
    ],
    reason: "兩個名詞之間要用連接詞 and：John and Jay read books。"
  },
  {
    studyId: "evo5",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Tom and Jay plays football.</span> → 輸入正確句子`,
    answer: "Tom and Jay play football",
    sentenceCn: "Tom 和 Jay 踢足球。",
    words: [
      { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" },
      { word: "and", pos: "conj. 連接詞", cn: "和" },
      { word: "Jay", pos: "n. 名詞", cn: "Jay（人名）" },
      { word: "plays", pos: "v. 動詞", cn: "玩（三單）" },
      { word: "football", pos: "n. 名詞", cn: "足球" }
    ],
    reason: "主詞 Tom and Jay 係兩個人（複數），動詞唔加 -s，用原形 play：Tom and Jay play football。"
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
  {
    studyId: "evo6",
    type: "fill",
    question: `He looks <span class="blank">___</span> happy.`,
    answer: "very",
    sentenceCn: "他看起來非常開心。",
    options: [
      { word: "very", pos: "adv. 副詞" },
      { word: "happy", pos: "adj. 形容詞" },
      { word: "looks", pos: "v. 動詞" }
    ],
    words: [
      { word: "He", pos: "pron. 代名詞", cn: "他" },
      { word: "looks", pos: "v. 動詞", cn: "看起來" },
      { word: "___", pos: "" },
      { word: "happy", pos: "adj. 形容詞", cn: "開心" }
    ],
    reason: "pron. + v. + adv. + adj.：動詞 looks 同形容詞 happy 中間要放副詞 very 修飾：He looks very happy。"
  },
  {
    studyId: "evo6",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">He looks tired very.</span> → 輸入正確句子`,
    answer: "He looks very tired",
    sentenceCn: "他看起來非常疲倦。",
    words: [
      { word: "He", pos: "pron. 代名詞", cn: "他" },
      { word: "looks", pos: "v. 動詞", cn: "看起來" },
      { word: "tired", pos: "adj. 形容詞", cn: "疲倦" },
      { word: "very", pos: "adv. 副詞", cn: "非常" }
    ],
    reason: "副詞 very 要放喺形容詞 tired 前面：He looks very tired。"
  },

  // ===== pronouns =====
  {
    studyId: "pronouns",
    type: "fill",
    question: `John is here. <span class="blank">___</span> is happy.`,
    answer: "He",
    sentenceCn: "John 在這裡。他很開心。",
    options: [
      { word: "He", pos: "代名詞 pron.（主格）" },
      { word: "him", pos: "代名詞 pron.（受格）" },
      { word: "his", pos: "形容詞 adj.（所有格）" }
    ],
    words: [
      { word: "John", pos: "n. 名詞", cn: "John（人名）" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "here", pos: "adv. 副詞", cn: "這裡" },
      { word: "___", pos: "" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "happy", pos: "adj. 形容詞", cn: "開心" }
    ],
    reason: "John 係單數男性，放句首做主詞用主格 He。"
  },
  {
    studyId: "pronouns",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">I see she.</span> → 輸入正確句子`,
    answer: "I see her",
    sentenceCn: "我看見她。",
    words: [
      { word: "I", pos: "pron. 代名詞", cn: "我" },
      { word: "see", pos: "v. 動詞", cn: "看見" },
      { word: "she", pos: "pron. 代名詞", cn: "她（主格）" }
    ],
    reason: "動詞 see 後面係受詞，要用受格 her：I see her。"
  },
  {
    studyId: "pronouns",
    type: "fill",
    question: `Mary is tall. <span class="blank">___</span> runs fast.`,
    answer: "She",
    sentenceCn: "Mary 很高。她跑得快。",
    options: [
      { word: "She", pos: "代名詞 pron.（主格）" },
      { word: "Her", pos: "形容詞 adj.（所有格）" },
      { word: "her", pos: "代名詞 pron.（受格）" }
    ],
    words: [
      { word: "Mary", pos: "n. 名詞", cn: "Mary（人名）" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "tall", pos: "adj. 形容詞", cn: "高" },
      { word: "___", pos: "" },
      { word: "runs", pos: "v. 動詞", cn: "跑" },
      { word: "fast", pos: "adv. 副詞", cn: "快地" }
    ],
    reason: "Mary 係單數女性，放句首做主詞用 She。"
  },
  {
    studyId: "pronouns",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">They help we.</span> → 輸入正確句子`,
    answer: "They help us",
    sentenceCn: "他們幫助我們。",
    words: [
      { word: "They", pos: "pron. 代名詞", cn: "他們" },
      { word: "help", pos: "v. 動詞", cn: "幫助" },
      { word: "we", pos: "pron. 代名詞", cn: "我們（主格）" }
    ],
    reason: "動詞 help 後面要用受詞 us：They help us。"
  },
  {
    studyId: "pronouns",
    type: "fill",
    question: `This is my book. I like <span class="blank">___</span>.`,
    answer: "it",
    sentenceCn: "這是我的書。我喜歡它。",
    options: [
      { word: "it", pos: "代名詞 pron.（受格）" },
      { word: "its", pos: "形容詞 adj.（所有格）" },
      { word: "they", pos: "代名詞 pron.（主格）" }
    ],
    words: [
      { word: "This", pos: "pron. 代名詞", cn: "這" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "my", pos: "adj. 所有格形容詞", cn: "我的" },
      { word: "book", pos: "n. 名詞", cn: "書" },
      { word: "I", pos: "pron. 代名詞", cn: "我" },
      { word: "like", pos: "v. 動詞", cn: "喜歡" },
      { word: "___", pos: "" }
    ],
    reason: "book 係單數物品，用 it 做受詞：I like it。"
  },
  {
    studyId: "pronouns",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">She sees I.</span> → 輸入正確句子`,
    answer: "She sees me",
    sentenceCn: "她看到我。",
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "sees", pos: "v. 動詞", cn: "看到" },
      { word: "I", pos: "pron. 代名詞", cn: "我（主格）" }
    ],
    reason: "動詞 sees 後面要用受格 me：She sees me。"
  },
  {
    studyId: "pronouns",
    type: "fill",
    question: `Tom and Jay are friends. I help <span class="blank">___</span>.`,
    answer: "them",
    sentenceCn: "Tom 和 Jay 是朋友。我幫助他們。",
    options: [
      { word: "them", pos: "代名詞 pron.（受格）" },
      { word: "they", pos: "代名詞 pron.（主格）" },
      { word: "their", pos: "形容詞 adj.（所有格）" }
    ],
    words: [
      { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" },
      { word: "and", pos: "conj. 連接詞", cn: "和" },
      { word: "Jay", pos: "n. 名詞", cn: "Jay（人名）" },
      { word: "are", pos: "v. 動詞", cn: "是" },
      { word: "friends", pos: "n. 名詞", cn: "朋友" },
      { word: "I", pos: "pron. 代名詞", cn: "我" },
      { word: "help", pos: "v. 動詞", cn: "幫助" },
      { word: "___", pos: "" }
    ],
    reason: "Tom and Jay 係複數人物，做受詞用 them：I help them。"
  },
  {
    studyId: "pronouns",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">We love she.</span> → 輸入正確句子`,
    answer: "We love her",
    sentenceCn: "我們愛她。",
    words: [
      { word: "We", pos: "pron. 代名詞", cn: "我們" },
      { word: "love", pos: "v. 動詞", cn: "愛" },
      { word: "she", pos: "pron. 代名詞", cn: "她（主格）" }
    ],
    reason: "動詞 love 後面要用受格 her：We love her。"
  },

  // ===== reflexive =====
  {
    studyId: "reflexive",
    type: "fill",
    question: `The boy looks at <span class="blank">___</span>.`,
    answer: "himself",
    sentenceCn: "這個男孩看著他自己。",
    options: [
      { word: "himself", pos: "反身代名詞 reflex. pron." },
      { word: "him", pos: "代名詞 pron.（受格）" },
      { word: "he", pos: "代名詞 pron.（主格）" }
    ],
    words: [
      { word: "The", pos: "art. 冠詞", cn: "這個" },
      { word: "boy", pos: "n. 名詞", cn: "男孩" },
      { word: "looks at", pos: "v. 動詞片語", cn: "看著" },
      { word: "___", pos: "" }
    ],
    reason: "主詞 The boy 同受詞係同一個人，要用反身代名詞 himself。"
  },
  {
    studyId: "reflexive",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">They enjoy them.</span> → 輸入正確句子`,
    answer: "They enjoy themselves",
    sentenceCn: "他們玩得很開心。",
    words: [
      { word: "They", pos: "pron. 代名詞", cn: "他們" },
      { word: "enjoy", pos: "v. 動詞", cn: "享受" },
      { word: "them", pos: "pron. 代名詞", cn: "他們（受格）" }
    ],
    reason: "主詞 They 同受詞係同一個人，要用反身代名詞 themselves：They enjoy themselves。"
  },
  {
    studyId: "reflexive",
    type: "fill",
    question: `They teach <span class="blank">___</span>.`,
    answer: "themselves",
    sentenceCn: "他們自學。",
    options: [
      { word: "themselves", pos: "反身代名詞 reflex. pron." },
      { word: "them", pos: "代名詞 pron.（受格）" },
      { word: "they", pos: "代名詞 pron.（主格）" }
    ],
    words: [
      { word: "They", pos: "pron. 代名詞", cn: "他們" },
      { word: "teach", pos: "v. 動詞", cn: "教" },
      { word: "___", pos: "" }
    ],
    reason: "主詞 They 同受詞係同一個人，要用反身代名詞 themselves。"
  },
  {
    studyId: "reflexive",
    type: "fill",
    question: `He looks at <span class="blank">___</span>.`,
    answer: "himself",
    sentenceCn: "他看著他自己。",
    options: [
      { word: "himself", pos: "反身代名詞 reflex. pron." },
      { word: "him", pos: "代名詞 pron.（受格）" },
      { word: "he", pos: "代名詞 pron.（主格）" }
    ],
    words: [
      { word: "He", pos: "pron. 代名詞", cn: "他" },
      { word: "looks at", pos: "v. 動詞片語", cn: "看著" },
      { word: "___", pos: "" }
    ],
    reason: "主詞 He 同受詞係同一個人，要用反身代名詞 himself。"
  },
  {
    studyId: "reflexive",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">I teach me.</span> → 輸入正確句子`,
    answer: "I teach myself",
    sentenceCn: "我自學。",
    words: [
      { word: "I", pos: "pron. 代名詞", cn: "我" },
      { word: "teach", pos: "v. 動詞", cn: "教" },
      { word: "me", pos: "pron. 代名詞", cn: "我（受格）" }
    ],
    reason: "主詞 I 同受詞係同一個人，要用反身代名詞 myself：I teach myself。"
  },
  {
    studyId: "reflexive",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">She cleans she.</span> → 輸入正確句子`,
    answer: "She cleans herself",
    sentenceCn: "她清潔她自己。",
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "cleans", pos: "v. 動詞", cn: "清潔" },
      { word: "she", pos: "pron. 代名詞", cn: "她（主格）" }
    ],
    reason: "主詞 She 同受詞係同一個人，要用反身代名詞 herself。"
  },
  {
    studyId: "reflexive",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">They look at they.</span> → 輸入正確句子`,
    answer: "They look at themselves",
    sentenceCn: "他們看著他們自己。",
    words: [
      { word: "They", pos: "pron. 代名詞", cn: "他們" },
      { word: "look at", pos: "v. 動詞片語", cn: "看著" },
      { word: "they", pos: "pron. 代名詞", cn: "他們（主格）" }
    ],
    reason: "主詞 They 同受詞係同一個人，要用反身代名詞 themselves。"
  },

  // ===== possessive =====
  {
    studyId: "possessive",
    type: "fill",
    question: `I like <span class="blank">___</span> car.`,
    answer: "my",
    sentenceCn: "我喜歡我的車。",
    options: [
      { word: "my", pos: "形容詞 adj.（所有格）" },
      { word: "I", pos: "代名詞 pron.（主格）" },
      { word: "me", pos: "代名詞 pron.（受格）" }
    ],
    words: [
      { word: "I", pos: "pron. 代名詞", cn: "我" },
      { word: "like", pos: "v. 動詞", cn: "喜歡" },
      { word: "___", pos: "" },
      { word: "car", pos: "n. 名詞", cn: "車" }
    ],
    reason: "I 嘅所有格形容詞係 my，放喺名詞 car 前面。"
  },
  {
    studyId: "possessive",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">This is it book.</span> → 輸入正確句子`,
    answer: "This is its book",
    sentenceCn: "這是它的書。",
    words: [
      { word: "This", pos: "pron. 代名詞", cn: "這" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "it", pos: "pron. 代名詞", cn: "它" },
      { word: "book", pos: "n. 名詞", cn: "書" }
    ],
    reason: "it 嘅所有格形容詞係 its（唔係 it），放喺名詞 book 前面：This is its book。"
  },
  {
    studyId: "possessive",
    type: "fill",
    question: `She washes <span class="blank">___</span> car.`,
    answer: "her",
    sentenceCn: "她洗她的車。",
    options: [
      { word: "her", pos: "形容詞 adj.（所有格）" },
      { word: "she", pos: "代名詞 pron.（主格）" },
      { word: "hers", pos: "代名詞 pron.（所有格）" }
    ],
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "washes", pos: "v. 動詞", cn: "洗" },
      { word: "___", pos: "" },
      { word: "car", pos: "n. 名詞", cn: "車" }
    ],
    reason: "she 嘅所有格形容詞係 her，放喺名詞 car 前面。"
  },
  {
    studyId: "possessive",
    type: "fill",
    question: `You like <span class="blank">___</span> bag.`,
    answer: "your",
    sentenceCn: "你喜歡你的袋子。",
    options: [
      { word: "your", pos: "形容詞 adj.（所有格）" },
      { word: "you", pos: "代名詞 pron.（主格）" },
      { word: "my", pos: "形容詞 adj.（所有格）" }
    ],
    words: [
      { word: "You", pos: "pron. 代名詞", cn: "你" },
      { word: "like", pos: "v. 動詞", cn: "喜歡" },
      { word: "___", pos: "" },
      { word: "bag", pos: "n. 名詞", cn: "袋" }
    ],
    reason: "you 嘅所有格形容詞係 your，放喺名詞 bag 前面。"
  },
  {
    studyId: "possessive",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">He cleans he room.</span> → 輸入正確句子`,
    answer: "He cleans his room",
    sentenceCn: "他打掃他的房間。",
    words: [
      { word: "He", pos: "pron. 代名詞", cn: "他" },
      { word: "cleans", pos: "v. 動詞", cn: "打掃" },
      { word: "he", pos: "pron. 代名詞", cn: "他（主格）" },
      { word: "room", pos: "n. 名詞", cn: "房間" }
    ],
    reason: "he 嘅所有格形容詞係 his，放喺名詞 room 前面：He cleans his room。"
  },
  {
    studyId: "possessive",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">I like I bag.</span> → 輸入正確句子`,
    answer: "I like my bag",
    sentenceCn: "我喜歡我的袋子。",
    words: [
      { word: "I", pos: "pron. 代名詞", cn: "我" },
      { word: "like", pos: "v. 動詞", cn: "喜歡" },
      { word: "I", pos: "pron. 代名詞", cn: "我（主格）" },
      { word: "bag", pos: "n. 名詞", cn: "袋" }
    ],
    reason: "I 嘅所有格形容詞係 my，放喺名詞 bag 前面：I like my bag。"
  },
  {
    studyId: "possessive",
    type: "fill",
    question: `The cat drinks <span class="blank">___</span> water.`,
    answer: "its",
    sentenceCn: "這隻貓喝牠的水。",
    options: [
      { word: "its", pos: "形容詞 adj.（所有格）" },
      { word: "it", pos: "代名詞 pron.（主格／受格）" },
      { word: "it's", pos: "縮寫" }
    ],
    words: [
      { word: "The", pos: "art. 冠詞", cn: "這隻" },
      { word: "cat", pos: "n. 名詞", cn: "貓" },
      { word: "drinks", pos: "v. 動詞", cn: "喝" },
      { word: "___", pos: "" },
      { word: "water", pos: "n. 名詞", cn: "水" }
    ],
    reason: "it 嘅所有格形容詞係 its，放喺名詞 water 前面。"
  },

  // ===== beVerb1 =====
  {
    studyId: "beVerb1",
    type: "fill",
    question: `I <span class="blank">___</span> tall.`,
    answer: "am",
    sentenceCn: "我很高。",
    options: [
      { word: "am", pos: "動詞 v." },
      { word: "is", pos: "動詞 v." },
      { word: "are", pos: "動詞 v." }
    ],
    words: [
      { word: "I", pos: "pron. 代名詞", cn: "我" },
      { word: "___", pos: "" },
      { word: "tall", pos: "adj. 形容詞", cn: "高" }
    ],
    reason: "主詞 I 只能配 be 動詞 am：I am tall。"
  },
  {
    studyId: "beVerb1",
    type: "fill",
    question: `Tom and Amy <span class="blank">___</span> friends.`,
    answer: "are",
    sentenceCn: "Tom 和 Amy 是朋友。",
    options: [
      { word: "are", pos: "動詞 v." },
      { word: "is", pos: "動詞 v." },
      { word: "am", pos: "動詞 v." }
    ],
    words: [
      { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" },
      { word: "and", pos: "conj. 連接詞", cn: "和" },
      { word: "Amy", pos: "n. 名詞", cn: "Amy（人名）" },
      { word: "___", pos: "" },
      { word: "friends", pos: "n. 名詞", cn: "朋友" }
    ],
    reason: "Tom and Amy 係兩個人（複數），be 動詞用 are。"
  },
  {
    studyId: "beVerb1",
    type: "fill",
    question: `She <span class="blank">___</span> happy.`,
    answer: "is",
    sentenceCn: "她很開心。",
    options: [
      { word: "is", pos: "動詞 v." },
      { word: "am", pos: "動詞 v." },
      { word: "are", pos: "動詞 v." }
    ],
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "___", pos: "" },
      { word: "happy", pos: "adj. 形容詞", cn: "開心" }
    ],
    reason: "主詞 She 係第三人稱單數，be 動詞用 is。"
  },
  {
    studyId: "beVerb1",
    type: "fill",
    question: `You <span class="blank">___</span> nice.`,
    answer: "are",
    sentenceCn: "你很好。",
    options: [
      { word: "are", pos: "動詞 v." },
      { word: "is", pos: "動詞 v." },
      { word: "am", pos: "動詞 v." }
    ],
    words: [
      { word: "You", pos: "pron. 代名詞", cn: "你" },
      { word: "___", pos: "" },
      { word: "nice", pos: "adj. 形容詞", cn: "好" }
    ],
    reason: "主詞 You 永遠配 be 動詞 are，即使只有一個人。"
  },
  {
    studyId: "beVerb1",
    type: "fill",
    question: `The cat <span class="blank">___</span> cute.`,
    answer: "is",
    sentenceCn: "這隻貓很可愛。",
    options: [
      { word: "is", pos: "動詞 v." },
      { word: "am", pos: "動詞 v." },
      { word: "are", pos: "動詞 v." }
    ],
    words: [
      { word: "The", pos: "art. 冠詞", cn: "這隻" },
      { word: "cat", pos: "n. 名詞", cn: "貓" },
      { word: "___", pos: "" },
      { word: "cute", pos: "adj. 形容詞", cn: "可愛" }
    ],
    reason: "The cat 係單數名詞，be 動詞用 is。"
  },
  {
    studyId: "beVerb1",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">He are tall.</span> → 輸入正確句子`,
    answer: "He is tall",
    sentenceCn: "他很高。",
    words: [
      { word: "He", pos: "pron. 代名詞", cn: "他" },
      { word: "are", pos: "v. 動詞", cn: "是" },
      { word: "tall", pos: "adj. 形容詞", cn: "高" }
    ],
    reason: "主詞 He 係單數，be 動詞用 is：He is tall。"
  },
  {
    studyId: "beVerb1",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">They is happy.</span> → 輸入正確句子`,
    answer: "They are happy",
    sentenceCn: "他們很開心。",
    words: [
      { word: "They", pos: "pron. 代名詞", cn: "他們" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "happy", pos: "adj. 形容詞", cn: "開心" }
    ],
    reason: "主詞 They 係複數，be 動詞用 are：They are happy。"
  },

  // ===== beVerb2 =====
  {
    studyId: "beVerb2",
    type: "fill",
    question: `Be <span class="blank">___</span>.`,
    answer: "quiet",
    sentenceCn: "安靜一點。",
    options: [
      { word: "quiet", pos: "形容詞 adj." },
      { word: "is", pos: "動詞 v." },
      { word: "book", pos: "名詞 n." }
    ],
    words: [
      { word: "Be", pos: "v. 動詞", cn: "做／保持" },
      { word: "___", pos: "" }
    ],
    reason: "Be + 形容詞：命令／建議句，Be 後面放形容詞 quiet。"
  },
  {
    studyId: "beVerb2",
    type: "fill",
    question: `Don't <span class="blank">___</span> lazy.`,
    answer: "be",
    sentenceCn: "不要懶惰。",
    options: [
      { word: "be", pos: "動詞 v.（原形）" },
      { word: "is", pos: "動詞 v." },
      { word: "are", pos: "動詞 v." }
    ],
    words: [
      { word: "Don't", pos: "aux. v. 助動詞", cn: "不要" },
      { word: "___", pos: "" },
      { word: "lazy", pos: "adj. 形容詞", cn: "懶惰" }
    ],
    reason: "Don't be + 形容詞：否定命令句，用原形 be。"
  },
  {
    studyId: "beVerb2",
    type: "fill",
    question: `Don't <span class="blank">___</span>.`,
    answer: "late",
    sentenceCn: "不要遲到。",
    options: [
      { word: "late", pos: "形容詞 adj." },
      { word: "be", pos: "動詞 v." },
      { word: "is", pos: "動詞 v." }
    ],
    words: [
      { word: "Don't", pos: "aux. v. 助動詞", cn: "不要" },
      { word: "be", pos: "v. 動詞", cn: "是／保持" },
      { word: "___", pos: "" }
    ],
    reason: "Don't be + 形容詞：Don't be late（不要遲到）。"
  },
  {
    studyId: "beVerb2",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Be is happy.</span> → 輸入正確句子`,
    answer: "Be happy",
    sentenceCn: "開心一點。",
    words: [
      { word: "Be", pos: "v. 動詞", cn: "做／保持" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "happy", pos: "adj. 形容詞", cn: "開心" }
    ],
    reason: "命令／建議句直接用原形 Be，唔加 is：Be happy。"
  },

  // ===== modal1 =====
  {
    studyId: "modal1",
    type: "fill",
    question: `She will <span class="blank">___</span> happy.`,
    answer: "be",
    sentenceCn: "她會開心。",
    options: [
      { word: "be", pos: "動詞 v.（原形）" },
      { word: "is", pos: "動詞 v." },
      { word: "are", pos: "動詞 v." }
    ],
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "will", pos: "aux. v. 情態助動詞", cn: "將會" },
      { word: "___", pos: "" },
      { word: "happy", pos: "adj. 形容詞", cn: "開心" }
    ],
    reason: "情態助動詞 will 後面要接原形動詞；be 動詞要用原形 be，唔可以寫 is/am/are。"
  },
  {
    studyId: "modal1",
    type: "fill",
    question: `They should <span class="blank">___</span> quiet.`,
    answer: "be",
    sentenceCn: "他們應該保持安靜。",
    options: [
      { word: "be", pos: "動詞 v.（原形）" },
      { word: "are", pos: "動詞 v." },
      { word: "is", pos: "動詞 v." }
    ],
    words: [
      { word: "They", pos: "pron. 代名詞", cn: "他們" },
      { word: "should", pos: "aux. v. 情態助動詞", cn: "應該" },
      { word: "___", pos: "" },
      { word: "quiet", pos: "adj. 形容詞", cn: "安靜" }
    ],
    reason: "情態助動詞 should 後面接原形 be 動詞 be。"
  },
  {
    studyId: "modal1",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">I can swims.</span> → 輸入正確句子`,
    answer: "I can swim",
    sentenceCn: "我會游泳。",
    words: [
      { word: "I", pos: "pron. 代名詞", cn: "我" },
      { word: "can", pos: "aux. v. 情態助動詞", cn: "會／可以" },
      { word: "swims", pos: "v. 動詞", cn: "游泳（三單）" }
    ],
    reason: "情態助動詞 can 後面必須接原形動詞 swim，唔可以加 -s。"
  },

  // ===== modal2 =====
  {
    studyId: "modal2",
    type: "fill",
    question: `He can <span class="blank">___</span>.`,
    answer: "swim",
    sentenceCn: "他會游泳。",
    options: [
      { word: "swim", pos: "動詞 v.（原形）" },
      { word: "swims", pos: "動詞 v.（三單）" },
      { word: "swimming", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "He", pos: "pron. 代名詞", cn: "他" },
      { word: "can", pos: "aux. v. 情態助動詞", cn: "會／可以" },
      { word: "___", pos: "" }
    ],
    reason: "情態助動詞 can 後面要接原形動詞 swim。"
  },
  {
    studyId: "modal2",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">She can plays.</span> → 輸入正確句子`,
    answer: "She can play",
    sentenceCn: "她會玩。",
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "can", pos: "aux. v. 情態助動詞", cn: "會／可以" },
      { word: "plays", pos: "v. 動詞", cn: "玩（三單）" }
    ],
    reason: "情態助動詞 can 後面接原形動詞 play，唔加 -s：She can play。"
  },
  {
    studyId: "modal2",
    type: "fill",
    question: `They must <span class="blank">___</span> here.`,
    answer: "stop",
    sentenceCn: "他們必須停在這裡。",
    options: [
      { word: "stop", pos: "動詞 v.（原形）" },
      { word: "stops", pos: "動詞 v.（三單）" },
      { word: "stopping", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "They", pos: "pron. 代名詞", cn: "他們" },
      { word: "must", pos: "aux. v. 情態助動詞", cn: "必須" },
      { word: "___", pos: "" },
      { word: "here", pos: "adv. 副詞", cn: "這裡" }
    ],
    reason: "情態助動詞 must 後面接原形動詞 stop。"
  },
  {
    studyId: "modal2",
    type: "fill",
    question: `She would <span class="blank">___</span> tea.`,
    answer: "like",
    sentenceCn: "她想要茶。",
    options: [
      { word: "like", pos: "動詞 v.（原形）" },
      { word: "likes", pos: "動詞 v.（三單）" },
      { word: "liking", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "would", pos: "aux. v. 情態助動詞", cn: "會／願意" },
      { word: "___", pos: "" },
      { word: "tea", pos: "n. 名詞", cn: "茶" }
    ],
    reason: "情態助動詞 would 後面接原形動詞 like。"
  },
  {
    studyId: "modal2",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">They will is happy.</span> → 輸入正確句子`,
    answer: "They will be happy",
    sentenceCn: "他們會開心。",
    words: [
      { word: "They", pos: "pron. 代名詞", cn: "他們" },
      { word: "will", pos: "aux. v. 情態助動詞", cn: "將會" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "happy", pos: "adj. 形容詞", cn: "開心" }
    ],
    reason: "情態助動詞 will 後面接原形 be 動詞 be，唔可以用 is：They will be happy。"
  },
  {
    studyId: "modal2",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">She must goes home.</span> → 輸入正確句子`,
    answer: "She must go home",
    sentenceCn: "她必須回家。",
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "must", pos: "aux. v. 情態助動詞", cn: "必須" },
      { word: "goes", pos: "v. 動詞", cn: "去（三單）" },
      { word: "home", pos: "n. 名詞", cn: "家" }
    ],
    reason: "情態助動詞 must 後面接原形動詞 go：She must go home。"
  },
  {
    studyId: "modal2",
    type: "fill",
    question: `Can we <span class="blank">___</span> football?`,
    answer: "play",
    sentenceCn: "我們可以踢足球嗎？",
    options: [
      { word: "play", pos: "動詞 v.（原形）" },
      { word: "plays", pos: "動詞 v.（三單）" },
      { word: "playing", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "Can", pos: "aux. v. 情態助動詞", cn: "可以" },
      { word: "we", pos: "pron. 代名詞", cn: "我們" },
      { word: "___", pos: "" },
      { word: "football", pos: "n. 名詞", cn: "足球" }
    ],
    reason: "情態助動詞 Can 後面接原形動詞 play。"
  },
  {
    studyId: "modal2",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Would you likes tea?</span> → 輸入正確句子`,
    answer: "Would you like tea",
    sentenceCn: "你想要茶嗎？",
    words: [
      { word: "Would", pos: "aux. v. 情態助動詞", cn: "想要" },
      { word: "you", pos: "pron. 代名詞", cn: "你" },
      { word: "likes", pos: "v. 動詞", cn: "喜歡（三單）" },
      { word: "tea", pos: "n. 名詞", cn: "茶" }
    ],
    reason: "情態助動詞 Would 後面接原形動詞 like，唔加 -s：Would you like tea。"
  },

  // ===== verbS1 =====
  {
    studyId: "verbS1",
    type: "fill",
    question: `She <span class="blank">___</span> home.`,
    answer: "goes",
    sentenceCn: "她回家。",
    options: [
      { word: "goes", pos: "動詞 v.（三單）" },
      { word: "go", pos: "動詞 v.（原形）" },
      { word: "going", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "___", pos: "" },
      { word: "home", pos: "n. 名詞", cn: "家" }
    ],
    reason: "主詞 She 係第三人稱單數，動詞 go 要加 -es 變成 goes。"
  },
  {
    studyId: "verbS1",
    type: "fill",
    question: `Tom and Amy <span class="blank">___</span> football.`,
    answer: "play",
    sentenceCn: "Tom 和 Amy 踢足球。",
    options: [
      { word: "play", pos: "動詞 v.（原形）" },
      { word: "plays", pos: "動詞 v.（三單）" },
      { word: "playing", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "Tom", pos: "n. 名詞", cn: "Tom（人名）" },
      { word: "and", pos: "conj. 連接詞", cn: "和" },
      { word: "Amy", pos: "n. 名詞", cn: "Amy（人名）" },
      { word: "___", pos: "" },
      { word: "football", pos: "n. 名詞", cn: "足球" }
    ],
    reason: "主詞 Tom and Amy 係兩個人（複數），一般動詞唔加 -s，用原形 play。"
  },
  {
    studyId: "verbS1",
    type: "fill",
    question: `He <span class="blank">___</span> a dog.`,
    answer: "has",
    sentenceCn: "他有一隻狗。",
    options: [
      { word: "has", pos: "動詞 v.（三單）" },
      { word: "have", pos: "動詞 v.（原形）" },
      { word: "having", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "He", pos: "pron. 代名詞", cn: "他" },
      { word: "___", pos: "" },
      { word: "a", pos: "art. 冠詞", cn: "一隻" },
      { word: "dog", pos: "n. 名詞", cn: "狗" }
    ],
    reason: "主詞 He 係第三人稱單數，have 要變成 has。"
  },
  {
    studyId: "verbS1",
    type: "fill",
    question: `The dog <span class="blank">___</span> water.`,
    answer: "drinks",
    sentenceCn: "這隻狗喝水。",
    options: [
      { word: "drinks", pos: "動詞 v.（三單）" },
      { word: "drink", pos: "動詞 v.（原形）" },
      { word: "drinking", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "The", pos: "art. 冠詞", cn: "這隻" },
      { word: "dog", pos: "n. 名詞", cn: "狗" },
      { word: "___", pos: "" },
      { word: "water", pos: "n. 名詞", cn: "水" }
    ],
    reason: "主詞 The dog 係單數名詞（第三人稱單數），動詞加 -s：drinks。"
  },
  {
    studyId: "verbS1",
    type: "fill",
    question: `My cat <span class="blank">___</span> fast.`,
    answer: "runs",
    sentenceCn: "我的貓跑得很快。",
    options: [
      { word: "runs", pos: "動詞 v.（三單）" },
      { word: "run", pos: "動詞 v.（原形）" },
      { word: "running", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "My", pos: "adj. 所有格形容詞", cn: "我的" },
      { word: "cat", pos: "n. 名詞", cn: "貓" },
      { word: "___", pos: "" },
      { word: "fast", pos: "adv. 副詞", cn: "快地" }
    ],
    reason: "主詞 My cat 係單數，動詞 run 要加 -s：runs。"
  },
  {
    studyId: "verbS1",
    type: "fill",
    question: `Amy <span class="blank">___</span> books.`,
    answer: "reads",
    sentenceCn: "Amy 閱讀書籍。",
    options: [
      { word: "reads", pos: "動詞 v.（三單）" },
      { word: "read", pos: "動詞 v.（原形）" },
      { word: "reading", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "Amy", pos: "n. 名詞", cn: "Amy（人名）" },
      { word: "___", pos: "" },
      { word: "books", pos: "n. 名詞", cn: "書" }
    ],
    reason: "主詞 Amy 係單數人物，動詞 read 要加 -s：reads。"
  },
  {
    studyId: "verbS1",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">She play football.</span> → 輸入正確句子`,
    answer: "She plays football",
    sentenceCn: "她踢足球。",
    words: [
      { word: "She", pos: "pron. 代名詞", cn: "她" },
      { word: "play", pos: "v. 動詞（原形）", cn: "玩" },
      { word: "football", pos: "n. 名詞", cn: "足球" }
    ],
    reason: "主詞 She 係第三人稱單數，動詞要加 -s：She plays football。"
  },
  {
    studyId: "verbS1",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">They goes home.</span> → 輸入正確句子`,
    answer: "They go home",
    sentenceCn: "他們回家。",
    words: [
      { word: "They", pos: "pron. 代名詞", cn: "他們" },
      { word: "goes", pos: "v. 動詞（三單）", cn: "去" },
      { word: "home", pos: "n. 名詞", cn: "家" }
    ],
    reason: "主詞 They 係複數，一般動詞唔加 -s，用原形 go：They go home。"
  },

  // ===== verbS2 =====
  {
    studyId: "verbS2",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Dogs is cute.</span> → 輸入正確句子`,
    answer: "Dogs are cute",
    sentenceCn: "狗很可愛。",
    words: [
      { word: "Dogs", pos: "n. 名詞（複數）", cn: "狗" },
      { word: "is", pos: "v. 動詞", cn: "是" },
      { word: "cute", pos: "adj. 形容詞", cn: "可愛" }
    ],
    reason: "Dogs 係複數名詞（等於 they），be 動詞要用 are：Dogs are cute。"
  },
  {
    studyId: "verbS2",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Dogs sleeps.</span> → 輸入正確句子`,
    answer: "Dogs sleep",
    sentenceCn: "狗睡覺。",
    words: [
      { word: "Dogs", pos: "n. 名詞（複數）", cn: "狗" },
      { word: "sleeps", pos: "v. 動詞（三單）", cn: "睡覺" }
    ],
    reason: "Dogs 係複數名詞，一般動詞唔加 -s，用原形 sleep：Dogs sleep。"
  },
  {
    studyId: "verbS2",
    type: "fill",
    question: `The cats <span class="blank">___</span> cute.`,
    answer: "are",
    sentenceCn: "這些貓很可愛。",
    options: [
      { word: "are", pos: "動詞 v." },
      { word: "is", pos: "動詞 v." },
      { word: "am", pos: "動詞 v." }
    ],
    words: [
      { word: "The", pos: "art. 冠詞", cn: "這些" },
      { word: "cats", pos: "n. 名詞（複數）", cn: "貓" },
      { word: "___", pos: "" },
      { word: "cute", pos: "adj. 形容詞", cn: "可愛" }
    ],
    reason: "cats 係複數名詞（等於 they），be 動詞用 are。"
  },
  {
    studyId: "verbS2",
    type: "fill",
    question: `My friends <span class="blank">___</span> football.`,
    answer: "play",
    sentenceCn: "我的朋友們踢足球。",
    options: [
      { word: "play", pos: "動詞 v.（原形）" },
      { word: "plays", pos: "動詞 v.（三單）" },
      { word: "playing", pos: "動詞 v.（進行式）" }
    ],
    words: [
      { word: "My", pos: "adj. 所有格形容詞", cn: "我的" },
      { word: "friends", pos: "n. 名詞（複數）", cn: "朋友" },
      { word: "___", pos: "" },
      { word: "football", pos: "n. 名詞", cn: "足球" }
    ],
    reason: "friends 係複數名詞，一般動詞唔加 -s，用原形 play。"
  },
  {
    studyId: "verbS2",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Cats drinks water.</span> → 輸入正確句子`,
    answer: "Cats drink water",
    sentenceCn: "貓喝水。",
    words: [
      { word: "Cats", pos: "n. 名詞（複數）", cn: "貓" },
      { word: "drinks", pos: "v. 動詞（三單）", cn: "喝" },
      { word: "water", pos: "n. 名詞", cn: "水" }
    ],
    reason: "Cats 係複數名詞，一般動詞唔加 -s，用原形 drink：Cats drink water。"
  },
  {
    studyId: "verbS2",
    type: "correction",
    question: `改錯：<span class="wrong-sentence">He can plays football.</span> → 輸入正確句子`,
    answer: "He can play football",
    sentenceCn: "他會踢足球。",
    words: [
      { word: "He", pos: "pron. 代名詞", cn: "他" },
      { word: "can", pos: "aux. v. 情態助動詞", cn: "會／可以" },
      { word: "plays", pos: "v. 動詞（三單）", cn: "玩" },
      { word: "football", pos: "n. 名詞", cn: "足球" }
    ],
    reason: "情態助動詞 can 後面接原形動詞 play，唔加 -s：He can play football。"
  },

  // ===== 高難度挑戰題（僅挑戰模式出現，全部改錯、無翻譯爭議）=====
  {
    studyId: "templateA",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Tom and I should cleans our room and teach ourself.</span> → 輸入正確句子`,
    answer: "Tom and I should clean our room and teach ourselves",
    sentenceCn: "Tom 和我應該打掃我們的房間，並自學。",
    words: [],
    reason: "should 後面接原形動詞，cleans 改 clean；主詞 Tom and I 係兩個人，反身代名詞用複數 ourselves，唔可以寫 ourself。"
  },
  {
    studyId: "templateB",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Cats is cute and sleeps in they room.</span> → 輸入正確句子`,
    answer: "Cats are cute and sleep in their room",
    sentenceCn: "貓很可愛，並在她們的房間睡覺。",
    words: [],
    reason: "Cats 加了 -s 係複數，be 動詞用 are；一般動詞用原形 sleep；名詞 room 前面要用所有格形容詞 their。"
  },
  {
    studyId: "templateC",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">He is drinks his tea, and he teaches he.</span> → 輸入正確句子`,
    answer: "He drinks his tea, and he teaches himself",
    sentenceCn: "他喝他的茶，並自學。",
    words: [],
    reason: "句子已有動作動詞 drinks，唔可以再加 is；主詞 he 同受詞係同一個人，要用反身代名詞 himself。"
  },
  {
    studyId: "modal1",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Don't is a lazy boy, and you will are happy.</span> → 輸入正確句子`,
    answer: "Don't be a lazy boy, and you will be happy",
    sentenceCn: "別當個懶惰的男孩，而且你會開心的。",
    words: [],
    reason: "否定祈使句用 Don't be；情態助動詞 will 後面要接原形 be 動詞 be，唔可以用 are。"
  },
  {
    studyId: "verbS1",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Tom and Jay washes his car, and Tom and I cleans our room.</span> → 輸入正確句子`,
    answer: "Tom and Jay wash their car, and Tom and I clean our room",
    sentenceCn: "Tom 和 Jay 洗他們的車，Tom 和我打掃我們的房間。",
    words: [],
    reason: "Tom and Jay 係複數，動詞 wash 唔加 -s；沒有「我」的多個人用 their；Tom and I 也是複數，動詞 clean 唔加 -s。"
  },
  {
    studyId: "modal2",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">She can swims, and she should trusts herself.</span> → 輸入正確句子`,
    answer: "She can swim, and she should trust herself",
    sentenceCn: "她會游泳，而且她應該相信她自己。",
    words: [],
    reason: "情態助動詞 can、should 後面接原形動詞 swim、trust；主詞同受詞同一人，用反身代名詞 herself。"
  },
  {
    studyId: "possessive",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">The dog drinks it water, and it run fast.</span> → 輸入正確句子`,
    answer: "The dog drinks its water, and it runs fast",
    sentenceCn: "這隻狗喝牠的水，而且牠跑得很快。",
    words: [],
    reason: "it 的所有格形容詞係 its；主詞 it 係第三人稱單數，run 要加 -s 變成 runs。"
  },
  {
    studyId: "beVerb1",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Amy and I is friends, and we helps ourself.</span> → 輸入正確句子`,
    answer: "Amy and I are friends, and we help ourselves",
    sentenceCn: "Amy 和我是朋友，而且我們幫助自己。",
    words: [],
    reason: "Amy and I 係兩個人，be 動詞用 are；一般動詞 help 用原形；反身代名詞用 ourselves。"
  },
  {
    studyId: "beVerb2",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">You should are quiet, and don't is lazy.</span> → 輸入正確句子`,
    answer: "You should be quiet, and don't be lazy",
    sentenceCn: "你應該保持安靜，而且不要懶惰。",
    words: [],
    reason: "should 後面接原形 be；Don't be 係否定祈使句，唔可以寫 is。"
  },
  {
    studyId: "verbS2",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">He have a dog, and the dog drinks they water.</span> → 輸入正確句子`,
    answer: "He has a dog, and the dog drinks its water",
    sentenceCn: "他有一隻狗，而這隻狗喝牠的水。",
    words: [],
    reason: "主詞 He 係第三人稱單數，have 要變 has；the dog 嘅所有格形容詞係 its。"
  },
  {
    studyId: "pronouns",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Tom and Jay play football, but they is tired and teach themself.</span> → 輸入正確句子`,
    answer: "Tom and Jay play football, but they are tired and teach themselves",
    sentenceCn: "Tom 和 Jay 踢足球，但他們很累並自學。",
    words: [],
    reason: "they 係複數，be 動詞用 are；反身代名詞用 themselves。"
  },
  {
    studyId: "reflexive",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">She look at she in the mirror, and she are very happy.</span> → 輸入正確句子`,
    answer: "She looks at herself in the mirror, and she is very happy",
    sentenceCn: "她看著鏡中的自己，而且她非常開心。",
    words: [],
    reason: "主詞 She 係第三人稱單數，look 要加 -s 變成 looks；主詞同受詞同一人，用反身代名詞 herself；She 配 is。"
  },
  {
    studyId: "verbS2",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">The cats drinks its water, and they is cute.</span> → 輸入正確句子`,
    answer: "The cats drink their water, and they are cute",
    sentenceCn: "這些貓喝牠們的水，而且牠們很可愛。",
    words: [],
    reason: "cats 係複數名詞，動詞用原形 drink；對應所有格形容詞係 their；they 配 are。"
  },
  {
    studyId: "possessive",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">Tom and I washes our car, and we enjoys ourself.</span> → 輸入正確句子`,
    answer: "Tom and I wash our car, and we enjoy ourselves",
    sentenceCn: "Tom 和我洗我們的車，而且我們享受我們自己（玩得很開心）。",
    words: [],
    reason: "Tom and I 係複數主詞，wash 用原形；we 配原形 enjoy；反身代名詞用 ourselves。"
  },
  {
    studyId: "modal2",
    challengeOnly: true,
    type: "correction",
    question: `改錯：<span class="wrong-sentence">He can plays football, and his sister can swims.</span> → 輸入正確句子`,
    answer: "He can play football, and his sister can swim",
    sentenceCn: "他會踢足球，而他的姐姐／妹妹會游泳。",
    words: [],
    reason: "情態助動詞 can 後面必須接原形動詞 play、swim，唔可以加 -s。"
  }
];
