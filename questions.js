// ============================================================
// 句子組資料：每組三句連成小短文
// 每個目標詞帶 tags：studyId / wrongWord / wrongSentence / reason
// 由 buildQuestionBank() 動態挖空或出改錯題
// ============================================================

const sentenceGroups = [
  {
    id: "group1",
    sentences: [
      {
        cn: "我走路。",
        words: [
          { text: "I", pos: "pron. 代名詞", cn: "我" },
          { text: "walk", pos: "動詞 v.", cn: "走路", tags: [
            { studyId: "templateA", wrongSentence: "Walk I", reason: "模板 A 係 pron. + v.：I（主詞）放句首，walk（動詞）放後面，所以係 I walk。" }
          ]}
        ]
      },
      {
        cn: "她快速地跑。",
        words: [
          { text: "She", pos: "pron. 代名詞", cn: "她" },
          { text: "runs", pos: "動詞 v.", cn: "跑", tags: [
            { studyId: "verbS1", wrongWord: "run", reason: "主詞 She 係第三人稱單數，動詞要加 -s：runs。" }
          ]},
          { text: "quickly", pos: "adv. 副詞", cn: "快速地", tags: [
            { studyId: "evo1", wrongSentence: "Runs quickly she", reason: "pron. + v. + adv.：She（代名詞，主詞）要放句首，runs（動詞）放後面，quickly（副詞）修飾動詞放最後，所以係 She runs quickly。" }
          ]}
        ]
      },
      {
        cn: "他踢足球。",
        words: [
          { text: "He", pos: "pron. 代名詞", cn: "他" },
          { text: "plays", pos: "動詞 v.", cn: "玩", tags: [
            { studyId: "verbS1", wrongWord: "play", reason: "主詞 He 係第三人稱單數，動詞要加 -s：plays。" }
          ]},
          { text: "football", pos: "名詞 n.", cn: "足球", tags: [
            { studyId: "templateB", wrongSentence: "He football plays", reason: "模板 B 係 pron. + v. + n.：He（主詞）+ plays（動詞）+ football（受詞），動詞要放喺主詞同受詞中間。" }
          ]}
        ]
      }
    ]
  },
  {
    id: "group2",
    sentences: [
      {
        cn: "我們吃蘋果。",
        words: [
          { text: "We", pos: "pron. 代名詞", cn: "我們" },
          { text: "eat", pos: "動詞 v.", cn: "吃", tags: [
            { studyId: "templateB", wrongSentence: "We apples eat", reason: "模板 B 係 pron. + v. + n.：We（主詞）+ eat（動詞）+ apples（受詞），動詞要放喺主詞同受詞中間。" }
          ]},
          { text: "apples", pos: "名詞 n.", cn: "蘋果" }
        ]
      },
      {
        cn: "我有一個袋子。",
        words: [
          { text: "I", pos: "pron. 代名詞", cn: "我" },
          { text: "have", pos: "動詞 v.", cn: "有" },
          { text: "a", pos: "art. 冠詞", cn: "一個", tags: [
            { studyId: "evo3", wrongSentence: "I have bag a", reason: "pron. + v. + art. + n.：冠詞 a 要放喺名詞 bag 前面，所以係 I have a bag。" }
          ]},
          { text: "bag", pos: "名詞 n.", cn: "袋" }
        ]
      },
      {
        cn: "他們喜歡熱茶。",
        words: [
          { text: "They", pos: "pron. 代名詞", cn: "他們" },
          { text: "like", pos: "動詞 v.", cn: "喜歡" },
          { text: "hot", pos: "形容詞 adj.", cn: "熱", tags: [
            { studyId: "evo4", wrongSentence: "They like tea hot", reason: "pron. + v. + adj. + n.：形容詞 hot 要放喺名詞 tea 前面修飾。" }
          ]},
          { text: "tea", pos: "名詞 n.", cn: "茶" }
        ]
      }
    ]
  },
  {
    id: "group3",
    sentences: [
      {
        cn: "貓很可愛。",
        words: [
          { text: "Cats", pos: "名詞 n.", cn: "貓" },
          { text: "are", pos: "動詞 v.", cn: "是", tags: [
            { studyId: "beVerb1", wrongWord: "is", reason: "Cats 係複數名詞，be 動詞要用 are，唔用 is。" }
          ]},
          { text: "cute", pos: "形容詞 adj.", cn: "可愛" }
        ]
      },
      {
        cn: "她很好。",
        words: [
          { text: "She", pos: "pron. 代名詞", cn: "她" },
          { text: "is", pos: "動詞 v.", cn: "是", tags: [
            { studyId: "beVerb1", wrongWord: "are", reason: "主詞 She 係第三人稱單數，be 動詞用 is。" }
          ]},
          { text: "nice", pos: "形容詞 adj.", cn: "好", tags: [
            { studyId: "templateC", wrongSentence: "Nice is she", reason: "模板 C 係 pron. + v. + adj.：She（主詞）+ is（be 動詞）+ nice（形容詞）。" }
          ]}
        ]
      },
      {
        cn: "他看起來非常開心。",
        words: [
          { text: "He", pos: "pron. 代名詞", cn: "他" },
          { text: "looks", pos: "動詞 v.", cn: "看起來", tags: [
            { studyId: "verbS1", wrongWord: "look", reason: "主詞 He 係第三人稱單數，動詞要加 -s：looks。" }
          ]},
          { text: "very", pos: "adv. 副詞", cn: "非常", tags: [
            { studyId: "evo6", wrongSentence: "He looks happy very", reason: "副詞 very 修飾形容詞 happy，要放喺形容詞前面：He looks very happy。" }
          ]},
          { text: "happy", pos: "形容詞 adj.", cn: "開心" }
        ]
      }
    ]
  },
  {
    id: "group4",
    sentences: [
      {
        cn: "Tom 住在香港。",
        words: [
          { text: "Tom", pos: "名詞 n.", cn: "Tom（人名）" },
          { text: "lives", pos: "動詞 v.", cn: "居住" },
          { text: "in", pos: "prep. 介詞", cn: "在……裡面", tags: [
            { studyId: "evo2", wrongSentence: "Tom lives Hong Kong in", reason: "n. + v. + prep. + n.：介詞 in 要放喺地點名詞 Hong Kong 前面，所以係 Tom lives in Hong Kong。" }
          ]},
          { text: "Hong Kong", pos: "名詞 n.", cn: "香港" }
        ]
      },
      {
        cn: "他洗他的車。",
        words: [
          { text: "He", pos: "pron. 代名詞", cn: "他" },
          { text: "washes", pos: "動詞 v.", cn: "洗", tags: [
            { studyId: "verbS1", wrongWord: "wash", reason: "主詞 He 係第三人稱單數，動詞加 -es：washes。" }
          ]},
          { text: "his", pos: "adj. 所有格形容詞", cn: "他的", tags: [
            { studyId: "possessive", wrongWord: "he", reason: "名詞 car 前面要用所有格形容詞 his，唔用 he。" }
          ]},
          { text: "car", pos: "名詞 n.", cn: "車" }
        ]
      },
      {
        cn: "你很高。",
        words: [
          { text: "You", pos: "pron. 代名詞", cn: "你" },
          { text: "are", pos: "動詞 v.", cn: "是", tags: [
            { studyId: "beVerb1", onlyFill: true, reason: "you 永遠配 are：即使 you 只有「一個人」（你），也不能用 is，一定要用 you are。" }
          ]},
          { text: "tall", pos: "形容詞 adj.", cn: "高" }
        ]
      }
    ]
  },
  {
    id: "group5",
    sentences: [
      {
        cn: "John 和 Amy 玩遊戲。",
        words: [
          { text: "John", pos: "名詞 n.", cn: "John（人名）" },
          { text: "and", pos: "conj. 連接詞", cn: "和", tags: [
            { studyId: "evo5", wrongSentence: "John and Amy games play", reason: "n. + conj. + n. + v. + n.：動詞 play 要放喺主詞（John and Amy）後面、受詞 games 前面，所以係 John and Amy play games。" }
          ]},
          { text: "Amy", pos: "名詞 n.", cn: "Amy（人名）" },
          { text: "play", pos: "動詞 v.", cn: "玩" },
          { text: "games", pos: "名詞 n.", cn: "遊戲" }
        ]
      },
      {
        cn: "他們玩得很開心。",
        words: [
          { text: "They", pos: "pron. 代名詞", cn: "他們", tags: [
            { studyId: "pronouns", wrongWord: "Them", reason: "主詞要用主格代名詞 They，唔用受格 Them。" }
          ]},
          { text: "enjoy", pos: "動詞 v.", cn: "享受" },
          { text: "themselves", pos: "反身代名詞 reflex. pron.", cn: "他們自己", tags: [
            { studyId: "reflexive", wrongWord: "them", reason: "主詞 They 同受詞係同一群人，要用反身代名詞 themselves。" }
          ]}
        ]
      },
      {
        cn: "她看著她自己。",
        words: [
          { text: "She", pos: "pron. 代名詞", cn: "她" },
          { text: "looks at", pos: "v. 動詞片語", cn: "看著" },
          { text: "herself", pos: "反身代名詞 reflex. pron.", cn: "她自己", tags: [
            { studyId: "reflexive", wrongWord: "she", reason: "主詞 She 同受詞係同一個人，要用反身代名詞 herself。" }
          ]}
        ]
      }
    ]
  },
  {
    id: "group6",
    sentences: [
      {
        cn: "不要懶惰。",
        words: [
          { text: "Don't", pos: "aux. v. 助動詞", cn: "不要" },
          { text: "be", pos: "動詞 v.", cn: "保持", tags: [
            { studyId: "beVerb2", onlyFill: true, reason: "否定祈使句用 Don't be + 形容詞，唔可以寫 is。" }
          ]},
          { text: "lazy", pos: "形容詞 adj.", cn: "懶惰" }
        ]
      },
      {
        cn: "開心一點。",
        words: [
          { text: "Be", pos: "動詞 v.", cn: "做／保持", tags: [
            { studyId: "beVerb2", onlyCorrection: true, wrongWord: "Is", reason: "Be + adj.：命令／建議句直接用原形 Be，唔加 is。所以係 Be happy。" }
          ]},
          { text: "happy", pos: "形容詞 adj.", cn: "開心" }
        ]
      },
      {
        cn: "他們應該保持安靜。",
        words: [
          { text: "They", pos: "pron. 代名詞", cn: "他們" },
          { text: "should", pos: "aux. v. 情態助動詞", cn: "應該" },
          { text: "be", pos: "動詞 v.", cn: "是／保持", tags: [
            { studyId: "modal1", wrongWord: "are", reason: "情態助動詞 should 後面接原形動詞 be，唔可以用 are。" }
          ]},
          { text: "quiet", pos: "形容詞 adj.", cn: "安靜" }
        ]
      },
      {
        cn: "他會游泳。",
        words: [
          { text: "He", pos: "pron. 代名詞", cn: "他" },
          { text: "can", pos: "aux. v. 情態助動詞", cn: "會／可以", tags: [
            { studyId: "modal2", wrongWord: "cans", reason: "情態助動詞 can 本身唔加 -s。" }
          ]},
          { text: "swim", pos: "動詞 v.", cn: "游泳", tags: [
            { studyId: "modal2", wrongWord: "swims", reason: "情態助動詞 can 後面必須接原形動詞 swim。" }
          ]}
        ]
      }
    ]
  },
  {
    id: "group7",
    sentences: [
      {
        cn: "這些貓很可愛。",
        words: [
          { text: "The", pos: "art. 冠詞", cn: "這些" },
          { text: "cats", pos: "名詞 n.", cn: "貓" },
          { text: "are", pos: "動詞 v.", cn: "是", tags: [
            { studyId: "verbS2", wrongWord: "is", reason: "cats 係複數名詞（等於 they），be 動詞用 are。" }
          ]},
          { text: "cute", pos: "形容詞 adj.", cn: "可愛" }
        ]
      },
      {
        cn: "我的朋友們踢足球。",
        words: [
          { text: "My", pos: "adj. 所有格形容詞", cn: "我的", tags: [
            { studyId: "possessive", wrongWord: "I", reason: "名詞 friends 前面要用所有格形容詞 my，唔用 I。" }
          ]},
          { text: "friends", pos: "名詞 n.", cn: "朋友" },
          { text: "play", pos: "動詞 v.", cn: "玩", tags: [
            { studyId: "verbS2", wrongWord: "plays", reason: "friends 係複數名詞，一般動詞唔加 -s，用原形 play。" }
          ]},
          { text: "football", pos: "名詞 n.", cn: "足球" }
        ]
      },
      {
        cn: "狗睡覺。",
        words: [
          { text: "Dogs", pos: "名詞 n.", cn: "狗" },
          { text: "sleep", pos: "動詞 v.", cn: "睡覺", tags: [
            { studyId: "verbS2", wrongWord: "sleeps", reason: "Dogs 係複數名詞，一般動詞唔加 -s，用原形 sleep。" },
            { studyId: "templateA", wrongSentence: "Sleep dogs", reason: "模板 A 係 pron./n. + v.：Dogs（主詞）要放句首，sleep（動詞）放後面。" }
          ]}
        ]
      }
    ]
  },
  {
    id: "group8",
    sentences: [
      {
        cn: "她回家。",
        words: [
          { text: "She", pos: "pron. 代名詞", cn: "她" },
          { text: "goes", pos: "動詞 v.", cn: "去", tags: [
            { studyId: "verbS1", wrongWord: "go", reason: "主詞 She 係第三人稱單數，動詞 go 要加 -es 變成 goes。" }
          ]},
          { text: "home", pos: "名詞 n.", cn: "家" }
        ]
      },
      {
        cn: "他有一隻狗。",
        words: [
          { text: "He", pos: "pron. 代名詞", cn: "他" },
          { text: "has", pos: "動詞 v.", cn: "有", tags: [
            { studyId: "verbS1", wrongWord: "have", reason: "主詞 He 係第三人稱單數，have 要變成 has。" }
          ]},
          { text: "a", pos: "art. 冠詞", cn: "一隻" },
          { text: "dog", pos: "名詞 n.", cn: "狗" }
        ]
      },
      {
        cn: "貓喝水。",
        words: [
          { text: "Cats", pos: "名詞 n.", cn: "貓" },
          { text: "drink", pos: "動詞 v.", cn: "喝", tags: [
            { studyId: "verbS2", wrongWord: "drinks", reason: "Cats 係複數名詞，一般動詞唔加 -s，用原形 drink。" }
          ]},
          { text: "water", pos: "名詞 n.", cn: "水" }
        ]
      }
    ]
  },
  {
    id: "group9",
    sentences: [
      {
        cn: "我打電話給他。",
        words: [
          { text: "I", pos: "pron. 代名詞", cn: "我", tags: [
            { studyId: "pronouns", onlyFill: true, reason: "主詞要用主格代名詞 I。" }
          ]},
          { text: "call", pos: "動詞 v.", cn: "打電話" },
          { text: "him", pos: "pron. 代名詞", cn: "他（受詞）", tags: [
            { studyId: "pronouns", onlyCorrection: true, wrongWord: "he", reason: "動詞 call 後面係受詞，要用受格代名詞 him。" }
          ]}
        ]
      },
      {
        cn: "她愛我。",
        words: [
          { text: "She", pos: "pron. 代名詞", cn: "她", tags: [
            { studyId: "pronouns", onlyFill: true, reason: "主詞要用主格代名詞 She。" }
          ]},
          { text: "loves", pos: "動詞 v.", cn: "愛" },
          { text: "me", pos: "pron. 代名詞", cn: "我（受詞）", tags: [
            { studyId: "pronouns", onlyCorrection: true, wrongWord: "I", reason: "動詞 loves 後面係受詞，要用受格代名詞 me。" }
          ]}
        ]
      },
      {
        cn: "你愛它。",
        words: [
          { text: "You", pos: "pron. 代名詞", cn: "你", tags: [
            { studyId: "pronouns", onlyFill: true, reason: "主詞用代名詞 You。" }
          ]},
          { text: "love", pos: "動詞 v.", cn: "愛" },
          { text: "it", pos: "pron. 代名詞", cn: "它（受詞）", tags: [
            { studyId: "pronouns", reason: "單數物品做受詞用受格 it，唔用主格 they，亦唔用所有格 its。" }
          ]}
        ]
      },
      {
        cn: "他喜歡她。",
        words: [
          { text: "He", pos: "pron. 代名詞", cn: "他", tags: [
            { studyId: "pronouns", onlyFill: true, reason: "主詞要用主格代名詞 He。" }
          ]},
          { text: "likes", pos: "動詞 v.", cn: "喜歡" },
          { text: "her", pos: "pron. 代名詞", cn: "她（受詞）", tags: [
            { studyId: "pronouns", onlyCorrection: true, wrongWord: "she", reason: "動詞 likes 後面係受詞，要用受格代名詞 her。" }
          ]}
        ]
      },
      {
        cn: "我們認識他們。",
        words: [
          { text: "We", pos: "pron. 代名詞", cn: "我們", tags: [
            { studyId: "pronouns", onlyFill: true, reason: "主詞要用主格代名詞 We。" }
          ]},
          { text: "know", pos: "動詞 v.", cn: "認識" },
          { text: "them", pos: "pron. 代名詞", cn: "他們（受詞）", tags: [
            { studyId: "pronouns", onlyCorrection: true, wrongWord: "they", reason: "動詞 know 後面係受詞，要用受格代名詞 them。" }
          ]}
        ]
      },
      {
        cn: "他們幫助我們。",
        words: [
          { text: "They", pos: "pron. 代名詞", cn: "他們", tags: [
            { studyId: "pronouns", onlyFill: true, reason: "主詞要用主格代名詞 They。" }
          ]},
          { text: "help", pos: "動詞 v.", cn: "幫助" },
          { text: "us", pos: "pron. 代名詞", cn: "我們（受詞）", tags: [
            { studyId: "pronouns", onlyCorrection: true, wrongWord: "we", reason: "動詞 help 後面係受詞，要用受格代名詞 us。" }
          ]}
        ]
      },
      {
        cn: "牠很可愛。",
        words: [
          { text: "It", pos: "pron. 代名詞", cn: "牠", tags: [
            { studyId: "pronouns", onlyFill: true, reason: "單數動物做主詞用 It。" }
          ]},
          { text: "is", pos: "動詞 v.", cn: "是" },
          { text: "cute", pos: "形容詞 adj.", cn: "可愛" }
        ]
      }
    ]
  },
  {
    id: "group10",
    sentences: [
      {
        cn: "Tom 和我很開心。",
        words: [
          { text: "Tom", pos: "名詞 n.", cn: "Tom（人名）" },
          { text: "and", pos: "conj. 連接詞", cn: "和" },
          { text: "I", pos: "pron. 代名詞", cn: "我" },
          { text: "are", pos: "動詞 v.", cn: "是", tags: [
            { studyId: "beVerb1", onlyFill: true, reason: "兩個人或以上永遠配 are：有「我」在裡面（Tom and I）也算兩個人，同樣用 are。" }
          ]},
          { text: "happy", pos: "形容詞 adj.", cn: "開心" }
        ]
      },
      {
        cn: "我很疲倦。",
        words: [
          { text: "I", pos: "pron. 代名詞", cn: "我" },
          { text: "am", pos: "動詞 v.", cn: "是", tags: [
            { studyId: "beVerb1", onlyFill: true, reason: "主詞 I 只能配 be 動詞 am：I am tired。" }
          ]},
          { text: "tired", pos: "形容詞 adj.", cn: "疲倦" }
        ]
      },
      {
        cn: "我喜歡蘋果。",
        words: [
          { text: "I", pos: "pron. 代名詞", cn: "我" },
          { text: "like", pos: "動詞 v.", cn: "喜歡", tags: [
            { studyId: "beVerb1", onlyCorrection: true, wrongSentence: "I am like apple", customInstruction: "修改句子中錯誤的詞（輸入完整正確句子）：", reason: "be / is / am / are 本身就是動詞：如果句子裡已經有其他動作動詞（like），就不要再加 is / am / are。正確：I like apple。" }
          ]},
          { text: "apple", pos: "名詞 n.", cn: "蘋果" }
        ]
      }
    ]
  }
];

// ============================================================
// 動態出題生成器
// ============================================================

const MIX_POOL = [
  { word: "walk", pos: "動詞 v." },
  { word: "good", pos: "形容詞 adj." },
  { word: "apple", pos: "名詞 n." },
  { word: "happy", pos: "形容詞 adj." },
  { word: "book", pos: "名詞 n." },
  { word: "car", pos: "名詞 n." },
  { word: "quickly", pos: "adv. 副詞" },
  { word: "water", pos: "名詞 n." },
  { word: "cute", pos: "形容詞 adj." },
  { word: "very", pos: "adv. 副詞" },
  { word: "and", pos: "conj. 連接詞" }
];

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function optByWord(w) {
  const clean = String(w).replace(/[.,!?;:。！？；：]/g, '');
  const entry = (typeof DICT !== 'undefined' && DICT[clean.toLowerCase()]) ? DICT[clean.toLowerCase()] : null;
  return { word: w, pos: entry ? entry[0] : "代名詞 pron." };
}

function uniqueOptions(list, correct) {
  const seen = new Set();
  const out = [];
  for (const item of list) {
    const key = item.word.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(item);
    }
  }
  let mi = 0;
  while (out.length < 3 && mi < MIX_POOL.length * 2) {
    const extra = MIX_POOL[mi % MIX_POOL.length];
    mi++;
    const key = extra.word.toLowerCase();
    if (!seen.has(key) && key !== correct.word.toLowerCase()) {
      seen.add(key);
      out.push(extra);
    }
  }
  return shuffle(out);
}

function makeOptions(word, studyId, tag) {
  const correct = { word: word.text, pos: word.pos };
  const text = word.text;
  const lower = text.toLowerCase();
  const other = (tag && tag.wrongWord) ? tag.wrongWord : null;

  if (studyId === "beVerb1") {
    return shuffle([
      { word: "am", pos: "動詞 v." },
      { word: "is", pos: "動詞 v." },
      { word: "are", pos: "動詞 v." }
    ]);
  }

  if (studyId === "beVerb2" || studyId === "modal1") {
    if (lower === "be") {
      const isCap = /^[A-Z]/.test(text);
      return shuffle([
        correct,
        { word: isCap ? "Is" : "is", pos: "動詞 v." },
        { word: isCap ? "Are" : "are", pos: "動詞 v." }
      ]);
    }
  }

  if (studyId === "modal2") {
    if (word.pos.includes("aux")) {
      const candidates = MIX_POOL.filter(p => !p.pos.includes("v.") && !p.pos.includes("aux"));
      const d1 = candidates[0] || { word: "good", pos: "形容詞 adj." };
      const d2 = candidates.find(c => c.pos !== d1.pos) || { word: "apple", pos: "名詞 n." };
      return shuffle([correct, d1, d2]);
    }
    const base = lower.endsWith("s") && other ? other : text;
    const ingMap = { run: "running", swim: "swimming", sit: "sitting", stop: "stopping" };
    const ing = ingMap[base.toLowerCase()] || (base + "ing");
    return uniqueOptions([correct, { word: other || (base + "s"), pos: "動詞 v." }, { word: ing, pos: "動詞 v." }], correct);
  }

  if (studyId === "verbS1" || studyId === "verbS2") {
    if (["am","is","are"].includes(lower)) {
      return shuffle([
        { word: "am", pos: "動詞 v." },
        { word: "is", pos: "動詞 v." },
        { word: "are", pos: "動詞 v." }
      ]);
    }
    const base = lower.endsWith("s") && other ? other : text;
    const ingMap = { run: "running", swim: "swimming", sit: "sitting", stop: "stopping" };
    const ing = ingMap[base.toLowerCase()] || (base + "ing");
    return uniqueOptions([correct, { word: other || (base + "s"), pos: "動詞 v." }, { word: ing, pos: "動詞 v." }], correct);
  }

  if (studyId === "possessive") {
    const map = {
      my: ["I", "me"], your: ["you", "you"], his: ["he", "him"],
      her: ["she", "hers"], its: ["it", "it's"], our: ["we", "us"], their: ["they", "them"]
    };
    const pair = map[lower] || ["he", "him"];
    return uniqueOptions([
      correct,
      optByWord(pair[0]),
      optByWord(pair[1])
    ], correct);
  }

  if (studyId === "pronouns") {
    const map = {
      i: ["me", "my"],
      me: ["I", "my"],
      you: ["your", "yourself"],
      he: ["him", "his"],
      him: ["he", "his"],
      she: ["her", "he"],
      her: ["she", "he"],
      it: ["its", "they"],
      we: ["us", "our"],
      us: ["we", "our"],
      they: ["them", "their"],
      them: ["they", "their"]
    };
    const pair = map[lower] || ["he", "him"];
    return uniqueOptions([
      correct,
      optByWord(pair[0]),
      optByWord(pair[1])
    ], correct);
  }

  if (studyId === "reflexive") {
    const infoMap = {
      myself:     { wrongReflex: "meself",      pron: "me" },
      yourself:   { wrongReflex: "yourselves",  pron: "you" },
      himself:    { wrongReflex: "himselves",   pron: "him" },
      herself:    { wrongReflex: "herselves",   pron: "her" },
      itself:     { wrongReflex: "itselves",    pron: "it" },
      ourselves:  { wrongReflex: "ourself",     pron: "us" },
      yourselves: { wrongReflex: "yourself",    pron: "you" },
      themselves: { wrongReflex: "themself",    pron: "them" }
    };
    const info = infoMap[lower] || infoMap.themselves;
    return uniqueOptions([
      correct,
      { word: info.wrongReflex, pos: "反身代名詞 reflex. pron." },
      { word: info.pron, pos: "代名詞 pron." }
    ], correct);
  }

  const candidates = MIX_POOL.filter(p => p.pos !== word.pos && p.word.toLowerCase() !== lower);
  const d1 = candidates[0] || MIX_POOL[0];
  const d2 = candidates.find(c => c.pos !== d1.pos) || candidates[1] || MIX_POOL[1];
  return shuffle([correct, d1, d2]);
}

function wordsFromWrongSentence(wrongSentence) {
  return wrongSentence.split(/\s+/).filter(Boolean).map(tok => optByWord(tok));
}

function getCorrectionInstruction(tag, studyId) {
  if (tag.customInstruction) return tag.customInstruction;
  if (tag.wrongSentence) {
    return '把錯誤的句子排列正確（輸入完整正確句子）：';
  }
  if (['beVerb1', 'verbS1', 'verbS2', 'modal1', 'modal2'].includes(studyId)) {
    return '修改動詞錯誤（輸入完整正確句子；主詞不用改）：';
  }
  if (studyId === 'beVerb2') {
    return '修改動詞錯誤（輸入完整正確句子）：';
  }
  return '修改句子中錯誤的詞（輸入完整正確句子）：';
}

function buildQuestionBank() {
  const bank = [];
  sentenceGroups.forEach(group => {
    group.sentences.forEach(sentence => {
      sentence.words.forEach((w, idx) => {
        if (!w.tags) return;
        w.tags.forEach(tag => {
          const studyId = tag.studyId;

          if (!tag.onlyCorrection) {
            const fillQuestion = sentence.words.map((word, i) =>
              i === idx ? '<span class="blank">___</span>' : word.text
            ).join(' ');

            const fillWords = sentence.words.map((word, i) =>
              i === idx
                ? { word: "___", pos: "" }
                : { word: word.text, pos: word.pos, cn: word.cn }
            );

            bank.push({
              studyId,
              type: "fill",
              question: fillQuestion,
              answer: w.text,
              sentenceCn: sentence.cn,
              options: makeOptions(w, studyId, tag),
              words: fillWords,
              reason: tag.reason
            });
          }

          if (!tag.onlyFill) {
            let wrongSentence = null;
            let correctionWords = [];

            if (tag.wrongSentence) {
              wrongSentence = tag.wrongSentence;
              correctionWords = wordsFromWrongSentence(wrongSentence);
            } else if (tag.wrongWord !== undefined) {
              if (tag.wrongWord === "") {
                wrongSentence = sentence.words
                  .filter((_, i) => i !== idx)
                  .map(word => word.text)
                  .join(' ')
                  .replace(/\s+/g, ' ')
                  .trim();
                correctionWords = sentence.words
                  .filter((_, i) => i !== idx)
                  .map(word => ({ word: word.text, pos: word.pos, cn: word.cn }));
              } else {
                wrongSentence = sentence.words
                  .map((word, i) => i === idx ? tag.wrongWord : word.text)
                  .join(' ');
                const wrongInfo = optByWord(tag.wrongWord);
                correctionWords = sentence.words.map((word, i) =>
                  i === idx
                    ? { word: tag.wrongWord, pos: wrongInfo.pos, cn: wrongInfo.cn }
                    : { word: word.text, pos: word.pos, cn: word.cn }
                );
              }
            }

            if (wrongSentence) {
              const instruction = getCorrectionInstruction(tag, studyId);
              bank.push({
                studyId,
                type: "correction",
                question: `${instruction}<br><span class="wrong-sentence">${wrongSentence}</span>`,
                answer: sentence.words.map(word => word.text).join(' '),
                sentenceCn: sentence.cn,
                words: correctionWords,
                reason: tag.reason
              });
            }
          }
        });
      });
    });
  });
  return bank;
}

const questionBank = buildQuestionBank();
