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
    question: `修改語法錯誤（輸入完整正確句子）：<br><span class="wrong-sentence">The cats is very cute, and Tom and I wants to give they fresh water and clean their bowls.</span>`,
    answer: "The cats are very cute, and Tom and I want to give them fresh water and clean their bowls",
    sentenceCn: "這些貓很可愛，而 Tom 和我想要給牠們乾淨的水，並清潔牠們的碗。",
    words: [],
    reason: "The cats 係複數，be 動詞用 are；Tom and I 係複數，動詞用原形 want；動詞 give 後面用受格代名詞 them，後面名詞 bowls 前用所有格形容詞 their。"
  },
  {
    studyId: "modal1",
    challengeOnly: true,
    type: "correction",
    question: `修改語法錯誤（輸入完整正確句子）：<br><span class="wrong-sentence">Don't is late, and you should are quiet because our teacher might sees we.</span>`,
    answer: "Don't be late, and you should be quiet because our teacher might see us",
    sentenceCn: "不要遲到，而且你應該保持安靜，因為我們的老師可能會看到我們。",
    words: [],
    reason: "否定祈使句用 Don't be；情態助動詞 should 後面接原形 be；might 後面接原形動詞 see；動詞 see 後面要用受格代名詞 us。"
  },
  {
    studyId: "possessive",
    challengeOnly: true,
    type: "correction",
    question: `修改語法錯誤（輸入完整正確句子）：<br><span class="wrong-sentence">Tom and I is happy because we can cleans our room by ourself, and Amy and Jay should cleans their room by themself too.</span>`,
    answer: "Tom and I are happy because we can clean our room by ourselves, and Amy and Jay should clean their room by themselves too",
    sentenceCn: "Tom 和我很開心，因為我們可以自己打掃我們的房間；而 Amy 和 Jay 也應該自己打掃他們的房間。",
    words: [],
    reason: "Tom and I 係複數，be 動詞用 are；can 後面接原形 clean；we 嘅複數反身代名詞係 ourselves；should 後面接原形 clean；Amy and Jay 係複數，反身代名詞用 themselves。"
  }
];
