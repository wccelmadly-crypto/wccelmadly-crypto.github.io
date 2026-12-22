const challengeBank = [
  {
    studyId: "templateA",
    challengeOnly: true,
    type: "correction",
    question: `修改語法錯誤（輸入完整正確句子）：<br><span class="wrong-sentence">Tom and I will is happy at home because our cat can opens its box and plays with we.</span>`,
    answer: "Tom and I will be happy at home because our cat can open its box and play with us",
    sentenceCn: "Tom 和我會在家很開心，因為我們的貓會打開牠的箱子並和我們玩。",
    words: [],
    reason: "will 後面接原形 be 動詞 be；can 後面接原形動詞 open 同 play；介詞 with 後面要用受格代名詞 us。"
  },
  {
    studyId: "beVerb1",
    challengeOnly: true,
    type: "correction",
    question: `修改語法錯誤（輸入完整正確句子）：<br><span class="wrong-sentence">Amy and Jay is good friends, and they should helps their teacher clean the room by theirself.</span>`,
    answer: "Amy and Jay are good friends, and they should help their teacher clean the room by themselves",
    sentenceCn: "Amy 和 Jay 是好朋友，而且他們應該自己幫老師打掃房間。",
    words: [],
    reason: "Amy and Jay 係複數，be 動詞用 are；should 後面接原形動詞 help；主詞 they 同受詞係同一群人，用複數反身代名詞 themselves。"
  },
  {
    studyId: "pronouns",
    challengeOnly: true,
    type: "correction",
    question: `修改語法錯誤（輸入完整正確句子）：<br><span class="wrong-sentence">The cats is very cute, and Tom and I wants to help they drink their water.</span>`,
    answer: "The cats are very cute, and Tom and I want to help them drink their water",
    sentenceCn: "這些貓很可愛，而 Tom 和我想要幫牠們喝水。",
    words: [],
    reason: "The cats 係複數，be 動詞用 are；Tom and I 係複數，動詞用原形 want；動詞 help 後面用受格代名詞 them。"
  },
  {
    studyId: "modal1",
    challengeOnly: true,
    type: "correction",
    question: `修改語法錯誤（輸入完整正確句子）：<br><span class="wrong-sentence">Don't is lazy, and you should are quiet because your teacher can gets angry with we.</span>`,
    answer: "Don't be lazy, and you should be quiet because your teacher can get angry with us",
    sentenceCn: "不要懶惰，而且你應該保持安靜，因為你的老師可能會對我們生氣。",
    words: [],
    reason: "否定祈使句用 Don't be；should 後面接原形 be；can 後面接原形 get；介詞 with 後面用受格 us。"
  },
  {
    studyId: "possessive",
    challengeOnly: true,
    type: "correction",
    question: `修改語法錯誤（輸入完整正確句子）：<br><span class="wrong-sentence">Tom and I is happy because we can cleans our room by ourself, and Tom and Jay should helps themself clean their room.</span>`,
    answer: "Tom and I are happy because we can clean our room by ourselves, and Tom and Jay should help themselves clean their room",
    sentenceCn: "Tom 和我很開心，因為我們可以自己打掃我們的房間；而 Tom 和 Jay 應該自己幫自己打掃他們的房間。",
    words: [],
    reason: "Tom and I 係複數，be 動詞用 are；can 後面接原形 clean；we 嘅複數反身代名詞係 ourselves；should 後面接原形 help；they 嘅複數反身代名詞係 themselves。"
  }
];
