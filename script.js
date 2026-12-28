
// Phonetic radical database (c) 2025-2026 Carlos Ramos Fuentes. Licensed CC BY-NC 4.0
// (https://creativecommons.org/licenses/by-nc/4.0/): non-commercial use only, with credit.
// Commercial licences: carlosarzua@usal.es. The rest of this file is MIT. See LICENSE.
const phoneticRadicalDatabase =
{
    "化": {
        defaultReading: "カ",
        derivedKanji: {
            regular: [
                { kanji: "化", reading: "カ" },
                { kanji: "花", reading: "カ" },
                { kanji: "貨", reading: "カ" },
                { kanji: "靴", reading: "カ" },
                { kanji: "囮", reading: "カ" },
                { kanji: "訛", reading: "カ" },
                { kanji: "錵", reading: "カ" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
        "月": {
            defaultReading: "ガツ",
            derivedKanji: {
                regular: [],
                modified: [
                    { kanji: "外", reading: "ガイ" }
                ],
                exception: [],
                doublereading: [
                    { kanji: "月", reading: "ゲツ" }
                ]
            },
            notes: {
                isContainedIn: "月＋龹（トウ）、左(top)月(bottom)（ダ）",
                containsRadical: null,
                similarTo: null
            }
        },
    "思": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "思", reading: "シ" },
                { kanji: "偲", reading: "シ" }
            ],
            modified: [
                { kanji: "顋", reading: "サイ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "鰓", reading: "サイ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "彑": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "彙", reading: "イ" },
                { kanji: "彜", reading: "イ" },
                { kanji: "彝", reading: "イ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "備": {
        defaultReading: "ビ",
        derivedKanji: {
            regular: [
                { kanji: "備", reading: "ビ" },
                { kanji: "糒", reading: "ビ" }
            ],
            modified: [],
            exception: [
                { kanji: "鞴", reading: "フク" },
                { kanji: "憊", reading: "ハイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "翏": {
        defaultReading: "リョウ",
        derivedKanji: {
            regular: [
                { kanji: "寥", reading: "リョウ" },
                { kanji: "蓼", reading: "リョウ" },
                { kanji: "廖", reading: "リョウ" }
            ],
            modified: [
                { kanji: "膠", reading: "コウ" },
                { kanji: "謬", reading: "ビュウ" },
                { kanji: "戮", reading: "リク" },
                { kanji: "勠", reading: "リク" },
                { kanji: "醪", reading: "ロウ" },
                { kanji: "鏐", reading: "リュウ" }
            ],
            exception: [
                { kanji: "摎", reading: "ク or キュウ" },
                { kanji: "樛", reading: "キュウ" }
            ],
            doublereading: [
               { kanji: "繆", reading: "ビュウ or キュウ or ボク" },

            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "卑": {
        defaultReading: "ヒ",
        derivedKanji: {
            regular: [
                { kanji: "卑", reading: "ヒ" },
                { kanji: "碑", reading: "ヒ" },
                { kanji: "婢", reading: "ヒ" },
                { kanji: "脾", reading: "ヒ" },
                { kanji: "埤", reading: "ヒ" },
                { kanji: "裨", reading: "ヒ" },
                { kanji: "痺", reading: "ヒ" },
                { kanji: "髀", reading: "ヒ" }

            ],
            modified: [
                { kanji: "稗", reading: "ハイ" },
                { kanji: "牌", reading: "ハイ" },
                { kanji: "俾", reading: "ヘイ" },
                { kanji: "睥", reading: "ヘイ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "啤", reading: "ビー" },
                { kanji: "鵯", reading: "ヒツ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "貝": {
        defaultReading: "バイ",
        derivedKanji: {
            regular: [
                { kanji: "貝", reading: "バイ" },
                { kanji: "買", reading: "バイ" },
                { kanji: "唄", reading: "バイ" },
                { kanji: "狽", reading: "バイ" }
            ],
            modified: [
                { kanji: "敗", reading: "ハイ" }
            ],
            exception: [
                { kanji: "負", reading: "フ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "賓（ヒン）、小(top)貝(bottom)（サ）、質（シツ or シチ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "賓": {
        defaultReading: "ヒン",
        derivedKanji: {
            regular: [
                { kanji: "賓", reading: "ヒン" },
                { kanji: "嬪", reading: "ヒン" },
                { kanji: "殯", reading: "ヒン" },
                { kanji: "擯", reading: "ヒン" },
                { kanji: "濱", reading: "ヒン" },
                { kanji: "繽", reading: "ヒン" }
            ],
            modified: [
                { kanji: "鬢", reading: "ビン" },
                { kanji: "檳", reading: "ビン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "貝（バイ）",
            similarTo: null
        }
    },

    "子": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "子", reading: "シ" },
                { kanji: "仔", reading: "シ" },
                { kanji: "孜", reading: "シ" }
            ],
            modified: [
                { kanji: "字", reading: "ジ" },
                { kanji: "李", reading: "リ" },
                { kanji: "孨", reading: "セン" },
                { kanji: "孱", reading: "セン" }
            ],
            exception: [
                { kanji: "好", reading: "コウ" },
                { kanji: "孔", reading: "コウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "孚（フ）、孛（ボツ）、斿（ユウ）、孟（モウ）、季（キ）",
            containsRadical: null,
            similarTo: null
        }
    },
        "季": {
            defaultReading: "キ",
            derivedKanji: {
                regular: [
                    { kanji: "季", reading: "キ" },
                    { kanji: "悸", reading: "キ" },

                ],
                modified: [


                ],
                exception: [

                ],
                doublereading: []
            },
            notes: {
                isContainedIn: null,
                containsRadical: "子（シ）、禾（カ）",
                similarTo: null
            }
        },
    "馬": {
        defaultReading: "バ",
        derivedKanji: {
            regular: [
                {
                    kanji: "馬",
                    reading: "バ"
                },
                {
                    kanji: "罵",
                    reading: "バ"
                }
            ],
            modified: [
                {
                    kanji: "媽",
                    reading: "マ"
                }
            ],
            exception: [
                {
                    kanji: "闖",
                    reading: "チン"
                },
                {
                    kanji: "瑪",
                    reading: "メ"
                },
                {
                    kanji: "碼",
                    reading: "メ"
                }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "散": {
        defaultReading: "サン",
        derivedKanji: {
            regular: [
                {
                    kanji: "散",
                    reading: "サン"
                },
                {
                    kanji: "霰",
                    reading: "サン"
                },
                {
                    kanji: "繖",
                    reading: "サン"
                }
            ],
            modified: [
                {
                    kanji: "撒",
                    reading: "サツ"
                }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "㥯": {
        defaultReading: "イン",
        derivedKanji: {
            regular: [
                {
                    kanji: "隠",
                    reading: "イン"
                },
                {
                    kanji: "癮",
                    reading: "イン"
                }
            ],
            modified: [
                {
                    kanji: "穏",
                    reading: "オン"
                }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "㓞": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "契", reading: "ケイ" },
                { kanji: "禊", reading: "ケイ" }
            ],
            modified: [
                { kanji: "絜", reading: "ケツ" },
                { kanji: "潔", reading: "ケツ" },
                { kanji: "喫", reading: "キツ" }
            ],
            exception: [
                { kanji: "楔", reading: "セツ" },
                { kanji: "齧", reading: "ゲツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "冫": {
        defaultReading: "ヒョウ",
        derivedKanji: {
            regular: [
                {
                    kanji: "氷",
                    reading: "ヒョウ"
                },
                {
                    kanji: "馮",
                    reading: "ヒョウ"
                },
                {
                    kanji: "憑",
                    reading: "ヒョウ"
                },
                {
                    kanji: "凴",
                    reading: "ヒョウ"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "勿": {
        defaultReading: "ブツ",
        derivedKanji: {
            regular: [
                { kanji: "勿", reading: "ブツ" },
                { kanji: "物", reading: "ブツ" }
            ],
            modified: [],
            exception: [
                { kanji: "刎", reading: "フン" },
                { kanji: "吻", reading: "フン" },
                { kanji: "忽", reading: "コツ" },
                { kanji: "惚", reading: "コツ" },
                { kanji: "笏", reading: "コツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "匆（ソウ）、昜（ヨウ）、易（エキ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "匆": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                {
                    kanji: "惣",
                    reading: "ソウ"
                },
                {
                    kanji: "匆",
                    reading: "ソウ"
                },
                {
                    kanji: "怱",
                    reading: "ソウ"
                },
                {
                    kanji: "葱",
                    reading: "ソウ"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "勿（ブツ）",
            similarTo: null
        }
    },
    "之": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                {
                    kanji: "之",
                    reading: "シ"
                },
                {
                    kanji: "芝",
                    reading: "シ"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "乏（ボウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "睿": {
        defaultReading: "エイ",
        derivedKanji: {
            regular: [
                {
                    kanji: "睿",
                    reading: "エイ"
                },
                {
                    kanji: "叡",
                    reading: "エイ"
                }
            ],
            modified: [],
            exception: [
                {
                    kanji: "濬",
                    reading: "シュン"
                },
                {
                    kanji: "壑",
                    reading: "ガク"
                }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "乏": {
        defaultReading: "ボウ",
        derivedKanji: {
            regular: [
                {
                    kanji: "乏",
                    reading: "ボウ"
                }
            ],
            modified: [],
            exception: [
                {
                    kanji: "泛",
                    reading: "ハン"
                },
                {
                    kanji: "貶",
                    reading: "ヘン"
                }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "之（シ）",
            similarTo: null
        }
    },
    "不": {
        defaultReading: "ハイ",
        derivedKanji: {
            regular: [
                { kanji: "杯", reading: "ハイ" },
                { kanji: "盃", reading: "ハイ" },
                { kanji: "坏", reading: "ハイ" },
                { kanji: "胚", reading: "ハイ" }
            ],
            modified: [
                { kanji: "否", reading: "ヒ" },
                { kanji: "丕", reading: "ヒ" },
                { kanji: "歪", reading: "ワイ" },
                { kanji: "不", reading: "フ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "為": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "為", reading: "イ" }
            ],
            modified: [
                { kanji: "偽", reading: "ギ" }
            ],
            exception: [
                { kanji: "譌", reading: "カ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "斗": {
        defaultReading: "ト",
        derivedKanji: {
            regular: [
                { kanji: "斗", reading: "ト" },
                { kanji: "蚪", reading: "ト" }
            ],
            modified: [],
            exception: [
                { kanji: "料", reading: "リョウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "升": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "升", reading: "ショウ" },
                { kanji: "昇", reading: "ショウ" },
                { kanji: "陞", reading: "ショウ" }
            ],
            modified: [],
            exception: [
                { kanji: "呏", reading: "ガロン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "前": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                { kanji: "揃", reading: "セン" },
                { kanji: "煎", reading: "セン" },
                { kanji: "箭", reading: "セン" },
                { kanji: "剪", reading: "セン" },
                { kanji: "翦", reading: "セン" }
            ],
            modified: [
                { kanji: "前", reading: "ゼン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "杀": {
        defaultReading: "サツ",
        derivedKanji: {
            regular: [
                { kanji: "殺", reading: "サツ" }
            ],
            modified: [
                { kanji: "刹", reading: "セツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "全": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                { kanji: "栓", reading: "セン" },
                { kanji: "詮", reading: "セン" }
            ],
            modified: [
                { kanji: "全", reading: "ゼン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "王（オウ）",
            similarTo: null
        }
    },
    "有": {
        defaultReading: "ユウ",
        derivedKanji: {
            regular: [
                { kanji: "有", reading: "ユウ" },
                { kanji: "侑", reading: "ユウ" },
                { kanji: "宥", reading: "ユウ" }
            ],
            modified: [],
            exception: [
                { kanji: "郁", reading: "イク" },
                { kanji: "賄", reading: "ワイ" },
                { kanji: "陏", reading: "ダ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "迶（ズイ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "迶": {
        defaultReading: "ズイ",
        derivedKanji: {
            regular: [
                { kanji: "随", reading: "ズイ" },
                { kanji: "髄", reading: "ズイ" },
                { kanji: "隋", reading: "ズイ" },
                { kanji: "隨", reading: "ズイ" },
                { kanji: "膸", reading: "ズイ" },
                { kanji: "髓", reading: "ズイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "有（ユウ）",
            similarTo: null
        }
    },
    "丈": {
        defaultReading: "ジョウ",
        derivedKanji: {
            regular: [
                { kanji: "丈", reading: "ジョウ" },
                { kanji: "杖", reading: "ジョウ" },
                { kanji: "仗", reading: "ジョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "世": {
        defaultReading: "セ",
        derivedKanji: {
            regular: [],
            modified: [
                { kanji: "貰", reading: "セイ" },
                { kanji: "泄", reading: "セツ" },
                { kanji: "紲", reading: "セツ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "世", reading: "セイ" }
            ]
        },
        notes: {
            isContainedIn: "枼（チョウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "枼": {
        defaultReading: "チョウ",
        derivedKanji: {
            regular: [
                { kanji: "喋", reading: "チョウ" },
                { kanji: "牒", reading: "チョウ" },
                { kanji: "蝶", reading: "チョウ" },
                { kanji: "諜", reading: "チョウ" },
                { kanji: "鰈", reading: "チョウ" },
            ],
            modified: [
                { kanji: "葉", reading: "ヨウ" }

            ],
            exception: [

                { kanji: "緤", reading: "セツ" },
                { kanji: "渫", reading: "セツ" }

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "世（セ）",
            similarTo: null
        }
    },
    "秀": {
        defaultReading: "シュウ",
        derivedKanji: {
            regular: [
                { kanji: "秀", reading: "シュウ" },
                { kanji: "綉", reading: "シュウ" },
                { kanji: "銹", reading: "シュウ" }

            ],
            modified: [
                { kanji: "誘", reading: "ユウ" },
                { kanji: "莠", reading: "ユウ" }

            ],
            exception: [
                { kanji: "透", reading: "トウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "禾（カ）",
            similarTo: null
        }
    },
    "尉": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "尉", reading: "イ" },
                { kanji: "慰", reading: "イ" },
                { kanji: "熨", reading: "イ" }
            ],
            modified: [
                { kanji: "蔚", reading: "ウツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "籍": {
        defaultReading: "セキ",
        derivedKanji: {
            regular: [
                { kanji: "籍", reading: "セキ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "藉", reading: "シャ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "北": {
        defaultReading: "ホク",
        derivedKanji: {
            regular: [
                { kanji: "北", reading: "ホク" }
            ],
            modified: [
                { kanji: "背", reading: "ハイ" }
            ],
            exception: [
                { kanji: "乖", reading: "カイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "戎": {
        defaultReading: "ジュウ",
        derivedKanji: {
            regular: [
                { kanji: "戎", reading: "ジュウ" },
                { kanji: "絨", reading: "ジュウ" }
            ],
            modified: [],
            exception: [
                { kanji: "賊", reading: "ゾク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "利": {
        defaultReading: "リ",
        derivedKanji: {
            regular: [
                { kanji: "利", reading: "リ" },
                { kanji: "俐", reading: "リ" },
                { kanji: "莉", reading: "リ" },
                { kanji: "梨", reading: "リ" },
                { kanji: "痢", reading: "リ" },
                { kanji: "悧", reading: "リ" },
                { kanji: "蜊", reading: "リ" },
                { kanji: "犁", reading: "リ" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "禾（カ）",
            similarTo: null
        }
    },
    "斥": {
        defaultReading: "ソ",
        derivedKanji: {
            regular: [
                { kanji: "訴", reading: "ソ" },
                { kanji: "泝", reading: "ソ" }
            ],
            modified: [
                { kanji: "斥", reading: "セキ" }
            ],
            exception: [
                { kanji: "拆", reading: "タク" },
                { kanji: "柝", reading: "タク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "斤（キン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "侯": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "侯", reading: "コウ" },
                { kanji: "喉", reading: "コウ" },
                { kanji: "候", reading: "コウ" },
                { kanji: "猴", reading: "コウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "史": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "史", reading: "シ" },
                { kanji: "使", reading: "シ" },
                { kanji: "駛", reading: "シ" }
            ],
            modified: [
                { kanji: "事", reading: "ジ" },
                { kanji: "吏", reading: "リ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "声": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "磬", reading: "ケイ" },
                { kanji: "謦", reading: "ケイ" },
                { kanji: "馨", reading: "ケイ" }
            ],
            modified: [
                { kanji: "声", reading: "セイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "争": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "争", reading: "ソウ" },
                { kanji: "錚", reading: "ソウ" },
                { kanji: "諍", reading: "ソウ" },
                { kanji: "箏", reading: "ソウ" },
                { kanji: "爭", reading: "ソウ" },
                { kanji: "崢", reading: "ソウ" }
            ],
            modified: [
                { kanji: "浄", reading: "ジョウ" },
                { kanji: "瀞", reading: "セイ or ソウ or ジョウ" },
                { kanji: "淨", reading: "ジョウ or セイ" },
                { kanji: "靜", reading: "セイ or ジョウ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "筝", reading: "ショウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "粲": {
        defaultReading: "サン",
        derivedKanji: {
            regular: [
                {
                    kanji: "粲",
                    reading: "サン"
                },
                {
                    kanji: "餐",
                    reading: "サン"
                },
                {
                    kanji: "燦",
                    reading: "サン"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "米（メイ）",
            similarTo: null
        }
    },
    "米": {
        defaultReading: "メイ",
        derivedKanji: {
            regular: [
                { kanji: "迷", reading: "メイ" }
            ],
            modified: [],
            exception: [
                { kanji: "麋", reading: "ビ" }

            ],
            doublereading: [
                { kanji: "米", reading: "ベイ" },
                { kanji: "謎", reading: "ベイ" }
            ]
        },
        notes: {
            isContainedIn: "婁 or 娄（ロウ）、粦（リン）、粲（サン）、粛（ショウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "双": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "双", reading: "ソウ" },
                { kanji: "桑", reading: "ソウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "叚": {
        defaultReading: "カ",
        derivedKanji: {
            regular: [
                { kanji: "假", reading: "カ" },
                { kanji: "暇", reading: "カ" },
                { kanji: "瑕", reading: "カ" },
                { kanji: "蝦", reading: "カ" },
                { kanji: "霞", reading: "カ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "粛": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "繍", reading: "シュウ" },
                { kanji: "簫", reading: "ショウ" },
                { kanji: "嘯", reading: "ショウ" },
                { kanji: "蕭", reading: "ショウ" },
                { kanji: "瀟", reading: "ショウ" }
            ],
            modified: [

                { kanji: "粛", reading: "シュウ" }
            ],
            exception: [
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "米（メイ）",
            similarTo: null
        }
    },
    "粦": {
        defaultReading: "リン",
        derivedKanji: {
            regular: [
                { kanji: "隣", reading: "リン" },
                { kanji: "燐", reading: "リン" },
                { kanji: "鱗", reading: "リン" },
                { kanji: "麟", reading: "リン" }
            ],
            modified: [
                { kanji: "憐", reading: "レン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "米（メイ）",
            similarTo: null
        }
    },
    "婁 or 娄": {
        defaultReading: "ロウ",
        derivedKanji: {
            regular: [
                { kanji: "楼", reading: "ロウ" },
                { kanji: "鏤", reading: "ロウ" },
                { kanji: "螻", reading: "ロウ" },
                { kanji: "髏", reading: "ロ" }
            ],
            modified: [
                { kanji: "縷", reading: "ル" },
                { kanji: "屢", reading: "ル" },
                { kanji: "褸", reading: "ル" },
                { kanji: "藪", reading: "ソウ" }
            ],
            exception: [
                { kanji: "数", reading: "スウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "米（メイ）",
            similarTo: null
        }
    },
    "今": {
        defaultReading: "キン",
        derivedKanji: {
            regular: [
                { kanji: "衿", reading: "キン" },
                { kanji: "琴", reading: "キン" },
                { kanji: "衾", reading: "キン" }
            ],
            modified: [
                { kanji: "今", reading: "コン" },
                { kanji: "吟", reading: "ギン" }
            ],
            exception: [
                { kanji: "含", reading: "ガン" },
                { kanji: "貪", reading: "ドン" }
            ],
            doublereading: [
                { kanji: "矜", reading: "キョウ or ケイ" }
            ]
        },
        notes: {
            isContainedIn: "念（ネン）、 侌（イン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "叟": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "叟", reading: "ソウ" },
                { kanji: "捜", reading: "ソウ" },
                { kanji: "痩", reading: "ソウ" },
                { kanji: "嫂", reading: "ソウ" },
                { kanji: "艘", reading: "ソウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "念": {
        defaultReading: "ネン",
        derivedKanji: {
            regular: [
                { kanji: "念", reading: "ネン" },
                { kanji: "捻", reading: "ネン" },
                { kanji: "稔", reading: "ネン" },
                { kanji: "鯰", reading: "ネン" }
            ],
            modified: [
                { kanji: "唸", reading: "テン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "今（キン）",
            similarTo: "侌（イン）"
        }
    },

    "侌": {
        defaultReading: "イン",
        derivedKanji: {
            regular: [
                { kanji: "陰", reading: "イン" },
                { kanji: "蔭", reading: "イン" },
                { kanji: "侌", reading: "イン" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "厶（コウ）、今（キン）、云（ウン）",
            similarTo: "念（ネン）"
        }
    },


    "凡": {
        defaultReading: "ハン",
        derivedKanji: {
            regular: [
                { kanji: "帆", reading: "ハン" },
                { kanji: "汎", reading: "ハン" }
            ],
            modified: [
                { kanji: "梵", reading: "ボン" }
            ],
            exception: [],
            doublereading: [
                { kanji: "凡", reading: "ボン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "几（キ）",
            similarTo: null
        }
    },

    "風": {
        defaultReading: "フウ",
        derivedKanji: {
            regular: [
                { kanji: "風", reading: "フウ" },
                { kanji: "楓", reading: "フウ" },
                { kanji: "諷", reading: "フウ" },
                { kanji: "瘋", reading: "フウ" }
            ],
            modified: [],
            exception: [
                { kanji: "嵐", reading: "ラン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "彗": {
        defaultReading: "スイ",
        derivedKanji: {
            regular: [
                { kanji: "彗", reading: "スイ" },
                { kanji: "篲", reading: "スイ" }
            ],
            modified: [],
            exception: [
                { kanji: "慧", reading: "ケイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "帚": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "帚", reading: "ソウ" },
                { kanji: "箒", reading: "ソウ" },
                { kanji: "掃", reading: "ソウ" }
            ],
            modified: [
            ],
            exception: [
                { kanji: "婦", reading: "フ" },
                { kanji: "帰", reading: "キ" },
                { kanji: "歸", reading: "キ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "帝（テイ）"
        }
    },

    "帝": {
        defaultReading: "テイ",
        derivedKanji: {
            regular: [
                { kanji: "帝", reading: "テイ" },
                { kanji: "締", reading: "テイ" },
                { kanji: "蹄", reading: "テイ" },
                { kanji: "啼", reading: "テイ" }
            ],
            modified: [
                { kanji: "諦", reading: "タイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "帚（ソウ）"
        }
    },

    "乙 or 乚": {
        defaultReading: "オツ",
        derivedKanji: {
            regular: [
                { kanji: "乙", reading: "オツ" }
            ],
            modified: [
                { kanji: "軋", reading: "アツ" },
                { kanji: "札", reading: "サツ" },
                { kanji: "紮", reading: "サツ" },
                { kanji: "迄", reading: "キツ" },
                { kanji: "乞", reading: "キ or キツ" },
                { kanji: "吃", reading: "キツ" },
                { kanji: "屹", reading: "キツ" },
                { kanji: "訖", reading: "キツ" }
            ],
            exception: [
                { kanji: "礼", reading: "レイ" },
                { kanji: "糺", reading: "キュウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "夆": {
        defaultReading: "ホウ",
        derivedKanji: {
            regular: [
                { kanji: "逢", reading: "ホウ" },
                { kanji: "縫", reading: "ホウ" },
                { kanji: "篷", reading: "ホウ" },
                { kanji: "烽", reading: "ホウ" },
                { kanji: "峰", reading: "ホウ" },
                { kanji: "蜂", reading: "ホウ" },
                { kanji: "鋒", reading: "ホウ" },
                { kanji: "蓬", reading: "ホウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "金": {
        defaultReading: "キン",
        derivedKanji: {
            regular: [
                { kanji: "金", reading: "キン" },
                { kanji: "錦", reading: "キン" },
                { kanji: "欽", reading: "キン" }
            ],
            modified: [
                { kanji: "銜", reading: "カン" },
                { kanji: "淦", reading: "カン or コン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "帛": {
        defaultReading: "メン",
        derivedKanji: {
            regular: [
                { kanji: "綿", reading: "メン" },
                { kanji: "緜", reading: "メン" },
                { kanji: "棉", reading: "メン" }
            ],
            modified: [],
            exception: [
                { kanji: "帛", reading: "ハク" },
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "咠": {
        defaultReading: "シュウ",
        derivedKanji: {
            regular: [
                { kanji: "咠", reading: "シュウ" },
                { kanji: "輯", reading: "シュウ" },
                { kanji: "葺", reading: "シュウ" },
                { kanji: "緝", reading: "シュウ" },
                { kanji: "楫", reading: "シュウ" }
            ],
            modified: [
                { kanji: "揖", reading: "ユウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "耳（ジ）",
            similarTo: null
        }
    },

    "耳": {
        defaultReading: "ジ",
        derivedKanji: {
            regular: [
                { kanji: "耳", reading: "ジ" },
                { kanji: "餌", reading: "ジ" },
                { kanji: "珥", reading: "ジ" },
                { kanji: "洱", reading: "ジ" }
            ],
            modified: [
                { kanji: "茸", reading: "ジョウ" },
                { kanji: "恥", reading: "チ" },
                { kanji: "弭", reading: "チ" }

            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "取（シュ）、最（サイ）、敢（カン）、聶（ショウ）、耶（ヤ）、咠（シュウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "厭": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                { kanji: "厭", reading: "エン" },
                { kanji: "魘", reading: "エン" },
                { kanji: "黶", reading: "エン" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "靨", reading: "ヨウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "聶": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "聶", reading: "ショウ" },
                { kanji: "囁", reading: "ショウ" },
                { kanji: "懾", reading: "ショウ" },
                { kanji: "顳", reading: "ショウ" }
            ],
            modified: [
                { kanji: "鑷", reading: "ジョウ" }
            ],
            exception: [
                { kanji: "摂", reading: "セツ" }
            ],
            doublereading: [
                { kanji: "攝", reading: "セツ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "耳（ジ）",
            similarTo: null
        }
    },
    "叕": {
        defaultReading: "テツ",
        derivedKanji: {
            regular: [
                { kanji: "綴", reading: "テツ" },
                { kanji: "錣", reading: "テツ" },
                { kanji: "畷", reading: "テツ" },
                { kanji: "啜", reading: "テツ" },
                { kanji: "掇", reading: "テツ" },
                { kanji: "輟", reading: "テツ" }
            ],
            modified: [
                { kanji: "歠", reading: "セツ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "綴", reading: "テイ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "㒼 or 艹両": {
        defaultReading: "マン",
        derivedKanji: {
            regular: [
                { kanji: "満", reading: "マン" },
                { kanji: "懣", reading: "マン" },
                { kanji: "瞞", reading: "マン" },
                { kanji: "蹣", reading: "マン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "食": {
        defaultReading: "ショク",
        derivedKanji: {
            regular: [
                { kanji: "食", reading: "ショク" },
                { kanji: "飾", reading: "ショク" },
                { kanji: "蝕", reading: "ショク" }
            ],
            modified: [
                { kanji: "飭", reading: "チョク" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "可": {
        defaultReading: "カ",
        derivedKanji: {
            regular: [
                { kanji: "可", reading: "カ" },
                { kanji: "何", reading: "カ" },
                { kanji: "荷", reading: "カ" },
                { kanji: "歌", reading: "カ" },
                { kanji: "柯", reading: "カ" },
                { kanji: "呵", reading: "カ" },
                { kanji: "訶", reading: "カ" },
                { kanji: "哥", reading: "カ" },
                { kanji: "苛", reading: "カ" },
                { kanji: "珂", reading: "カ" },
                { kanji: "舸", reading: "カ" },
                { kanji: "坷", reading: "カ" },
                { kanji: "軻", reading: "カ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "河", reading: "ガ" }
            ]
        },
        notes: {
            isContainedIn: "阿（ア）、奇（キ）",
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "罔": {
        defaultReading: "モウ",
        derivedKanji: {
            regular: [
                { kanji: "罔", reading: "モウ" },
                { kanji: "網", reading: "モウ" },
                { kanji: "魍", reading: "モウ" },
                { kanji: "惘", reading: "モウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "岡（コウ）"
        }
    },
    "阿": {
        defaultReading: "ア",
        derivedKanji: {
            regular: [
                { kanji: "阿", reading: "ア" },
                { kanji: "痾", reading: "ア" },
                { kanji: "婀", reading: "ア" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "可（カ）",
            similarTo: null
        }
    },
    "山": {
        defaultReading: "サン",
        derivedKanji: {
            regular: [],
            modified: [
                { kanji: "仙", reading: "セン" },
                { kanji: "炭", reading: "タン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "岡（コウ）、豈（ガイ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "各": {
        defaultReading: "カク",
        derivedKanji: {
            regular: [
                { kanji: "各", reading: "カク" },
                { kanji: "格", reading: "カク" },
                { kanji: "閣", reading: "カク" },
                { kanji: "恪", reading: "カク" },
                { kanji: "擱", reading: "カク" },
                { kanji: "喀", reading: "カク" },
                { kanji: "貉", reading: "カク" }

            ],
            modified: [
                { kanji: "客", reading: "キャク" },
                { kanji: "額", reading: "ガク" },
                { kanji: "落", reading: "ラク" },
                { kanji: "洛", reading: "ラク" },
                { kanji: "絡", reading: "ラク" },
                { kanji: "酪", reading: "ラク" },
                { kanji: "略", reading: "リャク" },
                { kanji: "烙", reading: "ラク" },
                { kanji: "珞", reading: "ラク" },
                { kanji: "駱", reading: "ラク" }

            ],
            exception: [
                { kanji: "咎", reading: "キュウ" },
                { kanji: "賂", reading: "ロ" }


            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "路（ロ）",
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "戌": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "威", reading: "イ" },
                { kanji: "鰄", reading: "イ" },
                { kanji: "縅", reading: "イ" }
            ],
            modified: [],
            exception: [
                { kanji: "戌", reading: "ジュツ" },
                { kanji: "滅", reading: "メツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "干": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "干", reading: "カン" },
                { kanji: "刊", reading: "カン" },
                { kanji: "汗", reading: "カン" },
                { kanji: "肝", reading: "カン" },
                { kanji: "旱", reading: "カン" },
                { kanji: "悍", reading: "カン" },
                { kanji: "駻", reading: "カン" },
                { kanji: "稈", reading: "カン" },
                { kanji: "捍", reading: "カン" }
            ],
            modified: [
                { kanji: "岸", reading: "ガン" },
                { kanji: "軒", reading: "ケン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "官": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "官", reading: "カン" },
                { kanji: "館", reading: "カン" },
                { kanji: "棺", reading: "カン" },
                { kanji: "管", reading: "カン" },
                { kanji: "菅", reading: "カン" },
                { kanji: "舘", reading: "カン" },
            ],
            modified: [
                { kanji: "綰", reading: "ワン" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "巳": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "巳", reading: "シ" },
                { kanji: "祀", reading: "シ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "己（キ）",
            similarTo: null
        }
    },
    "丏": {
        defaultReading: "ベン",
        derivedKanji: {
            regular: [
                { kanji: "丏", reading: "ベン" },
                { kanji: "眄", reading: "ベン" },
                { kanji: "麪", reading: "ベン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "己": {
        defaultReading: "キ",
        derivedKanji: {
            regular: [
                { kanji: "己", reading: "キ" },
                { kanji: "紀", reading: "キ" },
                { kanji: "記", reading: "キ" },
                { kanji: "起", reading: "キ" },
                { kanji: "忌", reading: "キ" },
                { kanji: "煕", reading: "キ" },
                { kanji: "熙", reading: "キ" }
            ],
            modified: [
                { kanji: "妃", reading: "ヒ" },
                { kanji: "已", reading: "イ" },
                { kanji: "改", reading: "カイ" },
                { kanji: "囘", reading: "カイ or エ" }
            ],
            exception: [
                { kanji: "配", reading: "ハイ" }
            ],
            doublereading: [
                { kanji: "己", reading: "コ" },
                { kanji: "杞", reading: "コ" }
            ]
        },
        notes: {
            isContainedIn: "巳（シ）、遷（セン）、巽（セン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "父": {
        defaultReading: "フ",
        derivedKanji: {
            regular: [
                { kanji: "父", reading: "フ" },
                { kanji: "斧", reading: "フ" },
                { kanji: "釜", reading: "フ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "遷": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                { kanji: "遷", reading: "セン" },
                { kanji: "僊", reading: "セン" },
                { kanji: "韆", reading: "セン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）、己（キ）",
            similarTo: null
        }
    },
    "斯": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "斯", reading: "シ" },
                { kanji: "廝", reading: "シ" },
                { kanji: "撕", reading: "シ" },
                { kanji: "厮", reading: "シ" }
            ],
            modified: [
                { kanji: "嘶", reading: "セイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "其（キ）",
            similarTo: null
        }
    },

    "其": {
        defaultReading: "キ",
        derivedKanji: {
            regular: [
                { kanji: "期", reading: "キ" },
                { kanji: "基", reading: "キ" },
                { kanji: "旗", reading: "キ" },
                { kanji: "麒", reading: "キ" },
                { kanji: "籏", reading: "キ" },
                { kanji: "淇", reading: "キ" },
                { kanji: "棊", reading: "キ" },
                { kanji: "祺", reading: "キ" },
                { kanji: "稘", reading: "キ" },
                { kanji: "箕", reading: "キ" },
                { kanji: "騏", reading: "キ" }
            ],
            modified: [
                { kanji: "欺", reading: "ギ" }
            ],
            exception: [
                { kanji: "碁", reading: "ゴ" }
            ],
            doublereading: [
                { kanji: "棋", reading: "ギ" },
                { kanji: "其", reading: "ギ or ゴ" },
                { kanji: "朞", reading: "ゴ" }
            ]
        },
        notes: {
            isContainedIn: "斯（シ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "用": {
        defaultReading: "ヨウ",
        derivedKanji: {
            regular: [
                { kanji: "用", reading: "ヨウ" },
                { kanji: "庸", reading: "ヨウ" },
                { kanji: "傭", reading: "ヨウ" },
                { kanji: "墉", reading: "ヨウ" },
                { kanji: "甬", reading: "ヨウ" },
                { kanji: "俑", reading: "ヨウ" },
                { kanji: "蛹", reading: "ヨウ" },
                { kanji: "踊", reading: "ヨウ" },
                { kanji: "涌", reading: "ヨウ" }
            ],
            modified: [
                { kanji: "誦", reading: "ショウ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "慵", reading: "ショウ" }
            ]
        },
        notes: {
            isContainedIn: "甬（ツウ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "義": {
        defaultReading: "ギ",
        derivedKanji: {
            regular: [
                { kanji: "義", reading: "ギ" },
                { kanji: "議", reading: "ギ" },
                { kanji: "儀", reading: "ギ" },
                { kanji: "犠", reading: "ギ" },
                { kanji: "蟻", reading: "ギ" },
                { kanji: "艤", reading: "ギ" },
                { kanji: "羲", reading: "ギ" },
                { kanji: "礒", reading: "ギ" },
                { kanji: "嶬", reading: "ギ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "羊（ヨウ）",
            similarTo: null
        }
    },
    "及 or 刍": {
        defaultReading: "キュウ",
        derivedKanji: {
            regular: [
                { kanji: "及", reading: "キュウ" },
                { kanji: "級", reading: "キュウ" },
                { kanji: "吸", reading: "キュウ" },
                { kanji: "扱", reading: "キュウ" },
                { kanji: "急", reading: "キュウ" },
                { kanji: "笈", reading: "キュウ" },
                { kanji: "汲", reading: "キュウ" },
                { kanji: "岌", reading: "キュウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "肙": {
        defaultReading: "ケン",
        derivedKanji: {
            regular: [
                { kanji: "絹", reading: "ケン" },
                { kanji: "羂", reading: "ケン" },
                { kanji: "娟", reading: "ケン" },
                { kanji: "鵑", reading: "ケン" },
                { kanji: "狷", reading: "ケン" }
            ],
            modified: [
                { kanji: "蜎", reading: "エン" },
                { kanji: "捐", reading: "エン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "能": {
        defaultReading: "ハイ",
        derivedKanji: {
            regular: [
                { kanji: "擺", reading: "ハイ" }
            ],
            modified: [
                { kanji: "罷", reading: "ヒ" },
                { kanji: "羆", reading: "ヒ" },
                { kanji: "態", reading: "タイ" }
            ],
            exception: [
                { kanji: "能", reading: "ノウ" },
                { kanji: "熊", reading: "ユウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "厶（コウ）",
            similarTo: null
        }
    },
    "匊": {
        defaultReading: "キク",
        derivedKanji: {
            regular: [
                { kanji: "菊", reading: "キク" },
                { kanji: "掬", reading: "キク" },
                { kanji: "鞠", reading: "キク" },
                { kanji: "麴", reading: "キク" },
                { kanji: "椈", reading: "キク" },
                { kanji: "麹", reading: "キク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "圣": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "軽", reading: "ケイ" },
                { kanji: "経", reading: "ケイ" },
                { kanji: "径", reading: "ケイ" },
                { kanji: "茎", reading: "ケイ" },
                { kanji: "頚", reading: "ケイ" }
            ],
            modified: [
                { kanji: "怪", reading: "カイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "㑒 or 僉": {
        defaultReading: "ケン",
        derivedKanji: {
            regular: [
                { kanji: "検", reading: "ケン" },
                { kanji: "験", reading: "ケン" },
                { kanji: "険", reading: "ケン" },
                { kanji: "剣", reading: "ケン" },
                { kanji: "瞼", reading: "ケン" },
                { kanji: "鹸", reading: "ケン" },
                { kanji: "嶮", reading: "ケン" },
                { kanji: "倹", reading: "ケン" },
                { kanji: "臉", reading: "ケン" }
            ],
            modified: [
                { kanji: "僉", reading: "セン" },
                { kanji: "簽", reading: "セン" },
                { kanji: "斂", reading: "レン" },
                { kanji: "匳", reading: "レン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "居": {
        defaultReading: "キョ",
        derivedKanji: {
            regular: [
                { kanji: "居", reading: "キョ" },
                { kanji: "据", reading: "キョ" },
                { kanji: "裾", reading: "キョ" },
                { kanji: "鋸", reading: "キョ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "倨", reading: "コ" },
                { kanji: "踞", reading: "コ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）、古（コ）",
            similarTo: "啇（テキ）"
        }
    },

    "古": {
        defaultReading: "コ",
        derivedKanji: {
            regular: [
                { kanji: "古", reading: "コ" },
                { kanji: "固", reading: "コ" },
                { kanji: "故", reading: "コ" },
                { kanji: "個", reading: "コ" },
                { kanji: "湖", reading: "コ" },
                { kanji: "枯", reading: "コ" },
                { kanji: "姑", reading: "コ" },
                { kanji: "箇", reading: "コ" },
                { kanji: "詁", reading: "コ" },
                { kanji: "沽", reading: "コ" },
                { kanji: "估", reading: "コ" },
                { kanji: "辜", reading: "コ" },
                { kanji: "鈷", reading: "コ" },
                { kanji: "罟", reading: "コ" },
                { kanji: "蛄", reading: "コ" },
                { kanji: "鴣", reading: "コ" },
                { kanji: "涸", reading: "コ" },
                { kanji: "糊", reading: "コ" },
                { kanji: "怙", reading: "コ" },
                { kanji: "葫", reading: "コ" },
                { kanji: "痼", reading: "コ" },
                { kanji: "楜", reading: "コ" },
                { kanji: "蝴", reading: "コ" },
                { kanji: "錮", reading: "コ" },
                { kanji: "餬", reading: "コ" }
            ],
            modified: [
                { kanji: "苦", reading: "ク" },
                { kanji: "瑚", reading: "ゴ" },
                { kanji: "居", reading: "キョ" }
            ],
            exception: [
                { kanji: "做", reading: "サ" }
            ],
            doublereading: [
                { kanji: "醐", reading: "ゴ" },
                { kanji: "胡", reading: "ウ or ゴ" },
                { kanji: "凅", reading: "カク" }
            ]
        },
        notes: {
            isContainedIn: "啇（テキ）、居（キョ）",
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "追": {
        defaultReading: "ツイ",
        derivedKanji: {
            regular: [
                { kanji: "追", reading: "ツイ" },
                { kanji: "搥", reading: "ツイ" },
                { kanji: "槌", reading: "ツイ" },
                { kanji: "鎚", reading: "ツイ" },
                { kanji: "縋", reading: "ツイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "規": {
        defaultReading: "キ",
        derivedKanji: {
            regular: [
                { kanji: "規", reading: "キ" },
                { kanji: "窺", reading: "キ" },
                { kanji: "槻", reading: "キ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "見（ケン）",
            similarTo: null
        }
    },

    "鹵": {
        defaultReading: "ロ",
        derivedKanji: {
            regular: [
                { kanji: "鹵", reading: "ロ" },
                { kanji: "滷", reading: "ロ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "工": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "工", reading: "コウ" },
                { kanji: "項", reading: "コウ" },
                { kanji: "功", reading: "コウ" },
                { kanji: "紅", reading: "コウ" },
                { kanji: "江", reading: "コウ" },
                { kanji: "攻", reading: "コウ" },
                { kanji: "貢", reading: "コウ" },
                { kanji: "控", reading: "コウ" },
                { kanji: "肛", reading: "コウ" },
                { kanji: "虹", reading: "コウ" },
                { kanji: "腔", reading: "コウ" },
                { kanji: "鴻", reading: "コウ" },
                { kanji: "倥", reading: "コウ" }
            ],
            modified: [
                { kanji: "空", reading: "クウ" },
                { kanji: "恐", reading: "キョウ" },
                { kanji: "鞏", reading: "キョウ" },
                { kanji: "跫", reading: "キョウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "左（サ）、差（サ）、式（シキ）、尋（ジン）、左(top)月(bottom)（ダ）、巠（ケイ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "豪": {
        defaultReading: "ゴウ",
        derivedKanji: {
            regular: [
                {kanji: "豪", reading: "ゴウ"},
                {kanji: "毫", reading: "ゴウ"},
                {
                    kanji: "濠",
                    reading: "ゴウ"
                },
                {
                    kanji: "壕",
                    reading: "ゴウ"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "稟": {
        defaultReading: "リン",
        derivedKanji: {
            regular: [
                {
                    kanji: "稟",
                    reading: "リン"
                },
                {
                    kanji: "廩",
                    reading: "リン"
                },
                {
                    kanji: "凜",
                    reading: "リン"
                },
                {
                    kanji: "懍",
                    reading: "リン"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "左(top)月(bottom)": {
        defaultReading: "ダ",
        derivedKanji: {
            regular: [
                { kanji: "惰", reading: "ダ" },
                { kanji: "楕", reading: "ダ" },
                { kanji: "墮", reading: "ダ" },
                { kanji: "橢", reading: "ダ" },
                { kanji: "堕", reading: "ダ" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "工（コウ）、月（ガツ）、左（サ）",
            similarTo: null
        }
    },
    "交": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "交", reading: "コウ" },
                { kanji: "校", reading: "コウ" },
                { kanji: "郊", reading: "コウ" },
                { kanji: "効", reading: "コウ" },
                { kanji: "絞", reading: "コウ" },
                { kanji: "皎", reading: "コウ" },
                { kanji: "效", reading: "コウ" },
                { kanji: "傚", reading: "コウ" },
                { kanji: "鮫", reading: "コウ" },
                { kanji: "鵁", reading: "コウ" },
                { kanji: "纐", reading: "コウ" }
            ],
            modified: [
                { kanji: "較", reading: "カク" },
                { kanji: "駮", reading: "カク or ハク" }
            ],
            exception: [],
            doublereading: [
                { kanji: "佼", reading: "キョウ" },
                { kanji: "咬", reading: "ヨウ" },
                { kanji: "狡", reading: "キョウ" },
                { kanji: "蛟", reading: "キョウ" },
                { kanji: "餃", reading: "ギョウ or キョウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "冓": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "構", reading: "コウ" },
                { kanji: "講", reading: "コウ" },
                { kanji: "溝", reading: "コウ" },
                { kanji: "購", reading: "コウ" },
                { kanji: "冓", reading: "コウ" },
                { kanji: "媾", reading: "コウ" },
                { kanji: "搆", reading: "コウ" },
                { kanji: "遘", reading: "コウ" },
                { kanji: "篝", reading: "コウ" },
                { kanji: "覯", reading: "コウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "退": {
        defaultReading: "タイ",
        derivedKanji: {
            regular: [
                { kanji: "退", reading: "タイ" },
                { kanji: "腿", reading: "タイ" },
                { kanji: "褪", reading: "タイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "艮（コン）",
            similarTo: null
        }
    },
    "爵": {
        defaultReading: "シャク",
        derivedKanji: {
            regular: [
                { kanji: "爵", reading: "シャク" },
                { kanji: "嚼", reading: "シャク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "艮（コン）、寸（ソン）",
            similarTo: null
        }
    },

    "艮": {
        defaultReading: "コン",
        derivedKanji: {
            regular: [
                { kanji: "根", reading: "コン" },
                { kanji: "恨", reading: "コン" },
                { kanji: "墾", reading: "コン" },
                { kanji: "懇", reading: "コン" },
                { kanji: "跟", reading: "コン" },
                { kanji: "很", reading: "コン" },
                { kanji: "痕", reading: "コン" }
            ],
            modified: [],
            exception: [
                { kanji: "眼", reading: "ガン" },
                { kanji: "限", reading: "ゲン" },
                { kanji: "銀", reading: "ギン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "退（タイ）、爵（シャク）",
            containsRadical: null,
            similarTo: "良（ロウ）、昆（コン）、民（ミン）"
        }
    },
    "乍": {
        defaultReading: "サク",
        derivedKanji: {
            regular: [
                { kanji: "昨", reading: "サク" },
                { kanji: "作", reading: "サク" },
                { kanji: "酢", reading: "サク" },
                { kanji: "搾", reading: "サク" },
                { kanji: "窄", reading: "サク" },
                { kanji: "炸", reading: "サク" },
                { kanji: "柞", reading: "サク" }
            ],
            modified: [
                { kanji: "詐", reading: "サ" },
                { kanji: "乍", reading: "サ" },
                { kanji: "鮓", reading: "サク" },
                { kanji: "祚", reading: "ソ" },
                { kanji: "胙", reading: "ソ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "孛": {
        defaultReading: "ボツ",
        derivedKanji: {
            regular: [
                { kanji: "勃", reading: "ボツ" },
                { kanji: "渤", reading: "ボツ" }
            ],
            modified: [],
            exception: [
                { kanji: "悖", reading: "ハイ" }
            ],
            doublereading: [
                { kanji: "孛", reading: "ハイ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "子（シ）、士（シ）",
            similarTo: null
        }
    },
    "壱 or 壹": {
        defaultReading: "イチ",
        derivedKanji: {
            regular: [
                { kanji: "壱", reading: "イチ" },
                { kanji: "壹", reading: "イチ" }
            ],
            modified: [
                { kanji: "懿", reading: "イ" },
                { kanji: "饐", reading: "イ" },
                { kanji: "噎", reading: "エツ" },
                { kanji: "殪", reading: "エイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "士（シ）、豆（トウ）",
            similarTo: null
        }
    },

    "士": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "士", reading: "シ" },
                { kanji: "仕", reading: "シ" },
                { kanji: "志", reading: "シ" },
                { kanji: "誌", reading: "シ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "士(top)冖(middle)殳(left)（カク）、孛（ボツ）、壱 or 壹（イチ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "司": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "司", reading: "シ" },
                { kanji: "詞", reading: "シ" },
                { kanji: "飼", reading: "シ" },
                { kanji: "伺", reading: "シ" },
                { kanji: "嗣", reading: "シ" },
                { kanji: "祠", reading: "シ" },
                { kanji: "笥", reading: "シ" },
                { kanji: "覗", reading: "シ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: "同（ドウ）"
        }
    },
    "耶": {
        defaultReading: "ヤ",
        derivedKanji: {
            regular: [
                { kanji: "耶", reading: "ヤ" },
                { kanji: "椰", reading: "ヤ" },
                { kanji: "爺", reading: "ヤ" },
                { kanji: "揶", reading: "ヤ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "耳（ジ）",
            similarTo: null
        }
    },
    "次": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "次", reading: "シ" },
                { kanji: "姿", reading: "シ" },
                { kanji: "資", reading: "シ" },
                { kanji: "諮", reading: "シ" },
                { kanji: "恣", reading: "シ" },
                { kanji: "茨", reading: "シ" },
                { kanji: "咨", reading: "シ" },
            ],
            modified: [
                { kanji: "瓷", reading: "ジ" }
            ],
            exception: [
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "欠": {
        defaultReading: "ケン",
        derivedKanji: {
            regular: [],
            modified: [
                { kanji: "欠", reading: "ケツ" },
                { kanji: "坎", reading: "カン" },
                { kanji: "羨", reading: "セン" },
                { kanji: "欮", reading: "ケツ" },
                { kanji: "瘚", reading: "ケツ" },
                { kanji: "闕", reading: "ケツ" },
                { kanji: "厥", reading: "ケツ" },
                { kanji: "劂", reading: "ケツ" },
                { kanji: "蕨", reading: "ケツ" },
                { kanji: "獗", reading: "ケツ" },
                { kanji: "蹶", reading: "ケツ" }
            ],
            exception: [
                { kanji: "飲", reading: "イン" },
                { kanji: "盗", reading: "トウ" },
                { kanji: "吹", reading: "スイ" },
                { kanji: "炊", reading: "スイ" },
                { kanji: "軟", reading: "ナン" }
            ],
            doublereading: [
                { kanji: "掀", reading: "キン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "寺": {
        defaultReading: "ジ",
        derivedKanji: {
            regular: [
                { kanji: "寺", reading: "ジ" },
                { kanji: "持", reading: "ジ" },
                { kanji: "時", reading: "ジ" },
                { kanji: "侍", reading: "ジ" },
                { kanji: "痔", reading: "ジ" },
                { kanji: "峙", reading: "ジ" },
                { kanji: "恃", reading: "ジ" },
                { kanji: "畤", reading: "ジ" }
            ],
            modified: [
                { kanji: "詩", reading: "シ" }
            ],
            exception: [
                { kanji: "特", reading: "トク" },
                { kanji: "等", reading: "トウ" },
                { kanji: "待", reading: "タイ" }
            ],
            doublereading: [
                { kanji: "蒔", reading: "シ" },
                { kanji: "塒", reading: "シ" }

            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "寸（ソン）",
            similarTo: null
        }
    },
    "朱": {
        defaultReading: "シュ",
        derivedKanji: {
            regular: [
                { kanji: "朱", reading: "シュ" },
                { kanji: "株", reading: "シュ" },
                { kanji: "珠", reading: "シュ" },
                { kanji: "殊", reading: "シュ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "卂": {
        defaultReading: "ジン",
        derivedKanji: {
            regular: [
                { kanji: "迅", reading: "ジン" },
                { kanji: "汛", reading: "ジン" },
                { kanji: "訊", reading: "ジン" }
            ],
            modified: [],
            exception: [
                { kanji: "飛", reading: "ヒ" },
                { kanji: "蝨", reading: "シツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "者": {
        defaultReading: "ショ",
        derivedKanji: {
            regular: [
                { kanji: "諸", reading: "ショ" },
                { kanji: "緒", reading: "ショ" },
                { kanji: "署", reading: "ショ" },
                { kanji: "暑", reading: "ショ" },
                { kanji: "曙", reading: "ショ" },
                { kanji: "薯", reading: "ショ" },
                { kanji: "藷", reading: "ショ" },
            ],
            modified: [
                { kanji: "者", reading: "シャ" },
                { kanji: "煮", reading: "シャ" },
                { kanji: "奢", reading: "シャ" },
                { kanji: "著", reading: "チョ" },
                { kanji: "都", reading: "ト" },
                { kanji: "闍", reading: "ト" },
                { kanji: "賭", reading: "ト" },
                { kanji: "堵", reading: "ト" },
                { kanji: "屠", reading: "ト" },
                { kanji: "箸", reading: "チョ" },
                { kanji: "儲", reading: "チョ" },
                { kanji: "猪", reading: "チョ" },
                { kanji: "潴", reading: "チョ" },
                { kanji: "躇", reading: "チョ" },
                { kanji: "楮", reading: "チョ" },
                { kanji: "着", reading: "チャク" }


            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "召": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "召", reading: "ショウ" },
                { kanji: "昭", reading: "ショウ" },
                { kanji: "招", reading: "ショウ" },
                { kanji: "照", reading: "ショウ" },
                { kanji: "紹", reading: "ショウ" },
                { kanji: "沼", reading: "ショウ" },
                { kanji: "詔", reading: "ショウ" },
                { kanji: "韶", reading: "ショウ" }

            ],
            modified: [
                { kanji: "超", reading: "チョウ" },
                { kanji: "貂", reading: "チョウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "鬼": {
        defaultReading: "カイ",
        derivedKanji: {
            regular: [
                { kanji: "塊", reading: "カイ" },
                { kanji: "魁", reading: "カイ" },
                { kanji: "傀", reading: "カイ" },
                { kanji: "嵬", reading: "カイ" },
                { kanji: "隗", reading: "カイ" },
                { kanji: "槐", reading: "カイ" },
                { kanji: "瑰", reading: "カイ" }
            ],
            modified: [
                { kanji: "鬼", reading: "キ" },
                { kanji: "愧", reading: "キ" }
            ],
            exception: [
                { kanji: "蒐", reading: "シュウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "厶（コウ）",
            similarTo: null
        }
    },
    "酉": {
        defaultReading: "シュ",
        derivedKanji: {
            regular: [
                { kanji: "酒", reading: "シュ" }
            ],
            modified: [
                { kanji: "酉", reading: "ユウ" },
                { kanji: "猶", reading: "ユウ" },
                { kanji: "醜", reading: "シュウ" },
                { kanji: "楢", reading: "シュウ" },
                { kanji: "酋", reading: "シュウ" },
                { kanji: "遒", reading: "シュウ" },
                { kanji: "鰌", reading: "シュウ" },
                { kanji: "猷", reading: "ユウ" },
                { kanji: "蕕", reading: "ユウ or ユ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "勺": {
        defaultReading: "シャク",
        derivedKanji: {
            regular: [
                { kanji: "勺", reading: "シャク" },
                { kanji: "酌", reading: "シャク" },
                { kanji: "灼", reading: "シャク" },
                { kanji: "杓", reading: "シャク" },
                { kanji: "妁", reading: "シャク" },
                { kanji: "芍", reading: "シャク" }
            ],
            modified: [
                { kanji: "約", reading: "ヤク" },
                { kanji: "葯", reading: "ヤク" }
            ],
            exception: [
                { kanji: "的", reading: "テキ" },
                { kanji: "釣", reading: "チョウ" },
                { kanji: "豹", reading: "ヒョウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "匀（キン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "死": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "死", reading: "シ" },
                { kanji: "屍", reading: "シ" }
            ],
            modified: [
                { kanji: "葬", reading: "ソウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "脊": {
        defaultReading: "セキ",
        derivedKanji: {
            regular: [
                { kanji: "脊", reading: "セキ" },
                { kanji: "瘠", reading: "セキ" },
                { kanji: "鶺", reading: "セキ" },
                { kanji: "蹐", reading: "セキ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "匀": {
        defaultReading: "キン",
        derivedKanji: {
            regular: [
                { kanji: "均", reading: "キン" },
                { kanji: "鈞", reading: "キン" }
            ],
            modified: [
                { kanji: "韵", reading: "イン" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "勺（シャク）",
            similarTo: null
        }
    },

    "卆": {
        defaultReading: "スイ",
        derivedKanji: {
            regular: [
                { kanji: "粋", reading: "スイ" },
                { kanji: "酔", reading: "スイ" }
            ],
            modified: [
                { kanji: "砕", reading: "サイ" },
                { kanji: "卆", reading: "ソツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "卒 or 杂（スイ）"
        }
    },
    "夋": {
        defaultReading: "シュン",
        derivedKanji: {
            regular: [
                { kanji: "俊", reading: "シュン" },
                { kanji: "峻", reading: "シュン" },
                { kanji: "竣", reading: "シュン" },
                { kanji: "駿", reading: "シュン" },
                { kanji: "畯", reading: "シュン" },
                { kanji: "皴", reading: "シュン" },
                { kanji: "浚", reading: "シュン" },
                { kanji: "悛", reading: "シュン" },
                { kanji: "逡", reading: "シュン" }
            ],
            modified: [],
            exception: [
                { kanji: "唆", reading: "サ" },
                { kanji: "梭", reading: "サ" },
                { kanji: "酸", reading: "サン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "厶（コウ）",
            similarTo: null
        }
    },
    "享": {
        defaultReading: "ジュン",
        derivedKanji: {
            regular: [
                { kanji: "惇", reading: "ジュン" },
                { kanji: "淳", reading: "ジュン" },
                { kanji: "醇", reading: "ジュン" }
            ],
            modified: [],
            exception: [
                { kanji: "敦", reading: "トン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "㐮": {
        defaultReading: "ジョウ",
        derivedKanji: {
            regular: [
                { kanji: "嬢", reading: "ジョウ" },
                { kanji: "壌", reading: "ジョウ" },
                { kanji: "譲", reading: "ジョウ" },
                { kanji: "醸", reading: "ジョウ" },
                { kanji: "釀", reading: "ジョウ" },
                { kanji: "穣", reading: "ジョウ" },
                { kanji: "攘", reading: "ジョウ" },
                { kanji: "壤", reading: "ジョウ" },
                { kanji: "孃", reading: "ジョウ" },
                { kanji: "禳", reading: "ジョウ" },
                { kanji: "穰", reading: "ジョウ" },
                { kanji: "讓", reading: "ジョウ" }
            ],
            modified: [
                { kanji: "嚢", reading: "ノウ or ドウ" },
                { kanji: "曩", reading: "ノウ or ドウ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "襄", reading: "ショウ" },
                { kanji: "驤", reading: "ショウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "辰": {
        defaultReading: "シン",
        derivedKanji: {
            regular: [
                { kanji: "辰", reading: "シン" },
                { kanji: "娠", reading: "シン" },
                { kanji: "振", reading: "シン" },
                { kanji: "震", reading: "シン" },
                { kanji: "唇", reading: "シン" }
            ],
            modified: [],
            exception: [
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "農（ノウ）、辱（ジョク）",
            containsRadical: null,
            similarTo: null
        }
    },
    "青": {
        defaultReading: "セイ",
        derivedKanji: {
            regular: [
                { kanji: "青", reading: "セイ" },
                { kanji: "晴", reading: "セイ" },
                { kanji: "清", reading: "セイ" },
                { kanji: "精", reading: "セイ" },
                { kanji: "静", reading: "セイ" },
                { kanji: "請", reading: "セイ" }
            ],
            modified: [],
            exception: [
                { kanji: "情", reading: "ジョウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "且": {
        defaultReading: "ソ",
        derivedKanji: {
            regular: [
                { kanji: "且", reading: "ソ" },
                { kanji: "組", reading: "ソ" },
                { kanji: "祖", reading: "ソ" },
                { kanji: "粗", reading: "ソ" },
                { kanji: "租", reading: "ソ" },
                { kanji: "阻", reading: "ソ" },
                { kanji: "狙", reading: "ソ" },
                { kanji: "徂", reading: "ソ" },
                { kanji: "俎", reading: "ソ" },
                { kanji: "詛", reading: "ソ" },
                { kanji: "沮", reading: "ソ" },
                { kanji: "岨", reading: "ソ" },
                { kanji: "疽", reading: "ソ" },
                { kanji: "姐", reading: "ソ" },
                { kanji: "咀", reading: "ソ" },
                { kanji: "齟", reading: "ソ" }
            ],
            modified: [
                { kanji: "査", reading: "サ" },
                { kanji: "渣", reading: "サ" },
                { kanji: "雎", reading: "ショ" },
                { kanji: "柤", reading: "サ" },
                { kanji: "莇", reading: "ジョ" },
                { kanji: "疂", reading: "ジョウ or チョウ" },
                { kanji: "疊", reading: "ジョウ or チョウ" },
                { kanji: "蛆", reading: "ショ" }
            ],
            exception: [
                { kanji: "助", reading: "ジョ" },
                { kanji: "鋤", reading: "ジョ" },
                { kanji: "畳", reading: "ジョウ" },
                { kanji: "耡", reading: "ジョ" },
                { kanji: "勗", reading: "キョク or ボウ" }
            ],
            doublereading: [
                { kanji: "爼", reading: "ショ" },
                { kanji: "砠", reading: "ショ" },
                { kanji: "苴", reading: "サ" }
            ]
        },
        notes: {
            isContainedIn: "宜（ギ）",
            containsRadical: null,
            similarTo: "亘（コウ）"
        }
    },
    "天": {
        defaultReading: "テン",
        derivedKanji: {
            regular: [
                { kanji: "天", reading: "テン" },
                { kanji: "忝", reading: "テン" },
                { kanji: "添", reading: "テン" }
            ],
            modified: [
                { kanji: "吞", reading: "ドン" }
            ],
            exception: [
                { kanji: "蚕", reading: "サン" },
                { kanji: "昊", reading: "コウ" },

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）",
            similarTo: null
        }
    },

    "宜": {
        defaultReading: "ギ",
        derivedKanji: {
            regular: [
                { kanji: "宜", reading: "ギ" },
                { kanji: "誼", reading: "ギ" },
                { kanji: "萓", reading: "ギ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "且（ソ）",
            similarTo: "宣（セン）、亘（コウ）"
        }
    },
    "喿": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "操", reading: "ソウ" },
                { kanji: "燥", reading: "ソウ" },
                { kanji: "藻", reading: "ソウ" },
                { kanji: "繰", reading: "ソウ" },
                { kanji: "噪", reading: "ソウ" },
                { kanji: "澡", reading: "ソウ" },
                { kanji: "躁", reading: "ソウ" },
                { kanji: "髞", reading: "ソウ" },
                { kanji: "懆", reading: "ソウ" },
                { kanji: "譟", reading: "ソウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "品（ヒン）",
            similarTo: null
        }
    },
    "月＋龹": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "滕", reading: "トウ" },
                { kanji: "藤", reading: "トウ" },
                { kanji: "騰", reading: "トウ" },
                { kanji: "謄", reading: "トウ" },
                { kanji: "鰧", reading: "トウ" },
                { kanji: "縢", reading: "トウ" },
                { kanji: "籐", reading: "トウ" },
                { kanji: "籘", reading: "トウ" }
            ],
            modified: [
                { kanji: "勝", reading: "ショウ" },
                { kanji: "媵", reading: "ヨウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "月（ガツ）",
            similarTo: null
        }
    },

    "宰": {
        defaultReading: "サイ",
        derivedKanji: {
            regular: [
                { kanji: "宰", reading: "サイ" },
                { kanji: "縡", reading: "サイ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "滓", reading: "シ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "辛": {
        defaultReading: "ベン",
        derivedKanji: {
            regular: [
                { kanji: "辯", reading: "ベン" },
                { kanji: "辨", reading: "ベン" },
                { kanji: "瓣", reading: "ベン" },
                { kanji: "辦", reading: "ベン" },
                { kanji: "辮", reading: "ベン" }
            ],
            modified: [],
            exception: [
                { kanji: "辛", reading: "シン" },
                { kanji: "宰", reading: "サイ" },
                { kanji: "梓", reading: "シ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "執（シ）、辥（ゲツ）",
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "辥": {
        defaultReading: "ゲツ",
        derivedKanji: {
            regular: [
                { kanji: "櫱", reading: "ゲツ" },
                { kanji: "孼", reading: "ゲツ" },
                { kanji: "糵", reading: "ゲツ" },
                { kanji: "蘖", reading: "ゲツ" }
            ],
            modified: [
                { kanji: "薛", reading: "セツ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "辥", reading: "セツ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "辛（ベン）",
            similarTo: null
        }
    },
    "矞": {
        defaultReading: "イツ",
        derivedKanji: {
            regular: [
                { kanji: "矞", reading: "イツ" },
                { kanji: "鷸", reading: "イツ" }
            ],
            modified: [
                { kanji: "橘", reading: "キツ" }
            ],
            exception: [
                { kanji: "譎", reading: "ケツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "矛（ム）、冋（カイ）",
            similarTo: null
        }
    },

    "冋": {
        defaultReading: "カイ",
        derivedKanji: {
            regular: [
                { kanji: "回", reading: "カイ" },
                { kanji: "廻", reading: "カイ" },
                { kanji: "徊", reading: "カイ" },
                { kanji: "蛔", reading: "カイ" },
            ],
            modified: [
                { kanji: "冏", reading: "ケイ" },
                { kanji: "炯", reading: "ケイ" },
                { kanji: "絅", reading: "ケイ" },
                { kanji: "迥", reading: "ケイ" },
                { kanji: "囧", reading: "ケイ" }
            ],
            exception: [
                { kanji: "茴", reading: "ウイ" },
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "矞（イツ）",
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },


    "執": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "摯", reading: "シ" },
                { kanji: "贄", reading: "シ" },
                { kanji: "鷙", reading: "シ" }
            ],
            modified: [
                { kanji: "執", reading: "シツ or シュウ" }
            ],
            exception: [
                { kanji: "蟄", reading: "チツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（クチ）、辛（ベン）",
            similarTo: null
        }
    },

    "虫+cover": {
        defaultReading: "ショク",
        derivedKanji: {
            regular: [
                { kanji: "蜀", reading: "ショク" },
                { kanji: "蠋", reading: "ショク" },
                { kanji: "嘱", reading: "ショク" },
                { kanji: "矚", reading: "ショク" },
                { kanji: "触", reading: "ショク" },
                { kanji: "燭", reading: "ショク" }
            ],
            modified: [
                { kanji: "属", reading: "ゾク" },
                { kanji: "躅", reading: "チョク" },
                { kanji: "独", reading: "ドク" },
                { kanji: "髑", reading: "ドク" }
            ],
            exception: [
                { kanji: "濁", reading: "ダク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "中（チュウ）",
            similarTo: "蚩（シ）、又(top)虫(bottom)（ソウ）"
        }
    },

    "蚩": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "蚩", reading: "シ" },
                { kanji: "嗤", reading: "シ" },
                { kanji: "媸", reading: "シ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "中（チュウ）",
            similarTo: "又(top)虫(bottom)（ソウ）、虫+cover（ショク）"
        }
    },
    "又(top)虫(bottom)": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "蚤", reading: "ソウ" },
                { kanji: "掻", reading: "ソウ" },
                { kanji: "騒", reading: "ソウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "中（チュウ）",
            similarTo: "虫+cover（ショク）、蚩（シ）"
        }
    },
    "舜": {
        defaultReading: "シュン",
        derivedKanji: {
            regular: [
                {
                    kanji: "舜",
                    reading: "シュン"
                },
                {
                    kanji: "瞬",
                    reading: "シュン"
                },
                {
                    kanji: "蕣",
                    reading: "シュン"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "羽": {
        defaultReading: "ク",
        derivedKanji: {
            regular: [
                {
                    kanji: "栩",
                    reading: "ク"
                },
                {
                    kanji: "詡",
                    reading: "ク"
                }
            ],
            modified: [
                {
                    kanji: "羽",
                    reading: "ウ"
                }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "扇（セン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "扇": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                {
                    kanji: "扇",
                    reading: "セン"
                },
                {
                    kanji: "煽",
                    reading: "セン"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "羽（ク）",
            similarTo: null
        }
    },
    "火(right)火(left)": {
        defaultReading: "エイ",
        derivedKanji: {
            regular: [
                { kanji: "營", reading: "エイ" },
                { kanji: "榮", reading: "エイ" },
                { kanji: "塋", reading: "エイ" },
                { kanji: "瑩", reading: "エイ" },
            ],
            modified: [
                { kanji: "螢", reading: "ケイ" },
                { kanji: "鶯", reading: "オウ" },
            ],
            exception: [
                { kanji: "勞", reading: "ロウ" },
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "炎（タン）"
        }
    },

    "武": {
        defaultReading: "ブ",
        derivedKanji: {
            regular: [
                { kanji: "武", reading: "ブ" },
                { kanji: "錻", reading: "ブ" }
            ],
            modified: [
                { kanji: "賦", reading: "フ" },
                { kanji: "鵡", reading: "ム" }
            ],
            exception: [
                { kanji: "斌", reading: "ヒン" },
                { kanji: "贇", reading: "イン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "弋（ヨク）",
            similarTo: null
        }
    },
    "矣": {
        defaultReading: "アイ",
        derivedKanji: {
            regular: [
                { kanji: "挨", reading: "アイ" },
                { kanji: "埃", reading: "アイ" },
                { kanji: "欸", reading: "アイ" }
            ],
            modified: [
                { kanji: "矣", reading: "イ" }
            ],
            exception: [
                { kanji: "俟", reading: "シ" },
                { kanji: "竢", reading: "シ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "矢（シ）",
            similarTo: null
        }
    },

    "失": {
        defaultReading: "シツ",
        derivedKanji: {
            regular: [
                { kanji: "失", reading: "シツ" }
            ],
            modified: [
                { kanji: "秩", reading: "チツ" },
                { kanji: "鉄", reading: "テツ" },
                { kanji: "迭", reading: "テツ" },
                { kanji: "帙", reading: "チツ" },
                { kanji: "跌", reading: "テツ" },
                { kanji: "軼", reading: "イツ or テツ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "佚", reading: "イツ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "矢": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "矢", reading: "シ" }
            ],
            modified: [
                { kanji: "疾", reading: "シツ" },
                { kanji: "嫉", reading: "シツ" },
                { kanji: "雉", reading: "チ" }
            ],
            exception: [
                { kanji: "薙", reading: "テイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "矣（アイ）、族（ゾク）",
            containsRadical: null,
            similarTo: null
        }
    },
    "衰": {
        defaultReading: "スイ",
        derivedKanji: {
            regular: [
                { kanji: "衰", reading: "スイ" }
            ],
            modified: [
                { kanji: "蓑", reading: "サ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "衣（イ）",
            similarTo: null
        }
    },
    "串": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "串", reading: "カン" },
                { kanji: "患", reading: "カン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）、中（チュウ）",
            similarTo: null
        }
    },
    "奚": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "奚", reading: "ケイ" },
                { kanji: "渓", reading: "ケイ" },
                { kanji: "谿", reading: "ケイ" },
                { kanji: "蹊", reading: "ケイ" },
                { kanji: "鶏", reading: "ケイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "爻 or 肴": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "爻", reading: "コウ" },
                { kanji: "肴", reading: "コウ" },
                { kanji: "淆", reading: "コウ" }
            ],
            modified: [],
            exception: [
                { kanji: "駁", reading: "バク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },


    "中": {
        defaultReading: "チュウ",
        derivedKanji: {
            regular: [
                { kanji: "中", reading: "チュウ" },
                { kanji: "仲", reading: "チュウ" },
                { kanji: "虫", reading: "チュウ" },
                { kanji: "忠", reading: "チュウ" },
                { kanji: "沖", reading: "チュウ" },
                { kanji: "衷", reading: "チュウ" }
            ],
            modified: [
                { kanji: "狆", reading: "チン" }
            ],
            exception: [
                { kanji: "繭", reading: "ケン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "甲（コウ）、蚩（シ）、虫+cover（ショク）、一(top)中冖石(bottom)（タク）、串（カン）、又(top)虫(bottom)（ソウ）",
            containsRadical: "口（コウ）",
            similarTo: "甲（コウ）"
        }
    },
    "一(top)中冖石(bottom)": {
        defaultReading: "タク",
        derivedKanji: {
            regular: [
                { kanji: "橐", reading: "タク" }
            ],
            modified: [
                { kanji: "蠹", reading: "ト" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "中（チュウ）、石（セキ）",
            similarTo: null
        }
    },
    "孟": {
        defaultReading: "モウ",
        derivedKanji: {
            regular: [
                { kanji: "孟", reading: "モウ" },
                { kanji: "猛", reading: "モウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "子（シ）、皿（ケツ）",
            similarTo: null
        }
    },

    "皿": {
        defaultReading: "ケツ",
        derivedKanji: {
            regular: [
                { kanji: "血", reading: "ケツ" }
            ],
            modified: [
                { kanji: "卹", reading: "ジュツ" },
                { kanji: "恤", reading: "ジュツ" }
            ],
            exception: [
                { kanji: "皿", reading: "ベイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "孟（モウ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "表": {
        defaultReading: "ヒョウ",
        derivedKanji: {
            regular: [
                { kanji: "表", reading: "ヒョウ" },
                { kanji: "俵", reading: "ヒョウ" },
                { kanji: "裱", reading: "ヒョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "主（チュウ）",
            similarTo: null
        }
    },
    "禹": {
        defaultReading: "ウ",
        derivedKanji: {
            regular: [
                { kanji: "禹", reading: "ウ" },
                { kanji: "齲", reading: "ウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "王": {
        defaultReading: "オウ",
        derivedKanji: {
            regular: [
                { kanji: "王", reading: "オウ" },
                { kanji: "旺", reading: "オウ" },
                { kanji: "往", reading: "オウ" },
                { kanji: "汪", reading: "オウ" },
                { kanji: "枉", reading: "オウ" },
                { kanji: "凰", reading: "オウ" }
            ],
            modified: [
                { kanji: "鰉", reading: "コウ" },
                { kanji: "蝗", reading: "コウ" },
                { kanji: "篁", reading: "コウ" },
                { kanji: "徨", reading: "コウ" },
                { kanji: "惶", reading: "コウ" },
                { kanji: "煌", reading: "コウ" },
                { kanji: "遑", reading: "カン or コウ" },
                { kanji: "宝", reading: "ホウ" },
                { kanji: "寶", reading: "ホウ" },
                { kanji: "狂", reading: "キョウ" },
                { kanji: "誑", reading: "キョウ" },
                { kanji: "逛", reading: "キョウ" },
                { kanji: "弄", reading: "ロウ or ル" }
            ],
            exception: [],
            doublereading: [
                { kanji: "皇", reading: "コウ" }
            ]
        },
        notes: {
            isContainedIn: "全（セン）、呈（テイ）、匡（キョウ）、玉（ギョク）、王(left)王(right)（ハン）、閏（ジュン）",
            containsRadical: null,
            similarTo: "壬（ニン）"
        }
    },

    "主": {
        defaultReading: "チュウ",
        derivedKanji: {
            regular: [
                { kanji: "注", reading: "チュウ" },
                { kanji: "柱", reading: "チュウ" },
                { kanji: "駐", reading: "チュウ" },
                { kanji: "註", reading: "チュウ" }
            ],
            modified: [
                { kanji: "主", reading: "シュ" },
                { kanji: "住", reading: "ジュウ" },
                { kanji: "素", reading: "ソ or ス" },
            ],
            exception: [
                { kanji: "往", reading: "オウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "表（ヒョウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "兆": {
        defaultReading: "チョウ",
        derivedKanji: {
            regular: [
                { kanji: "兆", reading: "チョウ" },
                { kanji: "跳", reading: "チョウ" },
                { kanji: "挑", reading: "チョウ" },
                { kanji: "眺", reading: "チョウ" },
                { kanji: "晁", reading: "チョウ" },
                { kanji: "誂", reading: "チョウ" }
            ],
            modified: [
                { kanji: "逃", reading: "トウ" },
                { kanji: "桃", reading: "トウ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "佻", reading: "ジョウ or ヨウ" },
                { kanji: "姚", reading: "ヨウ" },
                { kanji: "窕", reading: "ヨウ" },
                { kanji: "銚", reading: "ヨウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "長": {
        defaultReading: "チョウ",
        derivedKanji: {
            regular: [
                { kanji: "長", reading: "チョウ" },
                { kanji: "帳", reading: "チョウ" },
                { kanji: "張", reading: "チョウ" },
                { kanji: "脹", reading: "チョウ" },
                { kanji: "悵", reading: "チョウ" },
                { kanji: "萇", reading: "チョウ" },
                { kanji: "漲", reading: "チョウ" }
            ],
            modified: [
                { kanji: "套", reading: "トウ" }
            ],
            exception: [
                { kanji: "肆", reading: "シ" }

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "衣（イ）",
            similarTo: null
        }
    },

    "益": {
        defaultReading: "エキ",
        derivedKanji: {
            regular: [
                { kanji: "益", reading: "エキ" }
            ],
            modified: [
                { kanji: "搤", reading: "ヤク" },
                { kanji: "隘", reading: "アイ" },
                { kanji: "縊", reading: "イ" },
                { kanji: "溢", reading: "イツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "兮": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "兮", reading: "ケイ" },
                { kanji: "盻", reading: "ケイ" }
            ],
            modified: [],
            exception: [
                { kanji: "諡", reading: "シ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "屯": {
        defaultReading: "トン",
        derivedKanji: {
            regular: [
                { kanji: "屯", reading: "トン" },
                { kanji: "頓", reading: "トン" },
                { kanji: "沌", reading: "トン" },
                { kanji: "飩", reading: "トン" },
                { kanji: "噸", reading: "トン" },
                { kanji: "瓲", reading: "トン" }
            ],
            modified: [
                { kanji: "鈍", reading: "ドン" }
            ],
            exception: [
                { kanji: "純", reading: "ジュン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "氐": {
        defaultReading: "テイ",
        derivedKanji: {
            regular: [
                { kanji: "低", reading: "テイ" },
                { kanji: "底", reading: "テイ" },
                { kanji: "邸", reading: "テイ" },
                { kanji: "抵", reading: "テイ" }
            ],
            modified: [
                { kanji: "胝", reading: "チ" }
            ],
            exception: [
                { kanji: "砥", reading: "シ" },
                { kanji: "鴟", reading: "シ" },
                { kanji: "祗", reading: "シ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "氏（シ）",
            similarTo: "昏（コン）"
        }
    },
    "啇": {
        defaultReading: "テキ",
        derivedKanji: {
            regular: [
                { kanji: "敵", reading: "テキ" },
                { kanji: "適", reading: "テキ" },
                { kanji: "滴", reading: "テキ" },
                { kanji: "摘", reading: "テキ" },
                { kanji: "鏑", reading: "テキ" },
                { kanji: "蹢", reading: "テキ" },
            ],
            modified: [
                { kanji: "謫", reading: "タク" },
            ],
            exception: [
                { kanji: "嫡", reading: "チャク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "古（コ）",
            similarTo: "居（キョ）"
        }
    },
    "豈": {
        defaultReading: "ガイ",
        derivedKanji: {
            regular: [
                { kanji: "豈", reading: "ガイ" },
                { kanji: "凱", reading: "ガイ" },
                { kanji: "愷", reading: "ガイ" },
                { kanji: "鎧", reading: "ガイ" },
                { kanji: "磑", reading: "ガイ" },
                { kanji: "皚", reading: "ガイ" },
                { kanji: "剴", reading: "ガイ" },
                { kanji: "榿", reading: "ガイ" }
            ],
            modified: [
                { kanji: "覬", reading: "キ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "山（サン）、豆（トウ）",
            similarTo: null
        }
    },
    "豆": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "痘", reading: "トウ" },
                { kanji: "燈", reading: "トウ" },
                { kanji: "闘", reading: "トウ" },
                { kanji: "逗", reading: "トウ" },
                { kanji: "鄧", reading: "トウ" },
                { kanji: "嶝", reading: "トウ" },
                { kanji: "橙", reading: "トウ" },
                { kanji: "磴", reading: "トウ" },
                { kanji: "鐙", reading: "トウ" }
            ],
            modified: [
                { kanji: "短", reading: "タン" },
                { kanji: "澄", reading: "チョウ" },
                { kanji: "證", reading: "チョウ" },
                { kanji: "豊", reading: "ホウ" },
                { kanji: "豐", reading: "ホウ" },
                { kanji: "軆", reading: "タイ" },
                { kanji: "體", reading: "タイ" }
            ],
            exception: [
                { kanji: "艶", reading: "エン" },
                { kanji: "艷", reading: "エン" },
                { kanji: "禮", reading: "レイ" },
                { kanji: "醴", reading: "レイ" },
                { kanji: "鱧", reading: "レイ" }
            ],
            doublereading: [
                { kanji: "豆", reading: "ズ" },
                { kanji: "荳", reading: "ズ" },
                { kanji: "頭", reading: "ズ" },
                { kanji: "登", reading: "ト" }
            ]
        },
        notes: {
            isContainedIn: "口（コウ）、喜without口（キ）、豈（ガイ）、壱 or 壹（イチ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "本": {
        defaultReading: "ホン",
        derivedKanji: {
            regular: [
                { kanji: "本", reading: "ホン" },
                { kanji: "笨", reading: "ホン" }
            ],
            modified: [
                { kanji: "鉢", reading: "ハチ" }
            ],
            exception: [
                { kanji: "体", reading: "タイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "未（ミ）、末（マツ）"
        }
    },
    "虎": {
        defaultReading: "コ",
        derivedKanji: {
            regular: [
                { kanji: "虎", reading: "コ" },
                { kanji: "琥", reading: "コ" }
            ],
            modified: [],
            exception: [
                { kanji: "彪", reading: "ヒョウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "同": {
        defaultReading: "ドウ",
        derivedKanji: {
            regular: [
                { kanji: "同", reading: "ドウ" },
                { kanji: "銅", reading: "ドウ" },
                { kanji: "胴", reading: "ドウ" },
                { kanji: "洞", reading: "ドウ" },
                { kanji: "恫", reading: "ドウ" }
            ],
            modified: [
                { kanji: "筒", reading: "トウ" },
                { kanji: "桐", reading: "トウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: "司（シ）"
        }
    },
    "咅": {
        defaultReading: "バイ",
        derivedKanji: {
            regular: [
                { kanji: "倍", reading: "バイ" },
                { kanji: "培", reading: "バイ" },
                { kanji: "賠", reading: "バイ" },
                { kanji: "陪", reading: "バイ" }
            ],
            modified: [
                { kanji: "蓓", reading: "ハイ" },
                { kanji: "部", reading: "ブ" },
                { kanji: "菩", reading: "ボ" },
                { kanji: "剖", reading: "ボウ" }
            ],
            exception: [
                { kanji: "焙", reading: "ホウ" },
                { kanji: "蔀", reading: "ホウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "立（リツ）、口（コウ）",
            similarTo: "音（オン）"
        }
    },
    "算": {
        defaultReading: "サン",
        derivedKanji: {
            regular: [
                { kanji: "算", reading: "サン" },
                { kanji: "纂", reading: "サン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "夏": {
        defaultReading: "カ",
        derivedKanji: {
            regular: [
                { kanji: "夏", reading: "カ" },
                { kanji: "廈", reading: "カ" },
                { kanji: "榎", reading: "カ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "白（ハク）",
            similarTo: null
        }
    },

    "貌": {
        defaultReading: "バク",
        derivedKanji: {
            regular: [],
            modified: [
                { kanji: "貌", reading: "ボウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "白": {
        defaultReading: "ハク",
        derivedKanji: {
            regular: [
                { kanji: "白", reading: "ハク" },
                { kanji: "伯", reading: "ハク" },
                { kanji: "拍", reading: "ハク" },
                { kanji: "泊", reading: "ハク" },
                { kanji: "迫", reading: "ハク" },
                { kanji: "舶", reading: "ハク" },
                { kanji: "魄", reading: "ハク" },
                { kanji: "柏", reading: "ハク" },
                { kanji: "箔", reading: "ハク" },
                { kanji: "怕", reading: "ハク" },
                { kanji: "粕", reading: "ハク" },
                { kanji: "狛", reading: "ハク" },
                { kanji: "佰", reading: "ハク" },
                { kanji: "陌", reading: "ハク" },
                { kanji: "貊", reading: "ハク" },
                { kanji: "岶", reading: "ハク" },
                { kanji: "珀", reading: "ハク" }
            ],
            modified: [
                { kanji: "百", reading: "ヒャク" },
                { kanji: "碧", reading: "ヘキ" },
                { kanji: "邈", reading: "バク" },
                { kanji: "藐", reading: "バク" },
                { kanji: "皃", reading: "ボウ or バク" },
                { kanji: "袙", reading: "バツ or ハ" },
                { kanji: "栢", reading: "ハク or ヒャク" },
                { kanji: "弼", reading: "ヒツ" }
            ],
            exception: [
                { kanji: "兜", reading: "ト" },
                { kanji: "梍", reading: "ユウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "泉（セン）、習（シュウ）、夏（カ）、宿（シュク）、㣎（ボク）、皐（コウ）、皀（キュウ）",
            containsRadical: "日（ニチ or ジツ）",
            similarTo: null
        }
    },
    "㬎 or 显": {
        defaultReading: "シツ",
        derivedKanji: {
            regular: [
                { kanji: "湿", reading: "シツ" },
                { kanji: "隰", reading: "シツ" }
            ],
            modified: [],
            exception: [
                { kanji: "顕", reading: "ケン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "日（ニチ or ジツ）",
            similarTo: null
        }
    },
    "臼": {
        defaultReading: "キュウ",
        derivedKanji: {
            regular: [
                { kanji: "臼", reading: "キュウ" },
                { kanji: "舊", reading: "キュウ" },
                { kanji: "舅", reading: "キュウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "舀（トウ）",
            containsRadical: null,
            similarTo: "日（ニチ or ジツ）"
        }
    },
    "春": {
        defaultReading: "シュン",
        derivedKanji: {
            regular: [
                { kanji: "春", reading: "シュン" },
                { kanji: "鰆", reading: "シュン" },
                { kanji: "蠢", reading: "シュン" }
            ],
            modified: [],
            exception: [
                { kanji: "椿", reading: "チン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "日（ニチ or ジツ）",
            similarTo: null
        }
    },
    "香": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "香", reading: "コウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "禾（カ）、日（ニチ or ジツ）",
            similarTo: null
        }
    },


    "皐": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "皐", reading: "コウ" },
                { kanji: "槹", reading: "コウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "白（ハク）、日（ニチ or ジツ）",
            similarTo: null
        }
    },
    "沓": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "沓", reading: "トウ" },
                { kanji: "誻", reading: "トウ" },
                { kanji: "踏", reading: "トウ" },
                { kanji: "鞜", reading: "トウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "日（ニチ or ジツ）",
            similarTo: "泉（セン）"
        }
    },

    "日": {
        defaultReading: "ニチ or ジツ",
        derivedKanji: {
            regular: [
                { kanji: "日", reading: "ニチ or ジツ" },
                { kanji: "衵", reading: "ニチ or ジツ" }
            ],
            modified: [
                { kanji: "捏", reading: "ネツ" }
            ],
            exception: [
                { kanji: "汨", reading: "ベキ" },
                { kanji: "涅", reading: "デツ" },
                { kanji: "旧", reading: "キュウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "白（ハク）、泉（セン）、習（シュウ）、㬎 or 显（シツ）、卓（トウ）、並（フ）、晋 or 晉（シン）、春（シュン）、香（コウ）、魯（ロ）、龺（カン）、朝（チョウ）、沓（トウ）、皐（コウ）",
            containsRadical: null,
            similarTo: "臼（キュウ）"
        }
    },
    "魯": {
        defaultReading: "ロ",
        derivedKanji: {
            regular: [
                { kanji: "魯", reading: "ロ" },
                { kanji: "櫓", reading: "ロ" },
                { kanji: "艪", reading: "ロ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "魚（ギョ）、日（ニチ or ジツ）",
            similarTo: null
        }
    },
    "樊": {
        defaultReading: "ハン",
        derivedKanji: {
            regular: [
                { kanji: "樊", reading: "ハン" },
                { kanji: "攀", reading: "ハン" }
            ],
            modified: [
                { kanji: "礬", reading: "バン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "狄": {
        defaultReading: "テキ",
        derivedKanji: {
            regular: [
                { kanji: "狄", reading: "テキ" },
                { kanji: "荻", reading: "テキ" },
                { kanji: "逖", reading: "テキ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "而": {
        defaultReading: "ジ",
        derivedKanji: {
            regular: [
                { kanji: "而", reading: "ジ" },
                { kanji: "耏", reading: "ジ" },
                { kanji: "輀", reading: "ジ" },
                { kanji: "胹", reading: "ジ" }
            ],
            modified: [
                { kanji: "恧", reading: "ジク" },
                { kanji: "耎", reading: "ゼン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "需（ジュ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "卓": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "掉", reading: "トウ" },
                { kanji: "悼", reading: "トウ" },
                { kanji: "棹", reading: "トウ" },
                { kanji: "罩", reading: "トウ" },
                { kanji: "啅", reading: "トウ" }
            ],
            modified: [
                { kanji: "卓", reading: "タク" }
            ],
            exception: [
                { kanji: "綽", reading: "シャク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "卜（ボク）、日（ニチ or ジツ）",
            similarTo: null
        }
    },


    "呂": {
        defaultReading: "リョ",
        derivedKanji: {
            regular: [
                { kanji: "侶", reading: "リョ" },
                { kanji: "閭", reading: "リョ" }
            ],
            modified: [],
            exception: [
                { kanji: "宮", reading: "キュウ" }
            ],
            doublereading: [
                { kanji: "呂", reading: "ロ" },
                { kanji: "梠", reading: "ロ" },
                { kanji: "絽", reading: "ロ" },
                { kanji: "櫚", reading: "ロ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "反": {
        defaultReading: "ハン",
        derivedKanji: {
            regular: [
                { kanji: "反", reading: "ハン" },
                { kanji: "坂", reading: "ハン" },
                { kanji: "飯", reading: "ハン" },
                { kanji: "版", reading: "ハン" },
                { kanji: "板", reading: "ハン" },
                { kanji: "販", reading: "ハン" },
                { kanji: "阪", reading: "ハン" }
            ],
            modified: [
                { kanji: "返", reading: "ヘン" }
            ],
            exception: [
                { kanji: "仮", reading: "カ" },
                { kanji: "皈", reading: "キ" }
            ],
            doublereading: [
                { kanji: "板", reading: "バン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "皮（ヒ）"
        }
    },
    "付": {
        defaultReading: "フ",
        derivedKanji: {
            regular: [
                { kanji: "付", reading: "フ" },
                { kanji: "府", reading: "フ" },
                { kanji: "符", reading: "フ" },
                { kanji: "附", reading: "フ" },
                { kanji: "腐", reading: "フ" },
                { kanji: "腑", reading: "フ" },
                { kanji: "俯", reading: "フ" },
                { kanji: "拊", reading: "フ" },
                { kanji: "鮒", reading: "フ" },
                { kanji: "咐", reading: "フ" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "守（シュ）",
            containsRadical: "寸（ソン）",
            similarTo: null
        }
    },
    "覃": {
        defaultReading: "タン",
        derivedKanji: {
            regular: [
                { kanji: "覃", reading: "タン" },
                { kanji: "譚", reading: "タン" },
                { kanji: "潭", reading: "タン" },
                { kanji: "鐔", reading: "タン" }
            ],
            modified: [
                { kanji: "簟", reading: "テン" }
            ],
            exception: [
                { kanji: "鱏", reading: "シン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "复": {
        defaultReading: "フク",
        derivedKanji: {
            regular: [
                { kanji: "復", reading: "フク" },
                { kanji: "腹", reading: "フク" },
                { kanji: "複", reading: "フク" },
                { kanji: "覆", reading: "フク" },
                { kanji: "鰒", reading: "フク" },
                { kanji: "蝮", reading: "フク" },
                { kanji: "馥", reading: "フク" }
            ],
            modified: [],
            exception: [
                { kanji: "履", reading: "リ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "甫": {
        defaultReading: "ホ",
        derivedKanji: {
            regular: [
                { kanji: "補", reading: "ホ" },
                { kanji: "捕", reading: "ホ" },
                { kanji: "浦", reading: "ホ" },
                { kanji: "舗", reading: "ホ" },
                { kanji: "匍", reading: "ホ" },
                { kanji: "哺", reading: "ホ" },
                { kanji: "埔", reading: "ホ" },
                { kanji: "舖", reading: "ホ" }
            ],
            modified: [
                { kanji: "葡", reading: "ブ、ホ、ポ" },
                { kanji: "傅", reading: "フ" },
                { kanji: "榑", reading: "フ" },
                { kanji: "賻", reading: "フ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "黼", reading: "フ" },
                { kanji: "甫", reading: "フ" },
                { kanji: "圃", reading: "フ" },
                { kanji: "脯", reading: "フ" },
                { kanji: "逋", reading: "フ" },
                { kanji: "蒲", reading: "ボ or フ or ブ" },
                { kanji: "輔", reading: "フ" },
                { kanji: "餔", reading: "フ" },
                { kanji: "鯆", reading: "フ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },


    "畺": {
        defaultReading: "キョウ",
        derivedKanji: {
            regular: [
                { kanji: "畺", reading: "キョウ" },
                { kanji: "彊", reading: "キョウ" },
                { kanji: "疆", reading: "キョウ" },
                { kanji: "僵", reading: "キョウ" },
                { kanji: "橿", reading: "キョウ" },
                { kanji: "薑", reading: "キョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "包": {
        defaultReading: "ホウ",
        derivedKanji: {
            regular: [
                { kanji: "包", reading: "ホウ" },
                { kanji: "抱", reading: "ホウ" },
                { kanji: "泡", reading: "ホウ" },
                { kanji: "胞", reading: "ホウ" },
                { kanji: "砲", reading: "ホウ" },
                { kanji: "飽", reading: "ホウ" },
                { kanji: "袍", reading: "ホウ" },
                { kanji: "庖", reading: "ホウ" },
                { kanji: "苞", reading: "ホウ" },
                { kanji: "疱", reading: "ホウ" },
                { kanji: "鞄", reading: "ホウ" },
                { kanji: "鉋", reading: "ホウ" },
                { kanji: "皰", reading: "ホウ" },
                { kanji: "鮑", reading: "ホウ" },
                { kanji: "咆", reading: "ホウ" },
                { kanji: "炮", reading: "ホウ" },
                { kanji: "蚫", reading: "ホウ" },
                { kanji: "靤", reading: "ホウ" },
                { kanji: "髱", reading: "ホウ" },
                { kanji: "麭", reading: "ホウ" }
            ],
            modified: [
                { kanji: "雹", reading: "ハク" }
            ],
            exception: [],
            doublereading: [
                { kanji: "枹", reading: "フ" },
                { kanji: "匏", reading: "ホ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "厓": {
        defaultReading: "ガイ",
        derivedKanji: {
            regular: [
                { kanji: "涯", reading: "ガイ" },
                { kanji: "崖", reading: "ガイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "亨": {
        defaultReading: "キョウ",
        derivedKanji: {
            regular: [
                { kanji: "享", reading: "キョウ" }
            ],
            modified: [
                { kanji: "亨", reading: "コウ" },
                { kanji: "烹", reading: "ホウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "郭（カク）",
            containsRadical: null,
            similarTo: null
        }
    },

    "郭": {
        defaultReading: "カク",
        derivedKanji: {
            regular: [
                { kanji: "郭", reading: "カク" },
                { kanji: "廓", reading: "カク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "亨（キョウ）",
            similarTo: null
        }
    },
    "荒": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "荒", reading: "コウ" },
                { kanji: "慌", reading: "コウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "亡（ボウ）",
            similarTo: null
        }
    },

    "亡": {
        defaultReading: "ボウ",
        derivedKanji: {
            regular: [
                { kanji: "亡", reading: "ボウ" },
                { kanji: "忘", reading: "ボウ" },
                { kanji: "忙", reading: "ボウ" },
                { kanji: "望", reading: "ボウ" },
                { kanji: "茫", reading: "ボウ" },
                { kanji: "氓", reading: "ボウ" },
                { kanji: "虻", reading: "ボウ" },
                { kanji: "鋩", reading: "ボウ" }
            ],
            modified: [
                { kanji: "妄", reading: "モウ" },
                { kanji: "盲", reading: "モウ" },
                { kanji: "肓", reading: "コウ" }
            ],
            exception: [
                { kanji: "侫", reading: "ネイ" }
            ],
            doublereading: [
                { kanji: "芒", reading: "コウ or モウ" }
            ]
        },
        notes: {
            isContainedIn: "吂(top)月(left)卂(right)（ラ）、荒（コウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "盈": {
        defaultReading: "エイ",
        derivedKanji: {
            regular: [
                { kanji: "盈", reading: "エイ" },
                { kanji: "楹", reading: "エイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "吂(top)月(left)卂(right)": {
        defaultReading: "ラ",
        derivedKanji: {
            regular: [
                { kanji: "蠃", reading: "ラ" },
                { kanji: "臝", reading: "ラ" }
            ],
            modified: [
                { kanji: "羸", reading: "ルイ" }
            ],
            exception: [
                { kanji: "嬴", reading: "エイ" },
                { kanji: "瀛", reading: "エイ" },
                { kanji: "贏", reading: "エイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "亡（ボウ）",
            similarTo: null
        }
    },

    "麻": {
        defaultReading: "マ",
        derivedKanji: {
            regular: [
                { kanji: "麻", reading: "マ" },
                { kanji: "摩", reading: "マ" },
                { kanji: "磨", reading: "マ" },
                { kanji: "魔", reading: "マ" },
                { kanji: "痲", reading: "マ" },
                { kanji: "嘛", reading: "マ" },
                { kanji: "麼", reading: "マ" }
            ],
            modified: [],
            exception: [
                { kanji: "麾", reading: "キ" },
                { kanji: "糜", reading: "ビ" },
                { kanji: "縻", reading: "ビ" },
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "林（リン）",
            similarTo: "厂(out)林(in)（レキ）"
        }
    },
    "賛": {
        defaultReading: "サン",
        derivedKanji: {
            regular: [
                { kanji: "賛", reading: "サン" },
                { kanji: "讃", reading: "サン" },
                { kanji: "鑽", reading: "サン" },
                { kanji: "纘", reading: "サン" },
                { kanji: "攢", reading: "サン" },
                { kanji: "攅", reading: "サン" },
                { kanji: "鑚", reading: "サン" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "纉", reading: "サブ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "替 or 㚘（セン）",
            similarTo: null
        }
    },
    "替 or 㚘": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                { kanji: "僣", reading: "セン" },
                { kanji: "潜", reading: "セン" },
                { kanji: "譛", reading: "セン" },
                { kanji: "僭", reading: "セン" }
            ],
            modified: [
                { kanji: "輦", reading: "レン" },
                { kanji: "賛", reading: "サン" }
            ],
            exception: [
                { kanji: "替", reading: "タイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "賛（サン）",
            containsRadical: null,
            similarTo: null
        }
    },
"俞": {
        defaultReading: "ユ",
        derivedKanji: {
            regular: [
                { kanji: "俞", reading: "ユ" },
                { kanji: "輸", reading: "ユ" },
                { kanji: "諭", reading: "ユ" },
                { kanji: "愉", reading: "ユ" },
                { kanji: "癒", reading: "ユ" },
                { kanji: "喩", reading: "ユ" },
                { kanji: "渝", reading: "ユ" },
                { kanji: "愈", reading: "ユ" },
                { kanji: "瑜", reading: "ユ" },
                { kanji: "逾", reading: "ユ" },
                { kanji: "瘉", reading: "ユ" },
                { kanji: "蝓", reading: "ユ" },
                { kanji: "覦", reading: "ユ" },
                { kanji: "揄", reading: "ユ" },
                { kanji: "踰", reading: "ユ" }
            ],
            modified: [
                { kanji: "鍮", reading: "チュウ" }
            ],
            exception: [
                { kanji: "偸", reading: "トウ or チュウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "耑": {
        defaultReading: "タン",
        derivedKanji: {
            regular: [
                { kanji: "端", reading: "タン" },
                { kanji: "湍", reading: "タン" },
                { kanji: "猯", reading: "タン" }
            ],
            modified: [],
            exception: [
                { kanji: "揣", reading: "シ" },
                { kanji: "瑞", reading: "ズイ" },
                { kanji: "惴", reading: "ズイ" },
                { kanji: "喘", reading: "ゼン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "羊": {
        defaultReading: "ヨウ",
        derivedKanji: {
            regular: [
                { kanji: "羊", reading: "ヨウ" },
                { kanji: "洋", reading: "ヨウ" },
                { kanji: "養", reading: "ヨウ" },
                { kanji: "様", reading: "ヨウ" },
                { kanji: "窯", reading: "ヨウ" },
                { kanji: "痒", reading: "ヨウ" }
            ],
            modified: [
                { kanji: "詳", reading: "ショウ" },
                { kanji: "祥", reading: "ショウ" },
                { kanji: "羌", reading: "キョウ" },
                { kanji: "姜", reading: "キョウ" },
                { kanji: "羔", reading: "コウ" }
            ],
            exception: [
                { kanji: "美", reading: "ビ or ミ" },
                { kanji: "遅", reading: "チ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "義（ギ）、鮮（セン）",
            containsRadical: null,
            similarTo: null
        }
    },
"令": {
    defaultReading: "レイ",
    derivedKanji: {
        regular: [
            { kanji: "令", reading: "レイ" },
            { kanji: "冷", reading: "レイ" },
            { kanji: "零", reading: "レイ" },
            { kanji: "鈴", reading: "レイ" },
            { kanji: "齢", reading: "レイ" },
            { kanji: "怜", reading: "レイ" },
            { kanji: "囹", reading: "レイ" },
            { kanji: "玲", reading: "レイ" },
            { kanji: "蛉", reading: "レイ" },
            { kanji: "鴒", reading: "レイ" },
            { kanji: "澪", reading: "レイ" },
            { kanji: "伶", reading: "レイ" },
            { kanji: "羚", reading: "レイ" },
            { kanji: "嶺", reading: "レイ" }
        ],
        modified: [
            { kanji: "領", reading: "リョウ" },
            { kanji: "命", reading: "メイ" }
        ],
        exception: [],
        doublereading: [
            { kanji: "苓", reading: "リョウ" },
            { kanji: "聆", reading: "リョウ" }
        ]
    },
    notes: {
        isContainedIn: null,
        containsRadical: null,
        similarTo: null
    }
},
    "良": {
        defaultReading: "ロウ",
        derivedKanji: {
            regular: [
                { kanji: "朗", reading: "ロウ" },
                { kanji: "郎", reading: "ロウ" },
                { kanji: "廊", reading: "ロウ" },
                { kanji: "浪", reading: "ロウ" },
                { kanji: "狼", reading: "ロウ" },
                { kanji: "莨", reading: "ロウ" },
                { kanji: "榔", reading: "ロウ" },
                { kanji: "螂", reading: "ロウ" }
            ],
            modified: [
                { kanji: "良", reading: "リョウ" }
            ],
            exception: [
                { kanji: "娘", reading: "ジョウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "艮（コン）and 昆（コン）"
        }
    },
    "韋": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "違", reading: "イ" },
                { kanji: "偉", reading: "イ" },
                { kanji: "緯", reading: "イ" },
                { kanji: "幃", reading: "イ" },
                { kanji: "葦", reading: "イ" }
            ],
            modified: [
                { kanji: "衛", reading: "エイ" },
                { kanji: "諱", reading: "キ" }

            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    }, "臿": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "臿", reading: "ソウ" },
                { kanji: "挿", reading: "ソウ" },
                { kanji: "鍤", reading: "ソウ" },
                { kanji: "歃", reading: "ソウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "甲（コウ）",
            similarTo: null
        }
    },

    "甲": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                {
                    kanji: "甲",
                    reading: "コウ"
                },
                {
                    kanji: "匣",
                    reading: "コウ"
                },
                {
                    kanji: "閘",
                    reading: "コウ"
                },
                {
                    kanji: "岬",
                    reading: "コウ"
                },
                {
                    kanji: "胛",
                    reading: "コウ"
                },
                {
                    kanji: "狎",
                    reading: "コウ"
                }
            ],
            modified: [
                {
                    kanji: "押",
                    reading: "オウ"
                },
                {
                    kanji: "鴨",
                    reading: "オウ"
                }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "申（シン）、臿（ソウ）",
            containsRadical: null,
            similarTo: "中（チュウ）、竜 or 立(top)月(bottom)（リュウ）"
        }
    },
    "舛": {
        defaultReading: "ケツ",
        derivedKanji: {
            regular: [
                {
                    kanji: "桀",
                    reading: "ケツ"
                },
                {
                    kanji: "傑",
                    reading: "ケツ"
                }
            ],
            modified: [],
            exception: [
                {
                    kanji: "磔",
                    reading: "タク"
                }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "員": {
        defaultReading: "イン",
        derivedKanji: {
            regular: [
                { kanji: "員", reading: "イン" },
                { kanji: "韻", reading: "イン" },
                { kanji: "隕", reading: "イン" },
                { kanji: "殞", reading: "イン" }
            ],
            modified: [],
            exception: [
                { kanji: "損", reading: "ソン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "于": {
        defaultReading: "ウ",
        derivedKanji: {
            regular: [
                { kanji: "宇", reading: "ウ" },
                { kanji: "芋", reading: "ウ" },
                { kanji: "迂", reading: "ウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "永": {
        defaultReading: "エイ",
        derivedKanji: {
            regular: [
                { kanji: "永", reading: "エイ" },
                { kanji: "泳", reading: "エイ" },
                { kanji: "詠", reading: "エイ" },
                { kanji: "咏", reading: "エイ" }
            ],
            modified: [],
            exception: [
                { kanji: "昶", reading: "チョウ" }

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "坐": {
        defaultReading: "ザ",
        derivedKanji: {
            regular: [
                { kanji: "坐", reading: "ザ" },
                { kanji: "座", reading: "ザ" },
                { kanji: "挫", reading: "ザ" },
                { kanji: "蓙", reading: "ザ" },
            ],
            modified: [
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "土（ト）",
            similarTo: null
        }
    },

    "央": {
        defaultReading: "エイ",
        derivedKanji: {
            regular: [
                { kanji: "英", reading: "エイ" },
                { kanji: "映", reading: "エイ" },
                { kanji: "瑛", reading: "エイ" }
            ],
            modified: [
                { kanji: "鴦", reading: "オウ" },
                { kanji: "殃", reading: "オウ" },
                { kanji: "鞅", reading: "オウ" },
                { kanji: "怏", reading: "オウ" },
                { kanji: "秧", reading: "オウ" },
                { kanji: "央", reading: "オウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "袁": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                { kanji: "園", reading: "エン" },
                { kanji: "遠", reading: "エン" },
                { kanji: "猿", reading: "エン" },
                { kanji: "轅", reading: "エン" },
                { kanji: "薗", reading: "エン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "袞（コン）"
        }
    },
    "康": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "康", reading: "コウ" },
                { kanji: "糠", reading: "コウ" },
                { kanji: "慷", reading: "コウ" },
                { kanji: "鱇", reading: "コウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "意": {
        defaultReading: "オク",
        derivedKanji: {
            regular: [
                { kanji: "億", reading: "オク" },
                { kanji: "憶", reading: "オク" },
                { kanji: "臆", reading: "オク" }
            ],
            modified: [
                { kanji: "薏", reading: "ヨク" },
                { kanji: "意", reading: "イ" },
                { kanji: "噫", reading: "イ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "句": {
        defaultReading: "ク",
        derivedKanji: {
            regular: [
                { kanji: "句", reading: "ク" },
                { kanji: "駒", reading: "ク" },
                { kanji: "狗", reading: "ク" },
                { kanji: "枸", reading: "ク" },
                { kanji: "佝", reading: "ク" },
                { kanji: "劬", reading: "ク" },
                { kanji: "怐", reading: "ク" },
                { kanji: "煦", reading: "ク" }
            ],
            modified: [
                { kanji: "拘", reading: "コウ" },
                { kanji: "鉤", reading: "コウ" },
                { kanji: "苟", reading: "コウ" },
                { kanji: "局", reading: "キョク" },
                { kanji: "跼", reading: "キョク" },
                { kanji: "齣", reading: "シャク" },
                { kanji: "蒟", reading: "コン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "敬（ケイ）",
            containsRadical: "口（コウ）",
            similarTo: "旬（ジュン）"
        }
    },
    "果": {
        defaultReading: "カ",
        derivedKanji: {
            regular: [
                { kanji: "果", reading: "カ" },
                { kanji: "課", reading: "カ" },
                { kanji: "菓", reading: "カ" },
                { kanji: "踝", reading: "カ" },
                { kanji: "夥", reading: "カ" },
                { kanji: "顆", reading: "カ" }
            ],
            modified: [
                { kanji: "裸", reading: "ラ" }
            ],
            exception: [
                { kanji: "巣", reading: "スウ" }
            ],
            doublereading: [
                { kanji: "裹", reading: "ホウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "家": {
        defaultReading: "カ",
        derivedKanji: {
            regular: [
                { kanji: "嫁", reading: "カ" },
                { kanji: "稼", reading: "カ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "家", reading: "ヤ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "骨": {
        defaultReading: "コツ",
        derivedKanji: {
            regular: [
                { kanji: "骨", reading: "コツ" },
                { kanji: "榾", reading: "コツ" },
                { kanji: "鶻", reading: "コツ" }
            ],
            modified: [
                { kanji: "滑", reading: "カツ" },
                { kanji: "猾", reading: "カツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "咼（カ）"
        }
    },
    "咼": {
        defaultReading: "カ",
        derivedKanji: {
            regular: [
                { kanji: "過", reading: "カ" },
                { kanji: "渦", reading: "カ" },
                { kanji: "禍", reading: "カ" },
                { kanji: "窩", reading: "カ" },
                { kanji: "鍋", reading: "カ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "骨（コツ）"
        }
    },
    "介": {
        defaultReading: "カイ",
        derivedKanji: {
            regular: [
                { kanji: "介", reading: "カイ" },
                { kanji: "界", reading: "カイ" },
                { kanji: "堺", reading: "カイ" },
                { kanji: "芥", reading: "カイ" },
                { kanji: "疥", reading: "カイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "会 or 會": {
        defaultReading: "カイ",
        derivedKanji: {
            regular: [
                { kanji: "絵", reading: "カイ" },
                { kanji: "膾", reading: "カイ" },
                { kanji: "鱠", reading: "カイ" },
                { kanji: "檜", reading: "カイ" },
                { kanji: "獪", reading: "カイ" },
                { kanji: "桧", reading: "カイ" }
            ],
            modified: [
                { kanji: "薈", reading: "ワイ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "会", reading: "エ" },
                { kanji: "會", reading: "エ" },
                { kanji: "繪", reading: "エ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "厶（コウ）、云（ウン）",
            similarTo: null
        }
    },
    "母 or 毋": {
        defaultReading: "ボ",
        derivedKanji: {
            regular: [
                { kanji: "母", reading: "ボ" },
                { kanji: "拇", reading: "ボ" }
            ],
            modified: [
                { kanji: "毋", reading: "ブ" },
                { kanji: "侮", reading: "ブ" },
                { kanji: "苺", reading: "バイ" }
            ],
            exception: [
                { kanji: "毒", reading: "ドク" },
                { kanji: "繁", reading: "ハン" },
                { kanji: "纛", reading: "トウ or トク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "毎 or 每（カイ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "毎 or 每": {
        defaultReading: "カイ",
        derivedKanji: {
            regular: [
                { kanji: "海", reading: "カイ" },
                { kanji: "悔", reading: "カイ" },
                { kanji: "晦", reading: "カイ" },
                { kanji: "誨", reading: "カイ" },
            ],
            modified: [
                { kanji: "毎", reading: "マイ" },
                { kanji: "梅", reading: "バイ" },
                { kanji: "每", reading: "マイ" },
            ],
            exception: [
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "母 or 毋（ボ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "疌": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "捷", reading: "ショウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "㒸": {
        defaultReading: "タイ",
        derivedKanji: {
            regular: [
                { kanji: "隊", reading: "タイ" }
            ],
            modified: [
                { kanji: "墜", reading: "ツイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "遂（スイ）",
            containsRadical: "豕（タク）",
            similarTo: null
        }
    },

    "遂": {
        defaultReading: "スイ",
        derivedKanji: {
            regular: [
                { kanji: "遂", reading: "スイ" },
                { kanji: "燧", reading: "スイ" },
                { kanji: "隧", reading: "スイ" },
                { kanji: "邃", reading: "スイ" }
            ],
            modified: [
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "豕（タク）、㒸（タイ）",
            similarTo: null
        }
    },
    "曷": {
        defaultReading: "カツ",
        derivedKanji: {
            regular: [
                { kanji: "喝", reading: "カツ" },
                { kanji: "渇", reading: "カツ" },
                { kanji: "褐", reading: "カツ" },
                { kanji: "葛", reading: "カツ" },
                { kanji: "蝎", reading: "カツ" },
                { kanji: "蠍", reading: "カツ" },
                { kanji: "羯", reading: "カツ" }
            ],
            modified: [
                { kanji: "歇", reading: "ケツ" },
                { kanji: "偈", reading: "ケツ" },
                { kanji: "掲", reading: "ケイ" }
            ],
            exception: [
                { kanji: "臈", reading: "ロウ" },
                { kanji: "靄", reading: "アイ" },
                { kanji: "藹", reading: "アイ" },
                { kanji: "謁", reading: "エツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "間": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "間", reading: "カン" },
                { kanji: "簡", reading: "カン" },
                { kanji: "澗", reading: "カン" },
                { kanji: "癇", reading: "カン" },
                { kanji: "嫺", reading: "カン" }
            ],
            modified: [
                { kanji: "燗", reading: "ラン" }
            ],
            exception: [],
            doublereading: [
                { kanji: "繝", reading: "ケン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "雚": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "観", reading: "カン" },
                { kanji: "歓", reading: "カン" },
                { kanji: "勧", reading: "カン" },
                { kanji: "灌", reading: "カン" },
                { kanji: "懽", reading: "カン" },
                { kanji: "讙", reading: "カン" },
                { kanji: "潅", reading: "カン" },
                { kanji: "歡", reading: "カン" },
                { kanji: "觀", reading: "カン" },
                { kanji: "鑵", reading: "カン" },
                { kanji: "驩", reading: "カン" },
                { kanji: "鸛", reading: "カン" }
            ],
            modified: [
                { kanji: "権", reading: "ケン" },
                { kanji: "權", reading: "ケン or ゴン" }
            ],
            exception: [],
            doublereading: [
                { kanji: "勸", reading: "ケン" },
                { kanji: "顴", reading: "ケン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "几": {
        defaultReading: "キ",
        derivedKanji: {
            regular: [
                { kanji: "几", reading: "キ" },
                { kanji: "机", reading: "キ" },
                { kanji: "肌", reading: "キ" },
                { kanji: "飢", reading: "キ" },
                { kanji: "毀", reading: "キ" },
                { kanji: "譭", reading: "キ" },
                { kanji: "燬", reading: "キ" }
            ],
            modified: [
                { kanji: "拠", reading: "キョ or コ" }
            ],
            exception: [
                { kanji: "処", reading: "ショ" },
                { kanji: "冗", reading: "ジョウ" },
                { kanji: "鳳", reading: "ホウ or フウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "凡（ハン）、几(top)帀(inside)（ハイ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "千": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                { kanji: "千", reading: "セン" },
                { kanji: "仟", reading: "セン" },
                { kanji: "阡", reading: "セン" }
            ],
            modified: [],
            exception: [
                { kanji: "粁", reading: "キロ" },
                { kanji: "瓩", reading: "キロ" },
                { kanji: "竏", reading: "キロ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "奇": {
        defaultReading: "キ",
        derivedKanji: {
            regular: [
                { kanji: "奇", reading: "キ" },
                { kanji: "寄", reading: "キ" },
                { kanji: "崎", reading: "キ" },
                { kanji: "騎", reading: "キ" },
                { kanji: "綺", reading: "キ" },
                { kanji: "畸", reading: "キ" },
                { kanji: "埼", reading: "キ" },
                { kanji: "剞", reading: "キ" },
                { kanji: "掎", reading: "キ" },
                { kanji: "碕", reading: "キ" }
            ],
            modified: [
                { kanji: "椅", reading: "イ" },
                { kanji: "猗", reading: "イ or ア" }
            ],
            exception: [],
            doublereading: [
                { kanji: "倚", reading: "イ" },
                { kanji: "欹", reading: "イ" },
                { kanji: "羇", reading: "ハ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）、口（コウ）、可（カ）",
            similarTo: null
        }
    },
    "求": {
        defaultReading: "キュウ",
        derivedKanji: {
            regular: [
                { kanji: "求", reading: "キュウ" },
                { kanji: "救", reading: "キュウ" },
                { kanji: "球", reading: "キュウ" },
                { kanji: "毬", reading: "キュウ" },
                { kanji: "逑", reading: "キュウ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "裘", reading: "グ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "巨": {
        defaultReading: "キョ",
        derivedKanji: {
            regular: [
                { kanji: "巨", reading: "キョ" },
                { kanji: "拒", reading: "キョ" },
                { kanji: "距", reading: "キョ" },
                { kanji: "炬", reading: "キョ" },
                { kanji: "渠", reading: "キョ" },
            ],
            modified: [],
            exception: [
                { kanji: "矩", reading: "ク" },
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "臣（ジン）"
        }
    },
    "魚": {
        defaultReading: "ギョ",
        derivedKanji: {
            regular: [
                { kanji: "魚", reading: "ギョ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "漁", reading: "リョウ" }
            ]
        },
        notes: {
            isContainedIn: "稣（ソ）、魯（ロ）、鮮（セン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "兄": {
        defaultReading: "キョウ",
        derivedKanji: {
            regular: [
                { kanji: "兄", reading: "キョウ" },
                { kanji: "況", reading: "キョウ" },
                { kanji: "兢", reading: "キョウ" }
            ],
            modified: [
                { kanji: "克", reading: "コク" },
                { kanji: "剋", reading: "コク" },
                { kanji: "尅", reading: "コク" }
            ],
            exception: [
                { kanji: "呪", reading: "ジュ" },
                { kanji: "祝", reading: "シュク" }
            ],
            doublereading: [
                { kanji: "競", reading: "ケイ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: "尚（ショウ）"
        }
    },
    "寒 without⺀": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                {
                    kanji: "寒",
                    reading: "カン"
                }
            ],
            modified: [
                {
                    kanji: "蹇",
                    reading: "ケン"
                },
                {
                    kanji: "騫",
                    reading: "ケン"
                }
            ],
            exception: [
                {
                    kanji: "塞",
                    reading: "ソク"
                },
                {
                    kanji: "寨",
                    reading: "サイ"
                },
                {
                    kanji: "賽",
                    reading: "サイ"
                }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "共（キョウ）",
            similarTo: null
        }
    },
    "巽": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                { kanji: "饌", reading: "セン" },
                { kanji: "選", reading: "セン" },
                { kanji: "撰", reading: "セン" }
            ],
            modified: [
                { kanji: "巽", reading: "ソン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "己（キ）、共（キョウ）",
            similarTo: null
        }
    },

    "共": {
        defaultReading: "キョウ",
        derivedKanji: {
            regular: [
                { kanji: "共", reading: "キョウ" },
                { kanji: "供", reading: "キョウ" },
                { kanji: "恭", reading: "キョウ" }
            ],
            modified: [
                { kanji: "港", reading: "コウ" },
                { kanji: "洪", reading: "コウ" },
                { kanji: "哄", reading: "コウ" },
                { kanji: "鬨", reading: "コウ" },
                { kanji: "巷", reading: "コウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "寒 without⺀（カン）、展（テン）、巽（セン）、異（イ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "展": {
        defaultReading: "テン",
        derivedKanji: {
            regular: [
                { kanji: "展", reading: "テン" },
                { kanji: "碾", reading: "テン" },
                { kanji: "輾", reading: "テン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "共（キョウ）",
            similarTo: null
        }
    },
    "稣": {
        defaultReading: "ソ",
        derivedKanji: {
            regular: [
                { kanji: "稣", reading: "ソ" },
                { kanji: "蘇", reading: "ソ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "禾（カ）、魚（ギョ）",
            similarTo: null
        }
    },

    "禾": {
        defaultReading: "カ",
        derivedKanji: {
            regular: [
                { kanji: "禾", reading: "カ" },
                { kanji: "科", reading: "カ" },
                { kanji: "蝌", reading: "カ" }
            ],
            modified: [
                { kanji: "和", reading: "ワ" },
                { kanji: "龢", reading: "ワ" }
            ],
            exception: [
                { kanji: "酥", reading: "ソ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "季（キ）、囷（キン）、稣（ソ）、香（コウ）、利（リ）、秀（シュウ）、委（イ）、秋（シュウ）、禾(left)丿(center)勹(right)（レイ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "禾(left)丿(center)勹(right)": {
        defaultReading: "レイ",
        derivedKanji: {
            regular: [
                { kanji: "黎", reading: "レイ" },
                { kanji: "藜", reading: "レイ" }
            ],
            modified: [
                { kanji: "犂", reading: "リ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "禾（カ）",
            similarTo: null
        }
    },

    "囷": {
        defaultReading: "キン",
        derivedKanji: {
            regular: [
                { kanji: "囷", reading: "キン" },
                { kanji: "菌", reading: "キン" },
                { kanji: "箘", reading: "キン" },
                { kanji: "麕", reading: "キン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "禾（カ）",
            similarTo: "因（イン）"
        }
    },
    "二": {
        defaultReading: "ニ",
        derivedKanji: {
            regular: [
                { kanji: "二", reading: "ニ" },
                { kanji: "弐", reading: "ニ" }
            ],
            modified: [
                { kanji: "膩", reading: "ジ" },
                { kanji: "佞", reading: "ネイ" }
            ],
            exception: [
                { kanji: "仁", reading: "ジン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "三（サン）",
            containsRadical: null,
            similarTo: null
        }
    },


    "三": {
        defaultReading: "サン",
        derivedKanji: {
            regular: [
                { kanji: "三", reading: "サン" },
                { kanji: "杉", reading: "サン" },
                { kanji: "衫", reading: "サン" },
                { kanji: "参", reading: "サン" },
                { kanji: "惨", reading: "サン" },
                { kanji: "驂", reading: "サン" }
            ],
            modified: [
            { kanji: "滲", reading: "シン" },
            { kanji: "鬚", reading: "シュ" },
            { kanji: "須", reading: "ス or シュ" },
            { kanji: "鯵", reading: "ソウ" }

],
            exception: [
                { kanji: "尨", reading: "ボウ" },
                { kanji: "厖", reading: "ボウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "㐱（シン）、彦（ガン）、㣎（ボク）",
            containsRadical: "二（ニ）",
            similarTo: null
        }
    },
    "心": {
        defaultReading: "シン",
        derivedKanji: {
            regular: [
                { kanji: "沁", reading: "シン" },
                { kanji: "芯", reading: "シン" },
                { kanji: "心", reading: "シン" },
            ],
            modified: [],
            exception: [
                { kanji: "蕊", reading: "ズイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "舌(top left)心(bottom)（ケイ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "彦": {
        defaultReading: "ガン",
        derivedKanji: {
            regular: [
                { kanji: "偐", reading: "ガン" }
            ],
            modified: [
                { kanji: "諺", reading: "ゲン" }
            ],
            exception: [
                { kanji: "薩", reading: "サツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "三（サン）",
            similarTo: null
        }
    },
    "霍": {
        defaultReading: "カク",
        derivedKanji: {
            regular: [
                { kanji: "霍", reading: "カク" },
                { kanji: "癨", reading: "カク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "雨（ロウ）、隹（スイ）",
            similarTo: null
        }
    },
    "爾": {
        defaultReading: "ジ",
        derivedKanji: {
            regular: [
                { kanji: "爾", reading: "ジ" },
                { kanji: "儞", reading: "ジ" },
                { kanji: "璽", reading: "ジ" },
                { kanji: "薾", reading: "ジ" },
                { kanji: "邇", reading: "ジ" }
            ],
            modified: [
                { kanji: "瀰", reading: "ビ" }
            ],
            exception: [
                { kanji: "禰", reading: "デイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "雨（ロウ）"
        }
    },


    "雨": {
        defaultReading: "ロウ",
        derivedKanji: {
            regular: [
                { kanji: "屚", reading: "ロウ" },
                { kanji: "漏", reading: "ロウ" }
            ],
            modified: [
                { kanji: "雨", reading: "ウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "雨(up)一(bottom) or 霝（レイ）、霍（カク）、需（ジュ）、雷（ライ）",
            containsRadical: null,
            similarTo: "爾（ジ）"
        }
    },
    "莽": {
        defaultReading: "モウ",
        derivedKanji: {
            regular: [
                { kanji: "莽", reading: "モウ" },
                { kanji: "蟒", reading: "モウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "舂": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "舂", reading: "ショウ" },
                { kanji: "摏", reading: "ショウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "夹 or 夾": {
        defaultReading: "キョウ",
        derivedKanji: {
            regular: [
                { kanji: "夹", reading: "キョウ" },
                { kanji: "峡", reading: "キョウ" },
                { kanji: "狭", reading: "キョウ" },
                { kanji: "挟", reading: "キョウ" },
                { kanji: "頬", reading: "キョウ" },
                { kanji: "侠", reading: "キョウ" },
                { kanji: "莢", reading: "キョウ" },
                { kanji: "篋", reading: "キョウ" },
                { kanji: "鋏", reading: "キョウ" }
            ],
            modified: [
                { kanji: "浹", reading: "ショウ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "夾", reading: "コウ" },
                { kanji: "陜", reading: "コウ" },
                { kanji: "峽", reading: "コウ" },
                { kanji: "挾", reading: "ショウ" },
                { kanji: "狹", reading: "コウ" },
                { kanji: "筴", reading: "サク" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）",
            similarTo: null
        }
    },
    "禺": {
        defaultReading: "グウ",
        derivedKanji: {
            regular: [
                { kanji: "禺", reading: "グウ" },
                { kanji: "偶", reading: "グウ" },
                { kanji: "遇", reading: "グウ" },
                { kanji: "隅", reading: "グウ" },
                { kanji: "寓", reading: "グウ" },
                { kanji: "藕", reading: "グウ" }
            ],
            modified: [
                { kanji: "愚", reading: "グ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "屈": {
        defaultReading: "クツ",
        derivedKanji: {
            regular: [
                { kanji: "屈", reading: "クツ" },
                { kanji: "掘", reading: "クツ" },
                { kanji: "堀", reading: "クツ" },
                { kanji: "窟", reading: "クツ" },
                { kanji: "倔", reading: "クツ" },
                { kanji: "崛", reading: "クツ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "乂": {
        defaultReading: "ガイ",
        derivedKanji: {
            regular: [
                { kanji: "乂", reading: "ガイ" },
                { kanji: "刈", reading: "ガイ" },
                { kanji: "苅", reading: "ガイ" },
                { kanji: "艾", reading: "ガイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "开": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "开", reading: "ケイ" },
                { kanji: "形", reading: "ケイ" },
                { kanji: "刑", reading: "ケイ" },
                { kanji: "笄", reading: "ケイ" },
                { kanji: "荊", reading: "ケイ" },
                { kanji: "型", reading: "ケイ" },

            ],
            modified: [
                { kanji: "開", reading: "カイ" },
                { kanji: "妍", reading: "ケン" },
                { kanji: "研", reading: "ケン" },
                { kanji: "栞", reading: "カン" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "兼": {
        defaultReading: "ケン",
        derivedKanji: {
            regular: [
                { kanji: "兼", reading: "ケン" },
                { kanji: "謙", reading: "ケン" },
                { kanji: "蒹", reading: "ケン" },
                { kanji: "歉", reading: "ケン" },
                { kanji: "嫌", reading: "ケン" }
            ],
            modified: [
                { kanji: "鎌", reading: "レン" },
                { kanji: "廉", reading: "レン" },
                { kanji: "蠊", reading: "レン" },
                { kanji: "簾", reading: "レン" },
                { kanji: "賺", reading: "タン" },
                { kanji: "濂", reading: "レン" }
            ],
            exception: [],
            doublereading: [
                { kanji: "嫌", reading: "ゲン" },
                { kanji: "慊", reading: "キョウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "秉（ヘイ）"
        }
    },

    "秉": {
        defaultReading: "ヘイ",
        derivedKanji: {
            regular: [
                { kanji: "秉", reading: "ヘイ" },
                { kanji: "棅", reading: "ヘイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "兼（ケン）"
        }
    },
    "卸": {
        defaultReading: "ギョ",
        derivedKanji: {
            regular: [
                { kanji: "御", reading: "ギョ" },
                { kanji: "禦", reading: "ギョ" }
            ],
            modified: [],
            exception: [
                { kanji: "卸", reading: "シャ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "鹿": {
        defaultReading: "ロク",
        derivedKanji: {
            regular: [
                { kanji: "鹿", reading: "ロク" },
                { kanji: "麓", reading: "ロク" },
                { kanji: "轆", reading: "ロク" },
                { kanji: "漉", reading: "ロク" }
            ],
            modified: [],
            exception: [
                { kanji: "塵", reading: "ジン" },
                { kanji: "麁", reading: "ソ" },
                { kanji: "麤", reading: "ソ" },
                { kanji: "麈", reading: "シュ or ス" },
                { kanji: "鏖", reading: "オウ" }


            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "麗": {
        defaultReading: "レイ",
        derivedKanji: {
            regular: [
                { kanji: "麗", reading: "レイ" },
                { kanji: "儷", reading: "レイ" },
            ],
            modified: [],
            exception: [
              { kanji: "灑", reading: "シャ or サイ" },
],
            doublereading: [
            { kanji: "驪", reading: "リ" }
]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "比（ヒ）",
            similarTo: null
        }
    },


    "五": {
        defaultReading: "ゴ",
        derivedKanji: {
            regular: [
                { kanji: "五", reading: "ゴ" },
                { kanji: "語", reading: "ゴ" },
                { kanji: "悟", reading: "ゴ" },
                { kanji: "吾", reading: "ゴ" },
                { kanji: "伍", reading: "ゴ" },
                { kanji: "寤", reading: "ゴ" },
                { kanji: "圄", reading: "ゴ" },
                { kanji: "齬", reading: "ゴ" },
                { kanji: "梧", reading: "ゴ" },
                { kanji: "鼯", reading: "ゴ" },
            ],
            modified: [
                { kanji: "衙", reading: "ガ" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "呉 or 吴": {
        defaultReading: "ゴ",
        derivedKanji: {
            regular: [
                { kanji: "呉", reading: "ゴ" },
                { kanji: "誤", reading: "ゴ" },
                { kanji: "娯", reading: "ゴ" },
                { kanji: "蜈", reading: "ゴ" },
                { kanji: "茣", reading: "ゴ" }

            ],
            modified: [
                { kanji: "虞", reading: "グ" },
                { kanji: "麌", reading: "グ" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "丂": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "丂", reading: "コウ" },
                { kanji: "考", reading: "コウ" },
                { kanji: "巧", reading: "コウ" },
                { kanji: "攷", reading: "コウ" },
                { kanji: "栲", reading: "コウ" },
                { kanji: "烤", reading: "コウ" }
            ],
            modified: [
                { kanji: "号", reading: "ゴウ" },
                { kanji: "拷", reading: "ゴウ" },
                { kanji: "號", reading: "ゴウ" },
                { kanji: "饕", reading: "トウ" }
            ],
            exception: [
                { kanji: "朽", reading: "キュウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "夸（コ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "虒": {
        defaultReading: "チ",
        derivedKanji: {
            regular: [
                { kanji: "褫", reading: "チ" },
                { kanji: "篪", reading: "チ" }
            ],
            modified: [
                { kanji: "虒", reading: "シ" },
                { kanji: "逓", reading: "テイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "岡": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "岡", reading: "コウ" },
                { kanji: "鋼", reading: "コウ" },
                { kanji: "綱", reading: "コウ" },
                { kanji: "崗", reading: "コウ" }
            ],
            modified: [
                { kanji: "剛", reading: "ゴウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "罔（モウ）"
        }
    },
    "亢": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "亢", reading: "コウ" },
                { kanji: "航", reading: "コウ" },
                { kanji: "坑", reading: "コウ" },
                { kanji: "抗", reading: "コウ" },
                { kanji: "伉", reading: "コウ" },
                { kanji: "杭", reading: "コウ" }

            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "斉 or 齊": {
        defaultReading: "サイ",
        derivedKanji: {
            regular: [
                { kanji: "済", reading: "サイ" },
                { kanji: "斎", reading: "サイ" },
                { kanji: "臍", reading: "サイ" },
                { kanji: "齋", reading: "サイ" }
            ],
            modified: [
                { kanji: "剤", reading: "ザイ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "斉", reading: "セイ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "采": {
        defaultReading: "サイ",
        derivedKanji: {
            regular: [
                { kanji: "采", reading: "サイ" },
                { kanji: "菜", reading: "サイ" },
                { kanji: "採", reading: "サイ" },
                { kanji: "彩", reading: "サイ" },
                { kanji: "綵", reading: "サイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "釆（ハン）"
        }
    },
    "才": {
        defaultReading: "ザイ",
        derivedKanji: {
            regular: [
                { kanji: "材", reading: "ザイ" },
                { kanji: "在", reading: "ザイ" }
            ],
            modified: [
                { kanji: "才", reading: "サイ" },
                { kanji: "豺", reading: "サイ" }
            ],
            exception: [
                { kanji: "閉", reading: "ヘイ" }
            ],
            doublereading: [
                { kanji: "財", reading: "サイ" }
            ]
        },
        notes: {
            isContainedIn: "存（ソン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "存": {
        defaultReading: "ソン",
        derivedKanji: {
            regular: [
                { kanji: "存", reading: "ソン" },
                { kanji: "拵", reading: "ソン" }
            ],
            modified: [
                { kanji: "荐", reading: "セン" }
            ],
            exception: [],
            doublereading: [
                { kanji: "栫", reading: "セン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "才（ザイ）",
            similarTo: null
        }
    },
    "支": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "支", reading: "シ" },
                { kanji: "枝", reading: "シ" },
                { kanji: "肢", reading: "シ" }
            ],
            modified: [
                { kanji: "技", reading: "ギ" },
                { kanji: "伎", reading: "キ" },
                { kanji: "岐", reading: "キ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "止": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "止", reading: "シ" },
                { kanji: "歯", reading: "シ" },
                { kanji: "祉", reading: "シ" },
                { kanji: "紫", reading: "シ" },
                { kanji: "此", reading: "シ" },
                { kanji: "雌", reading: "シ" },
                { kanji: "觜", reading: "シ" },
                { kanji: "嘴", reading: "シ" },
                { kanji: "眦", reading: "シ" },
                { kanji: "髭", reading: "シ" },
                { kanji: "貲", reading: "シ" },
                { kanji: "疵", reading: "シ" },
                { kanji: "茈", reading: "シ" },
                { kanji: "址", reading: "シ" },
                { kanji: "趾", reading: "シ" },
                { kanji: "徙", reading: "シ" }
            ],
            modified: [
                { kanji: "企", reading: "キ" },
                { kanji: "些", reading: "サ" },
                { kanji: "砦", reading: "サイ" },
                { kanji: "柴", reading: "サイ" }
            ],
            exception: [
                { kanji: "渋", reading: "ジュウ" },
                { kanji: "肯", reading: "コウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "市": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "市", reading: "シ" },
                { kanji: "姉", reading: "シ" },
                { kanji: "師", reading: "シ" },
                { kanji: "獅", reading: "シ" },
                { kanji: "篩", reading: "シ" },
                { kanji: "鰤", reading: "シ" },
                { kanji: "朿", reading: "シ" },
                { kanji: "刺", reading: "シ" }
            ],
            modified: [
                { kanji: "帥", reading: "スイ" },
            ],
            exception: [
                { kanji: "肺", reading: "ハイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "几(top)帀(inside)（ハイ）",
            containsRadical: null,
            similarTo: "布（フ）"
        }
    },
    "几(top)帀(inside)": {
        defaultReading: "ハイ",
        derivedKanji: {
            regular: [
                { kanji: "佩", reading: "ハイ" },
                { kanji: "珮", reading: "ハイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "几（キ）、市（シ）",
            similarTo: null
        }
    },

    "旨": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "旨", reading: "シ" },
                { kanji: "指", reading: "シ" },
                { kanji: "脂", reading: "シ" },
                { kanji: "鮨", reading: "シ" }
            ],
            modified: [],
            exception: [
                { kanji: "詣", reading: "ケイ" },
                { kanji: "稽", reading: "ケイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "臽": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                {
                    kanji: "陥",
                    reading: "カン"
                }
            ],
            modified: [
                {
                    kanji: "餡",
                    reading: "アン"
                }
            ],
            exception: [
                {
                    kanji: "焰",
                    reading: "エン"
                },
                {
                    kanji: "閻",
                    reading: "エン"
                },
                {
                    kanji: "諂",
                    reading: "テン"
                },
                {
                    kanji: "焔",
                    reading: "エン"
                }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "玆": {
        defaultReading: "ジ",
        derivedKanji: {
            regular: [
                { kanji: "玆", reading: "ジ" },
                { kanji: "磁", reading: "ジ" },
                { kanji: "滋", reading: "ジ" },
                { kanji: "慈", reading: "ジ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "玄（ゲン）",
            containsRadical: null,
            similarTo: "畜（チク）"
        }
    },
    "埶": {
        defaultReading: "セツ",
        derivedKanji: {
            regular: [
                {
                    kanji: "褻",
                    reading: "セツ"
                }
            ],
            modified: [
                {
                    kanji: "勢",
                    reading: "セイ"
                },
                {
                    kanji: "熱",
                    reading: "ネツ"
                }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "取": {
        defaultReading: "シュ",
        derivedKanji: {
            regular: [
                { kanji: "取", reading: "シュ" },
                { kanji: "趣", reading: "シュ" },
                { kanji: "娶", reading: "シュ" },
                { kanji: "諏", reading: "シュ" }
            ],
            modified: [
                { kanji: "陬", reading: "スウ" }

            ],
            exception: [
                { kanji: "叢", reading: "ソウ" }

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "受": {
        defaultReading: "ジュ",
        derivedKanji: {
            regular: [
                { kanji: "受", reading: "ジュ" },
                { kanji: "授", reading: "ジュ" },
                { kanji: "綬", reading: "ジュ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "充": {
        defaultReading: "ジュウ",
        derivedKanji: {
            regular: [
                { kanji: "充", reading: "ジュウ" },
                { kanji: "銃", reading: "ジュウ" }
            ],
            modified: [],
            exception: [
                { kanji: "統", reading: "トウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "厶（コウ）",
            similarTo: "㐬（リュウ）"
        }
    },
    "朮": {
        defaultReading: "ジュツ",
        derivedKanji: {
            regular: [
                { kanji: "述", reading: "ジュツ" },
                { kanji: "術", reading: "ジュツ" },
                { kanji: "朮", reading: "ジュツ" },
                { kanji: "秫", reading: "ジュツ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "小(top)貝(bottom)": {
        defaultReading: "サ",
        derivedKanji: {
            regular: [
                { kanji: "鎖", reading: "サ" },
                { kanji: "瑣", reading: "サ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "小（ショウ）、貝（バイ）",
            similarTo: null
        }
    },

    "小": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "小", reading: "ショウ" },
                { kanji: "少", reading: "ショウ" },
                { kanji: "省", reading: "ショウ" },
                { kanji: "抄", reading: "ショウ" },
                { kanji: "渉", reading: "ショウ" },
                { kanji: "椒", reading: "ショウ" },
                { kanji: "鈔", reading: "ショウ" }
            ],
            modified: [
                { kanji: "歩", reading: "ホ" },
                { kanji: "妙", reading: "ミョウ" },
                { kanji: "眇", reading: "ビョウ or ミョウ" },
                { kanji: "紗", reading: "サ or シャ" },
                { kanji: "娑", reading: "サ or シャ" },
                { kanji: "莎", reading: "サ or シャ" },
                { kanji: "裟", reading: "サ or シャ" },
                { kanji: "緲", reading: "ビョウ or ミョウ" },
                { kanji: "鯊", reading: "サ or シャ" },
                { kanji: "雀", reading: "ジャク or ジャン or サク or シャク" }
            ],
            exception: [
                { kanji: "砂", reading: "サ" },
                { kanji: "沙", reading: "サ" },
                { kanji: "秒", reading: "ビョウ" },
                { kanji: "陟", reading: "チョク" },
                { kanji: "騭", reading: "チョク" },
                { kanji: "捗", reading: "チョク" },
                { kanji: "隙", reading: "ゲキ or キャク or ケキ" },
                { kanji: "蘋", reading: "ヒン" },
                { kanji: "渺", reading: "ビョウ" },
                { kanji: "隲", reading: "チョク or シツ" }
            ],
            doublereading: [
                { kanji: "杪", reading: "ビョウ" },
                { kanji: "炒", reading: "ソウ" }
            ]
        },
        notes: {
            isContainedIn: "小(top)貝(bottom)（サ）、㣎（ボク）、頻（ヒン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "肖": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [

                { kanji: "肖", reading: "ショウ" },
                { kanji: "蛸", reading: "ショウ" },
                { kanji: "消", reading: "ショウ" },
                { kanji: "銷", reading: "ショウ" },
                { kanji: "宵", reading: "ショウ" },
                { kanji: "哨", reading: "ショウ" },
                { kanji: "梢", reading: "ショウ" },
                { kanji: "悄", reading: "ショウ" },
                { kanji: "逍", reading: "ショウ" },
                { kanji: "鞘", reading: "ショウ" },
                { kanji: "硝", reading: "ショウ" },
                { kanji: "稍", reading: "ショウ" },
                { kanji: "霄", reading: "ショウ" }


            ],
            modified: [
                { kanji: "筲", reading: "ソウ" },
                { kanji: "趙", reading: "チョウ" },
            ],
            exception: [
                { kanji: "削", reading: "サク" },
                { kanji: "屑", reading: "セツ" },
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "章": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "章", reading: "ショウ" },
                { kanji: "障", reading: "ショウ" },
                { kanji: "彰", reading: "ショウ" },
                { kanji: "瘴", reading: "ショウ" },
                { kanji: "璋", reading: "ショウ" },
                { kanji: "樟", reading: "ショウ" },
                { kanji: "嶂", reading: "ショウ" },
                { kanji: "鱆", reading: "ショウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "立（リツ）、早（ソウ）",
            similarTo: null
        }
    },
    "達": {
        defaultReading: "タツ",
        derivedKanji: {
            regular: [
                { kanji: "撻", reading: "タツ" },
                { kanji: "燵", reading: "タツ" }
            ],
            modified: [
                { kanji: "韃", reading: "ダツ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "達", reading: "タチ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },

    "申": {
        defaultReading: "シン",
        derivedKanji: {
            regular: [
                { kanji: "申", reading: "シン" },
                { kanji: "伸", reading: "シン" },
                { kanji: "紳", reading: "シン" },
                { kanji: "呻", reading: "シン" }


            ],
            modified: [],
            exception: [
                { kanji: "電", reading: "デン" },
                { kanji: "坤", reading: "デン" }
            ],
            doublereading: [
                { kanji: "神", reading: "ジン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "甲（コウ）",
            similarTo: "竜 or 立(top)月(bottom)（リュウ）"
        }
    },
    "㐱": {
        defaultReading: "シン",
        derivedKanji: {
            regular: [
                {
                    kanji: "疹",
                    reading: "シン"
                },
                {
                    kanji: "診",
                    reading: "シン"
                },
                {
                    kanji: "軫",
                    reading: "シン"
                },
                {
                    kanji: "畛",
                    reading: "シン"
                }
            ],
            modified: [
                {
                    kanji: "珍",
                    reading: "チン"
                },
                {
                    kanji: "趁",
                    reading: "チン"
                }
            ],
            exception: [
                {
                    kanji: "餮",
                    reading: "テツ"
                },
                {
                    kanji: "殄",
                    reading: "テン"
                }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "三（サン）",
            similarTo: null
        }
    },
    "垂": {
        defaultReading: "スイ",
        derivedKanji: {
            regular: [
                { kanji: "垂", reading: "スイ" },
                { kanji: "睡", reading: "スイ" },
                { kanji: "錘", reading: "スイ" }
            ],
            modified: [],
            exception: [
                { kanji: "郵", reading: "ユウ" },
                { kanji: "唾", reading: "ダ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "成": {
        defaultReading: "セイ",
        derivedKanji: {
            regular: [
                { kanji: "成", reading: "セイ" },
                { kanji: "誠", reading: "セイ" },
                { kanji: "晟", reading: "セイ" },
                { kanji: "筬", reading: "セイ" },
            ],
            modified: [],
            exception: [
                { kanji: "城", reading: "ジョウ" }
            ],
            doublereading: [
                { kanji: "盛", reading: "ジョウ" },
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "責": {
        defaultReading: "セキ",
        derivedKanji: {
            regular: [
                { kanji: "責", reading: "セキ" },
                { kanji: "積", reading: "セキ" },
                { kanji: "績", reading: "セキ" }
            ],
            modified: [
                { kanji: "債", reading: "サイ" },
                { kanji: "漬", reading: "シ" }
            ],
            exception: [
                { kanji: "癪", reading: "シャク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "芻": {
        defaultReading: "スウ",
        derivedKanji: {
            regular: [
                { kanji: "芻", reading: "スウ" },
                { kanji: "蒭", reading: "スウ" },
                { kanji: "雛", reading: "スウ" },
                { kanji: "趨", reading: "スウ" },
                { kanji: "鄒", reading: "スウ" }
            ],
            modified: [
                { kanji: "皺", reading: "シュウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "於": {
        defaultReading: "オ",
        derivedKanji: {
            regular: [
                { kanji: "於", reading: "オ" },
                { kanji: "唹", reading: "オ" },
                { kanji: "淤", reading: "オ" }
            ],
            modified: [
                { kanji: "閼", reading: "ア or アツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "方（ホウ）",
            similarTo: null
        }
    },

    "㦮 or 戔": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                { kanji: "㦮", reading: "セン" },
                { kanji: "浅", reading: "セン" },
                { kanji: "銭", reading: "セン" },
                { kanji: "践", reading: "セン" },
                { kanji: "戔", reading: "セン" },
                { kanji: "賤", reading: "セン" },
                { kanji: "餞", reading: "セン" },
                { kanji: "箋", reading: "セン" },
                { kanji: "牋", reading: "セン" },
                { kanji: "綫", reading: "セン" },
                { kanji: "淺", reading: "セン" },
                { kanji: "踐", reading: "セン" },
                { kanji: "錢", reading: "セン" },
                { kanji: "濺", reading: "セン" }
            ],
            modified: [
                { kanji: "桟", reading: "サン" },
                { kanji: "残", reading: "ザン" },
                { kanji: "盞", reading: "サン" },
                { kanji: "殘", reading: "ザン" }
            ],
            exception: [],
            doublereading: [
                { kanji: "棧", reading: "サン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "先": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                { kanji: "先", reading: "セン" },
                { kanji: "洗", reading: "セン" },
                { kanji: "銑", reading: "セン" },
                { kanji: "跣", reading: "セン" },
                { kanji: "筅", reading: "セン" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "相": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "相", reading: "ソウ" },
                { kanji: "想", reading: "ソウ" },
                { kanji: "箱", reading: "ソウ" },
                { kanji: "霜", reading: "ソウ" }
            ],
            modified: [
                { kanji: "湘", reading: "ショウ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "相", reading: "ショウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "早": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "早", reading: "ソウ" },
                { kanji: "草", reading: "ソウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "章（ショウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "忩 or 總": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "窓", reading: "ソウ" },
                { kanji: "総", reading: "ソウ" },
                { kanji: "聡", reading: "ソウ" },
                { kanji: "總", reading: "ソウ" },
                { kanji: "聰", reading: "ソウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "厶（コウ）、公（コウ）",
            similarTo: null
        }
    },
    "丬 or 爿": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "壮", reading: "ソウ" },
                { kanji: "荘", reading: "ソウ" },
                { kanji: "壯", reading: "ソウ" }
            ],
            modified: [
                { kanji: "爿", reading: "ショウ" },
                { kanji: "牀", reading: "ショウ" },
                { kanji: "状", reading: "ジョウ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "装", reading: "ショウ" },
                { kanji: "裝", reading: "ショウ" },
                { kanji: "妝", reading: "ショウ" },
                { kanji: "奘", reading: "ジョウ" },
                { kanji: "弉", reading: "ジョウ" },
                { kanji: "莊", reading: "ショウ or チャン" }
            ]
        },
        notes: {
            isContainedIn: "将 or 將（ショウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "秦": {
        defaultReading: "シン",
        derivedKanji: {
            regular: [
                {
                    kanji: "秦",
                    reading: "シン"
                },
                {
                    kanji: "榛",
                    reading: "シン"
                },
                {
                    kanji: "蓁",
                    reading: "シン"
                },
                {
                    kanji: "臻",
                    reading: "シン"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "舂": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                {
                    kanji: "舂",
                    reading: "ショウ"
                },
                {
                    kanji: "摏",
                    reading: "ショウ"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "則": {
        defaultReading: "ソク",
        derivedKanji: {
            regular: [
                { kanji: "則", reading: "ソク" },
                { kanji: "側", reading: "ソク" },
                { kanji: "測", reading: "ソク" }
            ],
            modified: [
                { kanji: "厠", reading: "シ、シキ、ショク" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "束": {
        defaultReading: "ソク",
        derivedKanji: {
            regular: [
                { kanji: "束", reading: "ソク" },
                { kanji: "速", reading: "ソク" }
            ],
            modified: [
                { kanji: "疎", reading: "ソ" },
                { kanji: "漱", reading: "ソウ" },
                { kanji: "嗽", reading: "ソウ" },
                { kanji: "棗", reading: "ソウ" },
                { kanji: "勅", reading: "チョク" },
                { kanji: "策", reading: "サク" }
            ],
            exception: [
                { kanji: "竦", reading: "ショウ" },
                { kanji: "悚", reading: "ショウ" },
                { kanji: "嫩", reading: "ドン" },
                { kanji: "辣", reading: "ラツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "頼 or 賴（ライ）、剌（ラツ）",
            containsRadical: null,
            similarTo: "東（トウ）"
        }
    },
    "卜": {
        defaultReading: "ボク",
        derivedKanji: {
            regular: [
                { kanji: "卜", reading: "ボク" },
                { kanji: "朴", reading: "ボク" }
            ],
            modified: [],
            exception: [
                { kanji: "仆", reading: "フ" },
                { kanji: "訃", reading: "フ" },
                { kanji: "赴", reading: "フ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "占（テン）、卓（トウ）、虍（キョ）、虍(top)田(bottom)（ロ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "虍": {
        defaultReading: "キョ",
        derivedKanji: {
            regular: [
                { kanji: "遽", reading: "キョ" },
                { kanji: "醵", reading: "キョ" },
                { kanji: "虚", reading: "キョ" },
                { kanji: "墟", reading: "キョ" },
                { kanji: "嘘", reading: "キョ" },
                { kanji: "歔", reading: "キョ" }
            ],
            modified: [
                { kanji: "虍", reading: "コ" },
                { kanji: "劇", reading: "ゲキ" },
                { kanji: "戯", reading: "ギ" },
                { kanji: "戲", reading: "ギ" },
                { kanji: "虧", reading: "キ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "虍(top)田(bottom)（ロ）",
            containsRadical: "卜（ボク）",
            similarTo: null
        }
    },

    "虍(top)田(bottom)": {
        defaultReading: "ロ",
        derivedKanji: {
            regular: [
                { kanji: "盧", reading: "ロ" },
                { kanji: "爐", reading: "ロ" },
                { kanji: "蘆", reading: "ロ" },
                { kanji: "廬", reading: "ロ" },
                { kanji: "艫", reading: "ロ" },
                { kanji: "轤", reading: "ロ" },
                { kanji: "驢", reading: "ロ" },
                { kanji: "濾", reading: "ロ" },
                { kanji: "櫨", reading: "ロ" }
            ],
            modified: [
                { kanji: "慮", reading: "リョ" },
                { kanji: "虜", reading: "リョ" },
            ],
            exception: [
                { kanji: "膚", reading: "フ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "卜（ボク）、虍（キョ）、田（デン）",
            similarTo: null
        }
    },


    "剌": {
        defaultReading: "ラツ",
        derivedKanji: {
            regular: [
                { kanji: "剌", reading: "ラツ" },
                { kanji: "溂", reading: "ラツ" },
                { kanji: "喇", reading: "ラツ" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "束（ソク）",
            similarTo: "頼 or 賴（ライ）"
        }
    },
    "代": {
        defaultReading: "タイ",
        derivedKanji: {
            regular: [
                { kanji: "貸", reading: "タイ" },
                { kanji: "袋", reading: "タイ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "代", reading: "ダイ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "弋（ヨク）",
            similarTo: null
        }
    },
    "亘": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "恒", reading: "コウ" },
                { kanji: "亙", reading: "コウ" }
            ],
            modified: [
                { kanji: "桓", reading: "カン" }
            ],
            exception: [
                { kanji: "垣", reading: "エン" }
            ],
            doublereading: [
                { kanji: "亘", reading: "セン or カン" },
            ]
        },
        notes: {
            isContainedIn: "宣（セン）",
            containsRadical: "旦（タン）",
            similarTo: "且（ソ）、宜（ギ）"
        }
    },

    "宣": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                {
                    kanji: "宣",
                    reading: "セン"
                },
            ],
            modified: [
                {
                    kanji: "萱",
                    reading: "ケン"
                },
                {
                    kanji: "喧",
                    reading: "ケン"
                },
                {
                    kanji: "諠",
                    reading: "ケン"
                },
                {
                    kanji: "暄",
                    reading: "ケン"
                }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "旦（タン）、亘（コウ）",
            similarTo: "宜（ギ）"
        }
    },
    "旦": {
        defaultReading: "タン",
        derivedKanji: {
            regular: [
                { kanji: "担", reading: "タン" },
                { kanji: "胆", reading: "タン" },
                { kanji: "袒", reading: "タン" },
                { kanji: "但", reading: "タン" },
                { kanji: "坦", reading: "タン" },
                { kanji: "疸", reading: "タン" },
                { kanji: "靼", reading: "タン" },
                { kanji: "亶", reading: "タン" }
            ],
            modified: [
                { kanji: "壇", reading: "ダン" },
                { kanji: "檀", reading: "ダン" }
            ],
            exception: [
                { kanji: "氈", reading: "セン" },
                { kanji: "擅", reading: "セン" },
                { kanji: "羶", reading: "セン" },
                { kanji: "顫", reading: "セン" }
            ],
            doublereading: [
                { kanji: "旦", reading: "ダン" }
            ]
        },
        notes: {
            isContainedIn: "亘（コウ）、宣（セン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "奴": {
        defaultReading: "ド",
        derivedKanji: {
            regular: [
                { kanji: "奴", reading: "ド" },
                { kanji: "努", reading: "ド" },
                { kanji: "怒", reading: "ド" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "柬": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                {
                    kanji: "揀",
                    reading: "カン"
                },
                {
                    kanji: "諫",
                    reading: "カン"
                }
            ],
            modified: [],
            exception: [
                {
                    kanji: "煉",
                    reading: "レン"
                }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "東（トウ）"
        }
    },
    "蒙": {
        defaultReading: "モウ",
        derivedKanji: {
            regular: [
                { kanji: "蒙", reading: "モウ" },
                { kanji: "朦", reading: "モウ" },
                { kanji: "濛", reading: "モウ" },
                { kanji: "曚", reading: "モウ" },
                { kanji: "矇", reading: "モウ" },
                { kanji: "艨", reading: "モウ" },
                { kanji: "檬", reading: "モウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "豕（タク）",
            similarTo: null
        }
    },
    "豕": {
        defaultReading: "タク",
        derivedKanji: {
            regular: [
                { kanji: "啄", reading: "タク" },
                { kanji: "琢", reading: "タク" }
            ],
            modified: [
                { kanji: "逐", reading: "チク" },
                { kanji: "豚", reading: "トン" }
            ],
            exception: [
                { kanji: "豕", reading: "シ" },
                { kanji: "溷", reading: "コン" }
            ],
            doublereading: [
                { kanji: "豖", reading: "チク" }
            ]
        },
        notes: {
            isContainedIn: "㒸（タイ）、遂（スイ）、蒙（モウ）、彖 or 彐[top]豕[bottom]（エン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "彖 or 彐[top]豕[bottom]": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                { kanji: "縁", reading: "エン" },
                { kanji: "掾", reading: "エン" },
                { kanji: "櫞", reading: "エン" }
            ],
            modified: [
                { kanji: "篆", reading: "テン" }
            ],
            exception: [
                { kanji: "彖", reading: "タン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "豕（タク）",
            similarTo: null
        }
    },
    "妟": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                { kanji: "宴", reading: "エン" },
                { kanji: "匽", reading: "エン" },
                { kanji: "堰", reading: "エン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "東": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "東", reading: "トウ" },
                { kanji: "凍", reading: "トウ" },
                { kanji: "棟", reading: "トウ" },
                { kanji: "鶇", reading: "トウ" }
            ],
            modified: [
                { kanji: "陳", reading: "チン" }
            ],
            exception: [
                { kanji: "練", reading: "レン" },
                { kanji: "錬", reading: "レン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "闌（ラン）",
            containsRadical: null,
            similarTo: "束（ソク）、柬（ラン）、頼 or 賴（ライ）"
        }
    },
    "奥": {
        defaultReading: "オウ",
        derivedKanji: {
            regular: [
                { kanji: "奥", reading: "オウ" },
                { kanji: "襖", reading: "オウ" },
                { kanji: "懊", reading: "オウ" }
            ],
            modified: [
                { kanji: "澳", reading: "イク" },
                { kanji: "粤", reading: "エツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "動": {
        defaultReading: "ドウ",
        derivedKanji: {
            regular: [
                { kanji: "動", reading: "ドウ" },
                { kanji: "働", reading: "ドウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "重（ジュウ）",
            similarTo: null
        }
    },
    "道": {
        defaultReading: "ドウ",
        derivedKanji: {
            regular: [
                { kanji: "道", reading: "ドウ" },
                { kanji: "導", reading: "ドウ" }
            ],
            modified: [],
            exception: [
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "尃": {
        defaultReading: "ハク",
        derivedKanji: {
            regular: [
                { kanji: "尃", reading: "ハク" },
                { kanji: "博", reading: "ハク" },
                { kanji: "薄", reading: "ハク" },
                { kanji: "搏", reading: "ハク" },
                { kanji: "膊", reading: "ハク" }
            ],
            modified: [
                { kanji: "縛", reading: "バク" },
                { kanji: "敷", reading: "フ" }
            ],
            exception: [
                { kanji: "簿", reading: "ボ" },
                { kanji: "愽", reading: "タン" }
            ],
            doublereading: [
                { kanji: "溥", reading: "フ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "寸（ソン）",
            similarTo: "専（セン）"
        }
    },
    "半": {
        defaultReading: "ハン",
        derivedKanji: {
            regular: [
                { kanji: "半", reading: "ハン" },
                { kanji: "判", reading: "ハン" },
                { kanji: "伴", reading: "ハン" },
                { kanji: "畔", reading: "ハン" },
                { kanji: "絆", reading: "ハン" },
                { kanji: "袢", reading: "ハン" },
                { kanji: "胖", reading: "ハン" },
                { kanji: "拌", reading: "ハン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "票": {
        defaultReading: "ヒョウ",
        derivedKanji: {
            regular: [
                { kanji: "票", reading: "ヒョウ" },
                { kanji: "標", reading: "ヒョウ" },
                { kanji: "漂", reading: "ヒョウ" },
                { kanji: "剽", reading: "ヒョウ" },
                { kanji: "嫖", reading: "ヒョウ" },
                { kanji: "慓", reading: "ヒョウ" },
                { kanji: "縹", reading: "ヒョウ" },
                { kanji: "飄", reading: "ヒョウ" },
                { kanji: "飃", reading: "ヒョウ" },
                { kanji: "驃", reading: "ヒョウ" },
                { kanji: "鰾", reading: "ヒョウ" }

            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "卯": {
        defaultReading: "ボウ",
        derivedKanji: {
            regular: [
                { kanji: "卯", reading: "ボウ" },
                { kanji: "貿", reading: "ボウ" },
                { kanji: "昴", reading: "ボウ" },
                { kanji: "茆", reading: "ボウ" }
            ],
            modified: [],
            exception: [
                { kanji: "劉", reading: "リュウ" },
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "卵（ラン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "卵": {
        defaultReading: "ラン",
        derivedKanji: {
            regular: [
                { kanji: "卵", reading: "ラン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "卯（ボウ）",
            similarTo: null
        }
    },


    "竹": {
        defaultReading: "チク",
        derivedKanji: {
            regular: [
                { kanji: "竹", reading: "チク" },
                { kanji: "筑", reading: "チク" },
                { kanji: "築", reading: "チク" }
            ],
            modified: [
                { kanji: "竺", reading: "ジク" },
                { kanji: "篤", reading: "トク" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "苗": {
        defaultReading: "ビョウ",
        derivedKanji: {
            regular: [
                { kanji: "苗", reading: "ビョウ" },
                { kanji: "描", reading: "ビョウ" },
                { kanji: "猫", reading: "ビョウ" },
                { kanji: "錨", reading: "ビョウ" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "畐": {
        defaultReading: "フク",
        derivedKanji: {
            regular: [
                { kanji: "畐", reading: "フク" },
                { kanji: "副", reading: "フク" },
                { kanji: "福", reading: "フク" },
                { kanji: "幅", reading: "フク" },
                { kanji: "蝠", reading: "フク" },
                { kanji: "蔔", reading: "フク" },
                { kanji: "輻", reading: "フク" }
            ],
            modified: [
                { kanji: "富", reading: "フ" },
                { kanji: "逼", reading: "ヒツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "甘": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "甘", reading: "カン" },
                { kanji: "柑", reading: "カン" },
                { kanji: "坩", reading: "カン" },
                { kanji: "邯", reading: "カン" },
                { kanji: "疳", reading: "カン" },
                { kanji: "蚶", reading: "カン" },
                { kanji: "嵌", reading: "カン" },
                { kanji: "酣", reading: "カン" }
            ],
            modified: [
                { kanji: "紺", reading: "コン" }
            ],
            exception: [],
            doublereading: [
                { kanji: "拑", reading: "ケン" },
                { kanji: "鉗", reading: "ケン" },
                { kanji: "箝", reading: "ケン" }
            ]
        },
        notes: {
            isContainedIn: "某（ボウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "𠂢": {
        defaultReading: "ハ",
        derivedKanji: {
            regular: [
                { kanji: "派", reading: "ハ" }
            ],
            modified: [
            ],
            exception: [

                { kanji: "脈", reading: "ミャク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "分": {
        defaultReading: "フン",
        derivedKanji: {
            regular: [
                { kanji: "分", reading: "フン" },
                { kanji: "粉", reading: "フン" },
                { kanji: "紛", reading: "フン" },
                { kanji: "雰", reading: "フン" },
                { kanji: "扮", reading: "フン" },
                { kanji: "氛", reading: "フン" },
                { kanji: "吩", reading: "フン" },
                { kanji: "芬", reading: "フン" },
                { kanji: "汾", reading: "フン" },
                { kanji: "忿", reading: "フン" }
            ],
            modified: [
                { kanji: "貧", reading: "ヒン or ビン" },
                { kanji: "盆", reading: "ボン" },
                { kanji: "頒", reading: "ハン" }
            ],
            exception: [
                { kanji: "岔", reading: "タ" },
                { kanji: "寡", reading: "カ" }
            ],
            doublereading: [
                { kanji: "枌", reading: "ショウ" }

            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "賁": {
        defaultReading: "フン",
        derivedKanji: {
            regular: [
                { kanji: "賁", reading: "フン" },
                { kanji: "噴", reading: "フン" },
                { kanji: "憤", reading: "フン" },
                { kanji: "墳", reading: "フン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "扁": {
        defaultReading: "ヘン",
        derivedKanji: {
            regular: [
                { kanji: "扁", reading: "ヘン" },
                { kanji: "編", reading: "ヘン" },
                { kanji: "偏", reading: "ヘン" },
                { kanji: "遍", reading: "ヘン" },
                { kanji: "篇", reading: "ヘン" },
                { kanji: "翩", reading: "ヘン" },
                { kanji: "蝙", reading: "ヘン" },
                { kanji: "褊", reading: "ヘン" },
                { kanji: "諞", reading: "ヘン" },
                { kanji: "騙", reading: "ヘン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "朋": {
        defaultReading: "ホウ",
        derivedKanji: {
            regular: [
                { kanji: "朋", reading: "ホウ" },
                { kanji: "崩", reading: "ホウ" },
                { kanji: "棚", reading: "ホウ" },
                { kanji: "繃", reading: "ホウ" },
                { kanji: "鵬", reading: "ホウ" },
                { kanji: "硼", reading: "ホウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "戊": {
        defaultReading: "モ",
        derivedKanji: {
            regular: [],
            modified: [
                { kanji: "戊", reading: "ボ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "茂", reading: "ボウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "冒": {
        defaultReading: "ボウ",
        derivedKanji: {
            regular: [
                { kanji: "冒", reading: "ボウ" },
                { kanji: "帽", reading: "ボウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "牛": {
        defaultReading: "ギュウ",
        derivedKanji: {
            regular: [
                {
                    kanji: "牛",
                    reading: "ギュウ"
                }
            ],
            modified: [],
            exception: [
                {
                    kanji: "吽",
                    reading: "ウン"
                },
                {
                    kanji: "件",
                    reading: "ケン"
                },
                {
                    kanji: "牢",
                    reading: "ロウ"
                },
                {
                    kanji: "犇",
                    reading: "ホン"
                }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "牟（ボウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "夌": {
        defaultReading: "リョウ",
        derivedKanji: {
            regular: [
                {
                    kanji: "陵",
                    reading: "リョウ"
                },
                {
                    kanji: "凌",
                    reading: "リョウ"
                },
                {
                    kanji: "稜",
                    reading: "リョウ"
                },
                {
                    kanji: "菱",
                    reading: "リョウ"
                }
            ],
            modified: [],
            exception: [
                {
                    kanji: "綾",
                    reading: "レン"
                },
                {
                    kanji: "崚",
                    reading: "レン"
                },
                {
                    kanji: "薐",
                    reading: "レン"
                }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "封": {
        defaultReading: "ホウ",
        derivedKanji: {
            regular: [
                { kanji: "邦", reading: "ホウ" },
                { kanji: "幫", reading: "ホウ" },
                { kanji: "幇", reading: "ホウ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "封", reading: "フウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "土（ト）、圭（ケイ）、寸（ソン）",
            similarTo: null
        }
    },

    "土": {
        defaultReading: "ト",
        derivedKanji: {
            regular: [
                { kanji: "徒", reading: "ト" },
                { kanji: "吐", reading: "ト" },
                { kanji: "肚", reading: "ト" },
                { kanji: "杜", reading: "ト" }
            ],
            modified: [
                { kanji: "牡", reading: "ボ" }
            ],
            exception: [
                { kanji: "社", reading: "シャ" },
                { kanji: "圧", reading: "アツ" },
                { kanji: "索", reading: "サク" }
            ],
            doublereading: [
                { kanji: "土", reading: "ド" }
            ]
        },
        notes: {
            isContainedIn: "圭（ケイ）、封（ホウ）、廛（テン）、周（シュウ or チョウ）、坐（ザ）、厓（ガイ）、垔（エン）",
            containsRadical: null,
            similarTo: "垔（エン）"
        }
    },
    "圭": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "圭", reading: "ケイ" },
                { kanji: "珪", reading: "ケイ" },
                { kanji: "袿", reading: "ケイ" },
                { kanji: "鮭", reading: "ケイ" },
                { kanji: "奎", reading: "ケイ" },
                { kanji: "桂", reading: "ケイ" },
                { kanji: "閨", reading: "ケイ" },
                { kanji: "挂", reading: "ケイ" },
                { kanji: "硅", reading: "ケイ" },
                { kanji: "畦", reading: "ケイ" },
                { kanji: "罫", reading: "ケイ" }
            ],
            modified: [
                { kanji: "街", reading: "ガイ" },
                { kanji: "佳", reading: "カ" },
                { kanji: "卦", reading: "カ" },
                { kanji: "掛", reading: "カ" },
                { kanji: "恚", reading: "イ" }
            ],
            exception: [
                { kanji: "蛙", reading: "ア" },
                { kanji: "娃", reading: "アイ" },
                { kanji: "鞋", reading: "アイ" },
                { kanji: "窪", reading: "ワ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "厓（ガイ）、封（ホウ）",
            containsRadical: "土（ト）",
            similarTo: null
        }
    },
    "厓": {
        defaultReading: "ガイ",
        derivedKanji: {
            regular: [
                { kanji: "厓", reading: "ガイ" },
                { kanji: "崖", reading: "ガイ" },
                { kanji: "涯", reading: "ガイ" },
                { kanji: "睚", reading: "ガイ" },
                { kanji: "啀", reading: "ガイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "土（ト）、圭（ケイ）",
            similarTo: null
        }
    },
    "児 or 兒": {
        defaultReading: "ゲイ",
        derivedKanji: {
            regular: [
                { kanji: "麑", reading: "ゲイ" },
                { kanji: "睨", reading: "ゲイ" },
                { kanji: "猊", reading: "ゲイ" },
                { kanji: "鯢", reading: "ゲイ" },
                { kanji: "霓", reading: "ゲイ" },
                { kanji: "倪", reading: "ゲイ" }
            ],
            modified: [
                { kanji: "鬩", reading: "ゲキ" }
            ],
            exception: [
                { kanji: "児", reading: "ジ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "攸": {
        defaultReading: "ユウ",
        derivedKanji: {
            regular: [
                { kanji: "攸", reading: "ユウ" },
                { kanji: "悠", reading: "ユウ" }
            ],
            modified: [
                { kanji: "脩", reading: "シュウ" }
            ],
            exception: [
                { kanji: "篠", reading: "ショウ" },
                { kanji: "滌", reading: "ジョウ" },
                { kanji: "絛", reading: "トウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "冬": {
        defaultReading: "シュウ",
        derivedKanji: {
            regular: [
                {
                    kanji: "終",
                    reading: "シュウ"
                },
                {
                    kanji: "柊",
                    reading: "シュウ"
                },
                {
                    kanji: "螽",
                    reading: "シュウ"
                },
                { kanji: "修", reading: "シュウ" },
            ],
            modified: [],
            exception: [
                {
                    kanji: "冬",
                    reading: "トウ"
                },
                {
                    kanji: "疼",
                    reading: "トウ"
                },
                {
                    kanji: "鼕",
                    reading: "トウ"
                }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "牟": {
        defaultReading: "ボウ",
        derivedKanji: {
            regular: [
                {
                    kanji: "眸",
                    reading: "ボウ"
                },
                {
                    kanji: "鴾",
                    reading: "ボウ"
                }
            ],
            modified: [],
            exception: [],
            doublereading: [
                {
                    kanji: "牟",
                    reading: "ム"
                }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "牛（ギュウ）",
            similarTo: null
        }
    },
    "曼": {
        defaultReading: "マン",
        derivedKanji: {
            regular: [
                { kanji: "曼", reading: "マン" },
                { kanji: "慢", reading: "マン" },
                { kanji: "漫", reading: "マン" },
                { kanji: "蔓", reading: "マン" },
                { kanji: "鰻", reading: "マン" },
                { kanji: "幔", reading: "マン" },
                { kanji: "鏝", reading: "マン" },
                { kanji: "鬘", reading: "マン" },
                { kanji: "饅", reading: "マン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "未": {
        defaultReading: "ミ",
        derivedKanji: {
            regular: [
                { kanji: "未", reading: "ミ" },
                { kanji: "味", reading: "ミ" },
                { kanji: "魅", reading: "ミ" },
            ],
            modified: [
                { kanji: "妹", reading: "マイ" },
                { kanji: "昧", reading: "マイ" },
                { kanji: "眛", reading: "マイ" },
                { kanji: "寐", reading: "ビ" },
                { kanji: "耜", reading: "シ" }
            ],
            exception: [
                { kanji: "誄", reading: "ルイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "末（マツ）、本（ホン）"
        }
    },
    "衰": {
        defaultReading: "スイ",
        derivedKanji: {
            regular: [
                { kanji: "衰", reading: "スイ" },
                { kanji: "榱", reading: "スイ" }
            ],
            modified: [
                { kanji: "蓑", reading: "サ or サイ" },
                { kanji: "縗", reading: "サ or サイ" },
                { kanji: "簑", reading: "サ or サイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "矛": {
        defaultReading: "ム",
        derivedKanji: {
            regular: [
                { kanji: "矛", reading: "ム" },
                { kanji: "務", reading: "ム" },
                { kanji: "霧", reading: "ム" }
            ],
            modified: [],
            exception: [
                { kanji: "茅", reading: "ボウ" },
                { kanji: "袤", reading: "ボウ" },
                { kanji: "鶩", reading: "ボク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "柔（ジュウ）、矞（イツ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "柔": {
        defaultReading: "ジュウ",
        derivedKanji: {
            regular: [
                { kanji: "柔", reading: "ジュウ" },
                { kanji: "揉", reading: "ジュウ" },
                { kanji: "蹂", reading: "ジュウ" },
                { kanji: "鞣", reading: "ジュウ" },
                { kanji: "糅", reading: "ジュウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "矛（ム）",
            similarTo: null
        }
    },
    "谷": {
        defaultReading: "ヨク",
        derivedKanji: {
            regular: [
                { kanji: "浴", reading: "ヨク" },
                { kanji: "欲", reading: "ヨク" },
                { kanji: "慾", reading: "ヨク" }
            ],
            modified: [
                { kanji: "谷", reading: "コク" },
                { kanji: "俗", reading: "ゾク" },
                { kanji: "裕", reading: "ユウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "容（ヨウ）",
            containsRadical: "口（コウ）、㕣（エン）",
            similarTo: null
        }
    },
    "廛": {
        defaultReading: "テン",
        derivedKanji: {
            regular: [
                { kanji: "廛", reading: "テン" },
                { kanji: "躔", reading: "テン" },
                { kanji: "纏", reading: "テン" },
                { kanji: "纒", reading: "テン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "里（リ）、土（ト）",
            similarTo: null
        }
    },

    "里": {
        defaultReading: "リ",
        derivedKanji: {
            regular: [
                { kanji: "里", reading: "リ" },
                { kanji: "理", reading: "リ" },
                { kanji: "裏", reading: "リ" },
                { kanji: "俚", reading: "リ" },
                { kanji: "狸", reading: "リ" },
                { kanji: "鯉", reading: "リ" },
                { kanji: "釐", reading: "リ" }
            ],
            modified: [
                { kanji: "厘", reading: "リン" }
            ],
            exception: [
                { kanji: "埋", reading: "マイ" },
                { kanji: "霾", reading: "バイ" },
                { kanji: "糎", reading: "センチ" },
                { kanji: "哩", reading: "マイル" },
                { kanji: "浬", reading: "カイリ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "量（リョウ）、童（ドウ）、菫（キン）、黒（コク）、廛（テン）、重（シュ）",
            containsRadical: null,
            similarTo: "菫（キン）"
        }
    },
    "尞": {
        defaultReading: "リョウ",
        derivedKanji: {
            regular: [
                { kanji: "尞", reading: "リョウ" },
                { kanji: "寮", reading: "リョウ" },
                { kanji: "療", reading: "リョウ" },
                { kanji: "僚", reading: "リョウ" },
                { kanji: "瞭", reading: "リョウ" },
                { kanji: "燎", reading: "リョウ" },
                { kanji: "鐐", reading: "リョウ" },
                { kanji: "繚", reading: "リョウ" },
                { kanji: "遼", reading: "リョウ" },
                { kanji: "暸", reading: "リョウ" },
                { kanji: "鷯", reading: "リョウ" }
            ],
            modified: [
                { kanji: "潦", reading: "ロウ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "撩", reading: "ロウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）",
            similarTo: null
        }
    },
    "咢": {
        defaultReading: "ガク",
        derivedKanji: {
            regular: [
                { kanji: "咢", reading: "ガク" },
                { kanji: "愕", reading: "ガク" },
                { kanji: "諤", reading: "ガク" },
                { kanji: "顎", reading: "ガク" },
                { kanji: "鍔", reading: "ガク" },
                { kanji: "鰐", reading: "ガク" },
                { kanji: "萼", reading: "ガク" },
                { kanji: "鄂", reading: "ガク" },
                { kanji: "鶚", reading: "ガク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "列": {
        defaultReading: "レツ",
        derivedKanji: {
            regular: [
                { kanji: "列", reading: "レツ" },
                { kanji: "烈", reading: "レツ" },
                { kanji: "裂", reading: "レツ" },
                { kanji: "冽", reading: "レツ" },
                { kanji: "洌", reading: "レツ" }
            ],
            modified: [
                { kanji: "例", reading: "レイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "屋": {
        defaultReading: "アク",
        derivedKanji: {
            regular: [
                { kanji: "握", reading: "アク" },
                { kanji: "渥", reading: "アク" },
                { kanji: "幄", reading: "アク" },
            ],
            modified: [
                { kanji: "屋", reading: "オク" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "厶（コウ）、至（チ）",
            similarTo: "到（トウ）"
        }
    },
    "安": {
        defaultReading: "アン",
        derivedKanji: {
            regular: [
                { kanji: "安", reading: "アン" },
                { kanji: "案", reading: "アン" },
                { kanji: "按", reading: "アン" },
                { kanji: "鞍", reading: "アン" },
                { kanji: "晏", reading: "アン" },
                { kanji: "鮟", reading: "アン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "以": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "以", reading: "イ" }
            ],
            modified: [
                { kanji: "似", reading: "ジ" },
                { kanji: "姒", reading: "シ or ジ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "衣": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "衣", reading: "イ" },
                { kanji: "依", reading: "イ" }
            ],
            modified: [
                { kanji: "哀", reading: "アイ" },
                { kanji: "裔", reading: "エイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "睘（カン）、長（チョウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "因": {
        defaultReading: "イン",
        derivedKanji: {
            regular: [
                { kanji: "因", reading: "イン" },
                { kanji: "姻", reading: "イン" },
                { kanji: "咽", reading: "イン" },
                { kanji: "茵", reading: "イン" },
                { kanji: "氤", reading: "イン" },

            ],
            modified: [
                { kanji: "恩", reading: "オン" },
                { kanji: "烟", reading: "エン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）",
            similarTo: "囷（キン）"
        }
    },
    "㕣": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                { kanji: "沿", reading: "エン" },
                { kanji: "鉛", reading: "エン" }
            ],
            modified: [
                { kanji: "船", reading: "セン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "谷（ヨク）、容（ヨウ）",
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "王(left)王(right)": {
        defaultReading: "ハン",
        derivedKanji: {
            regular: [
                { kanji: "班", reading: "ハン" },
                { kanji: "斑", reading: "ハン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "王（オウ）",
            similarTo: null
        }
    },
    "玉": {
        defaultReading: "ギョク",
        derivedKanji: {
            regular: [
                { kanji: "玉", reading: "ギョク" }
            ],
            modified: [
                { kanji: "国", reading: "コク" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "王（オウ）",
            similarTo: "壬（ニン）"
        }
    },
    "匡": {
        defaultReading: "キョウ",
        derivedKanji: {
            regular: [
                { kanji: "匡", reading: "キョウ" },
                { kanji: "框", reading: "キョウ" },
                { kanji: "眶", reading: "キョウ" },
                { kanji: "筐", reading: "キョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "王（オウ）",
            similarTo: null
        }
    },
"黄": {
    defaultReading: "オウ",
    derivedKanji: {
        regular: [
            { kanji: "黄", reading: "オウ" },
            { kanji: "横", reading: "オウ" }
        ],
        modified: [
            { kanji: "廣", reading: "コウ" },
            { kanji: "壙", reading: "コウ" },
            { kanji: "簧", reading: "コウ" },
            { kanji: "曠", reading: "コウ" },
            { kanji: "礦", reading: "コウ" },
            { kanji: "鑛", reading: "コウ" },
            { kanji: "擴", reading: "コウ or カク" }
        ],
        exception: [],
        doublereading: [
            { kanji: "黌", reading: "コウ" }
        ]
    },
    notes: {
        isContainedIn: null,
        containsRadical: null,
        similarTo: null
    }
},
    "加": {
        defaultReading: "カ",
        derivedKanji: {
            regular: [
                { kanji: "加", reading: "カ" },
                { kanji: "架", reading: "カ" },
                { kanji: "嘉", reading: "カ" },
                { kanji: "迦", reading: "カ" },
                { kanji: "伽", reading: "カ" },
                { kanji: "跏", reading: "カ" },
                { kanji: "茄", reading: "カ" },
                { kanji: "枷", reading: "カ" },
                { kanji: "珈", reading: "カ" },
                { kanji: "笳", reading: "カ" }
            ],
            modified: [
                { kanji: "賀", reading: "ガ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "袈", reading: "ケ" },
                { kanji: "痂", reading: "ケ" },
                { kanji: "駕", reading: "ガ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "我": {
        defaultReading: "ガ",
        derivedKanji: {
            regular: [
                { kanji: "我", reading: "ガ" },
                { kanji: "餓", reading: "ガ" },
                { kanji: "蛾", reading: "ガ" },
                { kanji: "峨", reading: "ガ" },
                { kanji: "俄", reading: "ガ" },
                { kanji: "娥", reading: "ガ" },
                { kanji: "鵝", reading: "ガ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "牙": {
        defaultReading: "ガ",
        derivedKanji: {
            regular: [
                { kanji: "牙", reading: "ガ" },
                { kanji: "芽", reading: "ガ" },
                { kanji: "雅", reading: "ガ" }
            ],
            modified: [
                { kanji: "邪", reading: "ジャ" },
                { kanji: "冴", reading: "ゴ" },
                { kanji: "曁", reading: "キ" },
                { kanji: "谺", reading: "カ" },
                { kanji: "訝", reading: "ゲン" }
            ],
            exception: [
                { kanji: "穿", reading: "セン" },
                { kanji: "鴉", reading: "ア" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "既（ガイ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "廌": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                { kanji: "薦", reading: "セン" }
            ],
            modified: [],
            exception: [
                { kanji: "慶", reading: "ケイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "戒": {
        defaultReading: "カイ",
        derivedKanji: {
            regular: [
                { kanji: "戒", reading: "カイ" },
                { kanji: "械", reading: "カイ" },
                { kanji: "誡", reading: "カイ" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "褱": {
        defaultReading: "カイ",
        derivedKanji: {
            regular: [
                { kanji: "壊", reading: "カイ" },
                { kanji: "懐", reading: "カイ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "懷", reading: "エ" },
                { kanji: "壞", reading: "エ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "亥": {
        defaultReading: "ガイ",
        derivedKanji: {
            regular: [
                { kanji: "該", reading: "ガイ" },
                { kanji: "咳", reading: "ガイ" },
                { kanji: "骸", reading: "ガイ" },
                { kanji: "劾", reading: "ガイ" },
                { kanji: "孩", reading: "ガイ" },
                { kanji: "駭", reading: "ガイ" },
                { kanji: "垓", reading: "ガイ" },
            ],
            modified: [],
            exception: [
                { kanji: "刻", reading: "コク" },
                { kanji: "核", reading: "カク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "既": {
        defaultReading: "ガイ",
        derivedKanji: {
            regular: [
                { kanji: "概", reading: "ガイ" },
                { kanji: "慨", reading: "ガイ" },
                { kanji: "漑", reading: "ガイ" }
            ],
            modified: [],
            exception: [
                { kanji: "既", reading: "キ" },
                { kanji: "厩", reading: "キュウ" }

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "牙（ガ）",
            similarTo: "即（ソク）"
        }
    },
    "路": {
        defaultReading: "ロ",
        derivedKanji: {
            regular: [
                { kanji: "路", reading: "ロ" },
                { kanji: "露", reading: "ロ" },
                { kanji: "蕗", reading: "ロ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "露", reading: "ロウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "各（カク）",
            similarTo: null
        }
    },

    "隻": {
        defaultReading: "カク",
        derivedKanji: {
            regular: [
                { kanji: "穫", reading: "カク" },
                { kanji: "獲", reading: "カク" },
                { kanji: "蠖", reading: "カク" }
            ],
            modified: [],
            exception: [
                { kanji: "護", reading: "ゴ" },
                { kanji: "隻", reading: "セキ" }
            ],
            doublereading: [
                { kanji: "钁", reading: "キャク" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "舌(top left)心(bottom)": {
            defaultReading: "ケイ",
            derivedKanji: {
                regular: [
                    { kanji: "憩", reading: "ケイ" },
                    { kanji: "憇", reading: "ケイ" },
                ],
                modified: [            ],
                exception: [
                ],
                doublereading: []
            },
            notes: {
                isContainedIn: null,
                containsRadical: "口（コウ）、心（シン）、舌（カツ）",
                similarTo: null
            }
        },
    "舌": {
        defaultReading: "カツ",
        derivedKanji: {
            regular: [
                { kanji: "活", reading: "カツ" },
                { kanji: "括", reading: "カツ" },
                { kanji: "闊", reading: "カツ" },
                { kanji: "刮", reading: "カツ" },
                { kanji: "筈", reading: "カツ" }
            ],
            modified: [            ],
            exception: [
                { kanji: "舌", reading: "ゼツ" },
                { kanji: "話", reading: "ワ" },
                { kanji: "乱", reading: "ラン" },
                { kanji: "辞", reading: "ジ" },
                { kanji: "銛", reading: "セン" },
                { kanji: "甜", reading: "テン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "舌(top left)心(bottom)（ケイ）",
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "害": {
        defaultReading: "カツ",
        derivedKanji: {
            regular: [
                { kanji: "割", reading: "カツ" },
                { kanji: "轄", reading: "カツ" },
                { kanji: "豁", reading: "カツ" },
                { kanji: "瞎", reading: "カツ" }
            ],
            modified: [
                { kanji: "憲", reading: "ケン" }
            ],
            exception: [
                { kanji: "害", reading: "ガイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "睘": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "環", reading: "カン" },
                { kanji: "還", reading: "カン" },
                { kanji: "鐶", reading: "カン" },
                { kanji: "寰", reading: "カン" },
                { kanji: "鬟", reading: "カン" },
                { kanji: "圜", reading: "カン" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "奐": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "換", reading: "カン" },
                { kanji: "喚", reading: "カン" },
                { kanji: "奐", reading: "カン" },
                { kanji: "煥", reading: "カン" },
                { kanji: "款", reading: "カン" },
                { kanji: "渙", reading: "カン" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）",
            similarTo: "夐（ケイ）"
        }
    },
    "夐": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "夐", reading: "ケイ" },
                { kanji: "瓊", reading: "ケイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "奐（カン）"
        }
    },

    "甚": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "勘", reading: "カン" }
            ],
            modified: [
                { kanji: "湛", reading: "タン or チン or ジン or セン" }
            ],
            exception: [
                { kanji: "甚", reading: "ジン" },
                { kanji: "斟", reading: "シン" },
                { kanji: "尠", reading: "セン or セウ" },
                { kanji: "椹", reading: "ジン or チン or シン" },
                { kanji: "糂", reading: "ジン" },
                { kanji: "碪", reading: "チン" },
                { kanji: "鍖", reading: "チン" }
            ],
            doublereading: [
                { kanji: "堪", reading: "タン" },
                { kanji: "戡", reading: "チン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "革": {
        defaultReading: "カク",
        derivedKanji: {
            regular: [
                { kanji: "革", reading: "カク" }
            ],
            modified: [
                { kanji: "羈", reading: "キ" },
                { kanji: "覇", reading: "ハ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "舀": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "搯", reading: "トウ" },
                { kanji: "鞱", reading: "トウ" },
                { kanji: "稲", reading: "トウ" },
                { kanji: "蹈", reading: "トウ" },
                { kanji: "滔", reading: "トウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "爪（ソウ）、臼（キュウ）",
            similarTo: null
        }
    },

    "妥": {
        defaultReading: "ダ",
        derivedKanji: {
            regular: [
                { kanji: "妥", reading: "ダ" }
            ],
            modified: [
                { kanji: "餒", reading: "ダイ" }
            ],
            exception: [
                { kanji: "綏", reading: "スイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "爪（ソウ）、女（ジョ）",
            similarTo: null
        }
    },

    "爪": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "爪", reading: "ソウ" },
                { kanji: "抓", reading: "ソウ" },
                { kanji: "笊", reading: "ソウ" }
            ],
            modified: [],
            exception: [
                { kanji: "覓", reading: "ベキ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "瓜（カ）、舀（トウ）、妥（ダ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "瓜": {
        defaultReading: "コ",
        derivedKanji: {
            regular: [
                { kanji: "孤", reading: "コ" },
                { kanji: "弧", reading: "コ" },
                { kanji: "狐", reading: "コ" },
                { kanji: "菰", reading: "コ" },
                { kanji: "呱", reading: "コ" },
                { kanji: "觚", reading: "コ" }
            ],
            modified: [
                { kanji: "瓜", reading: "カ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "爪（ソウ）",
            similarTo: null
        }
    },
    "那": {
        defaultReading: "ナ",
        derivedKanji: {
            regular: [
                { kanji: "那", reading: "ナ" },
            ],
            modified: [
                { kanji: "娜", reading: "ダ" },
                { kanji: "梛", reading: "ダ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "冄 or 冉（ゼン）",
            similarTo: null
        }
    },

    "冄 or 冉": {
        defaultReading: "ゼン",
        derivedKanji: {
            regular: [
                { kanji: "冄", reading: "ゼン" },
                { kanji: "髯", reading: "ゼン" },
                { kanji: "苒", reading: "ゼン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "那（ナ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "咸": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "感", reading: "カン" },
                { kanji: "憾", reading: "カン" },
                { kanji: "緘", reading: "カン" },
                { kanji: "撼", reading: "カン" },
                { kanji: "喊", reading: "カン" },
                { kanji: "轗", reading: "カン" },
                { kanji: "鹹", reading: "カン" },
            ],
            modified: [
                { kanji: "減", reading: "ゲン" },
            ],
            exception: [
                { kanji: "鍼", reading: "シン" },
                { kanji: "箴", reading: "シン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "屰": {
        defaultReading: "ギャク",
        derivedKanji: {
            regular: [
                { kanji: "逆", reading: "ギャク" }
            ],
            modified: [
                { kanji: "朔", reading: "サク" }
            ],
            exception: [
                { kanji: "遡", reading: "ソ" },
                { kanji: "塑", reading: "ソ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "元": {
        defaultReading: "ガン",
        derivedKanji: {
            regular: [
                { kanji: "頑", reading: "ガン" },
                { kanji: "玩", reading: "ガン" },
                { kanji: "翫", reading: "ガン" }
            ],
            modified: [
                { kanji: "元", reading: "ゲン" },
                { kanji: "完", reading: "カン" },
                { kanji: "浣", reading: "カン" },
                { kanji: "莞", reading: "カン" },
                { kanji: "冠", reading: "カン" },
                { kanji: "皖", reading: "カン" }
            ],
            exception: [
                { kanji: "院", reading: "イン" },
                { kanji: "寇", reading: "コウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "幾": {
        defaultReading: "キ",
        derivedKanji: {
            regular: [
                { kanji: "幾", reading: "キ" },
                { kanji: "機", reading: "キ" },
                { kanji: "畿", reading: "キ" },
                { kanji: "磯", reading: "キ" },
                { kanji: "饑", reading: "キ" },
                { kanji: "譏", reading: "キ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "疑": {
        defaultReading: "ギ",
        derivedKanji: {
            regular: [
                { kanji: "疑", reading: "ギ" },
                { kanji: "擬", reading: "ギ" }
            ],
            modified: [
                { kanji: "凝", reading: "ギョウ" },
                { kanji: "礙", reading: "ガイ or ゲ" },
                { kanji: "癡", reading: "チ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "嶷", reading: "ギョク" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "吉": {
        defaultReading: "キツ",
        derivedKanji: {
            regular: [
                { kanji: "詰", reading: "キツ" },
                { kanji: "拮", reading: "キツ" },
                { kanji: "桔", reading: "キツ" }
            ],
            modified: [
                { kanji: "結", reading: "ケツ" },
                { kanji: "纈", reading: "ケツ" },
                { kanji: "頡", reading: "ケツ" },
                { kanji: "黠", reading: "カツ" },
                { kanji: "髻", reading: "ケイ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "吉", reading: "キチ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "九": {
        defaultReading: "キュウ",
        derivedKanji: {
            regular: [
                { kanji: "九", reading: "キュウ" },
                { kanji: "究", reading: "キュウ" },
                { kanji: "仇", reading: "キュウ" }
            ],
            modified: [
                { kanji: "軌", reading: "キ" },
                { kanji: "馗", reading: "キ" },
                { kanji: "鳩", reading: "ク" },
                { kanji: "旭", reading: "キョク" },
                { kanji: "㐤", reading: "キョク" }
            ],
            exception: [
                { kanji: "尻", reading: "コウ" },
                { kanji: "染", reading: "セン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "西": {
        defaultReading: "セイ",
        derivedKanji: {
            regular: [
                { kanji: "西", reading: "セイ" },
                { kanji: "栖", reading: "セイ" }
            ],
            modified: [
                { kanji: "茜", reading: "セン" },
                { kanji: "晒", reading: "サイ" },
                { kanji: "洒", reading: "サイ" }
            ],
            exception: [
                { kanji: "迺", reading: "ダイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "奠（テン）",
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
        "奠": {
        defaultReading: "テン",
        derivedKanji: {
            regular: [
                { kanji: "䥖", reading: "テン" }
            ],
            modified: [
                { kanji: "磸", reading: "テイ" },
                { kanji: "㽀", reading: "テイ" },
                { kanji: "鄭", reading: "テイ" },
                { kanji: "擲", reading: "テキ" },
                { kanji: "躑", reading: "テキ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "奠", reading: "デン" },
                { kanji: "㞟", reading: "デン" },
                { kanji: "橂", reading: "デン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "西（セイ）",
            similarTo: null
        }
    },
    "劦": {
        defaultReading: "キョウ",
        derivedKanji: {
            regular: [
                { kanji: "協", reading: "キョウ" },
                { kanji: "脅", reading: "キョウ" },
                { kanji: "脇", reading: "キョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "竟": {
        defaultReading: "キョウ",
        derivedKanji: {
            regular: [
                { kanji: "竟", reading: "キョウ" },
                { kanji: "鏡", reading: "キョウ" },
                { kanji: "境", reading: "キョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "立（リツ）、音（オン）",
            similarTo: null
        }
    },
    "喬": {
        defaultReading: "キョウ",
        derivedKanji: {
            regular: [
                { kanji: "喬", reading: "キョウ" },
                { kanji: "橋", reading: "キョウ" },
                { kanji: "矯", reading: "キョウ" },
                { kanji: "僑", reading: "キョウ" },
                { kanji: "蕎", reading: "キョウ" },
                { kanji: "驕", reading: "キョウ" },
                { kanji: "轎", reading: "キョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）",
            similarTo: "口（コウ）"
        }
    },
    "大": {
        defaultReading: "タイ",
        derivedKanji: {
            regular: [
                { kanji: "泰", reading: "タイ" }
            ],
            modified: [
                { kanji: "駄", reading: "タ" },
                { kanji: "汰", reading: "タ" }
            ],
            exception: [
                { kanji: "尖", reading: "セン" }
            ],
            doublereading: [
                { kanji: "大", reading: "ダイ" },
                { kanji: "太", reading: "タ" }
            ]
        },
        notes: {
            isContainedIn: "犬（ケン）、天（テン）、因（イン）、伏（フク）、夬（ケツ）、戻（レイ）、奈（ナ）、夭（ヨウ）、夹 or 夾（キョウ）、奇（キ）、然（ネン）、奐（カン）、莫（ボ or マク）、𦰩（ナン）、奞（フン）、遷（セン）、尞（リョウ）、喬（キョウ）、夸（コ）、夲（ホン）、狊（ケキ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "缶": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "缶", reading: "カン" },
                { kanji: "罐", reading: "カン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "匋（トウ）、䍃（ヨウ）、一(top)彡(middle)缶(bottom) or 䍃（ヨウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "匋": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "陶", reading: "トウ" },
                { kanji: "淘", reading: "トウ" },
                { kanji: "掏", reading: "トウ" },
                { kanji: "綯", reading: "トウ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "萄", reading: "ドウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "缶（カン）",
            similarTo: "䍃（ヨウ）"
        }
    },
    "䍃": {
        defaultReading: "ヨウ",
        derivedKanji: {
            regular: [
                { kanji: "搖", reading: "ヨウ" },
                { kanji: "遙", reading: "ヨウ" },
                { kanji: "謠", reading: "ヨウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "缶（カン）",
            similarTo: "匋（トウ）"
        }
    },
    "凶": {
        defaultReading: "キョウ",
        derivedKanji: {
            regular: [
                { kanji: "凶", reading: "キョウ" },
                { kanji: "兇", reading: "キョウ" },
                { kanji: "胸", reading: "キョウ" },
                { kanji: "匈", reading: "キョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "彡(top)凶(bottom)（ノウ）",
            containsRadical: null,
            similarTo: "区（ク）"
        }
    },

    "彡(top)凶(bottom)": {
        defaultReading: "ノウ",
        derivedKanji: {
            regular: [
                { kanji: "脳", reading: "ノウ" },
                { kanji: "悩", reading: "ノウ" },
                { kanji: "瑙", reading: "ノウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "凶（キョウ）",
            similarTo: "区（ク）"
        }
    },

    "区": {
        defaultReading: "ク",
        derivedKanji: {
            regular: [
                { kanji: "区", reading: "ク" },
                { kanji: "駆", reading: "ク" },
                { kanji: "躯", reading: "ク" }
            ],
            modified: [],
            exception: [
                { kanji: "枢", reading: "スウ" },
                { kanji: "欧", reading: "オウ" },
                { kanji: "殴", reading: "オウ" },
                { kanji: "鴎", reading: "オウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "凶（キョウ）、彡(top)凶(bottom)（ノウ）"
        }
    },
    "川": {
        defaultReading: "ジュン",
        derivedKanji: {
            regular: [
                { kanji: "巡", reading: "ジュン" },
                { kanji: "順", reading: "ジュン" },
                { kanji: "馴", reading: "ジュン" }
            ],
            modified: [
                { kanji: "訓", reading: "クン" }
            ],
            exception: [
                { kanji: "川", reading: "セン" },
                { kanji: "圳", reading: "セン" },
                { kanji: "釧", reading: "セン" },
                { kanji: "災", reading: "サイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "巠（ケイ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "區": {
        defaultReading: "オウ",
        derivedKanji: {
            regular: [
                { kanji: "謳", reading: "オウ" },
                { kanji: "嘔", reading: "オウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "君": {
        defaultReading: "グン",
        derivedKanji: {
            regular: [
                { kanji: "群", reading: "グン" },
                { kanji: "郡", reading: "グン" }
            ],
            modified: [
                { kanji: "君", reading: "クン" }
            ],
            exception: [
                { kanji: "窘", reading: "キン" },
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "尹（イ）、口（コウ）",
            similarTo: null
        }
    },
    "尹": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "伊", reading: "イ" }
            ],
            modified: [
                { kanji: "尹", reading: "イン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "君（グン）",
            containsRadical: null,
            similarTo: null
        }
    },
"堯": {
        defaultReading: "ギョウ",
        derivedKanji: {
            regular: [
                { kanji: "堯", reading: "ギョウ" },
                { kanji: "暁", reading: "ギョウ" },
                { kanji: "僥", reading: "ギョウ" },
                { kanji: "嶢", reading: "ギョウ" },
                { kanji: "澆", reading: "ギョウ" },
                { kanji: "翹", reading: "ギョウ" },
                { kanji: "蟯", reading: "ギョウ" },
                { kanji: "驍", reading: "ギョウ" }
            ],
            modified: [
                { kanji: "焼", reading: "ショウ" },
                { kanji: "燒", reading: "ショウ" },
                { kanji: "饒", reading: "ジョウ" },
                { kanji: "蕘", reading: "ジョウ" },
                { kanji: "繞", reading: "ニョウ" },
                { kanji: "遶", reading: "ニョウ or ジョウ" },
                { kanji: "磽", reading: "コウ or キョウ" },
                { kanji: "鐃", reading: "ドウ or ニョウ" }
            ],
            exception: [
                { kanji: "撓", reading: "トウ" },
                { kanji: "橈", reading: "トウ" }
            ],
            doublereading: [
                { kanji: "曉", reading: "キョウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "奄": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                {
                    kanji: "掩",
                    reading: "エン"
                },
                {
                    kanji: "淹",
                    reading: "エン"
                },
                {
                    kanji: "閹",
                    reading: "エン"
                },
                {
                    kanji: "俺",
                    reading: "エン"
                }
            ],
            modified: [
                {
                    kanji: "庵",
                    reading: "アン"
                },
                {
                    kanji: "菴",
                    reading: "アン"
                },
                {
                    kanji: "晻",
                    reading: "アン"
                }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "京": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "憬", reading: "ケイ" },
                { kanji: "勍", reading: "ケイ" }
            ],
            modified: [
                { kanji: "影", reading: "エイ" },
                { kanji: "鯨", reading: "ゲイ" }
            ],
            exception: [
                { kanji: "涼", reading: "リョウ" },
                { kanji: "凉", reading: "リョウ" },
                { kanji: "掠", reading: "リャク or リョウ" },
                { kanji: "椋", reading: "リョウ" },
                { kanji: "諒", reading: "リョウ" },
                { kanji: "鍄", reading: "キョウ or リョウ" }
            ],
            doublereading: [
                { kanji: "京", reading: "キョウ" },
                { kanji: "景", reading: "ケ" },
                { kanji: "黥", reading: "ゲイ" },
                { kanji: "亰", reading: "キョウ" }
            ]
        },
        notes: {
            isContainedIn: "就（シュウ）",
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "系": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "系", reading: "ケイ" },
                { kanji: "係", reading: "ケイ" }
            ],
            modified: [
                { kanji: "鯀", reading: "コン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "孫（ソン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "孫": {
        defaultReading: "ソン",
        derivedKanji: {
            regular: [
                { kanji: "孫", reading: "ソン" },
                { kanji: "遜", reading: "ソン" }
            ],
            modified: [],
            exception: [],
            doublereading: [],
        },
        notes: {
            isContainedIn: null,
            containsRadical: "系（ケイ）",
            similarTo: null
        }
    },
    "敬": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "敬", reading: "ケイ" },
                { kanji: "警", reading: "ケイ" },
                { kanji: "檠", reading: "ケイ" }
            ],
            modified: [],
            exception: [
                { kanji: "驚", reading: "キョウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）、句（ク）",
            similarTo: null
        }
    },
    "建": {
        defaultReading: "ケン",
        derivedKanji: {
            regular: [
                { kanji: "建", reading: "ケン" },
                { kanji: "健", reading: "ケン" },
                { kanji: "腱", reading: "ケン" },
                { kanji: "鍵", reading: "ケン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "聿（ヒツ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "夅": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "降", reading: "コウ" },
                { kanji: "洚", reading: "コウ" },
                { kanji: "絳", reading: "コウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "隆": {
        defaultReading: "リュウ",
        derivedKanji: {
            regular: [
                { kanji: "隆", reading: "リュウ" },
                { kanji: "窿", reading: "リュウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "生（セイ or ショウ）",
            similarTo: null
        }
    },
    "罙": {
        defaultReading: "シン",
        derivedKanji: {
            regular: [
                { kanji: "深", reading: "シン" }
            ],
            modified: [
                { kanji: "探", reading: "タン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "臤": {
        defaultReading: "ケン",
        derivedKanji: {
            regular: [
                { kanji: "臤", reading: "ケン" },
                { kanji: "賢", reading: "ケン" },
                { kanji: "堅", reading: "ケン" },
                { kanji: "慳", reading: "ケン" },
                { kanji: "鰹", reading: "ケン" }
            ],
            modified: [
                { kanji: "緊", reading: "キン" },
                { kanji: "鏗", reading: "コウ" }
            ],
            exception: [
                { kanji: "竪", reading: "ジュ" },
                { kanji: "豎", reading: "ジュ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "臣（ジン）",
            similarTo: "蔵（ゾウ）、監 without 皿（カン or ラン）"
        }
    },
    "幺": {
        defaultReading: "ヨウ",
        derivedKanji: {
            regular: [
                { kanji: "幺", reading: "ヨウ" },
                { kanji: "幼", reading: "ヨウ" },
                { kanji: "窈", reading: "ヨウ" },
                { kanji: "拗", reading: "ヨウ" }
            ],
            modified: [
                { kanji: "黝", reading: "ユウ" },
                { kanji: "幽", reading: "ユウ" }
            ],
            exception: [
                { kanji: "後", reading: "ゴ" },
                { kanji: "聯", reading: "レン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "玄（ゲン）、畜（チク）、玆（ジ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "玄": {
        defaultReading: "ゲン",
        derivedKanji: {
            regular: [
                { kanji: "玄", reading: "ゲン" },
                { kanji: "幻", reading: "ゲン" },
                { kanji: "弦", reading: "ゲン" },
                { kanji: "絃", reading: "ゲン" },
                { kanji: "舷", reading: "ゲン" },
                { kanji: "衒", reading: "ゲン" }
            ],
            modified: [
                { kanji: "牽", reading: "ケン" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "畜（チク）and 玆（ジ）",
            containsRadical: "幺（ヨウ）",
            similarTo: null
        }
    },
    "原": {
        defaultReading: "ゲン",
        derivedKanji: {
            regular: [
                { kanji: "原", reading: "ゲン" },
                { kanji: "源", reading: "ゲン" },
                { kanji: "愿", reading: "ゲン" }
            ],
            modified: [
                { kanji: "願", reading: "ガン" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "泉（セン）"
        }
    },
    "刷": {
        defaultReading: "サツ",
        derivedKanji: {
            regular: [
                { kanji: "刷", reading: "サツ" }
            ],
            modified: [
                { kanji: "涮", reading: "サン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "尸（シ）",
            similarTo: null
        }
    },
    "奈": {
        defaultReading: "ナ",
        derivedKanji: {
            regular: [
                { kanji: "奈", reading: "ナ" }
            ],
            modified: [
                { kanji: "捺", reading: "ナツ" }
            ],
            exception: [
                { kanji: "柰", reading: "ダイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）",
            similarTo: null
        }
    },


    "尸": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "尸", reading: "シ" },
                { kanji: "屎", reading: "シ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "戸（コ）、刷（サツ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "啓": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "啓", reading: "ケイ" },
                { kanji: "綮", reading: "ケイ" }
            ],
            modified: [],
            exception: [
                { kanji: "肇", reading: "チョウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "戸（コ）",
            similarTo: null
        }
    },

    "戸": {
        defaultReading: "コ",
        derivedKanji: {
            regular: [
                { kanji: "戸", reading: "コ" },
                { kanji: "雇", reading: "コ" },
                { kanji: "顧", reading: "コ" },
                { kanji: "扈", reading: "コ" },
                { kanji: "滬", reading: "コ" }
            ],
            modified: [
                { kanji: "炉", reading: "ロ" },
                { kanji: "芦", reading: "ロ" },
                { kanji: "枦", reading: "ロ" },
                { kanji: "舮", reading: "ロ" },
                { kanji: "鈩", reading: "ロ" },
                { kanji: "肩", reading: "ケン" },
                { kanji: "所", reading: "ショ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "粐", reading: "ロ" }
            ]
        },
        notes: {
            isContainedIn: "戻（レイ）、啓（ケイ）",
            containsRadical: "尸（シ）",
            similarTo: null
        }
    },
    "戻": {
        defaultReading: "レイ",
        derivedKanji: {
            regular: [
                { kanji: "戻", reading: "レイ" },
                { kanji: "捩", reading: "レイ" },
                { kanji: "綟", reading: "レイ" },
                { kanji: "唳", reading: "レイ" }
            ],
            modified: [
                { kanji: "涙", reading: "ルイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "戸（コ）、大（タイ）",
            similarTo: null
        }
    },
    "嗇": {
        defaultReading: "ショク",
        derivedKanji: {
            regular: [
                { kanji: "嗇", reading: "ショク" },
                { kanji: "穡", reading: "ショク" },
                { kanji: "牆", reading: "ショウ" },
                { kanji: "薔", reading: "ショウ" },
                { kanji: "檣", reading: "ショウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "孝": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "孝", reading: "コウ" },
                { kanji: "酵", reading: "コウ" },
                { kanji: "哮", reading: "コウ" }
            ],
            modified: [
                { kanji: "教", reading: "キョウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "伐": {
        defaultReading: "バツ",
        derivedKanji: {
            regular: [
                { kanji: "伐", reading: "バツ" },
                { kanji: "筏", reading: "バツ" },
                { kanji: "閥", reading: "バツ" },
            ],
            modified: [

                { kanji: "蔑", reading: "ベツ" },
                { kanji: "襪", reading: "ベツ" },
                { kanji: "衊", reading: "ベツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "更": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "更", reading: "コウ" },
                { kanji: "硬", reading: "コウ" },
                { kanji: "梗", reading: "コウ" },
                { kanji: "粳", reading: "コウ" },

            ],
            modified: [],
            exception: [
                { kanji: "便", reading: "ベン or ビン" },
                { kanji: "鞭", reading: "ベン" },
                { kanji: "甦", reading: "ソ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "来 or 來": {
        defaultReading: "ライ",
        derivedKanji: {
            regular: [
                { kanji: "来", reading: "ライ" },
                { kanji: "徠", reading: "ライ" },
                { kanji: "莱", reading: "ライ" },
                { kanji: "賚", reading: "ライ" },
                { kanji: "耒", reading: "ライ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "亟": {
        defaultReading: "キョク",
        derivedKanji: {
            regular: [
                { kanji: "亟", reading: "キョク" },
                { kanji: "極", reading: "キョク" },
                { kanji: "殛", reading: "キョク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },

    "口": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "口", reading: "コウ" },
                { kanji: "釦", reading: "コウ" },
                { kanji: "叩", reading: "コウ" },
                { kanji: "向", reading: "コウ" },
                { kanji: "后", reading: "コウ" },
                { kanji: "垢", reading: "コウ" },
                { kanji: "詬", reading: "コウ" },
                { kanji: "逅", reading: "コウ" },
                { kanji: "高", reading: "コウ" },
                { kanji: "稿", reading: "コウ" },
                { kanji: "膏", reading: "コウ" },
                { kanji: "縞", reading: "コウ" },
                { kanji: "藁", reading: "コウ" },
                { kanji: "塙", reading: "コウ" },
                { kanji: "幸", reading: "コウ" },
                { kanji: "倖", reading: "コウ" },
                { kanji: "睾", reading: "コウ" },
                { kanji: "窖", reading: "コウ" },
                { kanji: "浩", reading: "コウ" },
                { kanji: "誥", reading: "コウ" },
                { kanji: "晧", reading: "コウ" },
                { kanji: "皓", reading: "コウ" },
                { kanji: "靠", reading: "コウ" },
                { kanji: "蒿", reading: "コウ" },
                { kanji: "敲", reading: "コウ" },
                { kanji: "槁", reading: "コウ" },
                { kanji: "犒", reading: "コウ" },
                { kanji: "稾", reading: "コウ" },
                { kanji: "嚆", reading: "コウ" },
                { kanji: "鎬", reading: "コウ" }
            ],
            modified: [
                { kanji: "杏", reading: "キョウ" },
                { kanji: "圉", reading: "ギョ" },
                { kanji: "筥", reading: "キョ" },
                { kanji: "業", reading: "ギョウ" },
                { kanji: "餉", reading: "ショウ" }
            ],
            exception: [
                { kanji: "嵩", reading: "スウ" }
            ],
            doublereading: [
                { kanji: "塙", reading: "カク" }
            ]
        },
        notes: {
            isContainedIn: "中（チュウ）、石（セキ）、 兄（キョウ）、古（コ）、台（タイ）、加（カ）、史（シ）、司（シ）、可（カ）、句（ク）、召（ショウ）、只（シ）、名（メイ）、冋（カイ）、合（ゴウ）、西（セイ）、同（ドウ）、各（カク）、舌（カツ）、吉（キツ）、足（ソク）、谷（ヨク）、君（グン）、告（コク）、別（ベツ）、亜 or 亞（ア）、呈（テイ）、串（カン）、呂（リョ）、京（ケイ）、知（チ）、占（テン）、周（シュウ or チョウ）、居（キョ）、舎（シャ）、㕣（エン）、尚（ショウ）、品（ヒン）、呆（ホウ）、員（イン）、咅（バイ）、害（カツ）、倉（ソウ）、唐（トウ）、畐（フク）、奇（キ）、敬（ケイ）、執（シ）、亟（キョク）、叧（カイ）、舌(top left)心(bottom)（ケイ）、辛（ベン）、呉 or 吴（ゴ）、達（タツ）",
            containsRadical: null,
            similarTo: "喬（キョウ）"
        }
    },

    "老": {
        defaultReading: "ロウ",
        derivedKanji: {
            regular: [
                { kanji: "老", reading: "ロウ" }
            ],
            modified: [],
            exception: [
                { kanji: "姥", reading: "ボ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "合": {
        defaultReading: "ゴウ",
        derivedKanji: {
            regular: [
                { kanji: "合", reading: "ゴウ" }
            ],
            modified: [
                { kanji: "閤", reading: "コウ" },
                { kanji: "袷", reading: "コウ" },
                { kanji: "蛤", reading: "コウ" },
                { kanji: "恰", reading: "コウ" },
                { kanji: "姶", reading: "オウ or アイ" },
                { kanji: "洽", reading: "コウ" },
                { kanji: "荅", reading: "トウ" },
                { kanji: "峇", reading: "コウ" },
                { kanji: "剳", reading: "トウ or サツ or チョウ" },
                { kanji: "盒", reading: "コウ" },
                { kanji: "歙", reading: "キュウ or キョウ or ショウ" },
                { kanji: "鴿", reading: "コウ" },
                { kanji: "龕", reading: "ガン" }
            ],
            exception: [
                { kanji: "給", reading: "キュウ" },
                { kanji: "拾", reading: "シュウ" },
                { kanji: "拿", reading: "ダ" }
            ],
            doublereading: [
                { kanji: "哈", reading: "ハ or ソウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "見": {
        defaultReading: "ケン",
        derivedKanji: {
            regular: [
                { kanji: "見", reading: "ケン" },
                { kanji: "硯", reading: "ケン" },
                { kanji: "筧", reading: "ケン" },
                { kanji: "蜆", reading: "ケン" }
            ],
            modified: [
                { kanji: "現", reading: "ゲン" },
                { kanji: "寛", reading: "カン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "規（キ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "希": {
        defaultReading: "キ",
        derivedKanji: {
            regular: [
                { kanji: "希", reading: "キ" },
                { kanji: "稀", reading: "キ" },
                { kanji: "晞", reading: "キ" },
                { kanji: "唏", reading: "キ" },
                { kanji: "欷", reading: "キ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "布（フ）",
            similarTo: null
        }
    },

    "告": {
        defaultReading: "コク",
        derivedKanji: {
            regular: [
                { kanji: "告", reading: "コク" },
                { kanji: "酷", reading: "コク" },
                { kanji: "鵠", reading: "コク" },
                { kanji: "牿", reading: "コク" },
                { kanji: "梏", reading: "コク" },
            ],
            modified: [],
            exception: [
                { kanji: "造", reading: "ゾウ" },
                { kanji: "慥", reading: "ゾウ" },


            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "昆": {
        defaultReading: "コン",
        derivedKanji: {
            regular: [
                { kanji: "昆", reading: "コン" },
                { kanji: "混", reading: "コン" },
                { kanji: "焜", reading: "コン" },
                { kanji: "棍", reading: "コン" },
                { kanji: "崑", reading: "コン" },
                { kanji: "菎", reading: "コン" },
                { kanji: "鯤", reading: "コン" }
            ],
            modified: [
              　{ kanji: "箟", reading: "キン" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "艮（コン）and 良（ロウ）"
        }
    },
    "左": {
        defaultReading: "サ",
        derivedKanji: {
            regular: [
                { kanji: "左", reading: "サ" },
                { kanji: "佐", reading: "サ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "左(top)月(bottom)（ダ）",
            containsRadical: "工（コウ）",
            similarTo: "差（サ）"
        }
    },
    "盡": {
        defaultReading: "ジン",
        derivedKanji: {
            regular: [
                {
                    kanji: "盡",
                    reading: "ジン"
                },
                {
                    kanji: "儘",
                    reading: "ジン"
                },
                {
                    kanji: "燼",
                    reading: "ジン"
                },
                {
                    kanji: "贐",
                    reading: "ジン"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "祭": {
        defaultReading: "サイ",
        derivedKanji: {
            regular: [
                { kanji: "祭", reading: "サイ" },
                { kanji: "際", reading: "サイ" },
                { kanji: "蔡", reading: "サイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "察（サツ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "察": {
        defaultReading: "サツ",
        derivedKanji: {
            regular: [
                { kanji: "察", reading: "サツ" },
                { kanji: "擦", reading: "サツ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "祭（サイ）",
            similarTo: null
        }
    },
    "斬": {
        defaultReading: "ザン",
        derivedKanji: {
            regular: [
                { kanji: "斬", reading: "ザン" },
                { kanji: "暫", reading: "ザン" },
                { kanji: "鏨", reading: "ザン" },
                { kanji: "塹", reading: "ザン" },
                { kanji: "槧", reading: "ザン" },
                { kanji: "慙", reading: "ザン" },
                { kanji: "嶄", reading: "ザン" }
            ],
            modified: [
                { kanji: "漸", reading: "ゼン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "氏": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "氏", reading: "シ" },
                { kanji: "紙", reading: "シ" },
                { kanji: "舐", reading: "シ" }
            ],
            modified: [
                { kanji: "祇", reading: "ギ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "氐（テイ）、昏（コン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "習": {
        defaultReading: "シュウ",
        derivedKanji: {
            regular: [
                { kanji: "習", reading: "シュウ" },
                { kanji: "褶", reading: "シュウ" },
                { kanji: "慴", reading: "シュウ" }
            ],
            modified: [
                { kanji: "摺", reading: "ショウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "白（ハク）、日（ニチ or ジツ）",
            similarTo: null
        }
    },
    "戠": {
        defaultReading: "シキ",
        derivedKanji: {
            regular: [
                { kanji: "識", reading: "シキ" }
            ],
            modified: [
                { kanji: "職", reading: "ショク" },
                { kanji: "熾", reading: "ショク" }


            ],
            exception: [],
            doublereading: [
                { kanji: "織", reading: "ショク" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "立（リツ）、音（オン）",
            similarTo: "𢦏（サイ）、韱（セン）"
        }
    },
    "舎": {
        defaultReading: "シャ",
        derivedKanji: {
            regular: [
                { kanji: "舎", reading: "シャ" },
                { kanji: "捨", reading: "シャ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "射": {
        defaultReading: "シャ",
        derivedKanji: {
            regular: [
                { kanji: "射", reading: "シャ" },
                { kanji: "謝", reading: "シャ" }
            ],
            modified: [
                { kanji: "麝", reading: "ジャ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "寸（ソン）",
            similarTo: null
        }
    },
    "尺": {
        defaultReading: "シャク",
        derivedKanji: {
            regular: [
                { kanji: "尺", reading: "シャク" },
                { kanji: "釈", reading: "シャク" }
            ],
            modified: [
                { kanji: "訳", reading: "ヤク" },
                { kanji: "択", reading: "タク" },
                { kanji: "沢", reading: "タク" }
            ],
            exception: [
                { kanji: "駅", reading: "エキ" },
                { kanji: "呎", reading: "フィート" },
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "只（シ）"
        }
    },
    "只": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "只", reading: "シ" },
                { kanji: "咫", reading: "シ" },
                { kanji: "枳", reading: "シ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: "尺（シャク）"
        }
    },

    "守": {
        defaultReading: "シュ",
        derivedKanji: {
            regular: [
                { kanji: "守", reading: "シュ" },
                { kanji: "狩", reading: "シュ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "付（フ）and 寸（ソン）",
            similarTo: null
        }
    },
    "重": {
        defaultReading: "シュ",
        derivedKanji: {
            regular: [
                { kanji: "種", reading: "シュ" },
                { kanji: "腫", reading: "シュ" }
            ],
            modified: [
                { kanji: "重", reading: "ジュウ or チョウ" },
                { kanji: "衝", reading: "ショウ" },
                { kanji: "踵", reading: "ショウ" }
            ],
            exception: [
                { kanji: "董", reading: "トウ" }
            ],
            doublereading: [
                { kanji: "鍾", reading: "ショウ" }
            ]
        },
        notes: {
            isContainedIn: "動（ドウ）、熏 or 重(up)灬(down)（クン）",
            containsRadical: "里（リ）",
            similarTo: null
        }
    },

    "熏 or 重(up)灬(down)": {
        defaultReading: "クン",
        derivedKanji: {
            regular: [
                { kanji: "熏", reading: "クン" },
                { kanji: "薫", reading: "クン" },
                { kanji: "勲", reading: "クン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "重（シュ）",
            similarTo: null
        }
    },
    "動": {
        defaultReading: "ドウ",
        derivedKanji: {
            regular: [
                { kanji: "動", reading: "ドウ" },
                { kanji: "働", reading: "ドウ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "慟", reading: "トウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "需": {
        defaultReading: "ジュ",
        derivedKanji: {
            regular: [
                { kanji: "需", reading: "ジュ" },
                { kanji: "儒", reading: "ジュ" },
                { kanji: "襦", reading: "ジュ" },
                { kanji: "濡", reading: "ジュ" },
                { kanji: "孺", reading: "ジュ" },
                { kanji: "嬬", reading: "ジュ" }
            ],
            modified: [
                { kanji: "繻", reading: "シュ" },
                { kanji: "轜", reading: "ジ" }
            ],
            exception: [
                { kanji: "蠕", reading: "ゼン" },
                { kanji: "糯", reading: "ダ or ナ" }
            ],
            doublereading: [
                { kanji: "懦", reading: "ダ or ゼン" },
                { kanji: "臑", reading: "ジ or ドウ or デイ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "雨（ロウ）、而（ジ）",
            similarTo: null
        }
    },
    "隶": {
        defaultReading: "タイ",
        derivedKanji: {
            regular: [
                { kanji: "隶", reading: "タイ" },
                { kanji: "逮", reading: "タイ" },
                { kanji: "靆", reading: "タイ" }
            ],
            modified: [],
            exception: [
                { kanji: "隷", reading: "レイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "秋": {
        defaultReading: "シュウ",
        derivedKanji: {
            regular: [
                { kanji: "秋", reading: "シュウ" },
                { kanji: "愁", reading: "シュウ" },
                { kanji: "萩", reading: "シュウ" },
                { kanji: "鍬", reading: "シュウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "禾（カ）",
            similarTo: null
        }
    },
    "叧": {
        defaultReading: "カイ",
        derivedKanji: {
            regular: [
                { kanji: "拐", reading: "カイ" },
                { kanji: "枴", reading: "カイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）、力（リョク）",
            similarTo: null
        }
    },

    "州": {
        defaultReading: "シュウ",
        derivedKanji: {
            regular: [
                { kanji: "州", reading: "シュウ" },
                { kanji: "酬", reading: "シュウ" },
                { kanji: "洲", reading: "シュウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "十": {
        defaultReading: "ジュウ",
        derivedKanji: {
            regular: [
                { kanji: "十", reading: "ジュウ" },
                { kanji: "汁", reading: "ジュウ" },
                { kanji: "什", reading: "ジュウ" }
            ],
            modified: [],
            exception: [
                { kanji: "針", reading: "シン" },
                { kanji: "叶", reading: "キョウ" },
                { kanji: "計", reading: "ケイ" },
                { kanji: "鴇", reading: "ホウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "龺（カン）、朝（チョウ）、夲（ホン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "従 or 從": {
        defaultReading: "ジュウ",
        derivedKanji: {
            regular: [
                { kanji: "従", reading: "ジュウ" },
                { kanji: "縦", reading: "ジュウ" },
                { kanji: "縱", reading: "ジュウ" }
            ],
            modified: [],
            exception: [
                { kanji: "蹤", reading: "ショウ" },
                { kanji: "慫", reading: "ショウ" },
                { kanji: "聳", reading: "ショウ" },
                { kanji: "樅", reading: "ショウ" }
            ],
            doublereading: [
                { kanji: "從", reading: "ショウ or ジュ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "皀": {
        defaultReading: "キュウ",
        derivedKanji: {
            regular: [
                { kanji: "皀", reading: "キュウ" },
                { kanji: "廐", reading: "キュウ" },
                { kanji: "廏", reading: "キュウ" }
            ],
            modified: [
                { kanji: "卿", reading: "キョウ or ケイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "白（ハク）",
            similarTo: null
        }
    },

    "夲": {
        defaultReading: "ホン",
        derivedKanji: {
            regular: [
                { kanji: "夲", reading: "ホン" }
            ],
            modified: [],
            exception: [
                { kanji: "皋", reading: "コウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "㣎": {
        defaultReading: "ボク",
        derivedKanji: {
            regular: [
                { kanji: "㣎", reading: "ボク" },
                { kanji: "穆", reading: "ボク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "白（シロ）、小（ショウ）、三（サン）",
            similarTo: null
        }
    },
    "宿": {
        defaultReading: "シュク",
        derivedKanji: {
            regular: [
                { kanji: "宿", reading: "シュク" },
                { kanji: "縮", reading: "シュク" },
                { kanji: "蹜", reading: "シュク" },
                { kanji: "蓿", reading: "シュク" },
                { kanji: "鏥", reading: "シュク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "白（ハク）",
            similarTo: null
        }
    },
    "孰": {
        defaultReading: "ジュク",
        derivedKanji: {
            regular: [
                { kanji: "熟", reading: "ジュク" },
                { kanji: "塾", reading: "ジュク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "余": {
        defaultReading: "ジョ",
        derivedKanji: {
            regular: [
                { kanji: "叙", reading: "ジョ" },
                { kanji: "徐", reading: "ジョ" },
                { kanji: "敍", reading: "ジョ" },
                { kanji: "敘", reading: "ジョ" }
            ],
            modified: [
                { kanji: "余", reading: "ヨ" },
                { kanji: "畭", reading: "ヨ or シャ" },
                { kanji: "蜍", reading: "ショ" },
                { kanji: "餘", reading: "ヨ" }
            ],
            exception: [
                { kanji: "途", reading: "ト" },
                { kanji: "塗", reading: "ト" },
                { kanji: "斜", reading: "シャ" },
                { kanji: "茶", reading: "チャ or サ" },
                { kanji: "荼", reading: "タ or ズ or ト or ダ" }
            ],
            doublereading: [
                { kanji: "除", reading: "ジ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "叔（シュク）"
        }
    },
    "焦": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "焦", reading: "ショウ" },
                { kanji: "礁", reading: "ショウ" },
                { kanji: "蕉", reading: "ショウ" },
                { kanji: "憔", reading: "ショウ" },
                { kanji: "樵", reading: "ショウ" },
                { kanji: "鷦", reading: "ショウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "昌": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "昌", reading: "ショウ" },
                { kanji: "唱", reading: "ショウ" },
                { kanji: "娼", reading: "ショウ" },
                { kanji: "晶", reading: "ショウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "冒（ボウ）、昷（オン）"
        }
    },
    "定": {
        defaultReading: "ジョウ",
        derivedKanji: {
            regular: [
                { kanji: "錠", reading: "ジョウ" }
            ],
            modified: [],
            exception: [
                { kanji: "掟", reading: "テイ" },
                { kanji: "碇", reading: "テイ" },
                { kanji: "淀", reading: "テン" },
                { kanji: "綻", reading: "タン" },
            ],
            doublereading: [
                { kanji: "定", reading: "テイ" },
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "庶": {
        defaultReading: "ショ",
        derivedKanji: {
            regular: [
                { kanji: "庶", reading: "ショ" },
                { kanji: "蔗", reading: "ショ" }
            ],
            modified: [
                { kanji: "遮", reading: "シャ" }
            ],
            exception: [
                { kanji: "蹠", reading: "セキ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "直": {
        defaultReading: "ショク",
        derivedKanji: {
            regular: [
                { kanji: "植", reading: "ショク" },
                { kanji: "殖", reading: "ショク" }
            ],
            modified: [
                { kanji: "直", reading: "チョク" },
                { kanji: "徳", reading: "トク" },
                { kanji: "聴", reading: "チョウ" },
                { kanji: "聽", reading: "チョウ" },
                { kanji: "廳", reading: "チョウ or テイ" }
            ],
            exception: [
                { kanji: "置", reading: "チ" },
                { kanji: "値", reading: "チ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "真（シン）"
        }
    },
    "農": {
        defaultReading: "ノウ",
        derivedKanji: {
            regular: [
                { kanji: "農", reading: "ノウ" },
                { kanji: "濃", reading: "ノウ" },
                { kanji: "膿", reading: "ノウ" },
                { kanji: "儂", reading: "ノウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "辰（シン）",
            similarTo: null
        }
    },
    "真": {
        defaultReading: "シン",
        derivedKanji: {
            regular: [
                { kanji: "真", reading: "シン" },
                { kanji: "慎", reading: "シン" },
                { kanji: "嗔", reading: "シン" },
                { kanji: "瞋", reading: "シン" },
                { kanji: "嫃", reading: "シン" },
                { kanji: "蒖", reading: "シン" },
                { kanji: "䐜", reading: "シン" },
                { kanji: "㥲", reading: "シン" },
                { kanji: "禛", reading: "シン" },
                { kanji: "稹", reading: "シン" },
                { kanji: "縝", reading: "シン" },
                { kanji: "䈯", reading: "シン" },
                { kanji: "謓", reading: "シン" },
                { kanji: "鬒", reading: "シン" },
                { kanji: "黰", reading: "シン" }
            ],
            modified: [
                { kanji: "鎮", reading: "チン" },
                { kanji: "寘", reading: "シ" },
                { kanji: "㣀", reading: "チン" },
                { kanji: "厧", reading: "テン" },
                { kanji: "填", reading: "テン" },
                { kanji: "搷", reading: "テン" },
                { kanji: "嵮", reading: "テン" },
                { kanji: "滇", reading: "テン" },
                { kanji: "瑱", reading: "テン" },
                { kanji: "瘨", reading: "テン" },
                { kanji: "磌", reading: "テン" },
                { kanji: "窴", reading: "テン" },
                { kanji: "蹎", reading: "テン" },
                { kanji: "闐", reading: "テン" },
                { kanji: "顛", reading: "テン" },
                { kanji: "㒹", reading: "テン" },
                { kanji: "癲", reading: "テン" },
                { kanji: "巔", reading: "テン" },
                { kanji: "攧", reading: "テン" },
                { kanji: "㰜", reading: "テン" },
                { kanji: "齻", reading: "テン" }
            ],
            exception: [],
            doublereading: [
                { kanji: "槙", reading: "テン" },
                { kanji: "鷏", reading: "テン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "具（グ）",
            similarTo: "直（ショク）、県（ケン）"
        }
    },
    "雋": {
        defaultReading: "シュン",
        derivedKanji: {
            regular: [
                {
                    kanji: "雋",
                    reading: "シュン"
                },
                {
                    kanji: "儁",
                    reading: "シュン"
                }
            ],
            modified: [],
            exception: [
                {
                    kanji: "鐫",
                    reading: "セン"
                }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "隹（スイ）",
            similarTo: null
        }
    },
    "瞿": {
        defaultReading: "ク",
        derivedKanji: {
            regular: [
                { kanji: "瞿", reading: "ク" },
                { kanji: "懼", reading: "ク" },
                { kanji: "衢", reading: "ク" }
            ],
            modified: [
                { kanji: "矍", reading: "カク" },
                { kanji: "攫", reading: "カク" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "隹（スイ）",
            similarTo: null
        }
    },
    "奞": {
        defaultReading: "フン",
        derivedKanji: {
            regular: [
                { kanji: "奮", reading: "フン" }
            ],
            modified: [
                { kanji: "奞", reading: "シュン" }
            ],
            exception: [
                { kanji: "奪", reading: "ダツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）、隹（スイ）",
            similarTo: null
        }
    },
    "隺": {
        defaultReading: "カク",
        derivedKanji: {
            regular: [
                { kanji: "確", reading: "カク" },
                { kanji: "榷", reading: "カク" },
                { kanji: "鶴", reading: "カク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "隹（スイ）",
            similarTo: "䧹（オウ）"
        }
    },
    "䧹": {
            defaultReading: "オウ",
            derivedKanji: {
                regular: [
                 { kanji: "應", reading: "オウ" }
                ],
                modified: [
                    { kanji: "䧹", reading: "ヨウ" },
                    { kanji: "噟", reading: "ヨウ" },
                    { kanji: "膺", reading: "ヨウ" },
                    { kanji: "譍", reading: "ヨウ" }
                ],
                exception: [],
                doublereading: [
                    { kanji: "鹰", reading: "ヨウ" },
                    { kanji: "鷹", reading: "ヨウ" }
                ]
            },
            notes: {
                isContainedIn: null,
                containsRadical: "隹（スイ）",
                similarTo: "隺（カク）"
            }
        },

    "隹": {
        defaultReading: "スイ",
        derivedKanji: {
            regular: [
                { kanji: "隹", reading: "スイ" },
                { kanji: "推", reading: "スイ" },
                { kanji: "誰", reading: "スイ" },
                { kanji: "錐", reading: "スイ" },
                { kanji: "雖", reading: "スイ" },
                { kanji: "騅", reading: "スイ" }
            ],
            modified: [
                { kanji: "唯", reading: "ユイ" },
                { kanji: "維", reading: "ズイ" },
                { kanji: "崔", reading: "サイ" },
                { kanji: "催", reading: "サイ" },
                { kanji: "摧", reading: "サイ" },
                { kanji: "讐", reading: "シュウ" },
                { kanji: "售", reading: "シュウ" },
                { kanji: "椎", reading: "ツイ" },
                { kanji: "惟", reading: "イ or ユイ" },
                { kanji: "帷", reading: "イ" },
                { kanji: "暹", reading: "セン" },
                { kanji: "雙", reading: "ソウ" },
                { kanji: "讎", reading: "シュウ" },
                { kanji: "進", reading: "シン" }
            ],
            exception: [
                { kanji: "堆", reading: "タイ" },
                { kanji: "稚", reading: "チ" },
                { kanji: "隼", reading: "シュン or ジュン" },
                { kanji: "雀", reading: "ジャク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "翟（ヤク）、雋（シュン）、邕 or 乡(left)隹(right)（ヨウ）、羅（ラ）、雁（ガン）、准（ジュン）、淮（ワイ）、瞿（ク）、閵（リン）、霍（カク）、奞（フン）、隺（カク）、䧹（オウ）、巂（ケイ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "癸": {
        defaultReading: "キ",
        derivedKanji: {
            regular: [
                { kanji: "癸", reading: "キ" },
                { kanji: "揆", reading: "キ" },
                { kanji: "葵", reading: "キ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "癶（ハツ）、夭（ヨウ）",
            similarTo: null
        }
    },

    "癶": {
        defaultReading: "ハツ",
        derivedKanji: {
            regular: [
                { kanji: "発", reading: "ハツ" },
                { kanji: "溌", reading: "ハツ" },
                { kanji: "撥", reading: "ハツ" },
                { kanji: "醗", reading: "ハツ" }
            ],
            modified: [
                { kanji: "廃", reading: "ハイ" },
                { kanji: "癈", reading: "ハイ" },
                { kanji: "廢", reading: "ハイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "癸（キ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "山": {
        defaultReading: "サン",
        derivedKanji: {
            regular: [
                { kanji: "山", reading: "サン" }
            ],
            modified: [
                { kanji: "仙", reading: "セン" },
                { kanji: "疝", reading: "セン" }
            ],
            exception: [
                { kanji: "辿", reading: "テン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "豈（ガイ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "陸": {
        defaultReading: "リク",
        derivedKanji: {
            regular: [
                { kanji: "陸", reading: "リク" }
            ],
            modified: [],
            exception: [
                { kanji: "睦", reading: "ボク" },
                { kanji: "逵", reading: "キ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "淮": {
        defaultReading: "ワイ",
        derivedKanji: {
            regular: [],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "淮", reading: "エ" },
                { kanji: "匯", reading: "カイ" }
            ]
        },
        notes: {
            isContainedIn: "准（ジュン）",
            containsRadical: "隹（スイ）、准（ジュン）",
            similarTo: null
        }
    },

    "准": {
        defaultReading: "ジュン",
        derivedKanji: {
            regular: [
                { kanji: "準", reading: "ジュン" },
                { kanji: "准", reading: "ジュン" },
                { kanji: "凖", reading: "ジュン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "淮（ワイ）",
            containsRadical: "隹（スイ）、淮（ワイ）",
            similarTo: null
        }
    },

    "羅": {
        defaultReading: "ラ",
        derivedKanji: {
            regular: [
                { kanji: "羅", reading: "ラ" },
                { kanji: "邏", reading: "ラ" },
                { kanji: "蘿", reading: "ラ" },
                { kanji: "鑼", reading: "ラ" }
            ],
            modified: [
                { kanji: "罹", reading: "リ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "隹（スイ）",
            similarTo: null
        }
    },
    "妻": {
        defaultReading: "サイ",
        derivedKanji: {
            regular: [
                { kanji: "妻", reading: "サイ" },
            ],
            modified: [
                { kanji: "凄", reading: "セイ" },
                { kanji: "棲", reading: "セイ" },
                { kanji: "悽", reading: "シ" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "疌": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "疌", reading: "ショウ" },
                { kanji: "捷", reading: "ショウ" },
                { kanji: "睫", reading: "ショウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "夸": {
        defaultReading: "コ",
        derivedKanji: {
            regular: [
                { kanji: "誇", reading: "コ" },
                { kanji: "胯", reading: "コ" },
                { kanji: "跨", reading: "コ" },
                { kanji: "刳", reading: "コ" },
                { kanji: "夸", reading: "カ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "夸", reading: "コ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）、丂（コウ）",
            similarTo: null
        }
    },
    "爯 or 尓": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "爯", reading: "ショウ" },
                { kanji: "称", reading: "ショウ" },
                { kanji: "偁", reading: "ショウ" }
            ],
            modified: [],
            exception: [
                { kanji: "祢", reading: "ネ" },
                { kanji: "弥", reading: "ミ or ビ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "敫": {
        defaultReading: "ゲキ",
        derivedKanji: {
            regular: [
                { kanji: "激", reading: "ゲキ" },
                { kanji: "檄", reading: "ゲキ" }
            ],
            modified: [
                { kanji: "覈", reading: "カク" },
            ],
            exception: [
                { kanji: "敫", reading: "キョウ" },
                { kanji: "徼", reading: "キョウ" },
                { kanji: "竅", reading: "キョウ" },
                { kanji: "邀", reading: "ヨウ" }

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "艹＋罒＋冖": {
        defaultReading: "ボウ",
        derivedKanji: {
            regular: [
                { kanji: "儚", reading: "ボウ" },
                { kanji: "甍", reading: "ボウ" }
            ],
            modified: [
                { kanji: "薨", reading: "コウ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "夢", reading: "ム" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "自": {
        defaultReading: "ジ",
        derivedKanji: {
            regular: [
                { kanji: "自", reading: "ジ" }
            ],
            modified: [
                { kanji: "嚊", reading: "ヒ" },
                { kanji: "鼻", reading: "ビ" },

            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "息（ソク）、臭（シュウ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "息": {
        defaultReading: "ソク",
        derivedKanji: {
            regular: [
                { kanji: "息", reading: "ソク" },
                { kanji: "熄", reading: "ソク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "自（ジ）",
            similarTo: "臭（シュウ）"
        }
    },

    "臭": {
        defaultReading: "シュウ",
        derivedKanji: {
            regular: [
                { kanji: "臭", reading: "シュウ" }
            ],
            modified: [
                { kanji: "嗅", reading: "キュウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "自（ジ）",
            similarTo: "息（ソク）"
        }
    },


    "制": {
        defaultReading: "セイ",
        derivedKanji: {
            regular: [
                { kanji: "制", reading: "セイ" },
                { kanji: "製", reading: "セイ" },
                { kanji: "掣", reading: "セイ" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "四": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "四", reading: "シ" },
                { kanji: "駟", reading: "シ" },
                { kanji: "泗", reading: "シ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "七": {
        defaultReading: "シチ",
        derivedKanji: {
            regular: [
                { kanji: "七", reading: "シチ" }
            ],
            modified: [
                { kanji: "叱", reading: "シツ" },
                { kanji: "切", reading: "セツ" },
                { kanji: "窃", reading: "セツ" },
                { kanji: "砌", reading: "セイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "北(sides)口(inside)灬(below)": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                { kanji: "燕", reading: "エン" },
                { kanji: "臙", reading: "エン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "泉": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                { kanji: "泉", reading: "セン" },
                { kanji: "線", reading: "セン" },
                { kanji: "腺", reading: "セン" },
                { kanji: "湶", reading: "セン" }

            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "白（ハク）、日（ニチ or ジツ）",
            similarTo: "原（ゲン）、沓（トウ）"
        }
    },
    "石": {
        defaultReading: "セキ",
        derivedKanji: {
            regular: [
                { kanji: "石", reading: "セキ" },
                { kanji: "碩", reading: "セキ" },
                { kanji: "跖", reading: "セキ" },
            ],
            modified: [],
            exception: [
                { kanji: "柘", reading: "シャ" },
                { kanji: "拓", reading: "シャ" },

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "一(top)中冖石(bottom)（タク）",
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "善": {
        defaultReading: "ゼン",
        derivedKanji: {
            regular: [
                { kanji: "善", reading: "ゼン" },
                { kanji: "繕", reading: "ゼン" },
                { kanji: "膳", reading: "ゼン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "倉": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "倉", reading: "ソウ" },
                { kanji: "創", reading: "ソウ" },
                { kanji: "蒼", reading: "ソウ" },
                { kanji: "搶", reading: "ソウ" },
                { kanji: "刱", reading: "ソウ" },
                { kanji: "艙", reading: "ソウ" },
                { kanji: "瘡", reading: "ソウ" },
                { kanji: "槍", reading: "ソウ" },
                { kanji: "愴", reading: "ソウ" },
                { kanji: "滄", reading: "ソウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "呈": {
        defaultReading: "テイ",
        derivedKanji: {
            regular: [
                { kanji: "呈", reading: "テイ" },
                { kanji: "程", reading: "テイ" },
                { kanji: "逞", reading: "テイ" },
                { kanji: "酲", reading: "テイ" },
                { kanji: "蟶", reading: "テイ" }
            ],
            modified: [
                { kanji: "聖", reading: "セイ" },
                { kanji: "郢", reading: "エイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "王（オウ）、口（コウ）",
            similarTo: null
        }
    },
    "戉": {
        defaultReading: "エツ",
        derivedKanji: {
            regular: [
                { kanji: "戉", reading: "エツ" },
                { kanji: "鉞", reading: "エツ" },
                { kanji: "越", reading: "エツ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "曹": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [
                { kanji: "曹", reading: "ソウ" },
                { kanji: "遭", reading: "ソウ" },
                { kanji: "槽", reading: "ソウ" },
                { kanji: "漕", reading: "ソウ" },
                { kanji: "艚", reading: "ソウ" },
                { kanji: "糟", reading: "ソウ" }

            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "象": {
        defaultReading: "ゾウ",
        derivedKanji: {
            regular: [
                { kanji: "像", reading: "ゾウ" },
                { kanji: "橡", reading: "ゾウ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "象", reading: "ショウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "蔵": {
        defaultReading: "ゾウ",
        derivedKanji: {
            regular: [
                { kanji: "蔵", reading: "ゾウ" },
                { kanji: "臓", reading: "ゾウ" }
            ],
            modified: [
                { kanji: "贓", reading: "ソウ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "臧", reading: "ソウ" },
                { kanji: "藏", reading: "ソウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "臣（ジン）",
            similarTo: "監 without 皿（カン or ラン）、臤（ケン）"
        }
    },
    "足": {
        defaultReading: "ソク",
        derivedKanji: {
            regular: [
                { kanji: "足", reading: "ソク" },
                { kanji: "促", reading: "ソク" },
                { kanji: "捉", reading: "ソク" }
            ],
            modified: [
                { kanji: "齪", reading: "セク" }

            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "寸": {
        defaultReading: "ソン",
        derivedKanji: {
            regular: [
                { kanji: "村", reading: "ソン" },
                { kanji: "尊", reading: "ソン" },
                { kanji: "噂", reading: "ソン" },
                { kanji: "樽", reading: "ソン" },
                { kanji: "鱒", reading: "ソン" },
                { kanji: "忖", reading: "ソン" },
                { kanji: "蹲", reading: "ソン" }
            ],
            modified: [
                { kanji: "寸", reading: "スン" },
                { kanji: "専", reading: "セン" },
                { kanji: "塼", reading: "セン" },
                { kanji: "甎", reading: "セン" }
            ],
            exception: [
                { kanji: "対", reading: "タイ" },
                { kanji: "耐", reading: "タイ" },
                { kanji: "討", reading: "トウ" },
                { kanji: "酎", reading: "チュウ" },
                { kanji: "厨", reading: "チュウ" },
                { kanji: "肘", reading: "チュウ" },
                { kanji: "遵", reading: "ジュン" },
                { kanji: "蓴", reading: "ジュン" },
                { kanji: "磚", reading: "タン" },
                { kanji: "摶", reading: "タン" },
                { kanji: "団", reading: "ダン" },
                { kanji: "囀", reading: "テン" },
                { kanji: "紂", reading: "チュウ" },
                { kanji: "愽", reading: "タン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "将 or 將（ショウ）、寺（ジ）、尃（ハク）、尋（ジン）、寿（チュウ）、爵（シャク）、辱（ジョク）、封（ホウ）、寽（ラチ）、付（フ）、射（シャ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "辱": {
        defaultReading: "ジョク",
        derivedKanji: {
            regular: [
                { kanji: "辱", reading: "ジョク" },
                { kanji: "蓐", reading: "ジョク" },
                { kanji: "褥", reading: "ジョク" },
                { kanji: "縟", reading: "ジョク" },
                { kanji: "溽", reading: "ジョク" }
            ],
            modified: [],
            exception: [
                { kanji: "耨", reading: "ドウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "寸（ソン）、辰（シン）",
            similarTo: null
        }
    },

    "鬲": {
        defaultReading: "カク",
        derivedKanji: {
            regular: [
                { kanji: "隔", reading: "カク" },
                { kanji: "膈", reading: "カク" }
            ],
            modified: [],
            exception: [
                { kanji: "鬲", reading: "レキ" },
                { kanji: "融", reading: "ユウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "夐": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "夐", reading: "ケイ" },
                { kanji: "瓊", reading: "ケイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "奐（カン）"
        }
    },
    "弟": {
        defaultReading: "ダイ",
        derivedKanji: {
            regular: [
                { kanji: "第", reading: "ダイ" }
            ],
            modified: [
                { kanji: "悌", reading: "テイ" },
                { kanji: "梯", reading: "テイ" },
                { kanji: "鵜", reading: "テイ" },
                { kanji: "剃", reading: "テイ" },
                { kanji: "涕", reading: "テイ" }

            ],
            exception: [],
            doublereading: [
                { kanji: "弟", reading: "テイ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "乇": {
        defaultReading: "タク",
        derivedKanji: {
            regular: [
                { kanji: "宅", reading: "タク" },
                { kanji: "託", reading: "タク" },
                { kanji: "托", reading: "タク" }
            ],
            modified: [
                { kanji: "侘", reading: "タ" },
                { kanji: "詫", reading: "タ" },
                { kanji: "咤", reading: "タ" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "毛（モウ）"
        }
    },
    "也": {
        defaultReading: "チ",
        derivedKanji: {
            regular: [
                { kanji: "地", reading: "チ" },
                { kanji: "池", reading: "チ" },
                { kanji: "弛", reading: "チ" },
                { kanji: "馳", reading: "チ" }
            ],
            modified: [
                { kanji: "施", reading: "シ or セイ" },
                { kanji: "也", reading: "シ or セ" },
                { kanji: "絁", reading: "シ or セ" },
                { kanji: "匜", reading: "イ" },
                { kanji: "他", reading: "タ" },
                { kanji: "髢", reading: "テイ" },
                { kanji: "葹", reading: "シ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "它": {
        defaultReading: "ダ",
        derivedKanji: {
            regular: [
                { kanji: "舵", reading: "ダ" },
                { kanji: "柁", reading: "ダ" },
                { kanji: "駝", reading: "ダ" },
                { kanji: "鴕", reading: "ダ" },
                { kanji: "跎", reading: "ダ" },
                { kanji: "陀", reading: "ダ" },
                { kanji: "沱", reading: "ダ" }
            ],
            modified: [
                { kanji: "它", reading: "タ" },
                { kanji: "佗", reading: "タ" },
                { kanji: "詑", reading: "タ" },
                { kanji: "鉈", reading: "シャ" },
            ],
            exception: [],
            doublereading: [
                { kanji: "蛇", reading: "ジャ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "知": {
        defaultReading: "チ",
        derivedKanji: {
            regular: [
                { kanji: "知", reading: "チ" },
                { kanji: "痴", reading: "チ" },
                { kanji: "智", reading: "チ" },
                { kanji: "踟", reading: "チ" },
                { kanji: "蜘", reading: "チ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "畜": {
        defaultReading: "チク",
        derivedKanji: {
            regular: [
                { kanji: "畜", reading: "チク" },
                { kanji: "蓄", reading: "チク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "玄",
            similarTo: "玆（ジ）"
        }
    },
    "龺": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "乾", reading: "カン" },
                { kanji: "幹", reading: "カン" },
                { kanji: "韓", reading: "カン" },
                { kanji: "翰", reading: "カン" }
            ],
            modified: [],
            exception: [
                { kanji: "戟", reading: "ゲキ" },
                { kanji: "斡", reading: "アツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "朝（チョウ）",
            containsRadical: "十（ジュウ）、日（ニチ or ジツ）",
            similarTo: null
        }
    },

    "朝": {
        defaultReading: "チョウ",
        derivedKanji: {
            regular: [
                { kanji: "朝", reading: "チョウ" },
                { kanji: "潮", reading: "チョウ" },
                { kanji: "嘲", reading: "チョウ" }
            ],
            modified: [
                { kanji: "廟", reading: "ビョウ" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "龺（カン）",
            similarTo: null
        }
    },
    "徴": {
        defaultReading: "チョウ",
        derivedKanji: {
            regular: [
                { kanji: "徴", reading: "チョウ" },
                { kanji: "懲", reading: "チョウ" },
                { kanji: "澂", reading: "チョウ" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "彳(left)山(top)攵(right)（ビ）",
            similarTo: null
        }
    },
    "彳(left)山(top)攵(right)": {
        defaultReading: "ビ",
        derivedKanji: {
            regular: [
                { kanji: "微", reading: "ビ" },
                { kanji: "薇", reading: "ビ" }
            ],
            modified: [
                { kanji: "黴", reading: "バイ" },
                { kanji: "徽", reading: "キ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "徴（チョウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "勇": {
        defaultReading: "ユウ",
        derivedKanji: {
            regular: [
                { kanji: "勇", reading: "ユウ" },
                { kanji: "湧", reading: "ユウ" }
            ],
            modified: [
                { kanji: "踴", reading: "ヨウ" }
],
            exception: [
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "力（リョク）、甬（ツウ）",
            similarTo: null
        }
    },
    "甬": {
        defaultReading: "ツウ",
        derivedKanji: {
            regular: [
                { kanji: "通", reading: "ツウ" },
                { kanji: "痛", reading: "ツウ" }
            ],
            modified: [
                { kanji: "桶", reading: "トウ" },
                { kanji: "樋", reading: "トウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "勇（ユウ）",
            containsRadical: "用（ヨウ）",
            similarTo: null
        }
    },
    "尼": {
        defaultReading: "ニ",
        derivedKanji: {
            regular: [
                { kanji: "尼", reading: "ニ" }
            ],
            modified: [
                { kanji: "怩", reading: "ジ" }
            ],
            exception: [
                { kanji: "泥", reading: "デイ" },
                { kanji: "昵", reading: "ジツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "貞": {
        defaultReading: "テイ",
        derivedKanji: {
            regular: [
                { kanji: "貞", reading: "テイ" },
                { kanji: "偵", reading: "テイ" },
                { kanji: "禎", reading: "テイ" },
                { kanji: "幀", reading: "テイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "是": {
        defaultReading: "テイ",
        derivedKanji: {
            regular: [
                { kanji: "提", reading: "テイ" },
                { kanji: "堤", reading: "テイ" }
            ],
            modified: [],
            exception: [
                { kanji: "是", reading: "ゼ" },
                { kanji: "題", reading: "ダイ" },
                { kanji: "醍", reading: "ダイ" },
                { kanji: "匙", reading: "シ" }

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "育(left)攵(right)": {
        defaultReading: "テツ",
        derivedKanji: {
            regular: [
                { kanji: "徹", reading: "テツ" },
                { kanji: "撤", reading: "テツ" },
                { kanji: "轍", reading: "テツ" },
                { kanji: "澈", reading: "テツ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "厶（コウ）",
            similarTo: null
        }
    },
    "占": {
        defaultReading: "テン",
        derivedKanji: {
            regular: [
                { kanji: "店", reading: "テン" },
                { kanji: "点", reading: "テン" },
                { kanji: "覘", reading: "テン" },
                { kanji: "霑", reading: "テン" },
                { kanji: "點", reading: "テン" }
            ],
            modified: [
                { kanji: "占", reading: "セン" },
                { kanji: "粘", reading: "ネン" },
                { kanji: "苫", reading: "セン" },
                { kanji: "拈", reading: "ネン or セン or デン" },
                { kanji: "砧", reading: "チン" },
                { kanji: "站", reading: "タン" },
                { kanji: "笘", reading: "セン or チョウ" },
                { kanji: "鮎", reading: "デン or ネン" },
                { kanji: "黏", reading: "ネン" }
            ],
            exception: [
                { kanji: "貼", reading: "チョウ" },
                { kanji: "帖", reading: "チョウ or ジョウ" },
                { kanji: "竊", reading: "セツ" }
            ],
            doublereading: [
                { kanji: "沾", reading: "セン or チョウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "卜（ボク）、口（コウ）",
            similarTo: null
        }
    },
    "到": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "到", reading: "トウ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "倒", reading: "ドウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "厶（コウ）、至（チ）",
            similarTo: "屋（アク）"
        }
    },
    "唐": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "唐", reading: "トウ" },
                { kanji: "糖", reading: "トウ" },
                { kanji: "塘", reading: "トウ" },
                { kanji: "溏", reading: "トウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "冘": {
        defaultReading: "チン",
        derivedKanji: {
            regular: [
                {
                    kanji: "沈",
                    reading: "チン"
                },
                {
                    kanji: "枕",
                    reading: "チン"
                },
                {
                    kanji: "鴆",
                    reading: "チン"
                }
            ],
            modified: [
                {
                    kanji: "耽",
                    reading: "タン"
                },
                {
                    kanji: "酖",
                    reading: "タン"
                },
                {
                    kanji: "眈",
                    reading: "タン"
                }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "荅 or 答": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "搭", reading: "トウ" },
                { kanji: "塔", reading: "トウ" },
                { kanji: "鞳", reading: "トウ" },
                { kanji: "答", reading: "トウ" },
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "箚", reading: "サツ" }

            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "然": {
        defaultReading: "ネン",
        derivedKanji: {
            regular: [
                { kanji: "燃", reading: "ネン" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "然", reading: "ゼン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）",
            similarTo: null
        }
    },
    "暴": {
        defaultReading: "バク",
        derivedKanji: {
            regular: [
                { kanji: "爆", reading: "バク" },
                { kanji: "曝", reading: "バク" },
                { kanji: "瀑", reading: "バク" }
            ],
            modified: [],
            exception: [
            ],
            doublereading: [
                { kanji: "暴", reading: "ボウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "般": {
        defaultReading: "ハン",
        derivedKanji: {
            regular: [
                { kanji: "般", reading: "ハン" },
                { kanji: "搬", reading: "ハン" },
                { kanji: "槃", reading: "ハン" }
            ],
            modified: [
                { kanji: "盤", reading: "バン" },
                { kanji: "磐", reading: "バン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "庄": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "庄", reading: "ショウ" },
                { kanji: "粧", reading: "ショウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "眉": {
        defaultReading: "ビ",
        derivedKanji: {
            regular: [
                { kanji: "眉", reading: "ビ" },
                { kanji: "媚", reading: "ビ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "殷": {
        defaultReading: "イン",
        derivedKanji: {
            regular: [
                { kanji: "殷", reading: "イン" },
                { kanji: "慇", reading: "イン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "比": {
        defaultReading: "ヒ",
        derivedKanji: {
            regular: [
                { kanji: "比", reading: "ヒ" },
                { kanji: "批", reading: "ヒ" },
                { kanji: "庇", reading: "ヒ" },
                { kanji: "屁", reading: "ヒ" },
                { kanji: "砒", reading: "ヒ" },
                { kanji: "秕", reading: "ヒ" },
                { kanji: "妣", reading: "ヒ" },
                { kanji: "蓖", reading: "ヒ" },
                { kanji: "紕", reading: "ヒ" },
                { kanji: "粃", reading: "ヒ" },
                { kanji: "豼", reading: "ヒ" },
                { kanji: "貔", reading: "ヒ" }
            ],
            modified: [
                { kanji: "毘", reading: "ビ" },
                { kanji: "枇", reading: "ビ" },
                { kanji: "琵", reading: "ビ" },
                { kanji: "陛", reading: "ヘイ" },
                { kanji: "篦", reading: "ヘイ" },
                { kanji: "箆", reading: "ヘイ or ハイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "皆（カイ）、麗（レイ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "皆": {
        defaultReading: "カイ",
        derivedKanji: {
            regular: [
                { kanji: "皆", reading: "カイ" },
                { kanji: "階", reading: "カイ" },
                { kanji: "楷", reading: "カイ" },
                { kanji: "諧", reading: "カイ" },
                { kanji: "偕", reading: "カイ" },
                { kanji: "揩", reading: "カイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "比（ヒ）",
            similarTo: null
        }
    },
    "畢": {
        defaultReading: "ヒツ",
        derivedKanji: {
            regular: [
                { kanji: "畢", reading: "ヒツ" },
                { kanji: "篳", reading: "ヒツ" },
                { kanji: "蹕", reading: "ヒツ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "田（デン）",
            similarTo: "華（カ）"
        }
    },

    "華": {
        defaultReading: "カ",
        derivedKanji: {
            regular: [
                { kanji: "華", reading: "カ" },
                { kanji: "嘩", reading: "カ" },
                { kanji: "樺", reading: "カ" },
                { kanji: "譁", reading: "カ" }
            ],
            modified: [],
            exception: [
                { kanji: "曄", reading: "ヨウ" },
                { kanji: "燁", reading: "ヨウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "畢（ヒツ）"
        }
    },
    "于": {
        defaultReading: "ウ",
        derivedKanji: {
            regular: [
                { kanji: "于", reading: "ウ" },
                { kanji: "宇", reading: "ウ" },
                { kanji: "芋", reading: "ウ" },
                { kanji: "迂", reading: "ウ" },
                { kanji: "紆", reading: "ウ" }
            ],
            modified: [
                { kanji: "汚", reading: "オ" }
            ],
            exception: [
                { kanji: "樗", reading: "チョ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "夷": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "夷", reading: "イ" },
                { kanji: "姨", reading: "イ" },
                { kanji: "痍", reading: "イ" },
                { kanji: "洟", reading: "イ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "弓（キュウ）",
            similarTo: null
        }
    },

    "弓": {
        defaultReading: "キュウ",
        derivedKanji: {
            regular: [
                { kanji: "弓", reading: "キュウ" },
                { kanji: "穹", reading: "キュウ" },
                { kanji: "躬", reading: "キュウ" },
                { kanji: "窮", reading: "キュウ" }
            ],
            modified: [
                { kanji: "繦", reading: "キョウ" }
            ],
            exception: [
                { kanji: "引", reading: "イン" },
                { kanji: "蚓", reading: "イン" },
                { kanji: "弔", reading: "チョウ" },
                { kanji: "吊", reading: "チョウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "弯（ワン）、弱（ジャク）、夷（イ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "孚": {
        defaultReading: "フ",
        derivedKanji: {
            regular: [
                {
                    kanji: "孚",
                    reading: "フ"
                },
                {
                    kanji: "浮",
                    reading: "フ"
                },
                {
                    kanji: "孵",
                    reading: "フ"
                },
                {
                    kanji: "郛",
                    reading: "フ"
                },
                {
                    kanji: "艀",
                    reading: "フ"
                },
                {
                    kanji: "桴",
                    reading: "フ"
                },
                {
                    kanji: "蜉",
                    reading: "フ"
                },
                {
                    kanji: "俘",
                    reading: "フ"
                }
            ],
            modified: [],
            exception: [
                {
                    kanji: "乳",
                    reading: "ニュウ"
                },
                {
                    kanji: "殍",
                    reading: "ヒョウ"
                }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "子（シ）",
            similarTo: null
        }
    },
    "弯": {
        defaultReading: "ワン",
        derivedKanji: {
            regular: [
                { kanji: "弯", reading: "ワン" },
                { kanji: "湾", reading: "ワン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "弓（キュウ）、亦（セキ）",
            similarTo: null
        }
    },
    "䜌": {
            defaultReading: "ラン",
            derivedKanji: {
                regular: [
                    { kanji: "巒", reading: "ラン" },
                    { kanji: "欒", reading: "ラン" },
                    { kanji: "鑾", reading: "ラン" },
                    { kanji: "鸞", reading: "ラン" },
                ],
                modified: [

                    { kanji: "彎", reading: "ワン" },
                    { kanji: "灣", reading: "ワン" },
                    { kanji: "攣", reading: "レン" },
                    { kanji: "戀", reading: "レン" },
                    { kanji: "臠", reading: "レン" },
                    { kanji: "蠻", reading: "バン" },
                ],
                exception: [
                    { kanji: "變", reading: "ヘン" },
                ],
                doublereading: []
            },
            notes: {
                isContainedIn: null,
                containsRadical: null,
                similarTo: null
            }
        },
    "弱": {
        defaultReading: "ジャク",
        derivedKanji: {
            regular: [
                { kanji: "弱", reading: "ジャク" },
                { kanji: "搦", reading: "ジャク" },
                { kanji: "蒻", reading: "ジャク" },
            ],
            modified: [
                { kanji: "嫋", reading: "ジョウ" },
            ],
            exception: [
                { kanji: "溺", reading: "デキ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "弓（キュウ）",
            similarTo: null
        }
    },
    "票": {
        defaultReading: "ヒョウ",
        derivedKanji: {
            regular: [
                { kanji: "票", reading: "ヒョウ" },
                { kanji: "漂", reading: "ヒョウ" },
                { kanji: "標", reading: "ヒョウ" },
                { kanji: "瓢", reading: "ヒョウ" },
                { kanji: "剽", reading: "ヒョウ" },
                { kanji: "嫖", reading: "ヒョウ" },
                { kanji: "慓", reading: "ヒョウ" },
                { kanji: "縹", reading: "ヒョウ" },
                { kanji: "飄", reading: "ヒョウ" },
                { kanji: "飃", reading: "ヒョウ" },
                { kanji: "驃", reading: "ヒョウ" },
                { kanji: "鰾", reading: "ヒョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "平": {
        defaultReading: "ヘイ",
        derivedKanji: {
            regular: [
                { kanji: "平", reading: "ヘイ" },
                { kanji: "坪", reading: "ヘイ" },
            ],
            modified: [
                { kanji: "評", reading: "ヒョウ" }
            ],
            exception: [
                { kanji: "秤", reading: "ショウ" }
            ],
            doublereading: [
                { kanji: "鮃", reading: "ヒョウ" },
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "亜 or 亞": {
        defaultReading: "ア",
        derivedKanji: {
            regular: [
                { kanji: "亜", reading: "ア" },
                { kanji: "啞", reading: "ア" },
                { kanji: "椏", reading: "ア" },
                { kanji: "錏", reading: "ア" },
                { kanji: "堊", reading: "ア" }
            ],
            modified: [
                { kanji: "悪", reading: "アク or オ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: "垔（エン）"
        }
    },
    "出": {
        defaultReading: "シュツ",
        derivedKanji: {
            regular: [
                { kanji: "出", reading: "シュツ" }
            ],
            modified: [
                { kanji: "拙", reading: "セツ" },
                { kanji: "黜", reading: "チュツ" },
                { kanji: "祟", reading: "スイ" },
                { kanji: "咄", reading: "トツ" },
                { kanji: "柮", reading: "トツ" }

            ],
            exception: [
                { kanji: "朏", reading: "ヒ or ハイ" },
                { kanji: "糶", reading: "チョウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "雁": {
        defaultReading: "ガン",
        derivedKanji: {
            regular: [
                { kanji: "雁", reading: "ガン" },
                { kanji: "贋", reading: "ガン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "布": {
        defaultReading: "フ",
        derivedKanji: {
            regular: [
                { kanji: "布", reading: "フ" },
                { kanji: "怖", reading: "フ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "希（キ）",
            containsRadical: null,
            similarTo: "市（シ）"
        }
    },
    "甾": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "輜", reading: "シ" },
                { kanji: "淄", reading: "シ" },
                { kanji: "鯔", reading: "シ" },
                { kanji: "錙", reading: "シ" },
                { kanji: "緇", reading: "シ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "夫": {
        defaultReading: "フ",
        derivedKanji: {
            regular: [
                { kanji: "夫", reading: "フ" },
                { kanji: "扶", reading: "フ" },
                { kanji: "趺", reading: "フ" },
                { kanji: "芙", reading: "フ" },
                { kanji: "麩", reading: "フ" },
                { kanji: "畉", reading: "フ" },
                { kanji: "麸", reading: "フ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "並": {
        defaultReading: "フ",
        derivedKanji: {
            regular: [
                { kanji: "普", reading: "フ" },
                { kanji: "譜", reading: "フ" }
            ],
            modified: [
                { kanji: "並", reading: "ヘイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "日（ニチ or ジツ）、晋 or 晉（シン）",
            similarTo: null
        }
    },
    "晋 or 晉": {
        defaultReading: "シン",
        derivedKanji: {
            regular: [
                { kanji: "晋", reading: "シン" },
                { kanji: "晉", reading: "シン" },
                { kanji: "縉", reading: "シン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "並（フ）",
            containsRadical: "日（ニチ or ジツ）",
            similarTo: null
        }
    },

    "离": {
        defaultReading: "リ",
        derivedKanji: {
            regular: [
                { kanji: "離", reading: "リ" },
                { kanji: "籬", reading: "リ" },
                { kanji: "漓", reading: "リ" },
                { kanji: "璃", reading: "リ" }
            ],
            modified: [
                { kanji: "离", reading: "チ" },
                { kanji: "魑", reading: "チ" }
            ],
            exception: [
                { kanji: "禽", reading: "キン" },
                { kanji: "檎", reading: "ゴ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "丙": {
        defaultReading: "ヘイ",
        derivedKanji: {
            regular: [
                { kanji: "丙", reading: "ヘイ" },
                { kanji: "柄", reading: "ヘイ" }
            ],
            modified: [
                { kanji: "病", reading: "ビョウ" }
            ],
            exception: [
                { kanji: "陋", reading: "ロウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "栗": {
        defaultReading: "リツ",
        derivedKanji: {
            regular: [
                { kanji: "栗", reading: "リツ" },
                { kanji: "慄", reading: "リツ" }
            ],
            modified: [
                { kanji: "篥", reading: "リキ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "并": {
        defaultReading: "ヘイ",
        derivedKanji: {
            regular: [
                { kanji: "併", reading: "ヘイ" },
                { kanji: "塀", reading: "ヘイ" },
                { kanji: "餅", reading: "ヘイ" }
            ],
            modified: [
                { kanji: "絣", reading: "ホウ" }
            ],
            exception: [
                { kanji: "瓶", reading: "ビン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "敝": {
        defaultReading: "ヘイ",
        derivedKanji: {
            regular: [
                { kanji: "幣", reading: "ヘイ" },
                { kanji: "弊", reading: "ヘイ" },
                { kanji: "蔽", reading: "ヘイ" },
                { kanji: "敝", reading: "ヘイ" },
                { kanji: "斃", reading: "ヘイ" },
                { kanji: "幤", reading: "ヘイ" }
            ],
            modified: [
                { kanji: "瞥", reading: "ベツ" },
                { kanji: "暼", reading: "ヘツ or ヘチ" },
                { kanji: "鼈", reading: "ベツ or ヘツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "辟": {
        defaultReading: "ヘキ",
        derivedKanji: {
            regular: [
                { kanji: "壁", reading: "ヘキ" },
                { kanji: "癖", reading: "ヘキ" },
                { kanji: "璧", reading: "ヘキ" },
                { kanji: "僻", reading: "ヘキ" },
                { kanji: "劈", reading: "ヘキ" },
                { kanji: "躄", reading: "ヘキ" },
            ],
            modified: [
                { kanji: "辟", reading: "ヘイ" },
                { kanji: "嬖", reading: "ヘイ" },
                { kanji: "薜", reading: "ヘイ" },
                { kanji: "避", reading: "ヒ" },
                { kanji: "臂", reading: "ヒ" },
                { kanji: "譬", reading: "ヒ" },

                { kanji: "檗", reading: "ハク or ビャク" },
                { kanji: "蘗", reading: "ハク or ビャク" },

            ],
            exception: [],
            doublereading: [
            { kanji: "擘", reading: "ハク or ヒャク" },
            { kanji: "甓", reading: "ビャク" },
            { kanji: "闢", reading: "ビャク" },
            { kanji: "襞", reading: "ヒャク" },
            { kanji: "霹", reading: "ヒャク" },
]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "免": {
        defaultReading: "ベン",
        derivedKanji: {
            regular: [
                { kanji: "娩", reading: "ベン" },
                { kanji: "勉", reading: "ベン" },
                { kanji: "冕", reading: "ベン" },
                { kanji: "鮸", reading: "ベン" }
            ],
            modified: [
                { kanji: "免", reading: "メン" },
                { kanji: "晩", reading: "バン" },
                { kanji: "挽", reading: "バン" },
                { kanji: "輓", reading: "バン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "奉": {
        defaultReading: "ホウ",
        derivedKanji: {
            regular: [
                { kanji: "奉", reading: "ホウ" },
                { kanji: "俸", reading: "ホウ" },
                { kanji: "捧", reading: "ホウ" }
            ],
            modified: [
                { kanji: "棒", reading: "ボウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "夭（ヨウ）"
        }
    },
    "昷": {
        defaultReading: "オン",
        derivedKanji: {
            regular: [
                { kanji: "温", reading: "オン" },
                { kanji: "瘟", reading: "オン" }
            ],
            modified: [
                { kanji: "饂", reading: "ウン" },
                { kanji: "褞", reading: "ウン" },
                { kanji: "縕", reading: "ウン" },
                { kanji: "蘊", reading: "ウン" },
                { kanji: "慍", reading: "ウン" },
                { kanji: "韞", reading: "ウン" },
                { kanji: "媼", reading: "オウ" },
                { kanji: "膃", reading: "オツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "冒（ボウ）、昌（ショウ）"
        }
    },
    "冒": {
        defaultReading: "ボウ",
        derivedKanji: {
            regular: [
                { kanji: "冒", reading: "ボウ" },
                { kanji: "帽", reading: "ボウ" }
            ],
            modified: [],
            exception: [
                { kanji: "瑁", reading: "マイ" }
            ],
            doublereading: [
                { kanji: "勗", reading: "キョク" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "昌（ショウ）、昷（オン）"
        }
    },
    "某": {
        defaultReading: "ボウ",
        derivedKanji: {
            regular: [
                { kanji: "某", reading: "ボウ" },
                { kanji: "謀", reading: "ボウ" }
            ],
            modified: [
                { kanji: "媒", reading: "バイ" },
                { kanji: "楳", reading: "バイ" },
                { kanji: "煤", reading: "バイ" },
                { kanji: "禖", reading: "バイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "甘（カン）",
            similarTo: null
        }
    },
    "闌": {
        defaultReading: "ラン",
        derivedKanji: {
            regular: [
                {
                    kanji: "闌",
                    reading: "ラン"
                },
                {
                    kanji: "欄",
                    reading: "ラン"
                },
                {
                    kanji: "蘭",
                    reading: "ラン"
                },
                {
                    kanji: "襴",
                    reading: "ラン"
                },
                {
                    kanji: "瀾",
                    reading: "ラン"
                },
                {
                    kanji: "爛",
                    reading: "ラン"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "東（トウ）、門（モン）",
            similarTo: null
        }
    },
    "菐": {
        defaultReading: "ボク",
        derivedKanji: {
            regular: [
                { kanji: "僕", reading: "ボク" },
                { kanji: "蹼", reading: "ボク" },
                { kanji: "樸", reading: "ボク" }
            ],
            modified: [],
            exception: [
                { kanji: "璞", reading: "ハク" }
            ],
            doublereading: [
                { kanji: "撲", reading: "モウ" },
                { kanji: "濮", reading: "ホク" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "末": {
        defaultReading: "マツ",
        derivedKanji: {
            regular: [
                { kanji: "末", reading: "マツ" },
                { kanji: "抹", reading: "マツ" },
                { kanji: "沫", reading: "マツ" },
                { kanji: "秣", reading: "マツ" },
                { kanji: "茉", reading: "マツ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "未（ミ）、本（ホン）"
        }
    },
    "曼": {
        defaultReading: "マン",
        derivedKanji: {
            regular: [
                { kanji: "曼", reading: "マン" },
                { kanji: "漫", reading: "マン" },
                { kanji: "慢", reading: "マン" },
                { kanji: "鏝", reading: "マン" },
                { kanji: "饅", reading: "マン" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "蔓", reading: "バン" },
                { kanji: "幔", reading: "バン" },
                { kanji: "縵", reading: "バン" },
                { kanji: "謾", reading: "バン" },
                { kanji: "鬘", reading: "バン" },
                { kanji: "鰻", reading: "バン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "民": {
        defaultReading: "ミン",
        derivedKanji: {
            regular: [
                { kanji: "民", reading: "ミン" },
                { kanji: "眠", reading: "ミン" }
            ],
            modified: [
                { kanji: "罠", reading: "ビン" }
            ],
            exception: [],
            doublereading: [
                { kanji: "緡", reading: "ビン or コン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "艮（コン）"
        }
    },
    "矛": {
        defaultReading: "ム",
        derivedKanji: {
            regular: [
                { kanji: "矛", reading: "ム" },
                { kanji: "務", reading: "ム" },
                { kanji: "霧", reading: "ム" }
            ],
            modified: [],
            exception: [
                { kanji: "袤", reading: "ボウ" },
                { kanji: "楙", reading: "ボウ" },
                { kanji: "懋", reading: "ボウ" },
                { kanji: "茅", reading: "ボウ or ミョウ" }
            ],
            doublereading: [
                { kanji: "鶩", reading: "ボク or ブ" }
            ]
        },
        notes: {
            isContainedIn: "矞（イツ）、柔（ジュウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "明": {
        defaultReading: "メイ",
        derivedKanji: {
            regular: [
                { kanji: "明", reading: "メイ" },
                { kanji: "盟", reading: "メイ" }
            ],
            modified: [],
            exception: [
                { kanji: "萌", reading: "ホウ" }

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "毛": {
        defaultReading: "モウ",
        derivedKanji: {
            regular: [
                { kanji: "毛", reading: "モウ" },
                { kanji: "耗", reading: "モウ" },
                { kanji: "耄", reading: "モウ" }
            ],
            modified: [
                { kanji: "旄", reading: "ボウ" },
                { kanji: "髦", reading: "ボウ" }
            ],
            exception: [
                { kanji: "尾", reading: "ビ" },
                { kanji: "梶", reading: "ビ" },
                { kanji: "毳", reading: "ゼイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "乇（タク）"
        }
    },
    "文": {
        defaultReading: "モン",
        derivedKanji: {
            regular: [
                { kanji: "紋", reading: "モン" }
            ],
            modified: [],
            exception: [
                { kanji: "閔", reading: "ビン" },
                { kanji: "憫", reading: "ビン" },
                { kanji: "吝", reading: "リン" },
                { kanji: "虔", reading: "ケン" },
                { kanji: "紊", reading: "ビン or ブン" },
                { kanji: "蚊", reading: "ブン" }
            ],
            doublereading: [
                { kanji: "文", reading: "ブン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "鬥": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "鬥", reading: "トウ" },
                { kanji: "鬪", reading: "トウ" }
            ],
            modified: [
                { kanji: "鬧", reading: "ドウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "門（モン）"
        }
    },
    "閏": {
        defaultReading: "ジュン",
        derivedKanji: {
            regular: [
                { kanji: "閏", reading: "ジュン" },
                { kanji: "潤", reading: "ジュン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "門（モン）、王（オウ）",
            similarTo: null
        }
    },

    "門": {
        defaultReading: "モン",
        derivedKanji: {
            regular: [
                { kanji: "門", reading: "モン" },
                { kanji: "問", reading: "モン" },
                { kanji: "悶", reading: "モン" }
            ],
            modified: [
                { kanji: "聞", reading: "ブン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "闌（ラン）、閵（リン）、閏（ジュン）",
            containsRadical: null,
            similarTo: "鬥（トウ）"
        }
    },
    "黽": {
        defaultReading: "ジョウ",
        derivedKanji: {
            regular: [
                { kanji: "縄", reading: "ジョウ" },
                { kanji: "繩", reading: "ジョウ" }
            ],
            modified: [
                { kanji: "黽", reading: "ボウ or ビン" },
                { kanji: "竃", reading: "ソウ" },
                { kanji: "蠅", reading: "ヨウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "閵": {
        defaultReading: "リン",
        derivedKanji: {
            regular: [
                { kanji: "閵", reading: "リン" },
                { kanji: "藺", reading: "リン" },
                { kanji: "躙", reading: "リン" },
                { kanji: "躪", reading: "リン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "門（モン）、隹（スイ）",
            similarTo: null
        }
    },

    "憂": {
        defaultReading: "ユウ",
        derivedKanji: {
            regular: [
                { kanji: "憂", reading: "ユウ" },
                { kanji: "優", reading: "ユウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "予": {
        defaultReading: "ヨ",
        derivedKanji: {
            regular: [
                { kanji: "予", reading: "ヨ" },
                { kanji: "預", reading: "ヨ" }
            ],
            modified: [
                { kanji: "野", reading: "ヤ" },
                { kanji: "序", reading: "ジョ" },
                { kanji: "抒", reading: "ジョ" },
                { kanji: "舒", reading: "ジョ" },
                { kanji: "杼", reading: "チョ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "容": {
        defaultReading: "ヨウ",
        derivedKanji: {
            regular: [
                { kanji: "容", reading: "ヨウ" },
                { kanji: "溶", reading: "ヨウ" },
                { kanji: "蓉", reading: "ヨウ" },
                { kanji: "熔", reading: "ヨウ" },
                { kanji: "鎔", reading: "ヨウ" },
                { kanji: "榕", reading: "ヨウ" }




            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "谷（ヨク）",
            similarTo: null
        }
    },
    "要": {
        defaultReading: "ヨウ",
        derivedKanji: {
            regular: [
                { kanji: "要", reading: "ヨウ" },
                { kanji: "腰", reading: "ヨウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "一(top)彡(middle)缶(bottom) or 䍃": {
        defaultReading: "ヨウ",
        derivedKanji: {
            regular: [
                { kanji: "揺", reading: "ヨウ" },
                { kanji: "謡", reading: "ヨウ" },
                { kanji: "遥", reading: "ヨウ" },
                { kanji: "䍃", reading: "ヨウ" },
                { kanji: "窰", reading: "ヨウ" },
                { kanji: "瑶", reading: "ヨウ" },
                { kanji: "鰩", reading: "ヨウ" },
                { kanji: "徭", reading: "ヨウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "缶（カン）",
            similarTo: null
        }
    },
    "頼 or 賴": {
        defaultReading: "ライ",
        derivedKanji: {
            regular: [
                { kanji: "頼", reading: "ライ" },
                { kanji: "瀬", reading: "ライ" },
                { kanji: "籟", reading: "ライ" },
                { kanji: "癩", reading: "ライ" }
            ],
            modified: [
                { kanji: "懶", reading: "ラン" },
                { kanji: "嬾", reading: "ラン" }
            ],
            exception: [
                { kanji: "獺", reading: "ダツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "束（ソク）",
            similarTo: "東（トウ）、剌（ラツ）"
        }
    },
    "㐬": {
        defaultReading: "リュウ",
        derivedKanji: {
            regular: [
                { kanji: "流", reading: "リュウ" },
                { kanji: "琉", reading: "リュウ" },
                { kanji: "硫", reading: "リュウ" },
                { kanji: "旒", reading: "リュウ" }
            ],
            modified: [],
            exception: [
                { kanji: "疏", reading: "ソ" },
                { kanji: "梳", reading: "ソ" },
                { kanji: "毓", reading: "イク" },
                { kanji: "蔬", reading: "ソ or ショ" },
                { kanji: "醯", reading: "ケイ or カイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "厶（コウ）",
            similarTo: "充（ジュウ）"
        }
    },
    "量": {
        defaultReading: "リョウ",
        derivedKanji: {
            regular: [
                { kanji: "量", reading: "リョウ" },
                { kanji: "糧", reading: "リョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "里（リ）",
            similarTo: "童（ドウ）",
        }
    },
    "龠": {
        defaultReading: "ヤク",
        derivedKanji: {
            regular: [
                { kanji: "龠", reading: "ヤク" },
                { kanji: "籥", reading: "ヤク" },
                { kanji: "鑰", reading: "ヤク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "侖（リン）",
            similarTo: null
        }
    },

    "侖": {
        defaultReading: "リン",
        derivedKanji: {
            regular: [
                { kanji: "輪", reading: "リン" },
                { kanji: "倫", reading: "リン" },
                { kanji: "棆", reading: "リン" }
            ],
            modified: [
                { kanji: "論", reading: "ロン" },
                { kanji: "崙", reading: "ロン" },
                { kanji: "崘", reading: "ロン" }
            ],
            exception: [],
            doublereading: [
                { kanji: "侖", reading: "ロン" },
                { kanji: "淪", reading: "ロン" },
                { kanji: "綸", reading: "カン" }
            ]
        },
        notes: {
            isContainedIn: "龠（ヤク）",
            containsRadical: null,
            similarTo: null
        }
    },
    "录 or 彔": {
        defaultReading: "ロク",
        derivedKanji: {
            regular: [
                { kanji: "録", reading: "ロク" },
                { kanji: "禄", reading: "ロク" },
                { kanji: "碌", reading: "ロク" },
                { kanji: "彔", reading: "ロク" },
                { kanji: "祿", reading: "ロク" },
                { kanji: "錄", reading: "ロク" },
            ],
            modified: [
                { kanji: "菉", reading: "リョク" }
            ],
            exception: [
                { kanji: "剥", reading: "ハク" },
                { kanji: "剝", reading: "ハク" },

            ],
            doublereading: [
                { kanji: "緑", reading: "リョク" },
                { kanji: "綠", reading: "リョク" },

            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "乗": {
        defaultReading: "ジョウ",
        derivedKanji: {
            regular: [
                { kanji: "乗", reading: "ジョウ" },
                { kanji: "剰", reading: "ジョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "困": {
        defaultReading: "コン",
        derivedKanji: {
            regular: [
                { kanji: "困", reading: "コン" },
                { kanji: "悃", reading: "コン" },
                { kanji: "梱", reading: "コン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "木": {
        defaultReading: "モク",
        derivedKanji: {
            regular: [
                { kanji: "沐", reading: "モク" },
                { kanji: "杢", reading: "モク" }
            ],
            modified: [],
            exception: [
                { kanji: "休", reading: "キュウ" },
                { kanji: "閑", reading: "カン" },
                { kanji: "困", reading: "コン" },
                { kanji: "宋", reading: "ソウ" },
                { kanji: "床", reading: "ショウ" }
            ],
            doublereading: [
                { kanji: "木", reading: "ボク" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "聿": {
        defaultReading: "ヒツ",
        derivedKanji: {
            regular: [
                { kanji: "筆", reading: "ヒツ" }
            ],
            modified: [
                { kanji: "律", reading: "リツ" },
                { kanji: "聿", reading: "イツ" }
            ],
            exception: [
                { kanji: "津", reading: "シン" },
                { kanji: "書", reading: "ショ" }

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "建（ケン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "夬": {
        defaultReading: "ケツ",
        derivedKanji: {
            regular: [
                { kanji: "決", reading: "ケツ" },
                { kanji: "訣", reading: "ケツ" },
                { kanji: "刔", reading: "ケツ" },
                { kanji: "抉", reading: "ケツ" }
            ],
            modified: [
                { kanji: "快", reading: "カイ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "夬", reading: "カイ" },
                { kanji: "决", reading: "ケチ" },
                { kanji: "袂", reading: "ベイ" },
                { kanji: "缺", reading: "ケン" },
                { kanji: "鴃", reading: "ケイ or ゲキ or ケキ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）",
            similarTo: null
        }
    },
    "段": {
        defaultReading: "ダン",
        derivedKanji: {
            regular: [
                { kanji: "段", reading: "ダン" }
            ],
            modified: [
                { kanji: "鍛", reading: "タン" },
                { kanji: "緞", reading: "タン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "叔": {
        defaultReading: "シュク",
        derivedKanji: {
            regular: [
                { kanji: "叔", reading: "シュク" },
                { kanji: "淑", reading: "シュク" },
                { kanji: "菽", reading: "シュク" }
            ],
            modified: [
                { kanji: "寂", reading: "ジャク" },
                { kanji: "椒", reading: "ショウ" }
            ],
            exception: [
                { kanji: "戚", reading: "セキ" },
                { kanji: "督", reading: "トク" }
            ],
            doublereading: [
                { kanji: "俶", reading: "テキ" },
                { kanji: "槭", reading: "セキ" },
                { kanji: "蹙", reading: "セキ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "余（ジョ）"
        }
    },


    "留 or 卯": {
        defaultReading: "リュウ",
        derivedKanji: {
            regular: [
                { kanji: "溜", reading: "リュウ" },
                { kanji: "瘤", reading: "リュウ" },
                { kanji: "柳", reading: "リュウ" }
            ],
            modified: [
                { kanji: "瑠", reading: "ル" },
                { kanji: "聊", reading: "リョウ" },

            ],
            exception: [],
            doublereading: [
                { kanji: "留", reading: "ル" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "冊": {
        defaultReading: "サツ",
        derivedKanji: {
            regular: [
                { kanji: "冊", reading: "サツ" }
            ],
            modified: [
                { kanji: "柵", reading: "サク" },
                { kanji: "珊", reading: "サン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "若": {
        defaultReading: "ジャク",
        derivedKanji: {
            regular: [
                { kanji: "惹", reading: "ジャク" }
            ],
            modified: [
                { kanji: "諾", reading: "ダク" }
            ],
            exception: [
                { kanji: "匿", reading: "トク" },
                { kanji: "慝", reading: "トク" }

            ],
            doublereading: [
                { kanji: "若", reading: "ニャク" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "名": {
        defaultReading: "メイ",
        derivedKanji: {
            regular: [
                { kanji: "名", reading: "メイ" },
                { kanji: "銘", reading: "メイ" },
                { kanji: "茗", reading: "メイ" },
                { kanji: "酩", reading: "メイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },

    "彐(top)冖(middle)又(bottom)": {
        defaultReading: "シン",
        derivedKanji: {
            regular: [
                { kanji: "寝", reading: "シン" },
                { kanji: "侵", reading: "シン" },
                { kanji: "浸", reading: "シン" },
                { kanji: "駸", reading: "シン" },
                { kanji: "寢", reading: "シン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "𠬝": {
        defaultReading: "ホウ",
        derivedKanji: {
            regular: [
                { kanji: "報", reading: "ホウ" }
            ],
            modified: [
                { kanji: "服", reading: "フク" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "夜": {
        defaultReading: "ヤ",
        derivedKanji: {
            regular: [
                { kanji: "夜", reading: "ヤ" },
                { kanji: "鵺", reading: "ヤ" }
            ],
            modified: [],
            exception: [
                { kanji: "液", reading: "エキ" },
                { kanji: "腋", reading: "エキ" },
                { kanji: "掖", reading: "エキ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "耆": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "嗜", reading: "シ" },
                { kanji: "蓍", reading: "シ" }
            ],
            modified: [
                { kanji: "鰭", reading: "キ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "耆", reading: "キ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "亦": {
        defaultReading: "セキ",
        derivedKanji: {
            regular: [
                { kanji: "赤", reading: "セキ" },
                { kanji: "跡", reading: "セキ" },
                { kanji: "迹", reading: "セキ" }
            ],
            modified: [
                { kanji: "奕", reading: "エキ" },
                { kanji: "弈", reading: "エキ" }
            ],
            exception: [
                { kanji: "変", reading: "ヘン" },
                { kanji: "恋", reading: "レン" },
                { kanji: "蛮", reading: "バン" },
                { kanji: "赦", reading: "シャ" },
                { kanji: "嚇", reading: "カク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "弯（ワン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "丘": {
        defaultReading: "キュウ",
        derivedKanji: {
            regular: [
                { kanji: "丘", reading: "キュウ" },
                { kanji: "邱", reading: "キュウ" },
                { kanji: "蚯", reading: "キュウ" }
            ],
            modified: [
                { kanji: "駈", reading: "ク" }
            ],
            exception: [
                { kanji: "岳", reading: "ガク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },


    "角": {
        defaultReading: "カイ",
        derivedKanji: {
            regular: [
                { kanji: "解", reading: "カイ" },
                { kanji: "蟹", reading: "カイ" },
                { kanji: "廨", reading: "カイ" },
                { kanji: "懈", reading: "カイ" },
                { kanji: "邂", reading: "カイ" }
            ],
            modified: [
                { kanji: "斛", reading: "コク" },
                { kanji: "槲", reading: "コク" },
                { kanji: "角", reading: "カク" },
                { kanji: "桷", reading: "カク" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "韱": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                { kanji: "繊", reading: "セン" },
                { kanji: "籤", reading: "セン" },
                { kanji: "殲", reading: "セン" },
                { kanji: "孅", reading: "セン" }
            ],
            modified: [
                { kanji: "懺", reading: "ザン" },
                { kanji: "讖", reading: "シン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "韭（キュウ）",
            similarTo: "戠（シキ）、𢦏（サイ）"
        }
    },

    "𢦏": {
        defaultReading: "サイ",
        derivedKanji: {
            regular: [
                { kanji: "裁", reading: "サイ" },
                { kanji: "栽", reading: "サイ" },
                { kanji: "載", reading: "サイ" },
                { kanji: "哉", reading: "サイ" },
                { kanji: "烖", reading: "サイ" }
            ],
            modified: [
                { kanji: "戴", reading: "ダイ" },
                { kanji: "繊", reading: "セン" },
                { kanji: "截", reading: "セツ" },
                { kanji: "纎", reading: "セン" },
                { kanji: "纖", reading: "セン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "戠（シキ）、韱（セン）"
        }
    },
    "悉": {
        defaultReading: "シツ",
        derivedKanji: {
            regular: [
                { kanji: "悉", reading: "シツ" },
                { kanji: "蟋", reading: "シツ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "釆（ハン）",
            similarTo: null
        }
    },


    "釆": {
        defaultReading: "ハン",
        derivedKanji: {
            regular: [
                { kanji: "藩", reading: "ハン" },
                { kanji: "蹯", reading: "ハン" },
                { kanji: "膰", reading: "ハン" },
                { kanji: "燔", reading: "ハン" },
                { kanji: "幡", reading: "ハン" },
                { kanji: "播", reading: "ハン" },
                { kanji: "釆", reading: "ハン" },
                { kanji: "潘", reading: "ハン" },
                { kanji: "蟠", reading: "ハン" },
                { kanji: "鐇", reading: "ハン" }
            ],
            modified: [
                { kanji: "番", reading: "バン" },
                { kanji: "翻", reading: "ホン" }
            ],
            exception: [
                { kanji: "審", reading: "シン" },
                { kanji: "瀋", reading: "シン" }
            ],
            doublereading: [
                { kanji: "蕃", reading: "バン" },
                { kanji: "旙", reading: "ヘン" },
                { kanji: "繙", reading: "ホン" },
                { kanji: "飜", reading: "ホン" },
                { kanji: "鷭", reading: "バン" },
                { kanji: "旛", reading: "ヘン" }
            ]
        },
        notes: {
            isContainedIn: "悉（シツ）",
            containsRadical: null,
            similarTo: "采（サイ）"
        }
    },

    "楽": {
        defaultReading: "ガク",
        derivedKanji: {
            regular: [],
            modified: [
                { kanji: "薬", reading: "ヤク" },
                { kanji: "爍", reading: "シャク" },
                { kanji: "鑠", reading: "シャク" },
                { kanji: "檪", reading: "レキ or ヤク or ロウ" },
                { kanji: "擽", reading: "リャク or ラク" },
                { kanji: "藥", reading: "ヤク" }

            ],
            exception: [],
            doublereading: [
                { kanji: "楽", reading: "ラク" },
                { kanji: "櫟", reading: "レキ" },
                { kanji: "礫", reading: "レキ" },
                { kanji: "轢", reading: "レキ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },



    "午": {
        defaultReading: "ゴ",
        derivedKanji: {
            regular: [
                { kanji: "午", reading: "ゴ" }
            ],
            modified: [
                { kanji: "許", reading: "キョ" },
                { kanji: "滸", reading: "コ" }
            ],
            exception: [
                { kanji: "杵", reading: "ショ" }

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "冥": {
        defaultReading: "メイ",
        derivedKanji: {
            regular: [
                { kanji: "冥", reading: "メイ" },
                { kanji: "瞑", reading: "メイ" },
                { kanji: "螟", reading: "メイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "県": {
        defaultReading: "ケン",
        derivedKanji: {
            regular: [
                { kanji: "県", reading: "ケン" },
                { kanji: "縣", reading: "ケン" }
            ],
            modified: [
                { kanji: "傎", reading: "ケン" }
            ],
            exception: [],
            doublereading: [
                { kanji: "懸", reading: "ケ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "真（シン）"
        }
    },

    "宗": {
        defaultReading: "シュウ",
        derivedKanji: {
            regular: [
                { kanji: "宗", reading: "シュウ" },

            ],
            modified: [
                { kanji: "崇", reading: "スウ" },
                { kanji: "棕", reading: "シュ" },
                { kanji: "踪", reading: "ソウ" },
                { kanji: "淙", reading: "ソウ" },
                { kanji: "綜", reading: "ソウ" },
                { kanji: "粽", reading: "ソウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "邕 or 乡(left)隹(right)": {
        defaultReading: "ヨウ",
        derivedKanji: {
            regular: [
                {
                    kanji: "雍",
                    reading: "ヨウ"
                },
                {
                    kanji: "擁",
                    reading: "ヨウ"
                },
                {
                    kanji: "壅",
                    reading: "ヨウ"
                },
                {
                    kanji: "廱",
                    reading: "ヨウ"
                },
                {
                    kanji: "癰",
                    reading: "ヨウ"
                }
            ],
            modified: [
                {
                    kanji: "甕",
                    reading: "オウ"
                }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "隹（スイ）",
            similarTo: null
        }
    },

    "㔾": {
        defaultReading: "ハン",
        derivedKanji: {
            regular: [
                { kanji: "犯", reading: "ハン" },
                { kanji: "氾", reading: "ハン" },
                { kanji: "範", reading: "ハン" },
                { kanji: "笵", reading: "ハン" },
                { kanji: "范", reading: "ハン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "夗（エン）、厄（ヤク）、危（キ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "厄": {
        defaultReading: "ヤク",
        derivedKanji: {
            regular: [
                { kanji: "厄", reading: "ヤク" },
                { kanji: "扼", reading: "ヤク" },
                { kanji: "軛", reading: "ヤク" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "阨", reading: "アイ" }
            ]
        },
        notes: {
            isContainedIn: "危（キ）",
            containsRadical: "㔾（ハン）",
            similarTo: null
        }
    },

    "危": {
        defaultReading: "キ",
        derivedKanji: {
            regular: [
                { kanji: "危", reading: "キ" },
                { kanji: "詭", reading: "キ" },
                { kanji: "跪", reading: "キ" }
            ],
            modified: [],
            exception: [
                { kanji: "脆", reading: "ゼイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "㔾（ハン）、厄（ヤク）",
            similarTo: null
        }
    },

    "夗": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                { kanji: "宛", reading: "エン" },
                { kanji: "苑", reading: "エン" },
                { kanji: "豌", reading: "エン" },
                { kanji: "蜿", reading: "エン" },
                { kanji: "鴛", reading: "エン" },
                { kanji: "鋺", reading: "エン" },
                { kanji: "踠", reading: "エン" }
            ],
            modified: [
                { kanji: "腕", reading: "ワン" },
                { kanji: "盌", reading: "ワン" },
                { kanji: "椀", reading: "ワン" },
                { kanji: "碗", reading: "ワン" }
            ],
            exception: [],
            doublereading: [
                { kanji: "怨", reading: "オン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "㔾（ハン）",
            similarTo: null
        }
    },
    "斤": {
        defaultReading: "キン",
        derivedKanji: {
            regular: [
                { kanji: "斤", reading: "キン" },
                { kanji: "釿", reading: "キン" },
                { kanji: "近", reading: "キン" },
                { kanji: "芹", reading: "キン" },
                { kanji: "欣", reading: "キン" },
                { kanji: "忻", reading: "キン" },
                { kanji: "听", reading: "キン" }
            ],
            modified: [
                { kanji: "祈", reading: "キ" },
                { kanji: "圻", reading: "キ" },
                { kanji: "沂", reading: "ギ" }
            ],
            exception: [
                { kanji: "匠", reading: "ショウ" },
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "斥（ソ）、折（セツ）、析（セキ）、兵（ヘイ）",
            containsRadical: null,
            similarTo: null
        }
    },
"兵": {
    defaultReading: "ヘイ",
    derivedKanji: {
        regular: [
            { kanji: "兵", reading: "ヘイ" }
        ],
        modified: [
            { kanji: "浜", reading: "ヒン" },
            { kanji: "梹", reading: "ヒン" }
        ],
        exception: [],
        doublereading: []
    },
    notes: {
        isContainedIn: null,
        containsRadical: "斤（キン）",
        similarTo: null
    }
},
    "火": {
        defaultReading: "カ",
        derivedKanji: {
            regular: [
                { kanji: "火", reading: "カ" }
            ],
            modified: [
                { kanji: "灰", reading: "カイ" },
                { kanji: "恢", reading: "カイ" },
                { kanji: "詼", reading: "カイ" },
                { kanji: "耿", reading: "コウ" }
            ],
            exception: [
                { kanji: "炭", reading: "タン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "𠫓": {
        defaultReading: "イク",
        derivedKanji: {
            regular: [
                { kanji: "育", reading: "イク" }
            ],
            modified: [],
            exception: [
                { kanji: "棄", reading: "キ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "質": {
        defaultReading: "シツ or シチ",
        derivedKanji: {
            regular: [
                { kanji: "質", reading: "シツ or シチ" },
            ],
            modified: [
                { kanji: "躓", reading: "チ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "貝（バイ）",
            similarTo: null
        }
    },


    "折": {
        defaultReading: "セツ",
        derivedKanji: {
            regular: [
                { kanji: "折", reading: "セツ" }
            ],
            modified: [
                { kanji: "哲", reading: "テツ" },
                { kanji: "逝", reading: "セイ" },
                { kanji: "誓", reading: "セイ" },
                { kanji: "皙", reading: "シャク or セキ" }

            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "析（セキ）"
        }
    },
    "析": {
        defaultReading: "セキ",
        derivedKanji: {
            regular: [
                { kanji: "析", reading: "セキ" },
                { kanji: "淅", reading: "セキ" },
                { kanji: "蜥", reading: "セキ" },
                { kanji: "晰", reading: "セキ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "折（セツ）"
        }
    },
    "或": {
        defaultReading: "ワク",
        derivedKanji: {
            regular: [
                { kanji: "或", reading: "ワク" },
                { kanji: "惑", reading: "ワク" }
            ],
            modified: [
                { kanji: "國", reading: "コク" },
                { kanji: "馘", reading: "カク" }
            ],
            exception: [
                { kanji: "域", reading: "イキ" }


            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },


    "無without灬": {
        defaultReading: "ブ",
        derivedKanji: {
            regular: [
                { kanji: "舞", reading: "ブ" },
                { kanji: "憮", reading: "ブ" },
                { kanji: "撫", reading: "ブ" },
                { kanji: "蕪", reading: "ブ" },
                { kanji: "廡", reading: "ブ" },
                { kanji: "嘸", reading: "ブ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "無", reading: "ム" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "丑": {
        defaultReading: "チュウ",
        derivedKanji: {
            regular: [
                { kanji: "丑", reading: "チュウ" },
                { kanji: "紐", reading: "チュウ" },
                { kanji: "鈕", reading: "チュウ" }
            ],
            modified: [
                { kanji: "羞", reading: "シュウ" },
                { kanji: "狃", reading: "ジュウ" }
            ],
            exception: [
                { kanji: "衄", reading: "ジク" },
                { kanji: "忸", reading: "ジク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },


    "久": {
        defaultReading: "キュウ",
        derivedKanji: {
            regular: [
                { kanji: "灸", reading: "キュウ" },
                { kanji: "疚", reading: "キュウ" },
                { kanji: "匛", reading: "キュウ" },
                { kanji: "柩", reading: "キュウ" },
            ],
            modified: [
                { kanji: "玖", reading: "ク" },
            ],
            exception: [
                { kanji: "畝", reading: "ホ" },
            ],
            doublereading: [
                { kanji: "久", reading: "ク" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "卬": {
        defaultReading: "ギョウ",
        derivedKanji: {
            regular: [],
            modified: [
                { kanji: "迎", reading: "ゲイ" },
                { kanji: "昂", reading: "コウ" },
            ],
            exception: [
                { kanji: "抑", reading: "ヨク" }
            ],
            doublereading: [
                { kanji: "仰", reading: "コウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "林": {
        defaultReading: "リン",
        derivedKanji: {
            regular: [
                { kanji: "林", reading: "リン" },
                { kanji: "淋", reading: "リン" },
                { kanji: "霖", reading: "リン" },
                { kanji: "醂", reading: "リン" },



            ],
            modified: [
                { kanji: "森", reading: "シン" },
                { kanji: "惏", reading: "ラン" },
                { kanji: "婪", reading: "ラン" },
                { kanji: "彬", reading: "ヒン" },
            ],
            exception: [
                { kanji: "焚", reading: "フン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "禁（キン）、麻（マ）、 厂(out)林(in)（レキ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "女": {
        defaultReading: "ジョ",
        derivedKanji: {
            regular: [
                { kanji: "女", reading: "ジョ" },
                { kanji: "汝", reading: "ジョ" },
                { kanji: "如", reading: "ジョ" },
                { kanji: "恕", reading: "ジョ" },
                { kanji: "茹", reading: "ジョ" },
                { kanji: "絮", reading: "ジョ" },
                { kanji: "洳", reading: "ジョ" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "妥（ダ）、委（イ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "禁": {
        defaultReading: "キン",
        derivedKanji: {
            regular: [
                { kanji: "禁", reading: "キン" },
                { kanji: "襟", reading: "キン" },
                { kanji: "噤", reading: "キン" }
            ],
            modified: [],
            exception: [
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "林（リン）",
            similarTo: null
        }
    },

    "厂(out)林(in)": {
        defaultReading: "レキ",
        derivedKanji: {
            regular: [
                { kanji: "歴", reading: "レキ" },
                { kanji: "暦", reading: "レキ" },
                { kanji: "瀝", reading: "レキ" },
                { kanji: "櫪", reading: "レキ" },
                { kanji: "癧", reading: "レキ" },
                { kanji: "轣", reading: "レキ" },
                { kanji: "靂", reading: "レキ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "林（リン）",
            similarTo: "麻（マ）"
        }
    },

    "翟": {
        defaultReading: "ヤク",
        derivedKanji: {
            regular: [
                { kanji: "躍", reading: "ヤク" }
            ],
            modified: [
                { kanji: "曜", reading: "ヨウ" },
                { kanji: "燿", reading: "ヨウ" },
                { kanji: "濯", reading: "タク" },
                { kanji: "戳", reading: "タク" },
                { kanji: "櫂", reading: "タク or トウ" },
                { kanji: "耀", reading: "ヨウ" }
            ],
            exception: [
                { kanji: "擢", reading: "テキ" },
                { kanji: "糴", reading: "チョウ or テキ" }

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "隹（スイ）",
            similarTo: null
        }
    },


    "盾": {
        defaultReading: "ジュン",
        derivedKanji: {
            regular: [
                { kanji: "盾", reading: "ジュン" },
                { kanji: "循", reading: "ジュン" },
                { kanji: "楯", reading: "ジュン" }
            ],
            modified: [],
            exception: [
                { kanji: "遁", reading: "トン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "睘": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "還", reading: "カン" },
                { kanji: "環", reading: "カン" },
                { kanji: "寰", reading: "カン" },
                { kanji: "鐶", reading: "カン" },
                { kanji: "鬟", reading: "カン" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "圜", reading: "エン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "衣（イ）",
            similarTo: null
        }
    },

    "差": {
        defaultReading: "サ",
        derivedKanji: {
            regular: [
                { kanji: "差", reading: "サ" },
                { kanji: "嵯", reading: "サ" },
                { kanji: "瑳", reading: "サ" },
                { kanji: "磋", reading: "サ" },
                { kanji: "蹉", reading: "サ" },
                { kanji: "槎", reading: "サ" },
                { kanji: "嗟", reading: "サ" },
                { kanji: "嵳", reading: "サ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "搓", reading: "サイ" },
                { kanji: "縒", reading: "シ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "工（コウ）",
            similarTo: "左（サ）"
        }
    },
    "畏": {
        defaultReading: "ワイ",
        derivedKanji: {
            regular: [
                { kanji: "猥", reading: "ワイ" },
                { kanji: "隈", reading: "ワイ" }
            ],
            modified: [
                { kanji: "畏", reading: "イ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "昏": {
        defaultReading: "コン",
        derivedKanji: {
            regular: [
                { kanji: "昏", reading: "コン" },
                { kanji: "婚", reading: "コン" },
                { kanji: "惛", reading: "コン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "氏（シ）",
            similarTo: "氐（テイ）"
        }
    },
    "弗": {
        defaultReading: "フツ",
        derivedKanji: {
            regular: [
                { kanji: "沸", reading: "フツ" },
                { kanji: "拂", reading: "フツ" },
                { kanji: "彿", reading: "フツ" },
                { kanji: "髴", reading: "フツ" }
            ],
            modified: [
                { kanji: "費", reading: "ヒ" },
                { kanji: "佛", reading: "ブツ" },
                { kanji: "狒", reading: "ヒ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "弗", reading: "ホチ" },
                { kanji: "怫", reading: "ハイ or ヒ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "頃": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "傾", reading: "ケイ" }
            ],
            modified: [],
            exception: [
                { kanji: "頃", reading: "キョウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "至": {
        defaultReading: "チ",
        derivedKanji: {
            regular: [
                { kanji: "致", reading: "チ" },
                { kanji: "緻", reading: "チ" }
            ],
            modified: [
                { kanji: "至", reading: "シ" },
                { kanji: "室", reading: "シツ" },
                { kanji: "窒", reading: "チツ" },
                { kanji: "鵄", reading: "シ" },
                { kanji: "桎", reading: "シツ" },
                { kanji: "蛭", reading: "シツ" },
                { kanji: "膣", reading: "チツ" },
                { kanji: "姪", reading: "テツ" },
                { kanji: "耋", reading: "テツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "屋（アク）、到（トウ）",
            containsRadical: "厶（コウ）",
            similarTo: null
        }
    },
    "炎": {
        defaultReading: "タン",
        derivedKanji: {
            regular: [
                { kanji: "淡", reading: "タン" },
                { kanji: "啖", reading: "タン" },
                { kanji: "痰", reading: "タン" },
                { kanji: "毯", reading: "タン" }
            ],
            modified: [
                { kanji: "談", reading: "ダン" },
            ],
            exception: [
                { kanji: "炎", reading: "エン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "火(right)火(left)（エイ）"
        }
    },
    "行": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "絎", reading: "コウ" },
                { kanji: "桁", reading: "コウ" },
                { kanji: "衡", reading: "コウ" }
            ],
            modified: [
                { kanji: "愆", reading: "ケン" }
            ],
            exception: [
                { kanji: "衍", reading: "エン" }
            ],
            doublereading: [
                { kanji: "行", reading: "ギョウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "立": {
        defaultReading: "リツ",
        derivedKanji: {
            regular: [
                { kanji: "立", reading: "リツ" }
            ],
            modified: [
                { kanji: "粒", reading: "リュウ" },
                { kanji: "笠", reading: "リュウ" },
                { kanji: "拉", reading: "ラ" }
            ],
            exception: [
                { kanji: "位", reading: "イ" },
                { kanji: "泣", reading: "キュウ" },
                { kanji: "颯", reading: "サツ" },
                { kanji: "翌", reading: "ヨク" },
                { kanji: "翊", reading: "ヨク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "竜 or 立(top)月(bottom)（リュウ）、咅（バイ）、章（ショウ）、意（オク）、竟（キョウ）、童（ドウ）、音（オン）、亲（シン）、戠（シキ）、接（セツ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "竜 or 立(top)月(bottom)": {
        defaultReading: "リュウ",
        derivedKanji: {
            regular: [
                { kanji: "竜", reading: "リュウ" },
                { kanji: "龍", reading: "リュウ" }
            ],
            modified: [
                { kanji: "滝", reading: "ロウ" },
                { kanji: "襲", reading: "シュウ" },
                { kanji: "籠", reading: "ロウ" },
                { kanji: "聾", reading: "ロウ" },
                { kanji: "朧", reading: "ロウ" },
                { kanji: "壟", reading: "ロウ" },
                { kanji: "隴", reading: "ロウ" }
            ],
            exception: [
                { kanji: "寵", reading: "チョウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "立（リツ）",
            similarTo: "申（シン）、甲（コウ）"
        }
    },
    "接": {
        defaultReading: "セツ",
        derivedKanji: {
            regular: [
                { kanji: "接", reading: "セツ" },
                { kanji: "椄", reading: "セツ" }

            ],
            modified: [
                { kanji: "妾", reading: "ショウ" },
                { kanji: "霎", reading: "ショウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "立（リツ）",
            similarTo: null
        }
    },
    "童": {
        defaultReading: "ドウ",
        derivedKanji: {
            regular: [
                { kanji: "童", reading: "ドウ" },
                { kanji: "瞳", reading: "ドウ" }
            ],
            modified: [
                { kanji: "幢", reading: "トウ" },
                { kanji: "橦", reading: "シュ or ショウ or トウ" }
            ],
            exception: [
                { kanji: "憧", reading: "ショウ" },
                { kanji: "鐘", reading: "ショウ" }
            ],
            doublereading: [
                { kanji: "僮", reading: "トウ" },
                { kanji: "撞", reading: "トウ or シュ" },
                { kanji: "潼", reading: "トウ" },
                { kanji: "艟", reading: "ショウ or トウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "立（リツ）、里（リ）、菫（キン）",
            similarTo: "量（リョウ）、菫（キン）"
        }
    },
    "異": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "異", reading: "イ" }
            ],
            modified: [
                { kanji: "冀", reading: "キ" },
                { kanji: "驥", reading: "キ" }
            ],
            exception: [
                { kanji: "翼", reading: "ヨク" },
                { kanji: "糞", reading: "フン" },
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "共（キョウ）",
            similarTo: null
        }
    },
    "音": {
        defaultReading: "オン",
        derivedKanji: {
            regular: [
                { kanji: "音", reading: "オン" }
            ],
            modified: [
                { kanji: "暗", reading: "アン" },
                { kanji: "闇", reading: "アン" },
                { kanji: "諳", reading: "アン" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "意（オク）、竟（キョウ）、戠（シキ）",
            containsRadical: "立（リツ）",
            similarTo: "咅（バイ）"
        }
    },
    "亲": {
        defaultReading: "シン",
        derivedKanji: {
            regular: [
                { kanji: "新", reading: "シン" },
                { kanji: "親", reading: "シン" },
                { kanji: "薪", reading: "シン" },
                { kanji: "襯", reading: "シン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "立（リツ）",
            similarTo: null
        }
    },
    "丏": {
        defaultReading: "ベン",
        derivedKanji: {
            regular: [
                { kanji: "眄", reading: "ベン" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "麪", reading: "メン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "面": {
        defaultReading: "メン",
        derivedKanji: {
            regular: [
                { kanji: "面", reading: "メン" },
                { kanji: "麺", reading: "メン" },
                { kanji: "緬", reading: "メン" },
                { kanji: "湎", reading: "メン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "最": {
        defaultReading: "サイ",
        derivedKanji: {
            regular: [
                { kanji: "最", reading: "サイ" }
            ],
            modified: [
                { kanji: "撮", reading: "サツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "兴": {
        defaultReading: "ケン",
        derivedKanji: {
            regular: [
                { kanji: "圏", reading: "ケン" },
                { kanji: "券", reading: "ケン" },
                { kanji: "拳", reading: "ケン" },
                { kanji: "捲", reading: "ケン" },
                { kanji: "劵", reading: "ケン" },
                { kanji: "倦", reading: "ケン" },
                { kanji: "惓", reading: "ケン" },
                { kanji: "眷", reading: "ケン" },
                { kanji: "圈", reading: "ケン" },
                { kanji: "椦", reading: "ケン" },
                { kanji: "蜷", reading: "ケン" },
                { kanji: "綣", reading: "ケン" }
            ],
            modified: [],
            exception: [
                { kanji: "誉", reading: "ヨ" },
                { kanji: "挙", reading: "キョ" }
            ],
            doublereading: [
                { kanji: "巻", reading: "カン" },
                { kanji: "卷", reading: "カン" },
                { kanji: "豢", reading: "カン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "舁 or 与": {
        defaultReading: "ヨ",
        derivedKanji: {
            regular: [
                { kanji: "舁", reading: "ヨ" },
                { kanji: "与", reading: "ヨ" },
                { kanji: "輿", reading: "ヨ" },
                { kanji: "歟", reading: "ヨ" },
                { kanji: "與", reading: "ヨ" },
                { kanji: "譽", reading: "ヨ" }
            ],
            modified: [
                { kanji: "欅", reading: "キョ" },
                { kanji: "嶼", reading: "ショ" },
                { kanji: "舉", reading: "キョ" },
                { kanji: "擧", reading: "キョ" }
            ],
            exception: [
                { kanji: "興", reading: "コウ" },
                { kanji: "釁", reading: "キン" },
                { kanji: "写", reading: "シャ" },
                { kanji: "爨", reading: "サン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "丞": {
        defaultReading: "ジョウ",
        derivedKanji: {
            regular: [
                { kanji: "丞", reading: "ジョウ" },
                { kanji: "蒸", reading: "ジョウ" }
            ],
            modified: [
                { kanji: "承", reading: "ショウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "頻": {
        defaultReading: "ヒン",
        derivedKanji: {
            regular: [
                { kanji: "頻", reading: "ヒン" },
                { kanji: "瀕", reading: "ヒン" },
                { kanji: "顰", reading: "ヒン" },
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "小（ショウ）",
            similarTo: null
        }
    },
    "公": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "松", reading: "ショウ" },
                { kanji: "訟", reading: "ショウ" },
                { kanji: "頌", reading: "ショウ" },
                { kanji: "鬆", reading: "ショウ" }
            ],
            modified: [
                { kanji: "翁", reading: "オウ" },
                { kanji: "鶲", reading: "オウ" },
                { kanji: "瓮", reading: "オウ" },
                { kanji: "菘", reading: "スウ or シュウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "忩 or 總（ソウ）",
            containsRadical: "厶（コウ）",
            similarTo: null
        }
    },
    "袞": {
        defaultReading: "コン",
        derivedKanji: {
            regular: [
                { kanji: "衮", reading: "コン" },
                { kanji: "滾", reading: "コン" },
                { kanji: "袞", reading: "コン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "袁（エン）"
        }
    },
    "力": {
        defaultReading: "リョク",
        derivedKanji: {
            regular: [],
            modified: [
                { kanji: "勒", reading: "ロク" },
                { kanji: "肋", reading: "ロク" },
                { kanji: "励", reading: "レイ" },
                { kanji: "劣", reading: "レツ" },
                { kanji: "労", reading: "ロウ" },
                { kanji: "釛", reading: "コク" }
            ],
            exception: [
                { kanji: "筋", reading: "キン" }
            ],
            doublereading: [
                { kanji: "力", reading: "リク" }
            ]
        },
        notes: {
            isContainedIn: "叧（カイ）、勇（ユウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "臾": {
        defaultReading: "ユ",
        derivedKanji: {
            regular: [
                { kanji: "臾", reading: "ユ" },
                { kanji: "諛", reading: "ユ" },
                { kanji: "萸", reading: "ユ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "曳（エイ）"
        }
    },

    "曳": {
        defaultReading: "エイ",
        derivedKanji: {
            regular: [
                { kanji: "曳", reading: "エイ" },
                { kanji: "洩", reading: "エイ" }
            ],
            modified: [],
            exception: [
                { kanji: "絏", reading: "セツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "田（デン）",
            similarTo: "臾（ユ）"
        }
    },
    "恵": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "恵", reading: "ケイ" },
                { kanji: "蟪", reading: "ケイ" }
            ],
            modified: [],
            exception: [
                { kanji: "穂", reading: "スイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "田（デン）",
            similarTo: null
        }
    },

    "累": {
        defaultReading: "ルイ",
        derivedKanji: {
            regular: [
                { kanji: "累", reading: "ルイ" },
                { kanji: "縲", reading: "ルイ" }
            ],
            modified: [
                { kanji: "螺", reading: "ラ" },
                { kanji: "騾", reading: "ラ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "瘰", reading: "ラ or ライ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "雷": {
        defaultReading: "ライ",
        derivedKanji: {
            regular: [
                { kanji: "雷", reading: "ライ" },
                { kanji: "擂", reading: "ライ" },
                { kanji: "蕾", reading: "ライ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "雨（ロウ）、田（デン）",
            similarTo: null
        }
    },

    "田": {
        defaultReading: "デン",
        derivedKanji: {
            regular: [
                { kanji: "田", reading: "デン" },
                { kanji: "佃", reading: "デン" },
                { kanji: "甸", reading: "デン" },
                { kanji: "鈿", reading: "デン" }
            ],
            modified: [
                { kanji: "男", reading: "ダン" }
            ],
            exception: [
                { kanji: "塁", reading: "ルイ" },
                { kanji: "累", reading: "ルイ" },
                { kanji: "雷", reading: "ライ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "虍(top)田(bottom)（ロ）、畟（ショク）、畢（ヒツ）、曳（エイ）、恵（ケイ）、雷（ライ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "畟": {
        defaultReading: "ショク",
        derivedKanji: {
            regular: [
                { kanji: "禝", reading: "ショク" },
                { kanji: "稷", reading: "ショク" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "田（デン）",
            similarTo: null
        }
    },

    "鳥 without 灬": {
        defaultReading: "チョウ",
        derivedKanji: {
            regular: [
                { kanji: "鳥", reading: "チョウ" },
                { kanji: "蔦", reading: "チョウ" },
                { kanji: "梟", reading: "キョウ" }
            ],
            modified: [
                { kanji: "島", reading: "トウ" },
                { kanji: "搗", reading: "トウ" }
            ],
            exception: [
                { kanji: "鳴", reading: "メイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "烏（ウ）"
        }
    },

    "烏": {
        defaultReading: "ウ",
        derivedKanji: {
            regular: [
                { kanji: "烏", reading: "ウ" }
            ],
            modified: [
                { kanji: "嗚", reading: "オ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "鳥 without 灬（チョウ）"
        }
    },
    "寿": {
        defaultReading: "チュウ",
        derivedKanji: {
            regular: [
                { kanji: "鋳", reading: "チュウ" },
                { kanji: "疇", reading: "チュウ" },
                { kanji: "儔", reading: "チュウ" },
                { kanji: "躊", reading: "チュウ" },
                { kanji: "籌", reading: "チュウ" }
            ],
            modified: [
                { kanji: "寿", reading: "ジュ" }

            ],
            exception: [
                { kanji: "祷", reading: "トウ" },
                { kanji: "濤", reading: "トウ" },
                { kanji: "擣", reading: "トウ" },
                { kanji: "檮", reading: "トウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "寸（ソン）",
            similarTo: null
        }
    },

    "盍": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "盍", reading: "コウ" },
                { kanji: "闔", reading: "コウ" },
                { kanji: "瞌", reading: "コウ" },
                { kanji: "溘", reading: "コウ" }
            ],
            modified: [],
            exception: [
                { kanji: "蓋", reading: "ガイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "去（キャク）",
            similarTo: null
        }
    },
    "去": {
        defaultReading: "キャク",
        derivedKanji: {
            regular: [
                { kanji: "脚", reading: "キャク" },
                { kanji: "却", reading: "キャク" },
            ],
            modified: [
                { kanji: "去", reading: "コ or キョ" },
                { kanji: "怯", reading: "キョウ" },
                { kanji: "劫", reading: "コウ or ゴウ or キョウ" },
                { kanji: "刧", reading: "コウ or ゴウ or キョウ" }
            ],
            exception: [
                { kanji: "法", reading: "ホウ" },
                { kanji: "琺", reading: "ホウ" }

            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "盍（コウ）",
            containsRadical: "厶（コウ）",
            similarTo: null
        }
    },

    "殳": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "投", reading: "トウ" },
                { kanji: "骰", reading: "トウ" }
            ],
            modified: [],
            exception: [
                { kanji: "股", reading: "コ" },
                { kanji: "芟", reading: "コ" },
                { kanji: "設", reading: "セツ" },
                { kanji: "没", reading: "ボツ" },
                { kanji: "疫", reading: "エキ" },
                { kanji: "役", reading: "ヤク or エキ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "段（ダン）、般（ハン）、士(top)冖(middle)殳(left)（カク）、殿（デン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "士(top)冖(middle)殳(left)": {
        defaultReading: "カク",
        derivedKanji: {
            regular: [
                { kanji: "殻", reading: "カク" },
                { kanji: "愨", reading: "カク" },
                { kanji: "觳", reading: "カク" }
            ],
            modified: [
                { kanji: "穀", reading: "コク" },
                { kanji: "轂", reading: "コク" },
                { kanji: "鷇", reading: "コク" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "士（シ）、殳（トウ）",
            similarTo: null
        }
    },
    "伏": {
        defaultReading: "フク",
        derivedKanji: {
            regular: [
                { kanji: "伏", reading: "フク" },
                { kanji: "袱", reading: "フク" }
            ],
            modified: [
                { kanji: "茯", reading: "ブク" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）、犬（ケン）",
            similarTo: null
        }
    },
    "獄": {
        defaultReading: "ゴク",
        derivedKanji: {
            regular: [
                { kanji: "獄", reading: "ゴク" }
            ],
            modified: [
                { kanji: "嶽", reading: "ガク" }],
            exception: [
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "犬（ケン）",
            similarTo: null
        }
    },

    "犬": {
        defaultReading: "ケン",
        derivedKanji: {
            regular: [
                { kanji: "犬", reading: "ケン" },
                { kanji: "献", reading: "ケン" }
            ],
            modified: [],
            exception: [
                { kanji: "吠", reading: "ハイ or ベイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "伏（フク）、獄（ゴク）、狊（ケキ）",
            containsRadical: "大（タイ）",
            similarTo: "尤（ユウ）"
        }
    },
    "眉": {
        defaultReading: "ビ",
        derivedKanji: {
            regular: [
                { kanji: "眉", reading: "ビ" },
                { kanji: "媚", reading: "ビ" },
                { kanji: "楣", reading: "ビ" },
                { kanji: "湄", reading: "ビ" },
                { kanji: "嵋", reading: "ビ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "甹": {
        defaultReading: "ヘイ",
        derivedKanji: {
            regular: [
                { kanji: "甹", reading: "ヘイ" },
                { kanji: "俜", reading: "ヘイ" },
                { kanji: "娉", reading: "ヘイ" },
                { kanji: "聘", reading: "ヘイ" }
            ],
            modified: [
                { kanji: "騁", reading: "テイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "殿": {
        defaultReading: "デン",
        derivedKanji: {
            regular: [
                { kanji: "殿", reading: "デン" },
                { kanji: "澱", reading: "デン" },
                { kanji: "臀", reading: "デン" },
                { kanji: "癜", reading: "デン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "殳（トウ）",
            similarTo: null
        }
    },
    "軗": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "繋", reading: "ケイ" }
            ],
            modified: [],
            exception: [
                { kanji: "撃", reading: "ゲキ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
        "寽": {
        defaultReading: "ラチ",
        derivedKanji: {
            regular: [
                { kanji: "埒", reading: "ラチ" },
                { kanji: "埓", reading: "ラチ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "将 or 將（ショウ）",
            containsRadical: "寸（ソン）",
            similarTo: null
        }
    },
    "弋": {
        defaultReading: "ヨク",
        derivedKanji: {
            regular: [
                { kanji: "弋", reading: "ヨク" },
                { kanji: "杙", reading: "ヨク" }
            ],
            modified: [],
            exception: [
                { kanji: "鳶", reading: "エン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "式（シキ）、武（ブ）、代（タイ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "式": {
        defaultReading: "シキ",
        derivedKanji: {
            regular: [
                { kanji: "式", reading: "シキ" }
            ],
            modified: [
                { kanji: "試", reading: "シ" },
                { kanji: "弑", reading: "シ" },
                { kanji: "拭", reading: "ショク" },
                { kanji: "軾", reading: "ショク" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "工（コウ）、弋（ヨク）",
            similarTo: null
        }
    },
    "将 or 將": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "将", reading: "ショウ" },
                { kanji: "奨", reading: "ショウ" },
                { kanji: "醤", reading: "ショウ" },
                { kanji: "漿", reading: "ショウ" },
                { kanji: "蔣", reading: "ショウ" },
                { kanji: "蒋", reading: "ショウ" },
                { kanji: "將", reading: "ショウ" },
                { kanji: "奬", reading: "ショウ" },
                { kanji: "鏘", reading: "ショウ" },
                { kanji: "獎", reading: "ショウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "寸（ソン）、寽（ラチ）、丬 or 爿（ソウ）",
            similarTo: null
        }
    },
    "巫": {
        defaultReading: "フ",
        derivedKanji: {
            regular: [
                { kanji: "巫", reading: "フ" },
                { kanji: "誣", reading: "フ" }
            ],
            modified: [],
            exception: [
                { kanji: "覡", reading: "ゲキ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "筮（ゼイ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "筮": {
        defaultReading: "ゼイ",
        derivedKanji: {
            regular: [
                { kanji: "筮", reading: "ゼイ" },
                { kanji: "噬", reading: "ゼイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "巫（フ）",
            similarTo: null
        }
    },

    "雨(up)一(bottom) or 霝": {
        defaultReading: "レイ",
        derivedKanji: {
            regular: [
                { kanji: "霝", reading: "レイ" },
                { kanji: "霊", reading: "レイ" },
                { kanji: "孁", reading: "レイ" },
                { kanji: "櫺", reading: "レイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "雨（ロウ）",
            similarTo: null
        }
    },
    "云": {
        defaultReading: ["ウン", "デン"],
        derivedKanji: {
            regular: [
                { kanji: "云", reading: "ウン" },
                { kanji: "雲", reading: "ウン" },
                { kanji: "耘", reading: "ウン" },
                { kanji: "繧", reading: "ウン" },
                { kanji: "伝", reading: "デン" }
            ],
            modified: [
                { kanji: "転", reading: "テン" },
                { kanji: "曇", reading: "ドン" },
                { kanji: "魂", reading: "コン" }
            ],
            exception: [
                { kanji: "芸", reading: "ゲイ" },
                { kanji: "壜", reading: "タン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "会 or 會（カイ）、侌（イン）",
            containsRadical: "厶（コウ）",
            similarTo: null
        }
    },
    "丩": {
        defaultReading: "キュウ",
        derivedKanji: {
            regular: [
                { kanji: "糾", reading: "キュウ" }
            ],
            modified: [
                { kanji: "収", reading: "シュウ" },
                { kanji: "叫", reading: "キョウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "入": {
        defaultReading: "ニュウ",
        derivedKanji: {
            regular: [
                { kanji: "入", reading: "ニュウ" }
            ],
            modified: [
                { kanji: "内", reading: "ナイ" },
                { kanji: "納", reading: "ノウ and ナツ" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "气": {
        defaultReading: "キ",
        derivedKanji: {
            regular: [
                { kanji: "气", reading: "キ" },
                { kanji: "気", reading: "キ" },
                { kanji: "汽", reading: "キ" },
                { kanji: "氣", reading: "キ" }
            ],
            modified: [
                { kanji: "愾", reading: "ガイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "尋": {
        defaultReading: "ジン",
        derivedKanji: {
            regular: [
                {
                    kanji: "尋",
                    reading: "ジン"
                },
                {
                    kanji: "蕁",
                    reading: "ジン"
                },
                {
                    kanji: "潯",
                    reading: "ジン"
                },
                {
                    kanji: "鱘",
                    reading: "ジン"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "工（コウ）、寸（ソン）",
            similarTo: null
        }
    },
    "呆": {
        defaultReading: "ホウ",
        derivedKanji: {
            regular: [
                { kanji: "呆", reading: "ホウ" },
                { kanji: "褒", reading: "ホウ" },
                { kanji: "褓", reading: "ホウ" },
                { kanji: "葆", reading: "ホウ" },
                { kanji: "襃", reading: "ホウ" }
            ],
            modified: [
                { kanji: "保", reading: "ホ" },
                { kanji: "堡", reading: "ホ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "尤": {
        defaultReading: "ユウ",
        derivedKanji: {
            regular: [
                { kanji: "尤", reading: "ユウ" },
                { kanji: "肬", reading: "ユウ" },
                { kanji: "疣", reading: "ユウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "就（シュウ）",
            containsRadical: null,
            similarTo: "犬（ケン）"
        }
    },

    "就": {
        defaultReading: "シュウ",
        derivedKanji: {
            regular: [
                { kanji: "就", reading: "シュウ" },
                { kanji: "蹴", reading: "シュウ" },
                { kanji: "鷲", reading: "シュウ" },
                { kanji: "僦", reading: "シュウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "京（ケイ）、尤（ユウ）",
            similarTo: null
        }
    },
    "函": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "函", reading: "カン" },
                { kanji: "涵", reading: "カン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "韭": {
        defaultReading: "キュウ",
        derivedKanji: {
            regular: [
                { kanji: "韭", reading: "キュウ" },
                { kanji: "韮", reading: "キュウ" }
            ],
            modified: [],
            exception: [
                { kanji: "薤", reading: "カイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "韱（セン）",
            containsRadical: null,
            similarTo: null
        }
    },

    "郷": {
        defaultReading: "キョウ",
        derivedKanji: {
            regular: [
                { kanji: "郷", reading: "キョウ" },
                { kanji: "響", reading: "キョウ" },
                { kanji: "饗", reading: "キョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "医": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "医", reading: "イ" }
            ],
            modified: [
                { kanji: "翳", reading: "エイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "連": {
        defaultReading: "レン",
        derivedKanji: {
            regular: [
                { kanji: "連", reading: "レン" },
                { kanji: "蓮", reading: "レン" },
                { kanji: "漣", reading: "レン" },
                { kanji: "縺", reading: "レン" },
                { kanji: "鏈", reading: "レン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "軍（ウン or キ）"
        }
    },
    "巠": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "剄", reading: "ケイ" },
                { kanji: "勁", reading: "ケイ" },
                { kanji: "徑", reading: "ケイ" },
                { kanji: "脛", reading: "ケイ" },
                { kanji: "逕", reading: "ケイ" },
                { kanji: "痙", reading: "ケイ" },
                { kanji: "輕", reading: "ケイ" },
                { kanji: "頸", reading: "ケイ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "莖", reading: "キョウ" },
                { kanji: "經", reading: "キョウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "川（ジュン）、工（コウ）",
            similarTo: null
        }
    },
    "𦰩": {
        defaultReading: "ナン",
        derivedKanji: {
            regular: [
                { kanji: "難", reading: "ナン" },
                { kanji: "灘", reading: "ナン" }
            ],
            modified: [
                { kanji: "漢", reading: "カン" },
                { kanji: "艱", reading: "カン" },
                { kanji: "嘆", reading: "タン" },
                { kanji: "歎", reading: "タン" },
                { kanji: "儺", reading: "ナ" },
                { kanji: "攤", reading: "タン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）",
            similarTo: null
        }
    },
    "具": {
        defaultReading: "グ",
        derivedKanji: {
            regular: [
                { kanji: "具", reading: "グ" },
                { kanji: "惧", reading: "グ" },
                { kanji: "倶", reading: "グ" },
                { kanji: "颶", reading: "グ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "真（シン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "品": {
        defaultReading: "ヒン",
        derivedKanji: {
            regular: [
                { kanji: "品", reading: "ヒン" },
                { kanji: "榀", reading: "ヒン" },
            ],
            modified: [
                { kanji: "臨", reading: "リン" }
            ],
            exception: [
                { kanji: "嵒", reading: "ガン" },
                { kanji: "癌", reading: "ガン" },
                { kanji: "器", reading: "キ" },
                { kanji: "囂", reading: "ゴウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "喿（ソウ）",
            containsRadical: "口（コウ）",
            similarTo: null
        }
    },
    "臣": {
        defaultReading: "ジン",
        derivedKanji: {
            regular: [
                { kanji: "臣", reading: "ジン" },
                { kanji: "腎", reading: "ジン" }
            ],
            modified: [],
            exception: [
                { kanji: "宦", reading: "カン" },
                { kanji: "巸", reading: "イ" },
                { kanji: "頤", reading: "イ" },
                { kanji: "臥", reading: "ガ" }
            ],
            doublereading: [
                { kanji: "姫", reading: "キ" }
            ]
        },
        notes: {
            isContainedIn: "蔵（ゾウ）、臤（ケン）、監 without 皿（カン or ラン）",
            containsRadical: null,
            similarTo: "巨（キョ）"
        }
    },
    "詹": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                { kanji: "譫", reading: "セン" },
                { kanji: "蟾", reading: "セン" },
                { kanji: "瞻", reading: "セン" },
                { kanji: "贍", reading: "セン" }
            ],
            modified: [
                { kanji: "檐", reading: "エン or タン" },
                { kanji: "簷", reading: "エン" }
            ],
            exception: [
                { kanji: "儋", reading: "タン" },
                { kanji: "憺", reading: "タン" },
                { kanji: "擔", reading: "タン" },
                { kanji: "膽", reading: "タン" }
            ],
            doublereading: [
                { kanji: "澹", reading: "タン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "貴": {
        defaultReading: "キ",
        derivedKanji: {
            regular: [
                { kanji: "貴", reading: "キ" },
                { kanji: "櫃", reading: "キ" },
            ],
            modified: [
                { kanji: "遺", reading: "イ or ユイ" },
                { kanji: "潰", reading: "カイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "遣（ケン）"
        }
    },
    "刃": {
        defaultReading: "ニン",
        derivedKanji: {
            regular: [
                { kanji: "忍", reading: "ニン" },
                { kanji: "認", reading: "ニン" }
            ],
            modified: [
                { kanji: "靭", reading: "ジン" },
            ],
            exception: [],
            doublereading: [
                { kanji: "刃", reading: "ジン" },

            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "刀（トウ）",
            similarTo: null
        }
    },
    "別": {
        defaultReading: "ベツ",
        derivedKanji: {
            regular: [
                { kanji: "別", reading: "ベツ" }
            ],
            modified: [
                { kanji: "捌", reading: "ハチ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）、刀（トウ）",
            similarTo: null
        }
    },
    "梁": {
        defaultReading: "リョウ",
        derivedKanji: {
            regular: [
                { kanji: "梁", reading: "リョウ" },
                { kanji: "粱", reading: "リョウ" },
                { kanji: "簗", reading: "リョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "刀（トウ）",
            similarTo: null
        }
    },


    "刀": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "刀", reading: "トウ" },
                { kanji: "叨", reading: "トウ" }
            ],
            modified: [
                { kanji: "初", reading: "ショ" }
            ],
            exception: [
                { kanji: "辺", reading: "ヘン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "刃（ニン）、別（ベツ）、梁（リョウ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "円 or 丹": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                { kanji: "円", reading: "エン" }
            ],
            modified: [
                { kanji: "旃", reading: "セン" },
                { kanji: "栴", reading: "セン" }
            ],
            exception: [
                { kanji: "丹", reading: "タン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "遣": {
        defaultReading: "ケン",
        derivedKanji: {
            regular: [
                { kanji: "遣", reading: "ケン" },
                { kanji: "譴", reading: "ケン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "貴（キ）"
        }
    },

    "黒": {
        defaultReading: "コク",
        derivedKanji: {
            regular: [
                { kanji: "黒", reading: "コク" }
            ],
            modified: [
                { kanji: "墨", reading: "ボク" },
                { kanji: "黙", reading: "モク" },
                { kanji: "燻", reading: "クン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "里（リ）",
            similarTo: null
        }
    },

    "爰": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                { kanji: "援", reading: "エン" },
                { kanji: "媛", reading: "エン" },
                { kanji: "爰", reading: "エン" },
                { kanji: "猨", reading: "エン" },
                { kanji: "瑗", reading: "エン" }
            ],
            modified: [],
            exception: [
                { kanji: "暖", reading: "ダン" },
                { kanji: "緩", reading: "カン" },
                { kanji: "煖", reading: "ダン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "友 or 犮（ハツ）",
            similarTo: null
        }
    },
    "垔": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                { kanji: "煙", reading: "エン" }
            ],
            modified: [
                { kanji: "堙", reading: "イン" },
                { kanji: "湮", reading: "イン" },
                { kanji: "甄", reading: "ケン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "土（ト）",
            similarTo: "亜 or 亞（ア）、土（ト）"
        }
    },
    "宓": {
        defaultReading: "ミツ",
        derivedKanji: {
            regular: [
                { kanji: "密", reading: "ミツ" },
                { kanji: "蜜", reading: "ミツ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "必（ヒツ）",
            similarTo: null
        }
    },
    "席": {
        defaultReading: "セキ",
        derivedKanji: {
            regular: [
                {
                    kanji: "席",
                    reading: "セキ"
                },
                {
                    kanji: "蓆",
                    reading: "セキ"
                }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "度（ド）"
        }
    },
    "穴": {
        defaultReading: "ケツ",
        derivedKanji: {
            regular: [
                {
                    kanji: "穴",
                    reading: "ケツ"
                }
            ],
            modified: [
                {
                    kanji: "突",
                    reading: "トツ"
                },
                {
                    kanji: "鴪",
                    reading: "イツ"
                }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "度": {
        defaultReading: "ド",
        derivedKanji: {
            regular: [
            ],
            modified: [
                {
                    kanji: "渡",
                    reading: "ト"
                },
                {
                    kanji: "鍍",
                    reading: "ト"
                }
            ],
            exception: [],
            doublereading: [
                {
                    kanji: "度",
                    reading: "タク"
                }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "席（セキ）"
        }
    },
    "必": {
        defaultReading: "ヒツ",
        derivedKanji: {
            regular: [
                { kanji: "必", reading: "ヒツ" }
            ],
            modified: [
                { kanji: "秘", reading: "ヒ" },
                { kanji: "柲", reading: "ヒ" },
                { kanji: "瑟", reading: "シツ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "泌", reading: "ヒ" }
            ]
        },
        notes: {
            isContainedIn: "宓（ミツ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "昔": {
        defaultReading: "シャク",
        derivedKanji: {
            regular: [
                { kanji: "昔", reading: "シャク" },
                { kanji: "借", reading: "シャク" }
            ],
            modified: [
                { kanji: "惜", reading: "セキ" },
                { kanji: "錯", reading: "サク" }
            ],
            exception: [
                { kanji: "措", reading: "ソ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },


    "愛": {
        defaultReading: "アイ",
        derivedKanji: {
            regular: [
                { kanji: "愛", reading: "アイ" },
                { kanji: "曖", reading: "アイ" },
                { kanji: "噯", reading: "アイ" },
                { kanji: "靉", reading: "アイ" },
                { kanji: "薆", reading: "アイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "喜without口": {
        defaultReading: "キ",
        derivedKanji: {
            regular: [
                { kanji: "喜", reading: "キ" },
                { kanji: "嬉", reading: "キ" },
                { kanji: "僖", reading: "キ" },
                { kanji: "熹", reading: "キ" },
                { kanji: "憙", reading: "キ" },
                { kanji: "橲", reading: "キ" },
                { kanji: "禧", reading: "キ" }
            ],
            modified: [
                { kanji: "鼓", reading: "コ" },
                { kanji: "瞽", reading: "コ" },
                { kanji: "皷", reading: "コ" },
            ],
            exception: [
                { kanji: "膨", reading: "ボウ" },
                { kanji: "澎", reading: "ホウ" },
                { kanji: "樹", reading: "ジュ" },
                { kanji: "廚", reading: "シュウ" },
                { kanji: "彭", reading: "ホウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "豆（トウ）",
            similarTo: null
        }
    },
    "产": {
        defaultReading: "ガン",
        derivedKanji: {
            regular: [
                { kanji: "顔", reading: "ガン" }
            ],
            modified: [
                { kanji: "産", reading: "サン" },
                { kanji: "彦", reading: "ゲン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "昜": {
        defaultReading: "ヨウ",
        derivedKanji: {
            regular: [
                { kanji: "陽", reading: "ヨウ" },
                { kanji: "揚", reading: "ヨウ" },
                { kanji: "瘍", reading: "ヨウ" },
                { kanji: "昜", reading: "ヨウ" },
                { kanji: "楊", reading: "ヨウ" },
                { kanji: "暘", reading: "ヨウ" },
                { kanji: "煬", reading: "ヨウ" }
            ],
            modified: [
                { kanji: "場", reading: "ジョウ" },
                { kanji: "腸", reading: "チョウ" },
                { kanji: "傷", reading: "ショウ" },
                { kanji: "湯", reading: "トウ" },
                { kanji: "蕩", reading: "トウ" },
                { kanji: "盪", reading: "トウ" },
                { kanji: "蘯", reading: "トウ" },
                { kanji: "殤", reading: "ショウ" },
                { kanji: "觴", reading: "ショウ" },
                { kanji: "暢", reading: "チョウ" },
                { kanji: "慯", reading: "ショウ" },
                { kanji: "塲", reading: "ジョウ or チョウ" },
                { kanji: "膓", reading: "チョウ" }
            ],
            exception: [
                { kanji: "蝪", reading: "エキ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "勿（ブツ）",
            similarTo: "易（イ）"
        }
    },
    "台": {
        defaultReading: "タイ",
        derivedKanji: {
            regular: [
                { kanji: "台", reading: "タイ" },
                { kanji: "怠", reading: "タイ" },
                { kanji: "胎", reading: "タイ" },
                { kanji: "苔", reading: "タイ" },
                { kanji: "殆", reading: "タイ" },
                { kanji: "抬", reading: "タイ" },
                { kanji: "紿", reading: "タイ" },
                { kanji: "颱", reading: "タイ" },
                { kanji: "駘", reading: "タイ" }
            ],
            modified: [
                { kanji: "怡", reading: "イ" },
                { kanji: "貽", reading: "イ" },
                { kanji: "飴", reading: "イ or シ" },
                { kanji: "治", reading: "ジ or チ" },
                { kanji: "笞", reading: "チ" }
            ],
            exception: [
                { kanji: "始", reading: "シ" },
                { kanji: "冶", reading: "ヤ" }
            ],
            doublereading: [
                { kanji: "詒", reading: "イ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "厶（コウ）、口（コウ）",
            similarTo: null
        }
    },
    "由": {
        defaultReading: "ユウ",
        derivedKanji: {
            regular: [
                { kanji: "油", reading: "ユウ" },
                { kanji: "蚰", reading: "ユウ" },
                { kanji: "釉", reading: "ユウ" }
            ],
            modified: [
                { kanji: "宙", reading: "チュウ" },
                { kanji: "抽", reading: "チュウ" },
                { kanji: "袖", reading: "シュウ" },
                { kanji: "軸", reading: "ジク" },
                { kanji: "冑", reading: "チュウ" },
                { kanji: "胄", reading: "チュウ" },
                { kanji: "紬", reading: "チュウ" },
                { kanji: "舳", reading: "ジク or チク or チュウ" }
            ],
            exception: [
                { kanji: "届", reading: "カイ" },
                { kanji: "笛", reading: "テキ" },
                { kanji: "迪", reading: "テキ" },
                { kanji: "廸", reading: "テキ" }
            ],
            doublereading: [
                { kanji: "由", reading: "ユ" },
                { kanji: "岫", reading: "コウ or シュウ" },
                { kanji: "柚", reading: "ユ or ジク" },
                { kanji: "鼬", reading: "ユ" }
            ]
        },
        notes: {
            isContainedIn: ["寅（エン）"],
            containsRadical: null,
            similarTo: null
        }
    },
    "寅": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                { kanji: "演", reading: "エン" }
            ],
            modified: [
                { kanji: "寅", reading: "イン" },
                { kanji: "螾", reading: "イン" },
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "由（ユウ）",
            similarTo: null
        }
    },
    "売": {
        defaultReading: "ドク",
        derivedKanji: {
            regular: [
                { kanji: "読", reading: "ドク" }
            ],
            modified: [
                { kanji: "続", reading: "ゾク" },
                { kanji: "涜", reading: "トク" }
            ],
            exception: [
                { kanji: "売", reading: "バイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "賣": {
        defaultReading: "トク",
        derivedKanji: {
            regular: [
                { kanji: "瀆", reading: "トク" },
                { kanji: "黷", reading: "トク" },
                { kanji: "牘", reading: "トク" },
                { kanji: "犢", reading: "トク" }
            ],
            modified: [
                { kanji: "讀", reading: "ドク" },
                { kanji: "贖", reading: "ショク" },
                { kanji: "覿", reading: "テキ" },
                { kanji: "竇", reading: "トウ" }
            ],
            exception: [
                { kanji: "續", reading: "ゾク" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "夭": {
        defaultReading: "ヨウ",
        derivedKanji: {
            regular: [
                { kanji: "妖", reading: "ヨウ" },
                { kanji: "夭", reading: "ヨウ" },
                { kanji: "殀", reading: "ヨウ" }
            ],
            modified: [
                { kanji: "笑", reading: "ショウ" },
                { kanji: "奏", reading: "ソウ" },
                { kanji: "湊", reading: "ソウ" },
                { kanji: "輳", reading: "ソウ" },
                { kanji: "飫", reading: "ヨ" },
                { kanji: "咲", reading: "ショウ" },
                { kanji: "羮", reading: "コウ or カン" }
            ],
            exception: [],
            doublereading: [
                { kanji: "沃", reading: "ヨク" }
            ]
        },
        notes: {
            isContainedIn: "癸（キ）",
            containsRadical: "大（タイ）",
            similarTo: "奉（ホウ）"
        }
    },
    "委": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "委", reading: "イ" },
                { kanji: "萎", reading: "イ" },
                { kanji: "痿", reading: "イ" }
            ],
            modified: [
                { kanji: "魏", reading: "ギ" },
                { kanji: "巍", reading: "ギ" },
                { kanji: "矮", reading: "ワイ" }
            ],
            exception: [
                { kanji: "倭", reading: "ワ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "禾（カ）、女（ジョ）",
            similarTo: null
        }
    },
    "疋": {
        defaultReading: "ソ",
        derivedKanji: {
            regular: [
                { kanji: "楚", reading: "ソ" },
                { kanji: "礎", reading: "ソ" }
            ],
            modified: [
                { kanji: "旋", reading: "セン" },
                { kanji: "婿", reading: "セイ" },
                { kanji: "壻", reading: "セイ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "疋", reading: "ショ" },
                { kanji: "胥", reading: "ショ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "貫": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "貫", reading: "カン" },
                { kanji: "慣", reading: "カン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "易": {
        defaultReading: "エキ",
        derivedKanji: {
            regular: [
                { kanji: "蜴", reading: "エキ" },
                { kanji: "鯣", reading: "エキ" },
            ],
            modified: [
                { kanji: "錫", reading: "シャク" },
                { kanji: "剔", reading: "テキ" },
                { kanji: "裼", reading: "セキ" },

            ],
            exception: [

                { kanji: "賜", reading: "シ" }
            ],
            doublereading: [
                { kanji: "易", reading: "イ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "勿（ブツ）",
            similarTo: "昜（ヨウ）"
        }
    },
    "壬": {
        defaultReading: "ニン",
        derivedKanji: {
            regular: [
                { kanji: "任", reading: "ニン" },
                { kanji: "妊", reading: "ニン" }
            ],
            modified: [
                { kanji: "淫", reading: "イン" },
                { kanji: "婬", reading: "イン" },
                { kanji: "霪", reading: "イン" },
                { kanji: "賃", reading: "チン" }
            ],
            exception: [
                { kanji: "凭", reading: "ヒョウ or ヘイ" }
            ],
            doublereading: [
                { kanji: "壬", reading: "ジン or イ" },
                { kanji: "荏", reading: "ジン" },
                { kanji: "姙", reading: "ジン" },
                { kanji: "衽", reading: "ジン" },
                { kanji: "恁", reading: "ジン or イン" },
                { kanji: "袵", reading: "ジン" }
            ]
        },
        notes: {
            isContainedIn: "廷（テイ）",
            containsRadical: null,
            similarTo: "王（オウ）、玉（ギョク）"
        }
    },
    "廷": {
        defaultReading: "テイ",
        derivedKanji: {
            regular: [
                { kanji: "廷", reading: "テイ" },
                { kanji: "庭", reading: "テイ" },
                { kanji: "艇", reading: "テイ" },
                { kanji: "挺", reading: "テイ" },
                { kanji: "梃", reading: "テイ" },
                { kanji: "霆", reading: "テイ" },
                { kanji: "鋌", reading: "テイ" },
                { kanji: "蜓", reading: "テイ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "梃", reading: "チョウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "壬（ニン）",
            similarTo: null,
        }
    },
    "敢": {
        defaultReading: "カン",
        derivedKanji: {
            regular: [
                { kanji: "敢", reading: "カン" },
                { kanji: "瞰", reading: "カン" },
                { kanji: "橄", reading: "カン" }
            ],
            modified: [
                { kanji: "巌", reading: "ガン" },
                { kanji: "厳", reading: "ゲン" },
                { kanji: "嚴", reading: "ゲン or ゴン" },
                { kanji: "儼", reading: "ゲン" },
                { kanji: "巖", reading: "ガン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "井": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "井", reading: "イ" },
                { kanji: "囲", reading: "イ" }
            ],
            modified: [
                { kanji: "穽", reading: "セイ" }
            ],
            exception: [
                { kanji: "丼", reading: "ドン" },
                { kanji: "耕", reading: "コウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "帯": {
        defaultReading: "タイ",
        derivedKanji: {
            regular: [
                { kanji: "帯", reading: "タイ" },
                { kanji: "滞", reading: "タイ" },
                { kanji: "蔕", reading: "タイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "当": {
        defaultReading: "トウ",
        derivedKanji: {
            regular: [
                { kanji: "当", reading: "トウ" },
                { kanji: "档", reading: "トウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "尚": {
        defaultReading: "ショウ",
        derivedKanji: {
            regular: [
                { kanji: "尚", reading: "ショウ" },
                { kanji: "賞", reading: "ショウ" },
                { kanji: "償", reading: "ショウ" },
                { kanji: "掌", reading: "ショウ" },
                { kanji: "敞", reading: "ショウ" },
                { kanji: "廠", reading: "ショウ" },
                { kanji: "嘗", reading: "ショウ" },
                { kanji: "裳", reading: "ショウ" },
                { kanji: "甞", reading: "ショウ" },
                { kanji: "厰", reading: "ショウ" }
            ],
            modified: [
                { kanji: "党", reading: "トウ" },
                { kanji: "常", reading: "ジョウ" },
                { kanji: "蟷", reading: "トウ" },
                { kanji: "趟", reading: "トウ" },
                { kanji: "躺", reading: "トウ" },
                { kanji: "棠", reading: "トウ" },
                { kanji: "堂", reading: "ドウ" },
                { kanji: "瞠", reading: "ドウ" },
                { kanji: "當", reading: "トウ" },
                { kanji: "淌", reading: "トウ" },
                { kanji: "嫦", reading: "コウ or ジョウ" },
                { kanji: "蟐", reading: "ジョウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "口（コウ）",
            similarTo: "兄（キョウ）、兌（エツ）"
        }
    },
    "兌": {
        defaultReading: "エツ",
        derivedKanji: {
            regular: [
                { kanji: "悦", reading: "エツ" },
                { kanji: "閲", reading: "エツ" }
            ],
            modified: [
                { kanji: "脱", reading: "ダツ" },
                { kanji: "説", reading: "セツ" },
                { kanji: "鋭", reading: "エイ" }
            ],
            exception: [
                { kanji: "税", reading: "ゼイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "尚（ショウ）and 兄（キョウ）"
        }
    },
    "邑": {
        defaultReading: "ユウ",
        derivedKanji: {
            regular: [
                { kanji: "邑", reading: "ユウ" },
                { kanji: "悒", reading: "ユウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "巴（ハ）",
            similarTo: null
        }
    },
    "阜": {
        defaultReading: "フ",
        derivedKanji: {
            regular: [
                { kanji: "阜", reading: "フ" },
                { kanji: "埠", reading: "フ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "巴": {
        defaultReading: "ハ",
        derivedKanji: {
            regular: [
                { kanji: "巴", reading: "ハ" },
                { kanji: "把", reading: "ハ" },
                { kanji: "杷", reading: "ハ" },
                { kanji: "葩", reading: "ハ" },
                { kanji: "耙", reading: "ハ" }
            ],
            modified: [
                { kanji: "肥", reading: "ヒ" },
                { kanji: "琶", reading: "ワ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "芭", reading: "バ" }
            ]
        },
        notes: {
            isContainedIn: "邑（ユウ）",
            containsRadical: "色（ショク）",
            similarTo: null
        }
    },
    "光": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "光", reading: "コウ" },
                { kanji: "胱", reading: "コウ" },
                { kanji: "晃", reading: "コウ" },
                { kanji: "洸", reading: "コウ" },
                { kanji: "幌", reading: "コウ" },
                { kanji: "滉", reading: "コウ" },
                { kanji: "絖", reading: "コウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "乚米 or 㡭": {
        defaultReading: "ダン",
        derivedKanji: {
            regular: [
                { kanji: "断", reading: "ダン" },
                { kanji: "斷", reading: "ダン" }
            ],
            modified: [],
            exception: [
                { kanji: "継", reading: "ケイ" },
                { kanji: "繼", reading: "ケイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "色": {
        defaultReading: "ショク",
        derivedKanji: {
            regular: [],
            modified: [
                { kanji: "絶", reading: "ゼツ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "色", reading: "シキ" }
            ]
        },
        notes: {
            isContainedIn: "巴（ハ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "旬": {
        defaultReading: "ジュン",
        derivedKanji: {
            regular: [
                { kanji: "殉", reading: "ジュン" },
                { kanji: "洵", reading: "ジュン" }
            ],
            modified: [],
            exception: [
                { kanji: "絢", reading: "ケン" }
            ],
            doublereading: [
                { kanji: "旬", reading: "シュン" },
                { kanji: "筍", reading: "シュン" },
                { kanji: "徇", reading: "シュン" },
                { kanji: "恂", reading: "シュン" },
                { kanji: "荀", reading: "シュン" },
                { kanji: "詢", reading: "シュン" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "句（ク）"
        }
    },
    "菫": {
        defaultReading: "キン",
        derivedKanji: {
            regular: [
                { kanji: "勤", reading: "キン" },
                { kanji: "菫", reading: "キン" },
                { kanji: "謹", reading: "キン" },
                { kanji: "饉", reading: "キン" },
                { kanji: "殣", reading: "キン" },
                { kanji: "覲", reading: "キン" },
                { kanji: "僅", reading: "キン" },
                { kanji: "槿", reading: "キン" }
            ],
            modified: [
                { kanji: "懃", reading: "ギン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "童（ドウ）",
            containsRadical: null,
            similarTo: "里（リ）、童（ドウ）"
        }
    },
    "叉": {
        defaultReading: "サ",
        derivedKanji: {
            regular: [
                { kanji: "叉", reading: "サ" },
                { kanji: "扠", reading: "サ" }
            ],
            modified: [
                { kanji: "靫", reading: "サイ" },
                { kanji: "釵", reading: "サイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "胃": {
        defaultReading: "イ",
        derivedKanji: {
            regular: [
                { kanji: "胃", reading: "イ" },
                { kanji: "謂", reading: "イ" },
                { kanji: "蝟", reading: "イ" },
                { kanji: "渭", reading: "イ" }
            ],
            modified: [
                { kanji: "喟", reading: "キ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "厶": {
        defaultReading: "コウ",
        derivedKanji: {
            regular: [
                { kanji: "厷", reading: "コウ" },
                { kanji: "広", reading: "コウ" },
                { kanji: "鉱", reading: "コウ" },
                { kanji: "肱", reading: "コウ" },
                { kanji: "弘", reading: "コウ" },
                { kanji: "勾", reading: "コウ" },
                { kanji: "鈎", reading: "コウ" },
                { kanji: "宏", reading: "コウ" },
                { kanji: "紘", reading: "コウ" },
                { kanji: "公", reading: "コウ" },
                { kanji: "絋", reading: "コウ" }
            ],
            modified: [
                { kanji: "泓", reading: "オウ" },
                { kanji: "強", reading: "キョウ" },
                { kanji: "襁", reading: "キョウ" },
                { kanji: "拡", reading: "カク" }
            ],
            exception: [
                { kanji: "私", reading: "シ" },
                { kanji: "仏", reading: "ブツ" },
                { kanji: "払", reading: "フツ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "去（キャク）、云（ウン）、会 or 會（カイ）、至（チ）、充（ジュウ）、台（タイ）、𠫓（イク）、公（ショウ）、到（トウ）、屋（アク）、夋（シュン）、㐬（リュウ）、能（ハイ）、鬼（カイ）、忩 or 總（ソウ）、侌（イン）、育(left)攵(right)（テツ）",
            containsRadical: null,
            similarTo: null
        }
    },


    "友 or 犮": {
        defaultReading: ["ユウ", "ハツ"],
        derivedKanji: {
            regular: [
                { kanji: "髪", reading: "ハツ" },
                { kanji: "友", reading: "ユウ" },
                { kanji: "雄", reading: "ユウ" }
            ],
            modified: [
                { kanji: "抜", reading: "バツ" },
                { kanji: "魃", reading: "バツ" },
                { kanji: "祓", reading: "フツ" },
                { kanji: "黻", reading: "フツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "爰（エン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "曽 or 曾": {
            defaultReading: ["ソウ", "ゾウ"],
            derivedKanji: {
                regular: [
                    { kanji: "曽", reading: "ソウ" },
                    { kanji: "層", reading: "ソウ" },
                    { kanji: "僧", reading: "ソウ" },
                    { kanji: "増", reading: "ゾウ" },
                    { kanji: "贈", reading: "ゾウ" },
                    { kanji: "憎", reading: "ゾウ" },
                    { kanji: "曾", reading: "ソウ" },
                    { kanji: "甑", reading: "ソウ" }
                ],
                modified: [
                    { kanji: "噌", reading: "ソ" },
                    { kanji: "囎", reading: "ソ" }
                ],
                exception: [],
                doublereading: []
            },
            notes: {
                isContainedIn: null,
                containsRadical: null,
                similarTo: null
            }
        },

    "⺍(top)冖(bottom)": {
            defaultReading: ["ガク", "エイ"],
            derivedKanji: {
                regular: [
                    { kanji: "営", reading: "エイ" },
                    { kanji: "栄", reading: "エイ" },
                    { kanji: "学", reading: "ガク" }
                ],
                modified: [
                    { kanji: "蛍", reading: "ケイ" },
                    { kanji: "鴬", reading: "オウ" },
                    { kanji: "覚", reading: "カク" },

                ],
                exception: [
                ],
                doublereading: []
            },
            notes: {
                isContainedIn: null,
                containsRadical: null,
                similarTo: null
            }
        },

    "莫": {
        defaultReading: ["ボ", "マク"],
        derivedKanji: {
            regular: [
                { kanji: "墓", reading: "ボ" },
                { kanji: "暮", reading: "ボ" },
                { kanji: "募", reading: "ボ" },
                { kanji: "慕", reading: "ボ" },
                { kanji: "幕", reading: "マク or バク" },
                { kanji: "膜", reading: "マク" },
                { kanji: "寞", reading: "バク or マク" },
                { kanji: "模", reading: "ボ or モ" },
                { kanji: "糢", reading: "ボ or モ" },
                { kanji: "謨", reading: "ボ or モ" }
            ],
            modified: [
                { kanji: "摸", reading: "モ" },
                { kanji: "莫", reading: "バク" },
                { kanji: "驀", reading: "バク" },
                { kanji: "獏", reading: "バク or ミャク" },
                { kanji: "漠", reading: "バク" },
                { kanji: "貘", reading: "バク" },
                { kanji: "蟇", reading: "バ or マ" },
                { kanji: "蟆", reading: "バ or マ" },
                { kanji: "冪", reading: "ベキ" },
                { kanji: "羃", reading: "ベキ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "大（タイ）",
            similarTo: null
        }
    },

    "皮": {
        defaultReading: ["ヒ", "ハ"],
        derivedKanji: {
            regular: [
                { kanji: "皮", reading: "ヒ" },
                { kanji: "彼", reading: "ヒ" },
                { kanji: "被", reading: "ヒ" },
                { kanji: "疲", reading: "ヒ" },
                { kanji: "披", reading: "ヒ" },
                { kanji: "鞁", reading: "ヒ" },
                { kanji: "波", reading: "ハ" },
                { kanji: "破", reading: "ハ" },
                { kanji: "玻", reading: "ハ" },
                { kanji: "碆", reading: "ハ" },
                { kanji: "頗", reading: "ハ" },
                { kanji: "簸", reading: "ハ" },
                { kanji: "菠", reading: "ハ or ホ" },
                { kanji: "坡", reading: "ハ or ヒ" },
                { kanji: "跛", reading: "ハ or ヒ" },
                { kanji: "陂", reading: "ヒ or ハ" },

            ],
            modified: [
                { kanji: "婆", reading: "バ" },

            ],
            exception: [
            ],
            doublereading: [

            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "反（ハン）"
        }
    },
    "軍": {
        defaultReading: ["ウン", "キ"],
        derivedKanji: {
            regular: [
                { kanji: "運", reading: "ウン" },
                { kanji: "揮", reading: "キ" },
                { kanji: "輝", reading: "キ" },
                { kanji: "暈", reading: "ウン" },
                { kanji: "暉", reading: "キ" },
                { kanji: "鶤", reading: "ウン or コン" },
                { kanji: "紜", reading: "ウン" }
            ],
            modified: [
                { kanji: "軍", reading: "グン" },
                { kanji: "皹", reading: "クン or キン" },
                { kanji: "皸", reading: "クン or キン" },
                { kanji: "渾", reading: "クン" },
                { kanji: "葷", reading: "クン" },
                { kanji: "琿", reading: "コン" },
                { kanji: "褌", reading: "コン" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "連（レン）"
        }
    },
    "周": {
        defaultReading: ["シュウ", "チョウ"],
        derivedKanji: {
            regular: [
                { kanji: "周", reading: "シュウ" },
                { kanji: "週", reading: "シュウ" },
                { kanji: "調", reading: "チョウ" },
                { kanji: "彫", reading: "チョウ" },
                { kanji: "凋", reading: "チョウ" },
                { kanji: "蜩", reading: "チョウ" },
                { kanji: "雕", reading: "チョウ" },
                { kanji: "鯛", reading: "チョウ" }
            ],
            modified: [
                { kanji: "稠", reading: "チュウ" },
                { kanji: "惆", reading: "チュウ" },
                { kanji: "綢", reading: "チュウ or トウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "土（ト）、口（コウ）",
            similarTo: null
        }
    },
    "拝": {
        defaultReading: "ハイ",
        derivedKanji: {
            regular: [
                { kanji: "拝", reading: "ハイ" },
                { kanji: "湃", reading: "ハイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "非（ヒ or ハイ）"
        }
    },

    "非": {
        defaultReading: ["ヒ", "ハイ"],
        derivedKanji: {
            regular: [
                { kanji: "非", reading: "ヒ" },
                { kanji: "悲", reading: "ヒ" },
                { kanji: "扉", reading: "ヒ" },
                { kanji: "排", reading: "ハイ" },
                { kanji: "俳", reading: "ハイ" },
                { kanji: "輩", reading: "ハイ" },
                { kanji: "匪", reading: "ヒ" },
                { kanji: "榧", reading: "ヒ" },
                { kanji: "誹", reading: "ヒ" },
                { kanji: "蜚", reading: "ヒ" },
                { kanji: "斐", reading: "ヒ" },
                { kanji: "琲", reading: "ヒ" },
                { kanji: "腓", reading: "ヒ" },
                { kanji: "菲", reading: "ヒ" },
                { kanji: "緋", reading: "ヒ" },
                { kanji: "翡", reading: "ヒ" },
                { kanji: "裴", reading: "ヒ" },
                { kanji: "裴", reading: "ハイ" }
            ],
            modified: [
                { kanji: "罪", reading: "ザイ" },
                { kanji: "靡", reading: "ビ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "拝（ハイ）"
        }
    },
    "両": {
        defaultReading: "リョウ",
        derivedKanji: {
            regular: [
                { kanji: "両", reading: "リョウ" },
                { kanji: "倆", reading: "リョウ" },
                { kanji: "輛", reading: "リョウ" },
                { kanji: "裲", reading: "リョウ" },
                { kanji: "魎", reading: "リョウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "斿": {
        defaultReading: "ユウ",
        derivedKanji: {
            regular: [
                { kanji: "遊", reading: "ユウ" },
                { kanji: "游", reading: "ユウ" },
                { kanji: "蝣", reading: "ユウ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "方（ホウ）、子（シ）",
            similarTo: null
        }
    },
    "旅": {
        defaultReading: "リョ",
        derivedKanji: {
            regular: [
                { kanji: "旅", reading: "リョ" },
                { kanji: "膂", reading: "リョ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "方（ホウ）",
            similarTo: null
        }
    },


    "方": {
        defaultReading: "ホウ",
        derivedKanji: {
            regular: [
                { kanji: "方", reading: "ホウ" },
                { kanji: "芳", reading: "ホウ" },
                { kanji: "放", reading: "ホウ" },
                { kanji: "倣", reading: "ホウ" },
                { kanji: "訪", reading: "ホウ" },
                { kanji: "彷", reading: "ホウ" },
                { kanji: "舫", reading: "ホウ" },
                { kanji: "髣", reading: "ホウ" },
                { kanji: "魴", reading: "ホウ" }
            ],
            modified: [
                { kanji: "防", reading: "ボウ" },
                { kanji: "坊", reading: "ボウ" },
                { kanji: "妨", reading: "ボウ" },
                { kanji: "肪", reading: "ボウ" },
                { kanji: "房", reading: "ボウ" },
                { kanji: "紡", reading: "ボウ" },
                { kanji: "旆", reading: "ハイ" },
                { kanji: "楞", reading: "リョウ or ロウ" },
                { kanji: "餝", reading: "コウ or シキ or ショク" },
                { kanji: "邊", reading: "ヘン" }
            ],
            exception: [
                { kanji: "遊", reading: "ユウ" },
                { kanji: "圀", reading: "コク" }
            ],
            doublereading: [
                { kanji: "枋", reading: "ヘイ" }
            ]
        },
        notes: {
            isContainedIn: "旁（ボウ）、敖（ゴウ）、於（オ）、斿（ユウ）、旅（リョ）、族（ゾク）",
            containsRadical: null,
            similarTo: null
        }
    },
    "敖": {
        defaultReading: "ゴウ",
        derivedKanji: {
            regular: [
                { kanji: "敖", reading: "ゴウ" },
                { kanji: "傲", reading: "ゴウ" },
                { kanji: "遨", reading: "ゴウ" },
                { kanji: "熬", reading: "ゴウ" },
                { kanji: "螯", reading: "ゴウ" },
                { kanji: "嗷", reading: "ゴウ" },
                { kanji: "鼇", reading: "ゴウ" },
                { kanji: "鰲", reading: "ゴウ" }
            ],
            modified: [],
            exception: [
                { kanji: "贅", reading: "ゼイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "方（ホウ）",
            similarTo: null
        }
    },
    "旁": {
        defaultReading: "ボウ",
        derivedKanji: {
            regular: [
                { kanji: "傍", reading: "ボウ" },
                { kanji: "榜", reading: "ボウ" },
                { kanji: "謗", reading: "ボウ" },
                { kanji: "牓", reading: "ボウ" },
                { kanji: "膀", reading: "ボウ" },
                { kanji: "蒡", reading: "ボウ" },
                { kanji: "磅", reading: "ボウ" },
                { kanji: "滂", reading: "ボウ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "旁", reading: "ホウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "方（ホウ）",
            similarTo: null
        }
    },
    "兎": {
        defaultReading: "ト",
        derivedKanji: {
            regular: [
                { kanji: "兎", reading: "ト" },
                { kanji: "菟", reading: "ト" }
            ],
            modified: [],
            exception: [
                { kanji: "冤", reading: "エン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "毚（ザン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "毚": {
        defaultReading: "ザン",
        derivedKanji: {
            regular: [
                { kanji: "毚", reading: "ザン" },
                { kanji: "讒", reading: "ザン" },
                { kanji: "儳", reading: "ザン" },
                { kanji: "巉", reading: "ザン" }
            ],
            modified: [],
            exception: [
                { kanji: "纔", reading: "サイ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "兎（ト）",
            similarTo: null
        }
    },
    "焉": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                { kanji: "焉", reading: "エン" },
                { kanji: "嫣", reading: "エン" },
                { kanji: "篶", reading: "エン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "正（セイ or ショウ）",
            similarTo: null
        }
    },


    "正": {
        defaultReading: ["セイ", "ショウ"],
        derivedKanji: {
            regular: [
                { kanji: "正", reading: "セイ" },
                { kanji: "正", reading: "ショウ" },
                { kanji: "証", reading: "ショウ" },
                { kanji: "症", reading: "ショウ" },
                { kanji: "政", reading: "セイ" },
                { kanji: "整", reading: "セイ" },
                { kanji: "征", reading: "セイ" },
                { kanji: "鉦", reading: "セイ" },
                { kanji: "鉦", reading: "ショウ" }
            ],
            modified: [
                { kanji: "堽", reading: "コウ" }
            ],
            exception: [
                { kanji: "歪", reading: "ワイ or エ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "延（エン）、焉（エン）",
            containsRadical: null,
            similarTo: null
        }
    },
    "延": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [
                { kanji: "延", reading: "エン" },
                { kanji: "筵", reading: "エン" },
                { kanji: "莚", reading: "エン" },
                { kanji: "蔞", reading: "エン" }
            ],
            modified: [
                { kanji: "涎", reading: "ゼン" }
            ],
            exception: [
                { kanji: "誕", reading: "タン" },
                { kanji: "蜑", reading: "タン" },
                { kanji: "蛋", reading: "タン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "正（セイ or ショウ）",
            similarTo: null
        }
    },

    "卒 or 杂": {
        defaultReading: "スイ",
        derivedKanji: {
            regular: [
                { kanji: "翠", reading: "スイ" },
                { kanji: "粹", reading: "スイ" },
                { kanji: "膵", reading: "スイ" },
                { kanji: "醉", reading: "スイ" }
            ],
            modified: [
                { kanji: "碎", reading: "サイ" },
                { kanji: "卒", reading: "ソツ" },
                { kanji: "率", reading: "ソツ or リツ" },
                { kanji: "蟀", reading: "シュツ" },
                { kanji: "雑", reading: "ザツ or ゾウ" },
                { kanji: "雜", reading: "ザツ or ゾウ" },
                { kanji: "囃", reading: "サツ or ソウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "卆（スイ）"
        }
    },
    "寧": {
        defaultReading: "ネイ",
        derivedKanji: {
            regular: [
                { kanji: "寧", reading: "ネイ" },
                { kanji: "嚀", reading: "ネイ" },
                { kanji: "檸", reading: "ネイ" },
                { kanji: "濘", reading: "ネイ" }
            ],
            modified: [],
            exception: [
                { kanji: "獰", reading: "ドウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "丁（チョウ or テイ）",
            similarTo: null
        }
    },
    "乎": {
        defaultReading: "コ",
        derivedKanji: {
            regular: [
                { kanji: "乎", reading: "コ" },
                { kanji: "呼", reading: "コ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "丁（チョウ or テイ）",
            similarTo: null
        }
    },
    "示": {
        defaultReading: "ジ",
        derivedKanji: {
            regular: [
                { kanji: "示", reading: "ジ" }
            ],
            modified: [
                { kanji: "祁", reading: "キ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "丁（チョウ or テイ）",
            similarTo: null
        }
    },

    "丁": {
        defaultReading: ["チョウ", "テイ"],
        derivedKanji: {
            regular: [
                { kanji: "丁", reading: "チョウ" },
                { kanji: "丁", reading: "テイ" },
                { kanji: "庁", reading: "チョウ" },
                { kanji: "町", reading: "チョウ" },
                { kanji: "頂", reading: "チョウ" },
                { kanji: "亭", reading: "テイ" },
                { kanji: "停", reading: "テイ" },
                { kanji: "訂", reading: "テイ" },
                { kanji: "釘", reading: "テイ" }
            ],
            modified: [
                { kanji: "貯", reading: "チョ" },
                { kanji: "佇", reading: "チョ" },
                { kanji: "紵", reading: "チョ" },
                { kanji: "苧", reading: "チョ" },
                { kanji: "灯", reading: "トウ" }
            ],
            exception: [
                { kanji: "打", reading: "ダ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: "寧（ネイ）、乎（コ）、示（ジ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "桼": {
        defaultReading: "シツ",
        derivedKanji: {
            regular: [
                { kanji: "漆", reading: "シツ" },
                { kanji: "膝", reading: "シツ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "乃": {
        defaultReading: "ダイ",
        derivedKanji: {
            regular: [
                { kanji: "乃", reading: "ダイ" }
            ],
            modified: [
                { kanji: "朶", reading: "ダ" },
                { kanji: "躱", reading: "タ" }
            ],
            exception: [
                { kanji: "仍", reading: "ジョウ" },
                { kanji: "扔", reading: "ジョウ" },
                { kanji: "孕", reading: "ヨウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "夕": {
        defaultReading: "セキ",
        derivedKanji: {
            regular: [
                { kanji: "夕", reading: "セキ" },
                { kanji: "汐", reading: "セキ" }
            ],
            modified: [
                { kanji: "夙", reading: "シュク" }
            ],
            exception: [],
            doublereading: [
                { kanji: "炙", reading: "シャ" }
            ]
        },
        notes: {
            isContainedIn: "多（タ）",
            containsRadical: null,
            similarTo: null
        }
    },
    "多": {
        defaultReading: "タ",
        derivedKanji: {
            regular: [
                { kanji: "多", reading: "タ" }
            ],
            modified: [],
            exception: [
                { kanji: "移", reading: "イ" },
                { kanji: "侈", reading: "シ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "夕（セキ）",
            similarTo: null
        }
    },
    "祘": {
        defaultReading: "サン",
        derivedKanji: {
            regular: [
                { kanji: "祘", reading: "サン" },
                { kanji: "蒜", reading: "サン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },


    "即": {
        defaultReading: "ソク",
        derivedKanji: {
            regular: [
                { kanji: "即", reading: "ソク" }
            ],
            modified: [
                { kanji: "喞", reading: "ショク" },
                { kanji: "節", reading: "セツ" },
                { kanji: "櫛", reading: "シツ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: "既（ガイ）"
        }
    },
    "単": {
        defaultReading: ["タン", "セン"],
        derivedKanji: {
            regular: [
                { kanji: "単", reading: "タン" },
                { kanji: "箪", reading: "タン" },
                { kanji: "戦", reading: "セン" },
                { kanji: "蝉", reading: "セン" },
                { kanji: "簞", reading: "タン" },
                { kanji: "憚", reading: "タン" },
                { kanji: "嬋", reading: "セン" },
                { kanji: "蟬", reading: "セン" },
                { kanji: "戰", reading: "セン" }
            ],
            modified: [
                { kanji: "弾", reading: "ダン" },
                { kanji: "彈", reading: "ダン" },
                { kanji: "禅", reading: "ゼン" }
            ],
            exception: [
                { kanji: "獣", reading: "ジュウ" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },
    "監 without 皿": {
        defaultReading: ["カン", "ラン"],
        derivedKanji: {
            regular: [
                { kanji: "監", reading: "カン" },
                { kanji: "鑑", reading: "カン" },
                { kanji: "艦", reading: "カン" },
                { kanji: "濫", reading: "ラン" },
                { kanji: "覧", reading: "ラン" },
                { kanji: "藍", reading: "ラン" },
                { kanji: "儖", reading: "ラン" },
                { kanji: "檻", reading: "カン" },
                { kanji: "襤", reading: "ラン" },
                { kanji: "籃", reading: "ラン" },
                { kanji: "繿", reading: "ラン" },
                { kanji: "纜", reading: "ラン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "臣（ジン）",
            similarTo: "蔵（ゾウ）、臤（ケン）"
        }
    },
    "生": {
        defaultReading: ["セイ", "ショウ"],
        derivedKanji: {
            regular: [
                { kanji: "生", reading: "セイ" },
                { kanji: "生", reading: "ショウ" },
                { kanji: "姓", reading: "セイ" },
                { kanji: "性", reading: "セイ" },
                { kanji: "牲", reading: "セイ" },
                { kanji: "星", reading: "セイ" },
                { kanji: "醒", reading: "セイ" },
                { kanji: "腥", reading: "セイ" },
                { kanji: "惺", reading: "セイ" },
                { kanji: "猩", reading: "ショウ" },
                { kanji: "旌", reading: "セイ" },
                { kanji: "旌", reading: "ショウ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "姓", reading: "ショウ" }
            ]
        },
        notes: {
            isContainedIn: "隆（リュウ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "止(top)戌(bottom)": {
        defaultReading: "サイ",
        derivedKanji: {
            regular: [
                { kanji: "歳", reading: "サイ" }
            ],
            modified: [
                { kanji: "穢", reading: "アイ or エ or ワイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "十(top)口(middle)戈(right)": {
        defaultReading: "テツ",
        derivedKanji: {
            regular: [
                { kanji: "鐡", reading: "テツ" },
                { kanji: "鐵", reading: "テツ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "鮮": {
        defaultReading: "セン",
        derivedKanji: {
            regular: [
                { kanji: "鮮", reading: "セン" },
                { kanji: "癬", reading: "セン" },
                { kanji: "蘚", reading: "セン" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "羊（ヨウ）、魚（ギョ）",
            similarTo: null
        }
    },

    "下": {
        defaultReading: "カ",
        derivedKanji: {
            regular: [],
            modified: [
                { kanji: "雫", reading: "ダ" }
            ],
            exception: [],
            doublereading: [
                { kanji: "下", reading: "ゲ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "隽": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "携", reading: "ケイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "集": {
        defaultReading: "シュウ",
        derivedKanji: {
            regular: [
                { kanji: "集", reading: "シュウ" }
            ],
            modified: [
                { kanji: "襍", reading: "ザツ or ゾウ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "巂": {
        defaultReading: "ケイ",
        derivedKanji: {
            regular: [
                { kanji: "巂", reading: "ケイ" },
                { kanji: "攜", reading: "ケイ" }
            ],
            modified: [],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "隹（スイ）",
            similarTo: null
        }
    },

    "人": {
        defaultReading: "ジン or ニン",
        derivedKanji: {
            regular: [
                { kanji: "人", reading: "ジン or ニン" }
            ],
            modified: [],
            exception: [
                { kanji: "閃", reading: "セン" }
            ],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "鼡": {
        defaultReading: "リョウ",
        derivedKanji: {
            regular: [
                { kanji: "猟", reading: "リョウ" }
            ],
            modified: [
                { kanji: "蝋", reading: "ロウ" },
                { kanji: "鼡", reading: "ソ or ショ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "族": {
        defaultReading: "ゾク",
        derivedKanji: {
            regular: [
                { kanji: "族", reading: "ゾク" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "嗾", reading: "ソク or ソウ" },
                { kanji: "蔟", reading: "ソウ" },
                { kanji: "簇", reading: "ソウ or ソク" },
                { kanji: "鏃", reading: "ソク" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "矢（シ）、方（ホウ）",
            similarTo: null
        }
    },

    "㚇": {
        defaultReading: "ソウ",
        derivedKanji: {
            regular: [],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "㚇", reading: "ス" },
                { kanji: "椶", reading: "シュ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "尓": {
        defaultReading: "ジ or ニ",
        derivedKanji: {
            regular: [
                { kanji: "尓", reading: "ジ or ニ" },
                { kanji: "迩", reading: "ジ or ニ" }
            ],
            modified: [
                { kanji: "珎", reading: "チン" },
                { kanji: "袮", reading: "デイ or ネ or チ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "糸": {
        defaultReading: "シ",
        derivedKanji: {
            regular: [
                { kanji: "糸", reading: "シ" },
                { kanji: "絲", reading: "シ" }
            ],
            modified: [
                { kanji: "轡", reading: "ヒ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "睪": {
        defaultReading: "エキ",
        derivedKanji: {
            regular: [
                { kanji: "懌", reading: "エキ" },
                { kanji: "驛", reading: "エキ" }
            ],
            modified: [
                { kanji: "譯", reading: "ヤク" },
                { kanji: "釋", reading: "シャク or セキ" }
            ],
            exception: [
                { kanji: "擇", reading: "タク" },
                { kanji: "鐸", reading: "タク" },
                { kanji: "睾", reading: "コウ" }
            ],
            doublereading: [
                { kanji: "繹", reading: "ヤク" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "⺍(top)女(bottom)": {
        defaultReading: "ヨウ",
        derivedKanji: {
            regular: [],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "桜", reading: "オウ" },
                { kanji: "櫻", reading: "オウ" },
                { kanji: "纓", reading: "エイ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "片＋一＋爿": {
        defaultReading: "エン",
        derivedKanji: {
            regular: [],
            modified: [],
            exception: [
                { kanji: "肅", reading: "シュク or スク" }
            ],
            doublereading: [
                { kanji: "淵", reading: "カク or コウ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: null,
            similarTo: null
        }
    },

    "萬": {
        defaultReading: "マン or バン",
        derivedKanji: {
            regular: [
                { kanji: "萬", reading: "マン or バン" }
            ],
            modified: [
                { kanji: "邁", reading: "マイ or バイ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: "厲（レイ）",
            containsRadical: null,
            similarTo: null
        }
    },

    "厲": {
        defaultReading: "レイ",
        derivedKanji: {
            regular: [
                { kanji: "勵", reading: "レイ" },
                { kanji: "礪", reading: "レイ" },
                { kanji: "蠣", reading: "レイ" }
            ],
            modified: [],
            exception: [],
            doublereading: [
                { kanji: "癘", reading: "ライ" },
                { kanji: "糲", reading: "ラツ" }
            ]
        },
        notes: {
            isContainedIn: null,
            containsRadical: "萬（マン or バン）",
            similarTo: null
        }
    },

    "狊": {
        defaultReading: "ケキ",
        derivedKanji: {
            regular: [
                { kanji: "狊", reading: "ケキ" }
            ],
            modified: [
                { kanji: "闃", reading: "ゲキ" }
            ],
            exception: [],
            doublereading: []
        },
        notes: {
            isContainedIn: null,
            containsRadical: "犬（ケン）、大（タイ）",
            similarTo: null
        }
    },

}
    

// Define vocabulary-related variables in the global scope
let vocabulary = [];
let isSupabaseReady = false;
let isVocabularyFetched = false;
let searchVocabulary;
let supabaseClient;
let latestVocabularySearchRequest = 0;
let lastFetchedVocabularyTerm = '';
let lastFetchedVocabularyTermAtMs = 0;

const VOCAB_PAGE_SIZE = 1000;
const STANDARD_VOCAB_FETCH_TOTAL = 2000;
const KANA_ONLY_VOCAB_FETCH_TOTAL = 1000;
const KANA_PREFIX_BUCKET_MAX_EXTRA = 1;
const SINGLE_KANJI_VOCAB_PAGE_SIZE = 180;
const SINGLE_KANJI_INITIAL_BUCKET_PAGE_SIZE = 50;
const DEFAULT_VOCAB_PAGE_TIMEOUT_MS = 10000;
const SINGLE_KANJI_PAGE_RETRY_LIMIT = 1;
const SINGLE_KANJI_PAGE_RETRY_DELAY_MS = 400;
const DUPLICATE_SEARCH_REUSE_WINDOW_MS = 30000;
const LOOKUP_DEDUP_WINDOW_MS = 250;
const WEBVIEW_LOG = Object.freeze({
    perf: true,
    debug: false
});

window.rankedVocabulary = [];

function perfLog(...args) {
    if (WEBVIEW_LOG.perf) {
        console.log(...args);
    }
}

function debugLog(...args) {
    if (WEBVIEW_LOG.debug) {
        console.log(...args);
    }
}

function escapeHtml(value) {
    return String(value || '').replace(/[&<>"']/g, (char) => {
        const escapeMap = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };
        return escapeMap[char] || char;
    });
}

function describeSearchError(err) {
    if (!err) {
        return 'Unknown error';
    }
    if (typeof err === 'string') {
        return err;
    }

    const parts = [];
    if (err.message) parts.push(err.message);
    if (err.details) parts.push(`details=${err.details}`);
    if (err.hint) parts.push(`hint=${err.hint}`);
    if (err.code) parts.push(`code=${err.code}`);
    if (err.status) parts.push(`status=${err.status}`);
    if (err.statusText) parts.push(`statusText=${err.statusText}`);

    if (parts.length > 0) {
        return parts.join(' | ');
    }

    try {
        return JSON.stringify(err);
    } catch (_) {
        return String(err);
    }
}

function isStatementTimeoutError(err) {
    const description = describeSearchError(err).toLowerCase();
    return description.includes('statement timeout') ||
        description.includes('canceling statement due to statement timeout') ||
        String(err?.code || '').trim() === '57014';
}

function isJapaneseSearchTerm(searchTerm) {
    return /[一-龯ぁ-んァ-ン]/.test(searchTerm || '');
}

function isKanjiCharacter(char) {
    return /^[一-龯々〆ヵヶ]$/.test(char || '');
}

function isKanaOnlySearchTerm(searchTerm) {
    const trimmedTerm = typeof searchTerm === 'string' ? searchTerm.trim() : '';
    return trimmedTerm.length > 0 && /^[ぁ-んァ-ンー・]+$/.test(trimmedTerm);
}

function isSingleKanjiSearchTerm(searchTerm) {
    const trimmedTerm = typeof searchTerm === 'string' ? searchTerm.trim() : '';
    return Array.from(trimmedTerm).length === 1 && isKanjiCharacter(trimmedTerm);
}

function containsKana(text) {
    return /[ぁ-んァ-ンー・]/.test(text || '');
}

function containsKanji(text) {
    return /[一-龯々〆ヵヶ]/.test(text || '');
}

function isAllKanjiText(text) {
    const trimmedText = typeof text === 'string' ? text.trim() : '';
    return trimmedText.length > 0 && /^[一-龯々〆ヵヶ]+$/.test(trimmedText);
}

function getTextLength(text) {
    return Array.from(text || '').length;
}

function getEntryText(item) {
    if (typeof item === 'string') {
        return item.trim();
    }
    return (item && item.text ? item.text : '').trim();
}

function getEntryKanjiTokens(entry) {
    if (!entry || !Array.isArray(entry.kanji)) {
        return [];
    }
    return entry.kanji.map(getEntryText).filter(Boolean);
}

function getEntryReadingTokens(entry) {
    if (!entry || !Array.isArray(entry.reading)) {
        return [];
    }
    return entry.reading.map(getEntryText).filter(Boolean);
}

function getVocabularyStageDescription(mode, stageLabel) {
    if (mode === 'kana-only') {
        if (stageLabel === 'kana bucket +0') return 'Searching exact readings...';
        if (stageLabel === 'kana bucket +1') return 'Searching nearby readings...';
        return 'Searching matching readings...';
    }

    if (mode === 'single-kanji') {
        if (stageLabel && stageLabel.includes('exact')) return 'Searching exact matches...';
        if (stageLabel && stageLabel.includes('+1')) return 'Searching short words...';
        if (stageLabel && stageLabel.includes('2+')) return 'Searching longer words...';
        if (stageLabel && stageLabel.includes('later')) return 'Searching compounds and later matches...';
        return 'Searching matching words...';
    }

    if (mode === 'english') {
        return 'Searching English meanings...';
    }

    if (mode === 'general-japanese') {
        return 'Searching matching words and readings...';
    }

    return 'Searching words...';
}

const MOBILE_DICTIONARY_BREAKPOINT = 780;

function isMobileDictionaryLayout() {
    const viewportWidth = Math.min(
        window.innerWidth || Number.MAX_SAFE_INTEGER,
        document.documentElement?.clientWidth || Number.MAX_SAFE_INTEGER
    );
    return viewportWidth <= MOBILE_DICTIONARY_BREAKPOINT;
}

function setVocabularyLoadingUi({
    visible = false,
    text = '',
    detail = '',
    progress = null,
    indeterminate = false
} = {}) {
    const loadingElement = document.getElementById('loading');
    const loadingBarElement = document.getElementById('loading-bar');
    const progressBarElement = document.getElementById('progress-bar');
    const progressTextElement = document.getElementById('progress-text');

    if (!loadingElement || !loadingBarElement || !progressBarElement || !progressTextElement) {
        return;
    }

    if (!visible) {
        loadingElement.style.display = 'none';
        loadingBarElement.style.display = 'none';
        progressBarElement.style.width = '0%';
        progressTextElement.textContent = '';
        return;
    }

    loadingElement.textContent = text || 'Loading words...';
    loadingElement.style.display = 'none';
    loadingBarElement.style.display = 'block';
    progressBarElement.style.width = indeterminate
        ? '100%'
        : `${Math.max(0, Math.min(100, Number.isFinite(progress) ? progress : 0))}%`;
    progressTextElement.textContent = detail || '';
}

function renderVocabularyStatusCard({ kicker = 'Dictionary', title = '', detail = '' } = {}) {
    return `
        <div class="vocab-status-card">
            <div class="vocab-status-kicker">${escapeHtml(kicker)}</div>
            <div class="vocab-status-title">${escapeHtml(title)}</div>
            <p class="vocab-status-detail">${escapeHtml(detail)}</p>
        </div>
    `;
}

function showVocabularyIdlePlaceholder() {
    const vocabBoxElement = document.getElementById('vocab-box');
    if (!vocabBoxElement) {
        return;
    }

    vocabBoxElement.innerHTML = renderVocabularyStatusCard({
        kicker: 'Dictionary',
        title: 'Results will appear here',
        detail: 'Search in English, kana, or kanji to load matching vocabulary and example sentences.'
    });
}

function showVocabularyLoadingPlaceholder(searchTerm, detail = '') {
    const vocabBoxElement = document.getElementById('vocab-box');
    if (!vocabBoxElement) {
        return;
    }
    // Keep vocab-box empty during loading so the progress bar is the only loader.
    vocabBoxElement.innerHTML = '';
}

function showVocabularyNoResultsPlaceholder(searchTerm = '') {
    const vocabBoxElement = document.getElementById('vocab-box');
    if (!vocabBoxElement) {
        return;
    }

    const normalizedTerm = (searchTerm || '').trim();
    vocabBoxElement.innerHTML = renderVocabularyStatusCard({
        kicker: 'No matches',
        title: normalizedTerm ? `Nothing matched "${normalizedTerm}"` : 'No matching vocabulary found',
        detail: 'Try a different spelling, a shorter search term, or switch between English, kana, and kanji.'
    });
}

function showVocabularyUnavailablePlaceholder(message = 'Vocabulary data unavailable. Try again in a moment.') {
    const vocabBoxElement = document.getElementById('vocab-box');
    if (!vocabBoxElement) {
        return;
    }
    vocabBoxElement.innerHTML = renderVocabularyStatusCard({
        kicker: 'Unavailable',
        title: 'Vocabulary service not available',
        detail: message
    });
}

function getBannerOffset() {
    const banner = document.getElementById('download-banner');
    return banner ? banner.offsetHeight + 16 : 24;
}

function scrollToElementWithOffset(element) {
    if (!element) {
        return;
    }

    const y = window.scrollY + element.getBoundingClientRect().top - getBannerOffset();
    window.scrollTo({
        top: Math.max(0, y),
        behavior: 'smooth'
    });
}

function scrollToDetailAnchor(anchorId) {
    const target = document.getElementById(anchorId);
    if (target) {
        scrollToElementWithOffset(target);
    }
}

function scrollDictionaryToTop() {
    const topTarget = document.getElementById('dictionaryTop') || document.querySelector('.container');
    if (topTarget) {
        scrollToElementWithOffset(topTarget);
    }
}

function buildMeaningRadicalChip(value) {
    const normalizedValue = typeof value === 'string' ? value.trim() : '';
    if (!normalizedValue) {
        return '';
    }

    return `<span class="meaning-radical-chip">${escapeHtml(normalizedValue)}</span>`;
}

function buildPhoneticRadicalChip(value) {
    const normalizedValue = typeof value === 'string' ? value.trim() : '';
    if (!normalizedValue) {
        return '';
    }

    return `<span class="phonetic-radical-chip">${escapeHtml(normalizedValue)}</span>`;
}

function formatAndroidMobileRelatedKanjiList(items) {
    // Wrap in a .kanji-list block so the phonetic-radical list matches the
    // meaning-radical list structure and can share the same left margin (P8).
    // Each item is a nowrap unit so a kanji and its （reading）never split
    // across lines and a parenthesis is never orphaned (N11).
    return `<div class="kanji-list mobile-related-kanji-list">${items
        .map((it) => `<span class="related-kanji-item">${it}</span>`)
        .join('\n')}</div>`;
}

let dictionaryToastTimeoutId = null;

function ensureDictionaryToastElement() {
    let toastElement = document.getElementById('dictionary-toast');
    if (toastElement) {
        return toastElement;
    }

    toastElement = document.createElement('div');
    toastElement.id = 'dictionary-toast';
    toastElement.setAttribute('role', 'status');
    toastElement.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastElement);
    return toastElement;
}

function showDictionaryToast(message) {
    const normalizedMessage = typeof message === 'string' ? message.trim() : '';
    if (!normalizedMessage) {
        return;
    }

    const toastElement = ensureDictionaryToastElement();
    toastElement.textContent = normalizedMessage;
    toastElement.classList.add('is-visible');

    if (dictionaryToastTimeoutId) {
        window.clearTimeout(dictionaryToastTimeoutId);
    }

    dictionaryToastTimeoutId = window.setTimeout(() => {
        toastElement.classList.remove('is-visible');
    }, 3400);
}

function elementCanShowHelpToast(element) {
    if (!element) {
        return false;
    }

    const computedStyle = window.getComputedStyle(element);
    if (computedStyle.display === 'none' || computedStyle.visibility === 'hidden') {
        return false;
    }

    const text = (element.textContent || '').replace(/\s+/g, ' ').trim();
    return text.length > 0;
}

function bindDictionaryHelpToast(element, message) {
    if (!element) {
        return;
    }

    element.addEventListener('click', () => {
        if (!elementCanShowHelpToast(element)) {
            return;
        }
        showDictionaryToast(message);
    });
}

function bindDictionaryHelpToasts() {
    bindDictionaryHelpToast(
        document.getElementById('displayKanji'),
        'This is the kanji (or kana) you searched'
    );
    bindDictionaryHelpToast(
        document.getElementById('mobile-displayKanji'),
        'This is the kanji (or kana) you searched'
    );
    bindDictionaryHelpToast(
        document.getElementById('levelBubble'),
        'This is the JLPT level of the kanji'
    );
    bindDictionaryHelpToast(
        document.getElementById('mobile-levelBubble'),
        'This is the JLPT level of the kanji'
    );
    bindDictionaryHelpToast(
        document.getElementById('english-box'),
        'Meaning of the kanji'
    );
    bindDictionaryHelpToast(
        document.getElementById('mobile-english-box'),
        'Meaning of the kanji'
    );
    bindDictionaryHelpToast(
        document.getElementById('kunyomi-box'),
        "Reading of the kanji on its own or with hiragana"
    );
    bindDictionaryHelpToast(
        document.getElementById('mobile-kunyomi-box'),
        "Reading of the kanji on its own or with hiragana"
    );
    bindDictionaryHelpToast(
        document.getElementById('onyomi-box'),
        "Reading when this kanji is next to another kanji or with katakana"
    );
    bindDictionaryHelpToast(
        document.getElementById('mobile-onyomi-box'),
        "Reading when this kanji is next to another kanji or with katakana"
    );
    bindDictionaryHelpToast(
        document.getElementById('meaningradical-box'),
        'The meaning radical of the kanji gives you a hint about its meaning. The kanji 紅 means "crimson" because it contains the meaning radical 糸 (thread). Many kanji that refer to colors contain this radical, as threads have different colors.'
    );
    bindDictionaryHelpToast(
        document.getElementById('mobile-meaningradical-box'),
        'The meaning radical of the kanji gives you a hint about its meaning. The kanji 紅 means "crimson" because it contains the meaning radical 糸 (thread). Many kanji that refer to colors contain this radical, as threads have different colors.'
    );
    bindDictionaryHelpToast(
        document.getElementById('radical-box'),
        "The phonetic radical is the part of the kanji that gives you a hint about its on'yomi. The on'yomi of 紅 is コウ because it contains the phonetic radical 工（コウ）. Phonetic radicals do not hint at meaning or kun'yomi."
    );
    bindDictionaryHelpToast(
        document.getElementById('mobile-radical-box'),
        "The phonetic radical is the part of the kanji that gives you a hint about its on'yomi. The on'yomi of 紅 is コウ because it contains the phonetic radical 工（コウ）. Phonetic radicals do not hint at meaning or kun'yomi."
    );
}

function elementHasMeaningfulContent(element) {
    if (!element) {
        return false;
    }

    const text = (element.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (!text) {
        return false;
    }

    const ignoredStates = new Set([
        'no matching vocabulary found.',
        'no primary kanji found',
        'enter a kanji or english word.',
        'no word found'
    ]);

    return !ignoredStates.has(text);
}

function syncResultContainerVisibility() {
    const resultContainer = document.querySelector('.result-container');
    if (!resultContainer) {
        return;
    }

    const hasVisibleContent =
        elementHasMeaningfulContent(document.getElementById('result-left')) ||
        elementHasMeaningfulContent(document.getElementById('result'));

    resultContainer.classList.toggle('is-empty', !hasVisibleContent);
    if (!hasVisibleContent) {
        resultContainer.style.display = 'none';
        return;
    }

    resultContainer.style.display = 'flex';
}

function setRadicalBoxScrollBehavior(boxElement, anchorId, enabled) {
    if (!boxElement) {
        return;
    }

    if (enabled) {
        boxElement.classList.add('is-clickable');
        boxElement.title = 'Open the detailed radical notes';
        boxElement.onclick = () => scrollToDetailAnchor(anchorId);
        return;
    }

    boxElement.classList.remove('is-clickable');
    boxElement.removeAttribute('title');
    boxElement.onclick = null;
}

function applyRadicalBoxInteractions() {
    setRadicalBoxScrollBehavior(
        document.getElementById('meaningradical-box'),
        'result-left',
        elementHasMeaningfulContent(document.getElementById('meaningradical-box')) && elementHasMeaningfulContent(document.getElementById('result-left'))
    );
    setRadicalBoxScrollBehavior(
        document.getElementById('radical-box'),
        'result',
        elementHasMeaningfulContent(document.getElementById('radical-box')) && elementHasMeaningfulContent(document.getElementById('result'))
    );
    setRadicalBoxScrollBehavior(
        document.getElementById('mobile-meaningradical-box'),
        'result-left',
        elementHasMeaningfulContent(document.getElementById('mobile-meaningradical-box')) && elementHasMeaningfulContent(document.getElementById('result-left'))
    );
    setRadicalBoxScrollBehavior(
        document.getElementById('mobile-radical-box'),
        'result',
        elementHasMeaningfulContent(document.getElementById('mobile-radical-box')) && elementHasMeaningfulContent(document.getElementById('result'))
    );
}

function mergeVocabularyById(existingItems, incomingItems) {
    const mergedById = new Map();

    for (const item of existingItems || []) {
        mergedById.set(item.id, item);
    }
    for (const item of incomingItems || []) {
        mergedById.set(item.id, item);
    }

    return Array.from(mergedById.values());
}

function getJlptPriority(jlptValue) {
    const jlptKey = jlptValue ? jlptValue.toLowerCase().replace('jlpt ', '').trim() : '';
    const jlptPriorityMap = { n5: 0, n4: 1, n3: 2, n2: 3, n1: 4 };
    return jlptPriorityMap[jlptKey] ?? Number.MAX_SAFE_INTEGER;
}

function extractFirstKanjiFromEntry(entry) {
    for (const token of getEntryKanjiTokens(entry)) {
        const match = token.match(/[一-龯々〆ヵヶ]/);
        if (match) {
            return match[0];
        }
    }

    for (const token of getEntryReadingTokens(entry)) {
        const match = token.match(/[一-龯々〆ヵヶ]/);
        if (match) {
            return match[0];
        }
    }

    return '';
}

function getSearchVariations(term) {
    const trimmedTerm = typeof term === 'string' ? term.trim().toLowerCase() : '';
    if (!trimmedTerm) {
        return [];
    }

    const variations = new Set([trimmedTerm]);
    if (trimmedTerm.endsWith('ing') && trimmedTerm.length > 4) {
        variations.add(trimmedTerm.slice(0, -3));
    } else {
        variations.add(`${trimmedTerm}ing`);
    }

    return Array.from(variations).filter(Boolean);
}

function getEnglishMeaningMatchRank(meaningText, searchVariations) {
    if (!meaningText || !Array.isArray(searchVariations) || searchVariations.length === 0) {
        return null;
    }

    const normalizedMeanings = String(meaningText)
        .toLowerCase()
        .split(/[,;]/)
        .map((meaning) => meaning.trim())
        .filter(Boolean);

    let bestRank = null;

    for (const meaning of normalizedMeanings) {
        const words = meaning.split(/\s+/).filter(Boolean);

        for (const variant of searchVariations) {
            let currentRank = null;

            if (meaning === variant) {
                currentRank = 0;
            } else if (words[0] === variant) {
                currentRank = 1;
            } else if (
                words.length > 1 &&
                (
                    (words[0] === 'to' && words[1] === variant) ||
                    ((words[0] === 'a' || words[0] === 'an') && words[1] === variant)
                )
            ) {
                currentRank = 1;
            } else if (words.includes(variant)) {
                currentRank = 2;
            } else if (meaning.includes(variant)) {
                currentRank = 3;
            }

            if (currentRank !== null && (bestRank === null || currentRank < bestRank)) {
                bestRank = currentRank;
            }
        }
    }

    return bestRank;
}

function getBestEnglishReadingMatch(searchTerm) {
    const searchVariations = getSearchVariations(searchTerm);
    if (searchVariations.length === 0 || !Array.isArray(readings)) {
        return null;
    }

    const getJlptLevelForRanking = typeof window.getJLPTLevel === 'function'
        ? window.getJLPTLevel
        : () => null;

    const candidates = readings
        .map((reading) => {
            const meaningRank = getEnglishMeaningMatchRank(reading?.english, searchVariations);
            if (meaningRank === null) {
                return null;
            }

            return {
                reading,
                meaningRank,
                jlptPriority: getJlptPriority(getJlptLevelForRanking(reading.kanji))
            };
        })
        .filter(Boolean)
        .sort((a, b) => {
            if (a.meaningRank !== b.meaningRank) {
                return a.meaningRank - b.meaningRank;
            }
            if (a.jlptPriority !== b.jlptPriority) {
                return a.jlptPriority - b.jlptPriority;
            }
            return (a.reading?.kanji || '').localeCompare(b.reading?.kanji || '');
        });

    if (candidates.length === 0) {
        return null;
    }
    const best = candidates[0];
    return { reading: best.reading, rank: best.meaningRank };
}

// Function to wait for the supabase global to be defined
function waitForSupabase(callback, timeout = 1000) {
    const startTime = Date.now();
    function check() {
        if (typeof supabase !== 'undefined') {
            console.log('supabase global found:', supabase);
            callback();
        } else if (Date.now() - startTime > timeout) {
            console.error('Timeout: supabase global was not defined within', timeout / 1000, 'seconds.');
            const errorElement = document.getElementById('error');
            if (errorElement) {
                errorElement.textContent = 'Failed to load Supabase library. Please refresh the page or check your internet connection.';
                errorElement.style.display = 'block';
            }
        } else {
            console.log('Waiting for supabase to be defined...');
            setTimeout(check, 100);
        }
    }
    check();
}

// Initialize Supabase client
waitForSupabase(() => {
    const supabaseUrl = 'https://mrghpqzhcacgrsjojvrq.supabase.co';
    const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1yZ2hwcXpoY2FjZ3Jzam9qdnJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQzNjI1MDgsImV4cCI6MjA1OTkzODUwOH0.IxZCGHnW4KTkBvXgUgiWhDMQspd-gRtoNwEAbRBzTnE';
    supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);
    console.log('Supabase client initialized:', supabaseClient);
    console.log('supabaseClient after initialization:', supabaseClient);

    const createVocabularyBaseQuery = () => supabaseClient
        .from('vocabulary_test')
        .select('id, jlpt, kanji, reading, sense');

    const mapToWebVocabulary = (rows) => (rows || []).map((entry) => {
        const kanji = Array.isArray(entry.kanji) ? entry.kanji : [];
        const reading = Array.isArray(entry.reading) ? entry.reading : [];
        const sense = Array.isArray(entry.sense) ? entry.sense : [];

        return {
            id: entry.id,
            jlpt: entry.jlpt || '',
            kanji,
            reading,
            sense: sense.map((item) => typeof item === 'string' ? { text: item } : item),
        };
    });

    const buildKanaReadingBucketFilter = (searchTerm, extraKanaCount) => {
        const kanaWildcardSuffix = extraKanaCount > 0 ? '_'.repeat(extraKanaCount) : '';
        const tokenPattern = `${searchTerm}${kanaWildcardSuffix}`;
        return [
            `reading_text.ilike.${tokenPattern}`,
            `reading_text.ilike.${tokenPattern} *`,
            `reading_text.ilike.* ${tokenPattern}`,
            `reading_text.ilike.* ${tokenPattern} *`
        ].join(',');
    };

    const buildSingleKanjiTokenFilter = (tokenPattern, includeLeadingToken) => (
        includeLeadingToken
            ? [
                `kanji_text.ilike.* ${tokenPattern}`,
                `kanji_text.ilike.* ${tokenPattern} *`
            ]
            : [
                `kanji_text.ilike.${tokenPattern}`,
                `kanji_text.ilike.${tokenPattern} *`
            ]
    ).join(',');

    const buildSingleKanjiExactPrimaryFilter = (searchTerm) => (
        buildSingleKanjiTokenFilter(searchTerm, false)
    );

    const buildSingleKanjiExactAlternateFilter = (searchTerm) => (
        buildSingleKanjiTokenFilter(searchTerm, true)
    );

    const buildSingleKanjiPrimaryPrefixPlusOneFilter = (searchTerm) => (
        buildSingleKanjiTokenFilter(`${searchTerm}_`, false)
    );

    const buildSingleKanjiAlternatePrefixPlusOneFilter = (searchTerm) => (
        buildSingleKanjiTokenFilter(`${searchTerm}_`, true)
    );

    const buildSingleKanjiPrimaryPrefixLongFilter = (searchTerm) => (
        buildSingleKanjiTokenFilter(`${searchTerm}__%`, false)
    );

    const buildSingleKanjiAlternatePrefixLongFilter = (searchTerm) => (
        buildSingleKanjiTokenFilter(`${searchTerm}__%`, true)
    );

    const buildSingleKanjiLaterFilter = (searchTerm) => [
        `kanji_text.ilike._%${searchTerm}%`,
        `kanji_text.ilike._%${searchTerm}% *`,
        `kanji_text.ilike.* _%${searchTerm}%`,
        `kanji_text.ilike.* _%${searchTerm}% *`
    ].join(',');

    const fetchVocabularyPages = async ({
        requestId,
        buildQuery,
        maxRows = null,
        label,
        defaultPageSize = VOCAB_PAGE_SIZE,
        pageTimeoutMs = DEFAULT_VOCAB_PAGE_TIMEOUT_MS,
        pageRetryLimit = 0,
        pageRetryDelayMs = 0,
        skipStatementTimeoutFailures = false,
        onProgress = null,
        stageIndex = 1,
        stageTotal = 1
    }) => {
        let fetchedVocabulary = [];
        let pageNumber = 0;
        let offset = 0;

        while (maxRows === null || offset < maxRows) {
            pageNumber += 1;
            const pageSize = maxRows === null
                ? defaultPageSize
                : Math.min(defaultPageSize, maxRows - offset);
            if (pageSize <= 0) {
                break;
            }

            let pageData = null;

            for (let pageAttempt = 0; pageAttempt <= pageRetryLimit; pageAttempt += 1) {
                const pageTimeoutPromise = new Promise((_, reject) =>
                    setTimeout(
                        () => reject(new Error(`Request timeout after ${pageTimeoutMs / 1000} seconds (${label}, page ${pageNumber}, attempt ${pageAttempt + 1})`)),
                        pageTimeoutMs
                    )
                );

                try {
                    const pageResult = await Promise.race([
                        buildQuery()
                            .order('id', { ascending: true })
                            .range(offset, offset + pageSize - 1),
                        pageTimeoutPromise
                    ]);

                    pageData = pageResult ? pageResult.data : null;
                    if (pageResult?.error) {
                        throw pageResult.error;
                    }
                    break;
                } catch (pageErr) {
                    console.warn(`${label} page ${pageNumber} failed on attempt ${pageAttempt + 1}: ${describeSearchError(pageErr)}`);

                    if (skipStatementTimeoutFailures && isStatementTimeoutError(pageErr)) {
                        pageData = [];
                        break;
                    }

                    if (requestId !== latestVocabularySearchRequest) {
                        return { cancelled: true, rows: [] };
                    }

                    if (pageAttempt >= pageRetryLimit) {
                        throw pageErr;
                    }

                    if (pageRetryDelayMs > 0) {
                        await new Promise((resolve) => setTimeout(resolve, pageRetryDelayMs * (pageAttempt + 1)));
                    }
                }
            }

            if (requestId !== latestVocabularySearchRequest) {
                return { cancelled: true, rows: [] };
            }

            if (!Array.isArray(pageData) || pageData.length === 0) {
                break;
            }

            const pageVocabulary = mapToWebVocabulary(pageData);
            fetchedVocabulary = mergeVocabularyById(fetchedVocabulary, pageVocabulary);

            if (typeof onProgress === 'function') {
                onProgress(fetchedVocabulary, {
                    label,
                    pageNumber,
                    stageIndex,
                    stageTotal,
                    fetchedCount: fetchedVocabulary.length,
                    progress: maxRows
                        ? Math.min(95, Math.round(((offset + pageData.length) / maxRows) * 100))
                        : null
                });
            }

            if (pageData.length < pageSize) {
                break;
            }

            offset += pageSize;
        }

        return { cancelled: false, rows: fetchedVocabulary };
    };

    const fetchKanaOnlyVocabulary = async ({ requestId, searchTerm, maxFetchTotal, onProgress = null }) => {
        let webVocabulary = [];

        for (let extraKanaCount = 0; extraKanaCount <= KANA_PREFIX_BUCKET_MAX_EXTRA && webVocabulary.length < maxFetchTotal; extraKanaCount += 1) {
            const remainingRows = maxFetchTotal - webVocabulary.length;
            const bucketLabel = `kana bucket +${extraKanaCount}`;
            const bucketFilter = buildKanaReadingBucketFilter(searchTerm, extraKanaCount);
            const { cancelled, rows } = await fetchVocabularyPages({
                requestId,
                maxRows: remainingRows,
                label: bucketLabel,
                stageIndex: extraKanaCount + 1,
                stageTotal: KANA_PREFIX_BUCKET_MAX_EXTRA + 1,
                buildQuery: () => createVocabularyBaseQuery().or(bucketFilter)
            });

            if (cancelled) {
                return { cancelled: true, rows: [] };
            }

            const previousCount = webVocabulary.length;
            webVocabulary = mergeVocabularyById(webVocabulary, rows);
            const addedCount = webVocabulary.length - previousCount;
            perfLog(`[Perf] ${bucketLabel}: added ${addedCount} unique rows (cumulative ${webVocabulary.length})`);

            if (typeof onProgress === 'function') {
                onProgress(webVocabulary, {
                    label: bucketLabel,
                    addedCount,
                    stageIndex: extraKanaCount + 1,
                    stageTotal: KANA_PREFIX_BUCKET_MAX_EXTRA + 1
                });
            }
        }

        return { cancelled: false, rows: webVocabulary };
    };

    const fetchSingleKanjiVocabulary = async ({ requestId, searchTerm, onProgress = null }) => {
        let webVocabulary = [];
        const bucketQueries = [
            {
                label: 'single kanji exact primary',
                buildQuery: () => createVocabularyBaseQuery().or(buildSingleKanjiExactPrimaryFilter(searchTerm)),
                defaultPageSize: SINGLE_KANJI_INITIAL_BUCKET_PAGE_SIZE
            },
            {
                label: 'single kanji exact alternate',
                buildQuery: () => createVocabularyBaseQuery().or(buildSingleKanjiExactAlternateFilter(searchTerm)),
                defaultPageSize: SINGLE_KANJI_INITIAL_BUCKET_PAGE_SIZE
            },
            {
                label: 'single kanji prefix primary +1',
                buildQuery: () => createVocabularyBaseQuery().or(buildSingleKanjiPrimaryPrefixPlusOneFilter(searchTerm)),
                defaultPageSize: SINGLE_KANJI_INITIAL_BUCKET_PAGE_SIZE
            },
            {
                label: 'single kanji prefix alternate +1',
                buildQuery: () => createVocabularyBaseQuery().or(buildSingleKanjiAlternatePrefixPlusOneFilter(searchTerm)),
                defaultPageSize: SINGLE_KANJI_INITIAL_BUCKET_PAGE_SIZE
            },
            {
                label: 'single kanji prefix primary 2+',
                buildQuery: () => createVocabularyBaseQuery().or(buildSingleKanjiPrimaryPrefixLongFilter(searchTerm)),
                defaultPageSize: SINGLE_KANJI_VOCAB_PAGE_SIZE
            },
            {
                label: 'single kanji prefix alternate 2+',
                buildQuery: () => createVocabularyBaseQuery().or(buildSingleKanjiAlternatePrefixLongFilter(searchTerm)),
                defaultPageSize: SINGLE_KANJI_VOCAB_PAGE_SIZE
            },
            {
                label: 'single kanji later',
                buildQuery: () => createVocabularyBaseQuery().or(buildSingleKanjiLaterFilter(searchTerm)),
                defaultPageSize: SINGLE_KANJI_VOCAB_PAGE_SIZE
            }
        ];

        for (const [index, bucketQuery] of bucketQueries.entries()) {
            const { cancelled, rows } = await fetchVocabularyPages({
                requestId,
                label: bucketQuery.label,
                buildQuery: bucketQuery.buildQuery,
                defaultPageSize: bucketQuery.defaultPageSize,
                pageRetryLimit: SINGLE_KANJI_PAGE_RETRY_LIMIT,
                pageRetryDelayMs: SINGLE_KANJI_PAGE_RETRY_DELAY_MS,
                skipStatementTimeoutFailures: true,
                stageIndex: index + 1,
                stageTotal: bucketQueries.length
            });

            if (cancelled) {
                return { cancelled: true, rows: [] };
            }

            const previousCount = webVocabulary.length;
            webVocabulary = mergeVocabularyById(webVocabulary, rows);
            const addedCount = webVocabulary.length - previousCount;
            perfLog(`[Perf] ${bucketQuery.label}: added ${addedCount} unique rows (cumulative ${webVocabulary.length})`);

            if (typeof onProgress === 'function') {
                onProgress(webVocabulary, {
                    label: bucketQuery.label,
                    addedCount,
                    stageIndex: index + 1,
                    stageTotal: bucketQueries.length
                });
            }
        }

        return { cancelled: false, rows: webVocabulary };
    };

    searchVocabulary = async function (searchTerm, retryCount = 0, maxRetries = 3, requestId = null) {
        const normalizedTerm = typeof searchTerm === 'string' ? searchTerm.trim() : '';
        if (!normalizedTerm) {
            isVocabularyFetched = false;
            vocabulary = [];
            window.vocabulary = vocabulary;
            window.rankedVocabulary = [];
            setVocabularyLoadingUi({ visible: false });
            return { stale: false, rows: [] };
        }

        if (requestId === null) {
            requestId = ++latestVocabularySearchRequest;
        }

        const isActiveRequest = () => requestId === latestVocabularySearchRequest;
        const isJapanese = isJapaneseSearchTerm(normalizedTerm);
        const isKanaOnlyJapaneseSearch = isJapanese && isKanaOnlySearchTerm(normalizedTerm);
        const isSingleKanjiJapaneseSearch = isJapanese && isSingleKanjiSearchTerm(normalizedTerm);
        const searchMode = isKanaOnlyJapaneseSearch
            ? 'kana-only'
            : isSingleKanjiJapaneseSearch
                ? 'single-kanji'
                : isJapanese
                    ? 'general-japanese'
                    : 'english';
        const effectiveMaxRetries = isSingleKanjiJapaneseSearch ? 1 : maxRetries;

        perfLog(`Searching vocabulary for term: ${normalizedTerm} (attempt ${retryCount + 1}/${effectiveMaxRetries + 1})`);

        const loadingElement = document.getElementById('loading');
        const errorElement = document.getElementById('error');
        const loadingBarElement = document.getElementById('loading-bar');
        const progressBarElement = document.getElementById('progress-bar');
        const progressTextElement = document.getElementById('progress-text');

        if (!loadingElement || !errorElement || !loadingBarElement || !progressBarElement || !progressTextElement) {
            console.error('Loading, error, or loading bar elements not found in the DOM');
            isVocabularyFetched = false;
            return { stale: false, rows: [] };
        }

        if (isActiveRequest()) {
            isVocabularyFetched = false;
            errorElement.style.display = 'none';
            const stageDescription = getVocabularyStageDescription(searchMode);
            setVocabularyLoadingUi({
                visible: true,
                text: `Loading words for "${normalizedTerm}"...`,
                detail: stageDescription,
                indeterminate: true
            });
            showVocabularyLoadingPlaceholder(normalizedTerm, stageDescription);
        }

        try {
            let webVocabulary = [];

            if (isKanaOnlyJapaneseSearch) {
                const kanaResult = await fetchKanaOnlyVocabulary({
                    requestId,
                    searchTerm: normalizedTerm,
                    maxFetchTotal: KANA_ONLY_VOCAB_FETCH_TOTAL,
                    onProgress: (_, progressMeta) => {
                        if (!isActiveRequest()) {
                            return;
                        }
                        const detail = getVocabularyStageDescription(searchMode, progressMeta.label);
                        setVocabularyLoadingUi({
                            visible: true,
                            text: `Loading words for "${normalizedTerm}"...`,
                            detail,
                            progress: (progressMeta.stageIndex / progressMeta.stageTotal) * 100
                        });
                        showVocabularyLoadingPlaceholder(normalizedTerm, detail);
                    }
                });

                if (kanaResult.cancelled) {
                    return { stale: true, rows: [] };
                }
                webVocabulary = kanaResult.rows;
            } else if (isSingleKanjiJapaneseSearch) {
                const kanjiResult = await fetchSingleKanjiVocabulary({
                    requestId,
                    searchTerm: normalizedTerm,
                    onProgress: (_, progressMeta) => {
                        if (!isActiveRequest()) {
                            return;
                        }
                        const detail = getVocabularyStageDescription(searchMode, progressMeta.label);
                        setVocabularyLoadingUi({
                            visible: true,
                            text: `Loading words for "${normalizedTerm}"...`,
                            detail,
                            progress: (progressMeta.stageIndex / progressMeta.stageTotal) * 100
                        });
                        showVocabularyLoadingPlaceholder(normalizedTerm, detail);
                    }
                });

                if (kanjiResult.cancelled) {
                    return { stale: true, rows: [] };
                }
                webVocabulary = kanjiResult.rows;
            } else {
                const pagedResult = await fetchVocabularyPages({
                    requestId,
                    maxRows: STANDARD_VOCAB_FETCH_TOTAL,
                    label: 'vocabulary search',
                    buildQuery: () => {
                        if (isJapanese) {
                            return createVocabularyBaseQuery()
                                .or(`kanji_text.ilike.%${normalizedTerm}%,reading_text.ilike.%${normalizedTerm}%`);
                        }
                        return createVocabularyBaseQuery().ilike('sense_text', `%${normalizedTerm}%`);
                    },
                    onProgress: (_, progressMeta) => {
                        if (!isActiveRequest()) {
                            return;
                        }
                        const detail = progressMeta.fetchedCount > 0
                            ? `${progressMeta.fetchedCount} matches loaded...`
                            : getVocabularyStageDescription(searchMode);
                        setVocabularyLoadingUi({
                            visible: true,
                            text: `Loading words for "${normalizedTerm}"...`,
                            detail,
                            progress: progressMeta.progress
                        });
                        showVocabularyLoadingPlaceholder(normalizedTerm, detail);
                    }
                });

                if (pagedResult.cancelled) {
                    return { stale: true, rows: [] };
                }
                webVocabulary = pagedResult.rows;
            }

            if (!isActiveRequest()) {
                perfLog(`Discarding stale vocabulary search for term: ${normalizedTerm}`);
                return { stale: true, rows: [] };
            }

            vocabulary = webVocabulary;
            window.vocabulary = webVocabulary;
            window.rankedVocabulary = [];
            lastFetchedVocabularyTerm = normalizedTerm;
            lastFetchedVocabularyTermAtMs = Date.now();
            isVocabularyFetched = true;
            errorElement.style.display = 'none';

            setVocabularyLoadingUi({
                visible: true,
                text: `Loaded words for "${normalizedTerm}"`,
                detail: webVocabulary.length > 0 ? `${webVocabulary.length} matches found` : 'No matching words found',
                progress: 100
            });

            return { stale: false, rows: webVocabulary };
        } catch (err) {
            if (!isActiveRequest()) {
                perfLog(`Ignoring stale vocabulary search failure for term: ${normalizedTerm}`);
                return { stale: true, rows: [] };
            }

            console.error(`Error in searchVocabulary (attempt ${retryCount + 1}):`, err);

            if (retryCount < effectiveMaxRetries) {
                const retryDetail = retryCount === 0
                    ? 'Search timed out. Retrying...'
                    : 'Trying again...';
                setVocabularyLoadingUi({
                    visible: true,
                    text: `Retrying "${normalizedTerm}"...`,
                    detail: retryDetail,
                    indeterminate: true
                });
                showVocabularyLoadingPlaceholder(normalizedTerm, retryDetail);
                await new Promise((resolve) => setTimeout(resolve, 600 * (retryCount + 1)));
                return searchVocabulary(normalizedTerm, retryCount + 1, effectiveMaxRetries, requestId);
            }

            errorElement.textContent = 'Failed to load vocabulary after multiple attempts. Please check your connection and try again.';
            errorElement.style.display = 'block';
            isVocabularyFetched = false;
            vocabulary = [];
            window.vocabulary = vocabulary;
            window.rankedVocabulary = [];
            showVocabularyUnavailablePlaceholder('Vocabulary search failed. Please try again.');
            return { stale: false, rows: [] };
        } finally {
            if (isActiveRequest()) {
                setTimeout(() => {
                    if (isActiveRequest()) {
                        setVocabularyLoadingUi({ visible: false });
                    }
                }, 150);
            }
        }
    };

    window.searchVocabulary = searchVocabulary;

    isSupabaseReady = true;
});

// Device detection function
function detectDevice() {
    const queryParams = new URLSearchParams(window.location.search);
    const forcedDevice = (queryParams.get('force_device') || '').toLowerCase();

    if (forcedDevice === 'android') {
        return { isAndroid: true, isIOS: false, isMobile: true, isDesktop: false };
    }

    if (forcedDevice === 'ios') {
        return { isAndroid: false, isIOS: true, isMobile: true, isDesktop: false };
    }

    if (forcedDevice === 'desktop') {
        return { isAndroid: false, isIOS: false, isMobile: false, isDesktop: true };
    }

    const userAgent = navigator.userAgent.toLowerCase();
    
    return {
        isAndroid: /android/i.test(userAgent),
        isIOS: /iphone|ipad|ipod/i.test(userAgent),
        isMobile: /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent),
        isDesktop: !/android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent)
    };
}

// Create and show download banner
function showDownloadBanner() {
    const device = detectDevice();
    const googlePlayUrl = 'https://play.google.com/store/apps/details?id=com.kanji.radical';
    const appStoreUrl = 'https://apps.apple.com/us/app/radical-kanji-dictionary/id6760137001';
    const queryParams = new URLSearchParams(window.location.search);
    const forceBanner = ['1', 'true', 'yes'].includes((queryParams.get('force_banner') || '').toLowerCase());
    
    // Don't show banner if already dismissed in this session
    if (!forceBanner && sessionStorage.getItem('bannerDismissed')) {
        return;
    }

    const existingBanner = document.getElementById('download-banner');
    if (existingBanner) {
        existingBanner.remove();
    }
    
    // Create banner container
    const banner = document.createElement('div');
    banner.id = 'download-banner';
    banner.style.cssText = `
    position:fixed;top:0;left:0;right:0;
    background:linear-gradient(180deg,#143243 0%,#0d1a24 100%);
    color:#eaf7fb;
    padding:8px 12px;               /* was 15px 20px */
    box-shadow:0 6px 18px rgba(0,0,0,.45);
    border-bottom:1px solid rgba(0,180,216,.45);
    z-index:9999;
    display:flex;align-items:center;justify-content:space-between;
    font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;
    animation:slideDown .35s ease-out;
    gap:10px;                       /* new – keeps close button close */
    line-height:1.3;                /* tighter text */
`;
    
    // Content container
    const content = document.createElement('div');
    content.style.cssText = 'flex: 1; display: flex; align-items: center; gap: 15px;';

    const storeButtonStyle = `
        background: linear-gradient(135deg,#48cae4 0%,#00b4d8 100%);
        color: #ffffff;
        padding: 12px 20px;
        border-radius: 10px;
        text-decoration: none;
        font-weight: bold;
        white-space: nowrap;
        transition: all 0.2s;
        box-shadow: 0 4px 12px rgba(0,0,0,0.35);
        display: inline-flex;
        align-items: center;
        justify-content: center;
    `;
    
    if (device.isAndroid) {
        content.innerHTML = `
            <div style="flex: 1;">
                <div style="font-weight: bold; font-size: 16px; margin-bottom: 4px;">
                    Take Radical with you
                </div>
                <div style="font-size: 13px; opacity: 0.95;">
                    Saved vocabulary and kanji lists, quizzes, streak/progress/JLPT tracking, courses, coaching, and handwriting lookup.
                </div>
            </div>
            <a href="${googlePlayUrl}" 
               target="_blank"
               rel="noopener noreferrer"
               style="${storeButtonStyle}"
               onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 4px 12px rgba(0,0,0,0.2)';"
               onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 2px 8px rgba(0,0,0,0.15)';">
                Get it on Google Play
            </a>
        `;
    } else if (device.isIOS) {
        content.innerHTML = `
            <div style="flex: 1;">
                <div style="font-weight: bold; font-size: 16px; margin-bottom: 4px;">
                    Take Radical with you
                </div>
                <div style="font-size: 13px; opacity: 0.95;">
                    Saved vocabulary and kanji lists, quizzes, streak/progress/JLPT tracking, courses, coaching, and JLPT shortcuts in the iPhone and iPad app.
                </div>
            </div>
            <a href="${appStoreUrl}" 
               target="_blank"
               rel="noopener noreferrer"
               style="${storeButtonStyle}"
               onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 4px 12px rgba(0,0,0,0.2)';"
               onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 2px 8px rgba(0,0,0,0.15)';">
                Download on the App Store
            </a>
        `;
    } else if (device.isDesktop) {
        content.innerHTML = `
            <div style="flex: 1; min-width: 0;">
                <div style="font-weight: bold; font-size: 16px; margin-bottom: 4px;">
                    Download the Radical app
                </div>
                <div style="font-size: 13px; opacity: 0.95;">
                    The mobile app adds saved lists, quizzes, progress tracking, courses, and 1-on-1 coaching.
                </div>
            </div>
            <div class="download-actions" style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
                <div class="download-qr-grid" style="display: flex; gap: 12px; flex-wrap: wrap;">
                    <div class="qr-card" style="background: white; color: #003b4d; padding: 10px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.15); min-width: 128px; text-align: center;">
                        <div style="font-size: 12px; font-weight: 700; margin-bottom: 8px;">Android</div>
                        <div id="qr-code-container-android"></div>
                    </div>
                    <div class="qr-card" style="background: white; color: #003b4d; padding: 10px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.15); min-width: 128px; text-align: center;">
                        <div style="font-size: 12px; font-weight: 700; margin-bottom: 8px;">iPhone / iPad</div>
                        <div id="qr-code-container-ios"></div>
                    </div>
                </div>
                <div class="download-store-buttons" style="display: flex; flex-direction: row; flex-wrap: wrap; gap: 10px;">
                    <a href="${googlePlayUrl}" 
                       target="_blank"
                       rel="noopener noreferrer"
                       style="${storeButtonStyle}"
                       onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 4px 12px rgba(0,0,0,0.2)';"
                       onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 2px 8px rgba(0,0,0,0.15)';">
                        Google Play
                    </a>
                    <a href="${appStoreUrl}" 
                       target="_blank"
                       rel="noopener noreferrer"
                       style="${storeButtonStyle}"
                       onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 4px 12px rgba(0,0,0,0.2)';"
                       onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 2px 8px rgba(0,0,0,0.15)';">
                        App Store
                    </a>
                </div>
            </div>
        `;
    }
    
    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'close-btn';
    closeBtn.innerHTML = '✕';
    closeBtn.style.cssText = `
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        margin-left: 15px;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: all 0.2s;
    `;
    closeBtn.onmouseover = () => {
        closeBtn.style.background = 'rgba(255, 255, 255, 0.3)';
        closeBtn.style.transform = 'scale(1.1)';
    };
    closeBtn.onmouseout = () => {
        closeBtn.style.background = 'rgba(255, 255, 255, 0.2)';
        closeBtn.style.transform = 'scale(1)';
    };
    closeBtn.onclick = () => {
        banner.style.animation = 'slideUp 0.3s ease-out';
        setTimeout(() => {
            banner.remove();
            document.body.classList.remove('has-banner');
            document.documentElement.style.removeProperty('--download-banner-offset');
        }, 300);
        sessionStorage.setItem('bannerDismissed', 'true');
    };
    
    // Assemble banner
    banner.appendChild(content);
    banner.appendChild(closeBtn);
    
    // Add animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from {
                transform: translateY(-100%);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
        @keyframes slideUp {
            from {
                transform: translateY(0);
                opacity: 1;
            }
            to {
                transform: translateY(-100%);
                opacity: 0;
            }
        }
        
        /* Adjust body padding to account for banner */
        body.has-banner {
            padding-top: var(--download-banner-offset, 90px) !important;
        }
        
        body.has-banner .container {
            margin-top: 0 !important;
        }
        
        @media (max-width: 768px) {
            #download-banner {
                flex-direction: column;
                align-items: stretch !important;
                padding: 7px 10px;
                gap: 10px;
            }
            #download-banner > div:first-child {
                flex-direction: column;
                align-items: stretch !important;
                gap: 10px;
            }
            #download-banner a {
                width: 100%;
                text-align: center;
                margin-top: 0;
            }
            #download-banner .download-actions,
            #download-banner .download-store-buttons {
                width: 100%;
            }
            #download-banner .download-store-buttons {
                flex-direction: row;
                gap: 10px;
            }
            #download-banner .download-store-buttons a {
                width: auto;
                flex: 1 1 0;
                min-width: 0;
            }
            #download-banner .download-qr-grid {
                display: none !important;
            }
            #download-banner .close-btn {
                position: absolute;
                top: 10px;
                right: 10px;
            }
        }
    `;
    
    // Insert into page
    if (!document.getElementById('banner-styles')) {
        style.id = 'banner-styles';
        document.head.appendChild(style);
    }
    document.body.insertBefore(banner, document.body.firstChild);
    document.body.classList.add('has-banner');
    requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--download-banner-offset', `${banner.offsetHeight + 2}px`);
    });
    
    if (device.isDesktop) {
        generateQRCode('qr-code-container-android', googlePlayUrl, 'Scan to download Radical on Android');
        generateQRCode('qr-code-container-ios', appStoreUrl, 'Scan to download Radical on iPhone or iPad');
    }
}

// Generate QR code using Google Charts API (no library needed!)
function generateQRCode(containerId, url, altText = 'Scan to download Radical') {
    const container = document.getElementById(containerId);
    if (container) {
        const qrImg = document.createElement('img');
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(url)}`;
        qrImg.alt = altText;
        qrImg.title = altText;
        qrImg.style.display = 'block';
        qrImg.style.width = '100px';
        qrImg.style.height = '100px';
        container.appendChild(qrImg);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    // Global variables for kanji navigation
    let currentInput = "";
    let currentKanjiIndex = 0;
    let currentUiSearchToken = 0;
    let inFlightVocabularySearchPromise = null;
    let inFlightVocabularySearchTerm = "";
    let lastLookupTrigger = {
        input: "",
        at: 0
    };

    // No initial fetchVocabulary call; searchVocabulary will be triggered by user input

    function getCharacterType(char) {
        const codePoint = char.charCodeAt(0);

        if (codePoint >= 0x3040 && codePoint <= 0x309F) {
            const smallHiragana = ['ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ', 'っ', 'ゃ', 'ゅ', 'ょ', 'ゎ'];
            const isSmall = smallHiragana.includes(char);
            return isSmall ? 'small-hiragana' : 'hiragana';
        }

        if (codePoint >= 0x30A0 && codePoint <= 0x30FF) {
            const smallKatakana = ['ァ', 'ィ', 'ゥ', 'ェ', 'ォ', 'ッ', 'ャ', 'ュ', 'ョ', 'ヮ'];
            const isSmall = smallKatakana.includes(char);
            return isSmall ? 'small-katakana' : 'katakana';
        }

        return 'other';
    }

    const kanaPhoneticMap = {
        'あ': 'a', 'い': 'i', 'う': 'u', 'え': 'e', 'お': 'o',
        'か': 'ka', 'き': 'ki', 'く': 'ku', 'け': 'ke', 'こ': 'ko',
        'さ': 'sa', 'し': 'shi', 'す': 'su', 'せ': 'se', 'そ': 'so',
        'た': 'ta', 'ち': 'chi', 'つ': 'tsu', 'て': 'te', 'と': 'to',
        'な': 'na', 'に': 'ni', 'ぬ': 'nu', 'ね': 'ne', 'の': 'no',
        'は': 'ha', 'ひ': 'hi', 'ふ': 'fu', 'へ': 'he', 'ほ': 'ho',
        'ま': 'ma', 'み': 'mi', 'む': 'mu', 'め': 'me', 'も': 'mo',
        'や': 'ya', 'ゆ': 'yu', 'よ': 'yo',
        'ら': 'ra', 'り': 'ri', 'る': 'ru', 'れ': 're', 'ろ': 'ro',
        'わ': 'wa', 'を': 'wo', 'ん': 'n',
        'ぁ': 'a', 'ぃ': 'i', 'ぅ': 'u', 'ぇ': 'e', 'ぉ': 'o',
        'っ': 'tsu', 'ゃ': 'ya', 'ゅ': 'yu', 'ょ': 'yo', 'ゎ': 'wa',
        'が': 'ga', 'ぎ': 'gi', 'ぐ': 'gu', 'げ': 'ge', 'ご': 'go',
        'ざ': 'za', 'じ': 'ji', 'ず': 'zu', 'ぜ': 'ze', 'ぞ': 'zo',
        'だ': 'da', 'ぢ': 'ji', 'づ': 'zu', 'で': 'de', 'ど': 'do',
        'ば': 'ba', 'び': 'bi', 'ぶ': 'bu', 'べ': 'be', 'ぼ': 'bo',
        'ぱ': 'pa', 'ぴ': 'pi', 'ぷ': 'pu', 'ぺ': 'pe', 'ぽ': 'po',
        'ア': 'a', 'イ': 'i', 'ウ': 'u', 'エ': 'e', 'オ': 'o',
        'カ': 'ka', 'キ': 'ki', 'ク': 'ku', 'ケ': 'ke', 'コ': 'ko',
        'サ': 'sa', 'シ': 'shi', 'ス': 'su', 'セ': 'se', 'ソ': 'so',
        'タ': 'ta', 'チ': 'chi', 'ツ': 'tsu', 'テ': 'te', 'ト': 'to',
        'ナ': 'na', 'ニ': 'ni', 'ヌ': 'nu', 'ネ': 'ne', 'ノ': 'no',
        'ハ': 'ha', 'ヒ': 'hi', 'フ': 'fu', 'ヘ': 'he', 'ホ': 'ho',
        'マ': 'ma', 'ミ': 'mi', 'ム': 'mu', 'メ': 'me', 'モ': 'mo',
        'ヤ': 'ya', 'ユ': 'yu', 'ヨ': 'yo',
        'ラ': 'ra', 'リ': 'ri', 'ル': 'ru', 'レ': 're', 'ロ': 'ro',
        'ワ': 'wa', 'ヲ': 'wo', 'ン': 'n',
        'ァ': 'a', 'ィ': 'i', 'ゥ': 'u', 'ェ': 'e', 'ォ': 'o',
        'ッ': 'tsu', 'ャ': 'ya', 'ュ': 'yu', 'ョ': 'yo', 'ヮ': 'wa',
        'ガ': 'ga', 'ギ': 'gi', 'グ': 'gu', 'ゲ': 'ge', 'ゴ': 'go',
        'ザ': 'za', 'ジ': 'ji', 'ズ': 'zu', 'ゼ': 'ze', 'ゾ': 'zo',
        'ダ': 'da', 'ヂ': 'ji', 'ヅ': 'zu', 'デ': 'de', 'ド': 'do',
        'バ': 'ba', 'ビ': 'bi', 'ブ': 'bu', 'ベ': 'be', 'ボ': 'bo',
        'パ': 'pa', 'ピ': 'pi', 'プ': 'pu', 'ペ': 'pe', 'ポ': 'po'
    };

    function getPhoneticValue(char) {
        return kanaPhoneticMap[char] || 'unknown';
    }

    function updateMobileBoxes() {
        const displayKanjiElement = document.getElementById("displayKanji");
        const mobileDisplayKanjiElement = document.getElementById("mobile-displayKanji");
        const levelBubbleElement = document.getElementById("levelBubble");
        const mobileLevelBubbleElement = document.getElementById("mobile-levelBubble");
        const navButton = document.getElementById("navButton");
        const prevButton = document.getElementById("prevButton");
        const mobileDisplayKanjiContainer = document.getElementById("mobile-displayKanjiContainer");
        const kunyomiBoxElement = document.getElementById('kunyomi-box');
        const mobileKunyomiBoxElement = document.getElementById('mobile-kunyomi-box');
        const englishBoxElement = document.getElementById('english-box');
        const mobileEnglishBoxElement = document.getElementById('mobile-english-box');
        const onyomiBoxElement = document.getElementById('onyomi-box');
        const mobileOnyomiBoxElement = document.getElementById('mobile-onyomi-box');
        const meaningRadicalBoxElement = document.getElementById('meaningradical-box');
        const mobileMeaningRadicalBoxElement = document.getElementById('mobile-meaningradical-box');
        const radicalBoxElement = document.getElementById('radical-box');
        const mobilePhoneticRadicalBoxElement = document.getElementById('mobile-radical-box');

        // Log call to detect multiple invocations
        console.log('updateMobileBoxes called at:', new Date().toISOString());

        function setMobileInfoBoxContent(boxElement, label, contentHtml, { breakBeforeValue = false } = {}) {
            if (!boxElement) {
                return;
            }

            boxElement.style.display = '';
            boxElement.style.minHeight = '';
            boxElement.style.padding = '';
            boxElement.innerHTML = `
                <span class="mobile-box-label">${escapeHtml(label)}</span>
                ${breakBeforeValue ? '<br>' : ''}
                <strong class="mobile-box-value">${contentHtml || ''}</strong>
            `;
        }

        // Shrink a box's font-size until its content fits (both height and
        // width), so long meanings never overflow or push the box to a new
        // line. Resets to maxFontPx first so shorter text scales back up.
        function fitTextToBox(boxElement, { maxFontPx = 40, minFontPx = 13 } = {}) {
            if (!boxElement) return;
            let fontPx = maxFontPx;
            boxElement.style.fontSize = fontPx + 'px';
            let guard = 0;
            while (
                guard++ < 60 &&
                fontPx > minFontPx &&
                (boxElement.scrollHeight > boxElement.clientHeight + 1 ||
                 boxElement.scrollWidth > boxElement.clientWidth + 1)
            ) {
                fontPx -= 1;
                boxElement.style.fontSize = fontPx + 'px';
            }
        }

        // Update kanji display
        mobileDisplayKanjiElement.textContent = displayKanjiElement.textContent;
        mobileDisplayKanjiElement.style.display = 'flex';

        // Update JLPT bubble
        const jlptClasses = ['n1', 'n2', 'n3', 'n4', 'n5', 'notinjlpt'];
        const currentClass = Array.from(levelBubbleElement.classList).find(className => jlptClasses.includes(className)) || 'notinjlpt';
        console.log('updateMobileBoxes - levelBubbleElement:', {
            innerHTML: levelBubbleElement.innerHTML,
            classList: Array.from(levelBubbleElement.classList)
        });
        console.log('updateMobileBoxes - Applying to mobileLevelBubbleElement:', {
            innerHTML: levelBubbleElement.innerHTML,
            className: `level-bubble ${currentClass}`
        });
        mobileLevelBubbleElement.className = 'level-bubble';
        mobileLevelBubbleElement.innerHTML = levelBubbleElement.innerHTML;
        if (levelBubbleElement.innerHTML.trim() === '' || currentClass === 'notinjlpt') {
            mobileLevelBubbleElement.style.display = 'none';
            mobileLevelBubbleElement.classList.add('notinjlpt');
        } else {
            mobileLevelBubbleElement.style.display = '';
            mobileLevelBubbleElement.classList.add(currentClass);
        }

        // Update navigation buttons
        let mobileNavButton = document.getElementById('mobile-navButton');
        let mobilePrevButton = document.getElementById('mobile-prevButton');
        if (mobileNavButton) mobileNavButton.remove();
        if (mobilePrevButton) mobilePrevButton.remove();
        if (navButton) {
            mobileNavButton = document.createElement('span');
            mobileNavButton.id = 'mobile-navButton';
            mobileNavButton.className = 'nav-button';
            mobileNavButton.innerText = navButton.innerText;
            mobileNavButton.onclick = navButton.onclick;
            mobileDisplayKanjiContainer.appendChild(mobileNavButton);
        }
        if (prevButton) {
            mobilePrevButton = document.createElement('span');
            mobilePrevButton.id = 'mobile-prevButton';
            mobilePrevButton.className = 'nav-button';
            mobilePrevButton.innerText = prevButton.innerText;
            mobilePrevButton.onclick = prevButton.onclick;
            mobileDisplayKanjiContainer.appendChild(mobilePrevButton);
        }

        // Handle kana vs. kanji display
        const currentChar = displayKanjiElement.textContent;
        const charType = getCharacterType(currentChar);
        const isKana = charType === 'hiragana' || charType === 'small-hiragana' ||
                      charType === 'katakana' || charType === 'small-katakana';

        // Log character and type
        console.log('updateMobileBoxes - Character:', currentChar, 'Type:', charType, 'isKana:', isKana);

        if (!currentChar || currentChar.trim() === '') {
            if (mobileKunyomiBoxElement) mobileKunyomiBoxElement.style.display = 'none';
            if (mobileOnyomiBoxElement) mobileOnyomiBoxElement.style.display = 'none';
            if (mobileMeaningRadicalBoxElement) mobileMeaningRadicalBoxElement.style.display = 'none';
            if (mobilePhoneticRadicalBoxElement) mobilePhoneticRadicalBoxElement.style.display = 'none';
            if (mobileEnglishBoxElement) mobileEnglishBoxElement.style.display = 'none';
            if (mobileDisplayKanjiElement) mobileDisplayKanjiElement.style.display = 'none';
            return;
        }

        if (isKana) {
            // Hide and clear boxes for kana
            if (mobileKunyomiBoxElement) {
                mobileKunyomiBoxElement.style.display = 'none';
                mobileKunyomiBoxElement.style.minHeight = '0';
                mobileKunyomiBoxElement.style.padding = '0';
                mobileKunyomiBoxElement.innerHTML = '';
                console.log('Hiding mobile-kunyomi-box, computed display:', window.getComputedStyle(mobileKunyomiBoxElement).display);
            }
            if (mobileOnyomiBoxElement) {
                mobileOnyomiBoxElement.style.display = 'none';
                mobileOnyomiBoxElement.style.minHeight = '0';
                mobileOnyomiBoxElement.style.padding = '0';
                mobileOnyomiBoxElement.innerHTML = '';
                console.log('Hiding mobile-onyomi-box, computed display:', window.getComputedStyle(mobileOnyomiBoxElement).display);
            }
            if (mobileMeaningRadicalBoxElement) {
                mobileMeaningRadicalBoxElement.style.display = 'none';
                mobileMeaningRadicalBoxElement.style.minHeight = '0';
                mobileMeaningRadicalBoxElement.style.padding = '0';
                mobileMeaningRadicalBoxElement.innerHTML = '';
                console.log('Hiding mobile-meaningradical-box, computed display:', window.getComputedStyle(mobileMeaningRadicalBoxElement).display);
            }
            if (mobilePhoneticRadicalBoxElement) {
                mobilePhoneticRadicalBoxElement.style.display = 'none';
                mobilePhoneticRadicalBoxElement.style.minHeight = '0';
                mobilePhoneticRadicalBoxElement.style.padding = '0';
                mobilePhoneticRadicalBoxElement.innerHTML = '';
                console.log('Hiding mobile-radical-box, computed display:', window.getComputedStyle(mobilePhoneticRadicalBoxElement).display);
            }
        } else {
            // Show and update boxes for kanji
            if (mobileKunyomiBoxElement) {
                setMobileInfoBoxContent(mobileKunyomiBoxElement, "Kun'yomi", kunyomiBoxElement.innerHTML);
                console.log('Showing mobile-kunyomi-box with content:', mobileKunyomiBoxElement.innerHTML, 'computed display:', window.getComputedStyle(mobileKunyomiBoxElement).display);
            }
            if (mobileOnyomiBoxElement) {
                setMobileInfoBoxContent(mobileOnyomiBoxElement, "On'yomi", onyomiBoxElement.innerHTML);
                console.log('Showing mobile-onyomi-box with content:', mobileOnyomiBoxElement.innerHTML, 'computed display:', window.getComputedStyle(mobileOnyomiBoxElement).display);
            }
            if (mobileMeaningRadicalBoxElement) {
                setMobileInfoBoxContent(mobileMeaningRadicalBoxElement, "Meaning Radical", meaningRadicalBoxElement.innerHTML);
                console.log('Showing mobile-meaningradical-box with content:', mobileMeaningRadicalBoxElement.innerHTML, 'computed display:', window.getComputedStyle(mobileMeaningRadicalBoxElement).display);
            }
            if (mobilePhoneticRadicalBoxElement) {
                setMobileInfoBoxContent(mobilePhoneticRadicalBoxElement, "Phonetic Radical", radicalBoxElement.innerHTML);
                console.log('Showing mobile-radical-box with content:', mobilePhoneticRadicalBoxElement.innerHTML, 'computed display:', window.getComputedStyle(mobilePhoneticRadicalBoxElement).display);
            }
        }

        // Update English box (always shown)
        mobileEnglishBoxElement.innerHTML = englishBoxElement.innerHTML;
        mobileEnglishBoxElement.style.display = 'flex';
        // Shrink the meaning text so it always fits the box beside the kanji
        // square instead of wrapping onto a new line.
        fitTextToBox(mobileEnglishBoxElement, { maxFontPx: 46, minFontPx: 10 });
        console.log('Updated mobile-english-box with content:', mobileEnglishBoxElement.innerHTML, 'computed display:', window.getComputedStyle(mobileEnglishBoxElement).display);
        applyRadicalBoxInteractions();
        syncResultContainerVisibility();
    }

    function getRandomKanji() {
        if (typeof phoneticRadicalDatabase === 'undefined' || Object.keys(phoneticRadicalDatabase).length === 0) {
            console.error("Phonetic radical database is not available for getRandomKanji.");
            return null;
        }

        const radicals = Object.values(phoneticRadicalDatabase);
        if (radicals.length === 0) {
            console.warn("No radicals found in phoneticRadicalDatabase.");
            return null;
        }

        let attempts = 10;
        let randomKanjiInfo = null;

        while (attempts > 0 && !randomKanjiInfo) {
            const randomRadical = radicals[Math.floor(Math.random() * radicals.length)];

            if (!randomRadical || !randomRadical.derivedKanji) {
                attempts--;
                continue;
            }

            const allKanjiEntries = [
                ...(randomRadical.derivedKanji.regular || []),
                ...(randomRadical.derivedKanji.modified || []),
                ...(randomRadical.derivedKanji.exception || []),
                ...(randomRadical.derivedKanji.doublereading || [])
            ].filter(entry => entry && typeof entry === 'object' && entry.kanji);

            if (allKanjiEntries.length > 0) {
                randomKanjiInfo = allKanjiEntries[Math.floor(Math.random() * allKanjiEntries.length)];
                if (!randomKanjiInfo.kanji) {
                    randomKanjiInfo = null;
                }
            }
            attempts--;
        }

        if (randomKanjiInfo && randomKanjiInfo.kanji) {
            console.log("Selected random kanji:", randomKanjiInfo.kanji);
            return randomKanjiInfo.kanji;
        } else {
            console.warn("Could not find a suitable random kanji after several attempts.");
            return null;
        }
    }

    async function triggerLookup(inputKanji = null) {
        const kanjiInputElement = document.getElementById("kanjiInput");
        const resolvedInput = typeof inputKanji === 'string'
            ? inputKanji.trim()
            : (kanjiInputElement?.value || '').trim();

        if (resolvedInput) {
            const now = Date.now();
            if (
                resolvedInput === lastLookupTrigger.input &&
                (now - lastLookupTrigger.at) <= LOOKUP_DEDUP_WINDOW_MS
            ) {
                perfLog(`[Perf] Skipping duplicate lookup trigger for term: ${resolvedInput}`);
                return;
            }

            lastLookupTrigger = {
                input: resolvedInput,
                at: now
            };

            if (window.scrollY > 180) {
                scrollDictionaryToTop();
            }
        }

        await processKanjiInput(resolvedInput);
    }

    async function processKanjiInput(inputKanji = null) {
        const kanjiInputElement = document.getElementById("kanjiInput");
        const requestedInput = typeof inputKanji === 'string'
            ? inputKanji.trim()
            : kanjiInputElement.value.trim();
        currentInput = requestedInput;
        if (kanjiInputElement) {
            kanjiInputElement.value = currentInput;
        }
        currentKanjiIndex = 0;
        const uiSearchToken = ++currentUiSearchToken;
        const isLatestUiSearch = () =>
            uiSearchToken === currentUiSearchToken && currentInput === requestedInput;
        const isJapaneseInput = isJapaneseSearchTerm(requestedInput);
        const searchMode = isJapaneseInput
            ? (isKanaOnlySearchTerm(requestedInput) ? 'kana-only' : (isSingleKanjiSearchTerm(requestedInput) ? 'single-kanji' : 'general-japanese'))
            : 'english';

        if (!requestedInput) {
            console.warn('No input provided');
            isVocabularyFetched = false;
            vocabulary = [];
            window.vocabulary = vocabulary;
            window.rankedVocabulary = [];
            showVocabularyIdlePlaceholder();
            await displayCurrentKanji();
            return;
        }

        if (!isSupabaseReady) {
            console.warn('Supabase is not ready yet. Rendering dictionary without vocabulary.');
            const errorElement = document.getElementById('error');
            if (errorElement) {
                errorElement.textContent = 'Vocabulary service is not available right now. Dictionary lookup still works.';
                errorElement.style.display = 'block';
            }
            isVocabularyFetched = false;
            vocabulary = [];
            window.vocabulary = vocabulary;
            window.rankedVocabulary = [];
            showVocabularyUnavailablePlaceholder();
            await displayCurrentKanji();
            return;
        }

        const canReuseRecentSearch =
            requestedInput === lastFetchedVocabularyTerm &&
            (Date.now() - lastFetchedVocabularyTermAtMs) <= DUPLICATE_SEARCH_REUSE_WINDOW_MS &&
            Array.isArray(window.vocabulary);

        if (!canReuseRecentSearch) {
            window.rankedVocabulary = [];
            showVocabularyLoadingPlaceholder(requestedInput, getVocabularyStageDescription(searchMode));
        }

        if (isJapaneseInput) {
            if (!canReuseRecentSearch) {
                isVocabularyFetched = false;
            }
            await displayCurrentKanji();
            if (!isLatestUiSearch()) {
                return;
            }
        }

        if (canReuseRecentSearch) {
            perfLog(`[Perf] Reusing recent vocabulary cache for term: ${requestedInput}`);
            await updateVocabDisplay(requestedInput);
            if (!isJapaneseInput && isLatestUiSearch()) {
                await displayCurrentKanji();
            }
            return;
        }

        if (inFlightVocabularySearchPromise && requestedInput === inFlightVocabularySearchTerm) {
            perfLog(`[Perf] Awaiting in-flight vocabulary search for term: ${requestedInput}`);
            await inFlightVocabularySearchPromise;
        } else {
            isVocabularyFetched = false;
            const requestedTerm = requestedInput;
            inFlightVocabularySearchTerm = requestedTerm;
            inFlightVocabularySearchPromise = searchVocabulary(requestedTerm).finally(() => {
                if (inFlightVocabularySearchTerm === requestedTerm) {
                    inFlightVocabularySearchTerm = "";
                    inFlightVocabularySearchPromise = null;
                }
            });
            await inFlightVocabularySearchPromise;
        }

        if (!isLatestUiSearch()) {
            perfLog(`[Perf] Skipping stale UI render for term: ${requestedInput}`);
            return;
        }

        if (isVocabularyFetched) {
            await updateVocabDisplay(requestedInput);
        } else {
            showVocabularyUnavailablePlaceholder();
        }

        if (!isJapaneseInput) {
            await displayCurrentKanji();
        }
    }

// [Previous code unchanged until displayCurrentKanji function]

/** Apply JLPT-level border to the kanji box and level bubble — matches Android's per-level color. */
function applyJlptKanjiBoxStyle(level) {
    const kanjiBox = document.getElementById('displayKanji');
    const mobileContainer = document.getElementById('mobile-displayKanjiContainer');
    const jlptClasses = ['jlpt-n1', 'jlpt-n2', 'jlpt-n3', 'jlpt-n4', 'jlpt-n5'];

    [kanjiBox, mobileContainer].forEach((el) => {
        if (!el) return;
        el.classList.remove(...jlptClasses);
        if (level) {
            el.classList.add(`jlpt-${level.toLowerCase()}`);
        }
    });
}

async function displayCurrentKanji() {
    // Get Element References
    const displayKanjiElement = document.getElementById("displayKanji");
    const levelBubbleElement = document.getElementById("levelBubble");
    const resultElement = document.getElementById("result");
    const resultLeftElement = document.getElementById("result-left");
    const meaningRadicalBoxElement = document.getElementById('meaningradical-box');
    const onyomiBoxElement = document.getElementById('onyomi-box');
    const radicalBoxElement = document.getElementById('radical-box');
    const kunyomiBoxElement = document.getElementById('kunyomi-box');
    const englishBoxElement = document.getElementById('english-box');
    const lightBlueRows = document.querySelectorAll('.light-blue-row');
    const resultContainer = document.querySelector('.result-container');
    const navContainer = document.getElementById('kanjiDisplay');

    // Clear Previous Content
    displayKanjiElement.textContent = "";
    levelBubbleElement.textContent = "";
    levelBubbleElement.className = 'level-bubble'; // Reset color class so stale JLPT color doesn't persist
    levelBubbleElement.style.display = "none";
    resultElement.textContent = "";
    resultLeftElement.textContent = "";
    kunyomiBoxElement.innerHTML = "";
    englishBoxElement.innerHTML = "";
    meaningRadicalBoxElement.innerHTML = "";
    onyomiBoxElement.innerHTML = "";
    radicalBoxElement.innerHTML = "";
    radicalBoxElement.style.backgroundColor = "";
    radicalBoxElement.style.color = "";
    applyJlptKanjiBoxStyle(null); // Reset kanji box border color

    // Start each render clean: clear the no-kanji collapse / kana layout and any
    // inline display:none a previous render forced onto these boxes.
    document.querySelector('.container')?.classList.remove('no-kanji-result');
    document.querySelector('.container')?.classList.remove('kana-layout');
    const kbSectionForReset = document.getElementById('kanjiBoxSection');
    if (englishBoxElement && kbSectionForReset && englishBoxElement.parentElement === kbSectionForReset) {
        // move the English box back to its normal spot (right after the kanji row)
        kbSectionForReset.parentNode.insertBefore(englishBoxElement, kbSectionForReset.nextSibling);
    }
    [displayKanjiElement, englishBoxElement, kunyomiBoxElement, onyomiBoxElement,
     radicalBoxElement, meaningRadicalBoxElement].forEach((el) => el && el.style.removeProperty('display'));

    if (englishBoxElement) {
        englishBoxElement.classList.remove('kana-mode');
    }

    // Reset Navigation Buttons
    let navButton = document.getElementById('navButton');
    if (navButton) navButton.remove();

    // Process Current Input
    if (currentInput) {
        const isJapanese = /[一-龯ぁ-んァ-ン]/.test(currentInput);

        if (!isJapanese) {
            if (!isVocabularyFetched || vocabulary.length === 0) {
                resultElement.textContent = "No matching vocabulary found.";
                englishBoxElement.innerHTML = "<p>no word found</p>";
                updateReadingBoxes("", "", "", "");
                levelBubbleElement.style.display = "none";
                lightBlueRows.forEach(row => row.style.display = 'none');
                if (resultContainer) resultContainer.style.display = 'none';
                updateMobileBoxes();
                return;
            }

            const input = currentInput.trim();
            const inputLower = input.toLowerCase();
            let bestMatchEntry = null;

            if (Array.isArray(window.rankedVocabulary) && window.rankedVocabulary.length > 0) {
                bestMatchEntry = window.rankedVocabulary[0];
            } else {
                const filteredVocab = vocabulary.filter((entry) =>
                    entry.sense?.some((sense) => {
                        if (!sense || !sense.text) {
                            return false;
                        }
                        return sense.text.toLowerCase().includes(inputLower);
                    })
                );

                if (filteredVocab.length === 0) {
                    displayKanjiElement.textContent = "";
                    resultElement.textContent = "No matching vocabulary found.";
                    englishBoxElement.innerHTML = "<p>no word found</p>";
                    updateReadingBoxes("", "", "", "");
                    levelBubbleElement.style.display = "none";
                    lightBlueRows.forEach(row => row.style.display = 'none');
                    if (resultContainer) {
                        resultContainer.style.display = 'none';
                    }
                    updateMobileBoxes();
                    return;
                }

                bestMatchEntry = filteredVocab[0];
            }

            let displayKanji = '';
            const searchVariations = getSearchVariations(inputLower);
            const allMatchingKanji = Array.isArray(readings)
                ? readings.filter((readingEntry) => {
                    if (!readingEntry?.english) {
                        return false;
                    }

                    const meanings = readingEntry.english
                        .toLowerCase()
                        .split(/[,;]/)
                        .map((meaning) => meaning.trim())
                        .filter(Boolean);

                    return meanings.some((meaning) => {
                        const words = meaning.split(/\s+/).filter(Boolean);
                        return searchVariations.some((variant) => (
                            meaning === variant ||
                            words[0] === variant ||
                            (
                                words.length > 1 &&
                                (
                                    (words[0] === 'to' && words[1] === variant) ||
                                    ((words[0] === 'a' || words[0] === 'an') && words[1] === variant)
                                )
                            )
                        ));
                    });
                })
                : [];

            let matchingKanjiFromReadings = null;
            if (allMatchingKanji.length > 0) {
                const jlptPriority = { N5: 1, N4: 2, N3: 3, N2: 4, N1: 5, null: 6 };
                allMatchingKanji.sort((a, b) => {
                    const levelA = getJLPTLevel(a.kanji);
                    const levelB = getJLPTLevel(b.kanji);
                    return (jlptPriority[levelA] || 6) - (jlptPriority[levelB] || 6);
                });
                matchingKanjiFromReadings = allMatchingKanji[0];
            }

            if (matchingKanjiFromReadings?.kanji) {
                displayKanji = matchingKanjiFromReadings.kanji;
            }

            if (!displayKanji && bestMatchEntry) {
                displayKanji = extractFirstKanjiFromEntry(bestMatchEntry);
            }

            if (!displayKanji) {
                // Collapse the whole kanji area (row + level bubble + English
                // box + mobile boxes) so nothing empty is left and the vocab
                // sits right under the search bar (N4 + N5).
                document.querySelector('.container')?.classList.add('no-kanji-result');
                displayKanjiElement.textContent = "";
                // Use setProperty('important') so these override the desktop
                // grid's `display:flex !important` rules on the boxes.
                displayKanjiElement.style.setProperty("display", "none", "important");
                resultElement.textContent = "";
                resultElement.style.display = "none";
                resultLeftElement.innerHTML = "";
                resultLeftElement.style.display = "none";
                englishBoxElement.innerHTML = "";
                englishBoxElement.style.setProperty("display", "none", "important");
                updateReadingBoxes("", "", "", "");
                kunyomiBoxElement.style.setProperty("display", "none", "important");
                onyomiBoxElement.style.setProperty("display", "none", "important");
                radicalBoxElement.style.setProperty("display", "none", "important");
                meaningRadicalBoxElement.style.setProperty("display", "none", "important");
                levelBubbleElement.style.display = "none";
                lightBlueRows.forEach(row => row.style.display = 'none');
                if (resultContainer) {
                    resultContainer.style.display = 'none';
                }
                if (navContainer) {
                    navContainer.style.display = 'none';
                }

                const existingButton = document.getElementById("addKanjiButton");
                if (existingButton) {
                    existingButton.remove();
                }

                const mobileDisplayKanjiContainer = document.getElementById("mobile-displayKanjiContainer");
                if (mobileDisplayKanjiContainer) {
                    mobileDisplayKanjiContainer.style.display = "none";
                }

                updateMobileBoxes();
                return;
            }

            displayKanjiElement.textContent = displayKanji;
            displayKanjiElement.style.display = "flex";
            if (navContainer) {
                navContainer.style.display = "flex";
            }
            resultElement.style.display = "";
            resultLeftElement.style.display = "";
            englishBoxElement.style.display = "";

            const mobileDisplayKanjiContainer = document.getElementById("mobile-displayKanjiContainer");
            if (mobileDisplayKanjiContainer) {
                mobileDisplayKanjiContainer.style.display = "";
            }

            const level = getJLPTLevel(displayKanji);
            if (level) {
                levelBubbleElement.textContent = level;
                levelBubbleElement.className = `level-bubble ${level.toLowerCase()}`;
                levelBubbleElement.style.display = "inline-block";
            } else {
                levelBubbleElement.style.display = "none";
            }
            applyJlptKanjiBoxStyle(level || null);

            const phoneticRadicalInfo = checkKanjiReadingGroup(displayKanji);
            const hasPhoneticRadical = !phoneticRadicalInfo.includes('does not contain a phonetic radical');
            let phoneticRadical = "none";
            let phoneticRadicalReading = "";

            if (hasPhoneticRadical) {
                const parts = phoneticRadicalInfo.split('phonetic radical');
                if (parts.length > 1) {
                    const radicalPart = parts[1];
                    const radicalSpanMatches = Array.from(
                        radicalPart.matchAll(/<span class="(?:kanji-highlight|reading-highlight|phonetic-radical-chip)">(.+?)<\/span>/g)
                    );
                    if (radicalSpanMatches[0]?.[1]) {
                        phoneticRadical = radicalSpanMatches[0][1];
                    }
                    if (radicalSpanMatches[1]?.[1]) {
                        phoneticRadicalReading = radicalSpanMatches[1][1];
                    }
                }
                phoneticRadicalReading = phoneticRadicalDatabase[phoneticRadical]?.defaultReading || phoneticRadicalReading || "";
            }

            resultElement.innerHTML = phoneticRadicalInfo;
            const meaningRadicalMessage = formatMeaningRadicalMessage(displayKanji);
            resultLeftElement.innerHTML = meaningRadicalMessage || "";

            checkMeaningRadical(displayKanji);
            const kanjiReading = readings.find((reading) => reading.kanji === displayKanji) || {};
            const fallbackEnglishSense =
                bestMatchEntry?.sense?.find((sense) => sense && sense.text)?.text || '';

            let kunyomiReading = kanjiReading.kunyomi || "";
            let onyomiReading = kanjiReading.onyomi || "";
            let englishMeaningFromReadings = kanjiReading.english || "";

            if (!onyomiReading && hasPhoneticRadical && phoneticRadical !== "none") {
                const phoneticRadicalData = phoneticRadicalDatabase[phoneticRadical];
                if (phoneticRadicalData) {
                    const derivedKanji = [
                        ...(phoneticRadicalData.derivedKanji?.regular || []),
                        ...(phoneticRadicalData.derivedKanji?.modified || []),
                        ...(phoneticRadicalData.derivedKanji?.exception || []),
                        ...(phoneticRadicalData.derivedKanji?.doublereading || [])
                    ];
                    const kanjiEntryInPhoneticDB = derivedKanji.find((entry) => entry && entry.kanji === displayKanji);
                    onyomiReading = kanjiEntryInPhoneticDB?.reading || phoneticRadicalReading || "";
                } else {
                    onyomiReading = phoneticRadicalReading || "";
                }
            }

            updateReadingBoxes(
                onyomiReading || "no on'yomi",
                phoneticRadical,
                phoneticRadicalReading,
                kunyomiReading || "no kun'yomi"
            );

            kunyomiBoxElement.style.display = "";
            onyomiBoxElement.style.display = "";
            radicalBoxElement.style.display = "";
            meaningRadicalBoxElement.style.display = "";
            kunyomiBoxElement.style.backgroundColor = "#ffffff";
            kunyomiBoxElement.style.color = "#000000";

            englishBoxElement.innerHTML = englishMeaningFromReadings
                ? `<p>${englishMeaningFromReadings}</p>`
                : fallbackEnglishSense
                    ? `<p>from vocab: ${fallbackEnglishSense}</p>`
                    : `<p>No specific translation found.</p>`;

            radicalBoxElement.style.backgroundColor = "";
            radicalBoxElement.style.color = "";
            lightBlueRows.forEach((row) => {
                row.style.display = '';
            });
            if (resultContainer) {
                resultContainer.style.display = 'flex';
            }
        } else {
            displayKanjiElement.style.display = "flex";
            resultElement.style.display = "";
            resultLeftElement.style.display = "";
            englishBoxElement.style.display = "";
            kunyomiBoxElement.style.display = "";
            onyomiBoxElement.style.display = "";
            radicalBoxElement.style.display = "";
            meaningRadicalBoxElement.style.display = "";
            const mobileDisplayKanjiContainer = document.getElementById("mobile-displayKanjiContainer");
            if (mobileDisplayKanjiContainer) {
                mobileDisplayKanjiContainer.style.display = "";
            }

            if (currentInput.length > 1) {
                navButton = document.createElement('span');
                navButton.id = 'navButton';
                navButton.className = 'nav-button';
                navButton.innerText = currentKanjiIndex < currentInput.length - 1 ? '→' : '←';
                navButton.onclick = () => navigateKanji(currentKanjiIndex < currentInput.length - 1 ? 1 : -(currentInput.length - 1));
                if (navContainer) {
                    navContainer.appendChild(navButton);
                    navContainer.style.display = 'flex';
                    navContainer.style.justifyContent = 'flex-start';
                    navContainer.style.alignItems = 'center';
                    navContainer.style.margin = '0';
                    navContainer.style.width = 'auto';
                    navContainer.style.alignSelf = 'flex-start';
                }
            }

            const kanjiChar = currentInput[currentKanjiIndex] || '';
            displayKanjiElement.textContent = kanjiChar;

            const charType = getCharacterType(kanjiChar);
            const isKana = charType === 'hiragana' || charType === 'small-hiragana' ||
                          charType === 'katakana' || charType === 'small-katakana';

            lightBlueRows.forEach(row => {
                row.style.display = isKana ? 'none' : '';
            });
            // The reading/radical boxes carry a `display:flex !important` grid
            // rule, so hide/show them explicitly with matching priority so kana
            // characters (べ, る, み …) never show radical analysis, while kanji
            // characters (食) do.
            [kunyomiBoxElement, onyomiBoxElement, radicalBoxElement, meaningRadicalBoxElement]
                .forEach((el) => {
                    if (!el) return;
                    if (isKana) {
                        el.style.setProperty('display', 'none', 'important');
                    } else {
                        el.style.removeProperty('display');
                    }
                });
            if (resultContainer) {
                resultContainer.style.display = isKana ? 'none' : 'flex';
            }

            if (isKana) {
                if (englishBoxElement) {
                    englishBoxElement.classList.add('kana-mode');
                    // N13: move the English box up beside the kanji, into the
                    // space freed by the hidden reading/radical boxes.
                    document.querySelector('.container')?.classList.add('kana-layout');
                    const kbSectionKana = document.getElementById('kanjiBoxSection');
                    if (kbSectionKana && englishBoxElement.parentElement !== kbSectionKana) {
                        kbSectionKana.appendChild(englishBoxElement);
                    }
                }
                const phoneticValue = getPhoneticValue(kanjiChar);
                const typeLabel = charType === 'small-hiragana' ? 'small hiragana' :
                                 charType === 'small-katakana' ? 'small katakana' : charType;
                const englishTranslation = `${typeLabel} ‘${phoneticValue}’`;

                englishBoxElement.innerHTML = `<p>${englishTranslation}</p>`;
                updateReadingBoxes("", "", "", "");
                levelBubbleElement.textContent = 'N5';
                levelBubbleElement.className = 'level-bubble n5';
                levelBubbleElement.style.display = "inline-block";
                applyJlptKanjiBoxStyle('n5');
            } else {
                const level = getJLPTLevel(kanjiChar);
                if (level) {
                    levelBubbleElement.textContent = level;
                    levelBubbleElement.className = `level-bubble ${level.toLowerCase()}`;
                    levelBubbleElement.style.display = "inline-block";
                } else {
                    levelBubbleElement.style.display = "none";
                }
                applyJlptKanjiBoxStyle(level || null);

                const phoneticRadicalInfo = checkKanjiReadingGroup(kanjiChar);
                const hasPhoneticRadical = !phoneticRadicalInfo.includes('does not contain a phonetic radical');
                let phoneticRadical = "none";
                let phoneticRadicalReading = "";

                if (hasPhoneticRadical) {
                    const parts = phoneticRadicalInfo.split('phonetic radical');
                    if (parts.length > 1) {
                        const radicalPart = parts[1];
                        const radicalSpanMatches = Array.from(
                            radicalPart.matchAll(/<span class="(?:kanji-highlight|reading-highlight|phonetic-radical-chip)">(.+?)<\/span>/g)
                        );
                        if (radicalSpanMatches[0]?.[1]) {
                            phoneticRadical = radicalSpanMatches[0][1];
                        }
                        if (radicalSpanMatches[1]?.[1]) {
                            phoneticRadicalReading = radicalSpanMatches[1][1];
                        }
                    }
                    phoneticRadicalReading = phoneticRadicalDatabase[phoneticRadical]?.defaultReading || phoneticRadicalReading || "";
                    if (!phoneticRadicalDatabase[phoneticRadical]?.defaultReading) {
                        console.warn(`No default reading found for phonetic radical: ${phoneticRadical}`);
                    }
                }

                resultElement.innerHTML = `${phoneticRadicalInfo}`;
                const meaningRadicalMessage = formatMeaningRadicalMessage(kanjiChar);
                resultLeftElement.innerHTML = meaningRadicalMessage || "";

                checkMeaningRadical(kanjiChar);
                const kanjiReading = readings.find(reading => reading.kanji === kanjiChar);

                let kunyomiReading = "";
                let englishMeaningFromReadings = "";
                let onyomiReading = "";

                if (kanjiReading) {
                    kunyomiReading = kanjiReading.kunyomi || "";
                    onyomiReading = kanjiReading.onyomi || "";
                    englishMeaningFromReadings = kanjiReading.english || "";
                }

                if (!onyomiReading && hasPhoneticRadical) {
                    const phoneticRadicalData = phoneticRadicalDatabase[phoneticRadical];
                    if (phoneticRadicalData) {
                        const derivedKanji = [
                            ...(phoneticRadicalData.derivedKanji?.regular || []),
                            ...(phoneticRadicalData.derivedKanji?.modified || []),
                            ...(phoneticRadicalData.derivedKanji?.exception || []),
                            ...(phoneticRadicalData.derivedKanji?.doublereading || [])
                        ];
                        const kanjiEntry = derivedKanji.find(entry => entry && entry.kanji === kanjiChar);
                        onyomiReading = kanjiEntry?.reading || phoneticRadicalReading || "";
                    } else {
                        onyomiReading = phoneticRadicalReading || "";
                    }
                }

                updateReadingBoxes(onyomiReading || "no on'yomi", phoneticRadical, phoneticRadicalReading, kunyomiReading || "no kun'yomi");
                kunyomiBoxElement.style.backgroundColor = "#ffffff";
                kunyomiBoxElement.style.color = "#000000";

                englishBoxElement.innerHTML = englishMeaningFromReadings
                    ? `<p>${englishMeaningFromReadings}</p>`
                    : "<p>No specific translation found.</p>";

                radicalBoxElement.style.backgroundColor = phoneticRadical && phoneticRadical !== "none" ? "#00b4d8" : "";
                radicalBoxElement.style.color = phoneticRadical && phoneticRadical !== "none" ? "#ffffff" : "";
            }
        }
    } else {
        resultElement.textContent = "Enter a kanji or English word.";
        englishBoxElement.innerHTML = "";
        updateReadingBoxes("", "", "", "");
        levelBubbleElement.style.display = "none";
        lightBlueRows.forEach(row => row.style.display = 'none');
        if (resultContainer) resultContainer.style.display = 'none';
        if (englishBoxElement) {
            englishBoxElement.classList.remove('kana-mode');
        }
    }

    updateMobileBoxes();
    syncRadicalTails();

    document.querySelectorAll('.clickable-kanji').forEach(kanjiSpan => {
        kanjiSpan.removeEventListener('click', handleKanjiClick);
        kanjiSpan.addEventListener('click', handleKanjiClick);
    });
}

// N10: if either radical box needs two lines, stack BOTH (radical on line 1,
// arrow + meaning/reading on line 2) so the two boxes stay visually in sync.
// Shrink a radical box's "→ meaning/reading" tail until it fits the box width
// (the tail is nowrap, so a long meaning like 款's 欠 → "person w/mouth open"
// would otherwise spill over the border).
function fitRadicalBoxText(boxId) {
    const box = document.getElementById(boxId);
    if (!box) return;
    const tail = box.querySelector('.radical-tail');
    if (!tail) return;
    tail.style.fontSize = '';
    let size = parseFloat(getComputedStyle(tail).fontSize) || 16;
    let guard = 0;
    while (box.scrollWidth > box.clientWidth + 1 && size > 9 && guard < 40) {
        size -= 0.5;
        tail.style.fontSize = `${size}px`;
        guard++;
    }
}

const RADICAL_BOX_IDS = ['meaningradical-box', 'radical-box', 'mobile-meaningradical-box', 'mobile-radical-box'];

function syncRadicalTails() {
    // Clear any previous shrink so measurements start from the natural size.
    RADICAL_BOX_IDS.forEach((id) => {
        const t = document.getElementById(id)?.querySelector('.radical-tail');
        if (t) t.style.fontSize = '';
    });
    const wraps = (boxId) => {
        const box = document.getElementById(boxId);
        const chip = box?.querySelector('.meaning-radical-chip, .phonetic-radical-chip');
        const tail = box?.querySelector('.radical-tail');
        if (!chip || !tail) return false;
        return tail.getBoundingClientRect().top > chip.getBoundingClientRect().bottom - 6;
    };
    const kbs = document.getElementById('kanjiBoxSection');
    if (kbs) {
        kbs.classList.remove('radicals-stacked');
        if (wraps('meaningradical-box') || wraps('radical-box')) {
            kbs.classList.add('radicals-stacked');
        }
    }
    const mboxes = document.querySelector('.mobile-boxes');
    if (mboxes) {
        mboxes.classList.remove('radicals-stacked');
        if (wraps('mobile-meaningradical-box') || wraps('mobile-radical-box')) {
            mboxes.classList.add('radicals-stacked');
        }
    }
    // After stacking is decided, shrink any tail that still overflows.
    RADICAL_BOX_IDS.forEach(fitRadicalBoxText);
}

function handleKanjiClick() {
    const clickedKanji = this.textContent;
    const shouldJumpToTop = !!this.closest('#result-left, #result, #mobile-meaningradical-box, #mobile-radical-box');
    const kanjiInputElement = document.getElementById('kanjiInput');
    if (kanjiInputElement) {
        kanjiInputElement.value = clickedKanji;
    }
    const searchPromise = triggerLookup(clickedKanji);

    if (shouldJumpToTop) {
        scrollDictionaryToTop();
        searchPromise.catch((error) => {
            console.error('Error processing radical kanji click:', error);
        });
        return;
    }

    (async () => {
        await searchPromise;
        scrollDictionaryToTop();
    })().catch((error) => {
        console.error('Error processing kanji click:', error);
    });
}

function navigateKanji(direction) {
    currentKanjiIndex += direction;
    if (currentKanjiIndex >= currentInput.length) {
        currentKanjiIndex = 0; // Wrap around to the first character
    } else if (currentKanjiIndex < 0) {
        currentKanjiIndex = currentInput.length - 1; // Wrap around to the last character
    }
    displayCurrentKanji();
}

const handwritingButtonElement = document.getElementById("handwritingButton");
const handwritingModalElement = document.getElementById("handwritingModal");
const handwritingBackdropElement = document.getElementById("handwritingBackdrop");
const handwritingModalPanelElement = handwritingModalElement
    ? handwritingModalElement.querySelector(".handwriting-modal-panel")
    : null;
const handwritingCanvasElement = document.getElementById("handwritingCanvas");
const handwritingStatusElement = document.getElementById("handwritingStatus");
const handwritingCandidatesElement = document.getElementById("handwritingModalCandidates");
const handwritingUndoButtonElement = document.getElementById("handwritingUndoButton");
const handwritingClearButtonElement = document.getElementById("handwritingClearButton");
const handwritingCancelButtonElement = document.getElementById("handwritingCancelButton");
const handwritingUseButtonElement = document.getElementById("handwritingUseButton");
const HANDWRITING_KANJI_REGEX = /[一-龯々〆ヵヶ]/;

let handwritingCanvasContext = null;
let handwritingStrokes = [];
let handwritingCurrentStroke = null;
let handwritingIsDrawing = false;
let handwritingIsRecognizing = false;
let handwritingLastFocusedElement = null;

function isHandwritingModalOpen() {
    return !!handwritingModalElement && handwritingModalElement.classList.contains("is-open");
}

function setHandwritingStatus(message = "") {
    if (handwritingStatusElement) {
        handwritingStatusElement.textContent = message;
    }
}

function setHandwritingRecognizingState(isRecognizing) {
    handwritingIsRecognizing = isRecognizing;
    if (handwritingUseButtonElement) {
        handwritingUseButtonElement.disabled = isRecognizing;
    }
}

function clearHandwritingCandidates() {
    if (!handwritingCandidatesElement) {
        return;
    }

    handwritingCandidatesElement.innerHTML = "";
    handwritingCandidatesElement.style.display = "none";
}

function submitHandwritingCandidate(candidate) {
    const normalizedCandidate = typeof candidate === "string" ? candidate.trim() : "";
    if (!normalizedCandidate) {
        return;
    }

    const kanjiInputElement = document.getElementById("kanjiInput");
    if (kanjiInputElement) {
        kanjiInputElement.value = normalizedCandidate;
    }

    closeHandwritingModal({ returnFocus: false });
    triggerLookup(normalizedCandidate).catch((error) => {
        console.error("Error processing handwriting lookup:", error);
    });
}

function renderHandwritingCandidates(candidates) {
    if (!handwritingCandidatesElement) {
        return;
    }

    handwritingCandidatesElement.innerHTML = "";
    if (!Array.isArray(candidates) || candidates.length === 0) {
        handwritingCandidatesElement.style.display = "none";
        return;
    }

    const label = document.createElement("span");
    label.className = "handwriting-candidate-label";
    label.textContent = "Candidates:";
    handwritingCandidatesElement.appendChild(label);

    candidates.forEach((candidate) => {
        const candidateChip = document.createElement("button");
        candidateChip.type = "button";
        candidateChip.className = "handwriting-candidate-chip";
        candidateChip.textContent = candidate;
        candidateChip.addEventListener("click", () => {
            submitHandwritingCandidate(candidate);
        });
        handwritingCandidatesElement.appendChild(candidateChip);
    });

    handwritingCandidatesElement.style.display = "flex";
}

function ensureHandwritingContext() {
    if (!handwritingCanvasElement) {
        return null;
    }

    if (!handwritingCanvasContext) {
        handwritingCanvasContext = handwritingCanvasElement.getContext("2d");
    }

    return handwritingCanvasContext;
}

function resizeHandwritingCanvas() {
    if (!handwritingCanvasElement) {
        return;
    }

    const rect = handwritingCanvasElement.getBoundingClientRect();
    if (!rect.width || !rect.height) {
        return;
    }

    const dpr = Math.max(window.devicePixelRatio || 1, 1);
    handwritingCanvasElement.width = Math.max(1, Math.floor(rect.width * dpr));
    handwritingCanvasElement.height = Math.max(1, Math.floor(rect.height * dpr));

    const handwritingContext = ensureHandwritingContext();
    if (!handwritingContext) {
        return;
    }

    handwritingContext.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawHandwritingCanvas();
}

function redrawHandwritingCanvas() {
    const handwritingContext = ensureHandwritingContext();
    if (!handwritingContext || !handwritingCanvasElement) {
        return;
    }

    const dpr = Math.max(window.devicePixelRatio || 1, 1);
    const cssWidth = handwritingCanvasElement.width / dpr;
    const cssHeight = handwritingCanvasElement.height / dpr;

    handwritingContext.clearRect(0, 0, cssWidth, cssHeight);
    handwritingContext.lineCap = "round";
    handwritingContext.lineJoin = "round";
    handwritingContext.strokeStyle = "#0f2230";
    handwritingContext.lineWidth = 4;

    handwritingStrokes.forEach((stroke) => {
        if (!Array.isArray(stroke) || stroke.length === 0) {
            return;
        }

        if (stroke.length === 1) {
            const point = stroke[0];
            handwritingContext.beginPath();
            handwritingContext.arc(point.x, point.y, 2, 0, Math.PI * 2);
            handwritingContext.fillStyle = "#0f2230";
            handwritingContext.fill();
            return;
        }

        handwritingContext.beginPath();
        handwritingContext.moveTo(stroke[0].x, stroke[0].y);

        for (let index = 1; index < stroke.length - 1; index++) {
            const point = stroke[index];
            const nextPoint = stroke[index + 1];
            const midX = (point.x + nextPoint.x) / 2;
            const midY = (point.y + nextPoint.y) / 2;
            handwritingContext.quadraticCurveTo(point.x, point.y, midX, midY);
        }

        const lastPoint = stroke[stroke.length - 1];
        handwritingContext.lineTo(lastPoint.x, lastPoint.y);
        handwritingContext.stroke();
    });
}

function resetHandwritingDrawing() {
    handwritingStrokes = [];
    handwritingCurrentStroke = null;
    handwritingIsDrawing = false;
    redrawHandwritingCanvas();
    clearHandwritingCandidates();
}

function closeHandwritingModal({ returnFocus = true } = {}) {
    if (!handwritingModalElement) {
        return;
    }

    handwritingModalElement.classList.remove("is-open");
    handwritingModalElement.setAttribute("aria-hidden", "true");
    document.body.classList.remove("handwriting-modal-open");
    setHandwritingRecognizingState(false);
    setHandwritingStatus("");
    clearHandwritingCandidates();

    if (returnFocus && handwritingLastFocusedElement && typeof handwritingLastFocusedElement.focus === "function") {
        handwritingLastFocusedElement.focus();
    }
}

function openHandwritingModal() {
    if (!handwritingModalElement) {
        return;
    }

    handwritingLastFocusedElement = document.activeElement;
    setHandwritingRecognizingState(false);
    resetHandwritingDrawing();
    handwritingModalElement.classList.add("is-open");
    handwritingModalElement.setAttribute("aria-hidden", "false");
    document.body.classList.add("handwriting-modal-open");
    setHandwritingStatus("Draw one kanji, then tap Recognize.");
    resizeHandwritingCanvas();

    if (handwritingModalPanelElement && typeof handwritingModalPanelElement.focus === "function") {
        handwritingModalPanelElement.focus();
    }
}

function handwritingCanvasPoint(event) {
    if (!handwritingCanvasElement) {
        return null;
    }

    const rect = handwritingCanvasElement.getBoundingClientRect();
    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        t: Date.now()
    };
}

function normalizeHandwritingRecognitionCandidates(result) {
    const rawCandidates = Array.isArray(result)
        ? result
        : (Array.isArray(result?.candidates) ? result.candidates : []);

    return rawCandidates
        .map((value) => (value == null ? "" : String(value).trim()))
        .map((value) => {
            if (!value) {
                return "";
            }

            if (value.length === 1 && HANDWRITING_KANJI_REGEX.test(value)) {
                return value;
            }

            const match = value.match(HANDWRITING_KANJI_REGEX);
            return match ? match[0] : "";
        })
        .filter((value, index, array) => value && array.indexOf(value) === index);
}

async function recognizeHandwritingWithGoogle(strokes) {
    const normalizedInk = (Array.isArray(strokes) ? strokes : [])
        .filter((stroke) => Array.isArray(stroke) && stroke.length > 0)
        .map((stroke) => {
            const xs = [];
            const ys = [];
            const ts = [];

            stroke.forEach((point, index) => {
                xs.push(Number(point?.x) || 0);
                ys.push(Number(point?.y) || 0);
                ts.push(Number(point?.t) || (index * 50));
            });

            return [xs, ys, ts];
        });

    if (normalizedInk.length === 0) {
        return [];
    }

    const writingArea = handwritingCanvasElement?.getBoundingClientRect?.();
    const writingAreaWidth = Math.max(1, Math.round(writingArea?.width || 300));
    const writingAreaHeight = Math.max(1, Math.round(writingArea?.height || 300));

    const payload = {
        app_version: 0.4,
        api_level: "537.36",
        device: window.navigator.userAgent,
        input_type: 0,
        options: "enable_pre_space",
        requests: [{
            writing_guide: {
                writing_area_width: writingAreaWidth,
                writing_area_height: writingAreaHeight
            },
            pre_context: "",
            max_num_results: 5,
            max_completions: 0,
            ink: normalizedInk,
            language: "ja"
        }]
    };

    const response = await fetch(
        "https://inputtools.google.com/request?itc=ja-t-i0-handwrit&app=demopage",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }
    );

    if (!response.ok) {
        throw new Error(`Recognition service returned ${response.status}.`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || data[0] !== "SUCCESS") {
        throw new Error("Recognition failed. Please try again.");
    }

    return Array.isArray(data?.[1]?.[0]?.[1]) ? data[1][0][1] : [];
}

function getDesktopHandwritingRecognizer() {
    if (window.RadicalHandwriting && typeof window.RadicalHandwriting.recognize === "function") {
        return window.RadicalHandwriting.recognize.bind(window.RadicalHandwriting);
    }

    if (typeof window.recognizeHandwritingCandidates === "function") {
        return window.recognizeHandwritingCandidates;
    }

    return recognizeHandwritingWithGoogle;
}

async function requestHandwritingRecognition() {
    if (handwritingIsRecognizing) {
        return;
    }

    const normalizedStrokes = handwritingCurrentStroke && handwritingCurrentStroke.length
        ? [...handwritingStrokes.slice(0, -1), handwritingCurrentStroke]
        : handwritingStrokes;

    if (!normalizedStrokes.length) {
        setHandwritingStatus("Please draw a kanji first.");
        return;
    }

    const handwritingRecognizer = getDesktopHandwritingRecognizer();
    if (!handwritingRecognizer) {
        clearHandwritingCandidates();
        setHandwritingStatus("Automatic recognition is not available in this desktop build yet. Draw here, then type or paste the kanji into the search box.");
        return;
    }

    setHandwritingRecognizingState(true);
    setHandwritingStatus("Recognizing...");

    try {
        const recognitionResult = await Promise.resolve(handwritingRecognizer(normalizedStrokes));
        const normalizedCandidates = normalizeHandwritingRecognitionCandidates(recognitionResult).slice(0, 5);

        if (!normalizedCandidates.length) {
            clearHandwritingCandidates();
            setHandwritingStatus("Could not recognize that kanji. Please try again.");
            return;
        }

        renderHandwritingCandidates(normalizedCandidates);
        setHandwritingStatus("Tap a candidate below the canvas.");
    } catch (error) {
        console.error("Handwriting recognition failed:", error);
        clearHandwritingCandidates();
        setHandwritingStatus(error?.message || "Recognition failed. Please try again.");
    } finally {
        setHandwritingRecognizingState(false);
    }
}

// Event Listeners
document.getElementById("checkButton").addEventListener("click", async () => {
    const kanjiInputElement = document.getElementById("kanjiInput");
    const inputValue = kanjiInputElement ? kanjiInputElement.value.trim() : "";
    await triggerLookup(inputValue);
});

document.getElementById("randomButton").addEventListener("click", async () => {
    const resultElement = document.getElementById("result");
    const kanjiInputElement = document.getElementById("kanjiInput");

    const randomKanji = getRandomKanji();
    if (randomKanji) {
        if (kanjiInputElement) {
            kanjiInputElement.value = randomKanji;
        } else {
            console.error("Kanji input field not found to display random Kanji.");
        }
        await triggerLookup(randomKanji);
    } else {
        if (resultElement) {
            resultElement.textContent = "Could not find a random kanji.";
        } else {
            console.error("Result element not found to display error message.");
        }
        console.error("Failed to get a random kanji from getRandomKanji().");
    }
});

const kanjiInputElement = document.getElementById("kanjiInput");
if (kanjiInputElement) {
    kanjiInputElement.addEventListener("keydown", async (event) => {
        if (event.key === "Enter" && !event.target.isComposing) {
            event.preventDefault();
            const inputValue = event.target.value.trim();
            await triggerLookup(inputValue);
        }
    });
    kanjiInputElement.addEventListener("compositionstart", (event) => {
        event.target.isComposing = true;
        console.log("Composition Start");
    });
    kanjiInputElement.addEventListener("compositionend", (event) => {
        event.target.isComposing = false;
        console.log("Composition End");
        const inputValue = event.target.value.trim();
        if (inputValue) {
            (async () => {
                await triggerLookup(inputValue);
            })();
        }
    });
} else {
    console.warn("Element with ID 'kanjiInput' not found for keydown/composition listeners.");
}

if (handwritingCanvasElement) {
    handwritingCanvasElement.addEventListener("pointerdown", (event) => {
        if (!isHandwritingModalOpen() || handwritingIsRecognizing) {
            return;
        }

        event.preventDefault();
        if (typeof handwritingCanvasElement.setPointerCapture === "function") {
            handwritingCanvasElement.setPointerCapture(event.pointerId);
        }

        const point = handwritingCanvasPoint(event);
        if (!point) {
            return;
        }

        clearHandwritingCandidates();
        handwritingCurrentStroke = [point];
        handwritingStrokes.push(handwritingCurrentStroke);
        handwritingIsDrawing = true;
        setHandwritingStatus("Draw one kanji, then tap Recognize.");
        redrawHandwritingCanvas();
    });

    handwritingCanvasElement.addEventListener("pointermove", (event) => {
        if (!handwritingIsDrawing || !handwritingCurrentStroke) {
            return;
        }

        event.preventDefault();
        const point = handwritingCanvasPoint(event);
        if (!point) {
            return;
        }

        handwritingCurrentStroke.push(point);
        redrawHandwritingCanvas();
    });

    const stopHandwritingDrawing = (event) => {
        if (!handwritingIsDrawing) {
            return;
        }

        event.preventDefault();
        handwritingIsDrawing = false;
        handwritingCurrentStroke = null;

        if (handwritingCanvasElement && typeof handwritingCanvasElement.releasePointerCapture === "function") {
            try {
                handwritingCanvasElement.releasePointerCapture(event.pointerId);
            } catch (_error) {
                // Ignore release errors when the pointer capture has already ended.
            }
        }

        redrawHandwritingCanvas();
    };

    handwritingCanvasElement.addEventListener("pointerup", stopHandwritingDrawing);
    handwritingCanvasElement.addEventListener("pointercancel", stopHandwritingDrawing);
    handwritingCanvasElement.addEventListener("pointerleave", stopHandwritingDrawing);
}

if (handwritingButtonElement) {
    handwritingButtonElement.addEventListener("click", () => {
        openHandwritingModal();
    });
}

if (handwritingBackdropElement) {
    handwritingBackdropElement.addEventListener("click", () => {
        closeHandwritingModal();
    });
}

if (handwritingCancelButtonElement) {
    handwritingCancelButtonElement.addEventListener("click", () => {
        closeHandwritingModal();
    });
}

if (handwritingUndoButtonElement) {
    handwritingUndoButtonElement.addEventListener("click", () => {
        if (!handwritingStrokes.length) {
            return;
        }

        handwritingStrokes.pop();
        clearHandwritingCandidates();
        redrawHandwritingCanvas();
        setHandwritingStatus(handwritingStrokes.length ? "Last stroke removed." : "Canvas cleared.");
    });
}

if (handwritingClearButtonElement) {
    handwritingClearButtonElement.addEventListener("click", () => {
        resetHandwritingDrawing();
        setHandwritingStatus("Canvas cleared.");
    });
}

if (handwritingUseButtonElement) {
    handwritingUseButtonElement.addEventListener("click", () => {
        requestHandwritingRecognition();
    });
}

let lastDictionaryLayoutWasMobile = isMobileDictionaryLayout();
let dictionaryLayoutRerenderTimeout = null;

window.addEventListener("resize", () => {
    if (isHandwritingModalOpen()) {
        resizeHandwritingCanvas();
    }
    updateMobileBoxes();
    syncResultContainerVisibility();

    const isMobileLayout = isMobileDictionaryLayout();
    if (isMobileLayout !== lastDictionaryLayoutWasMobile) {
        lastDictionaryLayoutWasMobile = isMobileLayout;
        if (dictionaryLayoutRerenderTimeout) {
            window.clearTimeout(dictionaryLayoutRerenderTimeout);
        }
        dictionaryLayoutRerenderTimeout = window.setTimeout(() => {
            if (currentInput) {
                displayCurrentKanji();
            }
        }, 80);
    }
});

// Arrow key navigation
document.addEventListener("keydown", (e) => {
    if (isHandwritingModalOpen()) {
        if (e.key === "Escape") {
            e.preventDefault();
            closeHandwritingModal();
        }
        return;
    }

    if (currentInput && currentInput.length > 1) {
        if (e.key === "ArrowRight") {
            navigateKanji(1);
        } else if (e.key === "ArrowLeft") {
            navigateKanji(-1);
        }
    }
});

// Touch swipe navigation
let touchStartX = 0;
let touchEndX = 0;
const kanjiBoxSection = document.getElementById('kanjiBoxSection');
if (kanjiBoxSection) {
    kanjiBoxSection.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    kanjiBoxSection.addEventListener('touchend', (e) => {
        if (currentInput && currentInput.length > 1) {
            touchEndX = e.changedTouches[0].screenX;
            const swipeThreshold = 50;
            if (touchStartX - touchEndX > swipeThreshold) {
                navigateKanji(1);
            } else if (touchEndX - touchStartX > swipeThreshold) {
                navigateKanji(-1);
            }
            touchStartX = 0;
            touchEndX = 0;
        }
    });
} else {
    console.warn("Element with ID 'kanjiBoxSection' not found for touch listeners.");
}

// Initial Load - wait for Supabase to be ready
function initialLoad() {
    if (isSupabaseReady) {
        triggerLookup("紅");
    } else {
        setTimeout(initialLoad, 100);
    }
}
initialLoad();

// Function to check if kanji belongs to single or multiple reading phonetic radical
function checkKanjiReadingGroup(kanji) {
    for (const [radical, radicalData] of Object.entries(phoneticRadicalDatabase)) {
        const { regular = [], modified = [], exception = [], doublereading = [] } = radicalData.derivedKanji;

        const filteredRegular = regular.filter(k => k !== null);
        const filteredModified = modified.filter(k => k !== null);
        const filteredException = exception.filter(k => k !== null);
        const filteredDoubleReading = doublereading.filter(k => k !== null);

        const foundRegular = filteredRegular.filter(k => k.kanji === kanji);
        if (foundRegular.length > 0) {
            const readings = foundRegular.map(fr => fr.reading);
            updateReadingBoxes(readings, radical, radicalData.defaultReading);
            return formatOutput(kanji, readings, radical, radicalData.defaultReading, "regular", radicalData.notes);
        }

        const foundModified = filteredModified.find(k => k.kanji === kanji);
        if (foundModified) {
            updateReadingBoxes(foundModified.reading, radical, radicalData.defaultReading);
            return formatOutput(kanji, foundModified.reading, radical, radicalData.defaultReading, "modified", radicalData.notes);
        }

        const foundException = filteredException.find(k => k.kanji === kanji);
        if (foundException) {
            updateReadingBoxes(foundException.reading, radical, radicalData.defaultReading);
            return formatOutput(kanji, foundException.reading, radical, radicalData.defaultReading, "exception", radicalData.notes);
        }

        const foundDoubleReading = filteredDoubleReading.find(k => k.kanji === kanji);
        if (foundDoubleReading) {
            updateReadingBoxes(foundDoubleReading.reading, radical, radicalData.defaultReading);
            return formatOutput(kanji, foundDoubleReading.reading, radical, radicalData.defaultReading, "doublereading", radicalData.notes);
        }
    }

    return `The kanji ${kanji} does not contain a phonetic radical.\n`;
}

const kanjiInput = document.getElementById('kanjiInput');
const meaningRadicalBox = document.getElementById('meaningradical-box');
const onyomiBoxElement = document.getElementById('onyomi-box');
const radicalBoxElement = document.getElementById('radical-box');
const meaningRadicalBoxElement = document.getElementById('meaningradical-box');
const displayKanjiElement = document.getElementById("displayKanji");



function checkMeaningRadical(kanji) {
    let foundRadical = false;

    for (const [radical, data] of Object.entries(meaningRadicalDatabase)) {
        if (data.kanjiList.includes(kanji)) {
            updateMeaningRadicalBox(data.radical, radical); // Use the correct parameters
            foundRadical = true;
            break; // Break once the radical is found
        }
    }


    if (!foundRadical) {
        updateMeaningRadicalBox("", ""); // Clear the box if not found
    }
}


function updateMeaningRadicalBox(radicalSymbol, radicalMeaning) {
    const meaningRadicalBoxElement = document.getElementById('meaningradical-box');
    // Wrap in <p> (like the phonetic-radical box) so the space before the arrow
    // is preserved and both boxes have the same chip→arrow spacing (N3). The
    // "→ meaning" tail is a nowrap unit so, when the box needs two lines, the
    // radical sits on line 1 and the arrow + meaning move together to line 2 (N10).
    meaningRadicalBoxElement.innerHTML = radicalSymbol && radicalMeaning
        ? `<p>${buildMeaningRadicalChip(radicalMeaning)}<span class="radical-tail"> → ${radicalSymbol}</span></p>`
        : "";
}



// Function to format the output (unchanged, included for context)
function formatOutput(kanji, kanjiReadings, radical, radicalReading, type, notes) {
    let message = "";
    const useAndroidMobileListLayout = isMobileDictionaryLayout();
    const kanjiElement = `<span class="kanji-highlight clickable-kanji">${kanji}</span>`;
    const kanjiReadingElement = Array.isArray(kanjiReadings) ?
        kanjiReadings.map(reading => `<span class="reading-highlight">${reading}</span>`).join(" or ") :
        `<span class="reading-highlight">${kanjiReadings}</span>`;
    const radicalElement = buildPhoneticRadicalChip(radical);
    const radicalReadingElement = Array.isArray(radicalReading) ?
        radicalReading.map((reading) => buildPhoneticRadicalChip(reading)).join(" or ") :
        buildPhoneticRadicalChip(radicalReading);

    const { defaultReading, derivedKanji } = phoneticRadicalDatabase[radical] || {};
    const { regular = [], modified = [], exception = [], doublereading = [] } = derivedKanji || {};

    function getKanjiWithJLPT(relatedKanji) {
        const level = getJLPTLevel(relatedKanji);
        return level ?
            `<span class="kanji-highlight clickable-kanji jlpt-${level.toLowerCase()}">${relatedKanji}</span>` :
            `<span class="clickable-kanji">${relatedKanji}</span>`;
    }

    function sortByJLPT(kanjiList) {
        const validKanjiList = kanjiList.filter(item => item && item.kanji);
        return validKanjiList.sort((a, b) => {
            const levelA = getJLPTLevel(a.kanji) || "Z";
            const levelB = getJLPTLevel(b.kanji) || "Z";
            const order = { "N5": 1, "N4": 2, "N3": 3, "N2": 4, "N1": 5, "Z": 6 };
            return order[levelA] - order[levelB];
        });
    }

    function buildRelatedKanjiItem(kanjiMarkup, detailText) {
        return `<span class="related-kanji-item">${kanjiMarkup}<span class="related-kanji-detail">${detailText}</span></span>`;
    }

    function buildRelatedKanjiGroup(title, itemsMarkup) {
        if (!itemsMarkup) return '';
        return `<div class="related-kanji-group"><div class="jlpt-header">${title}</div><div class="kanji-list">${itemsMarkup}</div></div>`;
    }

    if (type === "regular") {
        message = `The character ${kanjiElement} is read ${kanjiReadingElement}\n` +
                  `as it contains the ${Array.isArray(defaultReading) ? "double-reading phonetic" : "phonetic"} radical ${radicalElement}（${radicalReadingElement}）.\n\n`;
    } else if (type === "modified") {
        message = `The character ${kanjiElement} is read ${kanjiReadingElement}.\n` +
                  `It's a modified reading,\n` +
                  `as kanji that contain the ${Array.isArray(defaultReading) ? "double-reading phonetic" : "phonetic"} radical ${radicalElement}\n` +
                  `are usually read ${radicalReadingElement}.\n\n`;
    } else if (type === "exception") {
        message = `The character ${kanjiElement} is read ${kanjiReadingElement}.\n` +
                  `It's an exception,\n` +
                  `as kanji that contain the ${Array.isArray(defaultReading) ? "double-reading phonetic" : "phonetic"} radical ${radicalElement}\n` +
                  `are usually read ${radicalReadingElement}.\n\n`;
    } else if (type === "doublereading") {
        message = `The character ${kanjiElement} has two readings.\n` +
                  `It may be read ${radicalReadingElement},\n` +
                  `as it contains the ${Array.isArray(defaultReading) ? "double-reading phonetic" : "phonetic"} radical ${radicalElement},\n` +
                  `but also ${kanjiReadingElement}.\n\n`;
    }

    if (regular.length > 0) {
        const sortedRegular = sortByJLPT([...regular]);
        message += `Other kanji that contain the ${Array.isArray(defaultReading) ? "double-reading phonetic" : "phonetic"} radical ${radicalElement} are:\n`;
        if (useAndroidMobileListLayout) {
            const regularKanjiList = formatAndroidMobileRelatedKanjiList(
                sortedRegular.map((entry) => `${getKanjiWithJLPT(entry.kanji)} （${escapeHtml(entry.reading)}）`)
            );
            message += `Kanji read like their phonetic radical:\n${regularKanjiList}\n`;
        } else {
            const regularKanjiList = sortedRegular
                .map(k => buildRelatedKanjiItem(getKanjiWithJLPT(k.kanji), k.reading))
                .join('');
            message += `${buildRelatedKanjiGroup("Kanji read like their phonetic radical", regularKanjiList)}\n`;
        }
    }

    if (doublereading.length > 0) {
        const sortedDouble = sortByJLPT([...doublereading]);
        if (useAndroidMobileListLayout) {
            const doublereadingKanjiList = formatAndroidMobileRelatedKanjiList(
                sortedDouble.map((entry) => `${getKanjiWithJLPT(entry.kanji)} （${escapeHtml(Array.isArray(radicalReading) ? radicalReading.join(' / ') : radicalReading)} & ${escapeHtml(entry.reading)}）`)
            );
            message += `Kanji with two readings (the default reading & a modified reading):\n${doublereadingKanjiList}\n`;
        } else {
            const doublereadingKanjiList = sortedDouble
                .map(k => buildRelatedKanjiItem(getKanjiWithJLPT(k.kanji), `${Array.isArray(radicalReading) ? radicalReading.join(' / ') : radicalReading} / ${k.reading}`))
                .join('');
            message += `${buildRelatedKanjiGroup("Kanji with two readings", doublereadingKanjiList)}\n`;
        }
    }

    if (modified.length > 0) {
        const sortedModified = sortByJLPT([...modified]);
        if (useAndroidMobileListLayout) {
            const modifiedKanjiList = formatAndroidMobileRelatedKanjiList(
                sortedModified.map((entry) => `${getKanjiWithJLPT(entry.kanji)} （${escapeHtml(entry.reading)}）`)
            );
            message += `Kanji whose reading is similar to their phonetic radical's:\n${modifiedKanjiList}\n`;
        } else {
            const modifiedKanjiList = sortedModified
                .map(k => buildRelatedKanjiItem(getKanjiWithJLPT(k.kanji), k.reading))
                .join('');
            message += `${buildRelatedKanjiGroup("Kanji whose reading is similar to their phonetic radical's", modifiedKanjiList)}\n`;
        }
    }

    if (exception.length > 0) {
        const sortedException = sortByJLPT([...exception]);
        if (useAndroidMobileListLayout) {
            const exceptionKanjiList = formatAndroidMobileRelatedKanjiList(
                sortedException.map((entry) => `${getKanjiWithJLPT(entry.kanji)} （${escapeHtml(entry.reading)}）`)
            );
            message += `Kanji whose reading is an exception:\n${exceptionKanjiList}\n`;
        } else {
            const exceptionKanjiList = sortedException
                .map(k => buildRelatedKanjiItem(getKanjiWithJLPT(k.kanji), k.reading))
                .join('');
            message += `${buildRelatedKanjiGroup("Kanji whose reading is an exception", exceptionKanjiList)}\n`;
        }
    }

    if (notes) {
        if (notes.isContainedIn) {
            message += `\nCareful! The component ${radicalElement} is contained in the phonetic radical(s) ${notes.isContainedIn}.\nThe largest radical always prevails.\n`;
        }
        if (notes.containsRadical) {
            message += `\nCareful! The phonetic radical ${radicalElement} contains the component(s) ${notes.containsRadical}.\nThe largest radical always prevails.\n`;
        }
        if (notes.similarTo) {
            message += `\nCareful! The component ${radicalElement} is very similar to the phonetic radical(s) ${notes.similarTo}.\n`;
        }
    }

    if (Array.isArray(defaultReading)) {
        message += `\nWhile the vast majority of phonetic radicals have a single reading,\n` +
                   `a few have double readings. The most common ones are:\n` +
                   `周（シュウ or チョウ）、非（ヒ or ハイ）\n` +
                   `正（セイ or ショウ）、丁（チョウ or テイ）\n\n`;
    }

    const phoneticRadicalsWithSameReading = Object.entries(phoneticRadicalDatabase)
        .filter(([r, data]) => r !== radical && data.defaultReading === radicalReading)
        .map(([relatedRadical, data]) => ({
            radical: relatedRadical,
            data,
            score: calculateRadicalScore(data)
        }))
        .sort((a, b) => a.score - b.score)
        .map(({ radical: relatedRadical, data }) => {
            const radicalSpan = useAndroidMobileListLayout
                ? `<span class="kanji-highlight">${relatedRadical}</span>`
                : buildPhoneticRadicalChip(relatedRadical);
            const allDerivedKanji = [
                ...(data.derivedKanji.regular || []),
                ...(data.derivedKanji.modified || []),
                ...(data.derivedKanji.exception || []),
                ...(data.derivedKanji.doublereading || [])
            ];
            const sortedDerivedKanji = sortByJLPT(allDerivedKanji);
            const derivedKanjiList = sortedDerivedKanji.map(k => getKanjiWithJLPT(k.kanji)).join("、 ");
            return `${radicalSpan}（${derivedKanjiList || "none"}）`;
        })
        .join("\n");

    function calculateRadicalScore(data) {
        const allDerivedKanji = [
            ...(data.derivedKanji.regular || []),
            ...(data.derivedKanji.modified || []),
            ...(data.derivedKanji.exception || []),
            ...(data.derivedKanji.doublereading || [])
        ];

        const jlptCounts = { N5: 0, N4: 0, N3: 0, N2: 0, N1: 0 };
        allDerivedKanji.forEach(k => {
            const level = getJLPTLevel(k.kanji);
            if (level) jlptCounts[level]++;
        });

        return (
            -jlptCounts.N5 * 1000000 +
            -jlptCounts.N4 * 10000 +
            -jlptCounts.N3 * 100 +
            -jlptCounts.N2 * 10 +
            -jlptCounts.N1
        );
    }

    if (phoneticRadicalsWithSameReading) {
        message += `\nOther phonetic radical(s) that are also read ${radicalReadingElement} are:\n${phoneticRadicalsWithSameReading}\n`;
    }

    return message;
}

// Function to update reading boxes (unchanged)
// N6 + N8: separate kun'yomi / on'yomi readings with a Japanese comma (、),
// keep each reading on one line (nowrap token), and only allow a line break
// AFTER a comma (via <wbr>).
function formatReadingForBox(reading) {
    if (!reading || typeof reading !== 'string') return reading;
    const parts = reading.split(/\s*,\s*/).map((p) => p.trim()).filter(Boolean);
    if (parts.length <= 1) return reading;
    return parts
        .map((p) => `<span class="reading-token">${p}</span>`)
        .join('、<wbr>');
}

function updateReadingBoxes(onyomiReading = "", radical = "", radicalReading = "", kunyomiReading = "") {
    const onyomiBoxElement = document.getElementById('onyomi-box');
    const radicalBoxElement = document.getElementById('radical-box');
    const kunyomiBoxElement = document.getElementById('kunyomi-box');

    function setupBox(boxElement, content, customFontSize = null) {
        if (!boxElement || !content) {
            boxElement.innerHTML = "";
            boxElement.style.height = 'auto';
            boxElement.style.overflow = 'hidden';
            return;
        }

        // Set the content with an optional inline font-size style
        if (customFontSize) {
            boxElement.innerHTML = `<p style="font-size: ${customFontSize}">${content}</p>`;
        } else {
            boxElement.innerHTML = `<p>${content}</p>`;
        }

        // Measure the content height
        const contentElement = boxElement.querySelector('p');
        const lineHeight = parseInt(window.getComputedStyle(boxElement).lineHeight) || 20; // Default line height
        const minHeight = lineHeight + 10; // Single line + padding
        const maxHeight = lineHeight * 2 + 10; // Double line + padding

        // Check if content fits in one line
        boxElement.style.height = 'auto'; // Temporarily allow natural height
        const naturalHeight = contentElement.scrollHeight;

        if (naturalHeight <= minHeight) {
            // Fits in one line, set to minimum height
            boxElement.style.height = `${minHeight}px`;
            boxElement.style.overflow = 'hidden';
        } else if (naturalHeight <= maxHeight) {
            // Fits in two lines, set to double-line height
            boxElement.style.height = `${maxHeight}px`;
            boxElement.style.overflow = 'hidden';
        } else {
            // Exceeds two lines, use max-height with scrollbar
            boxElement.style.height = 'auto';
            boxElement.style.maxHeight = '75px'; // Within 80px row
            boxElement.style.overflowY = 'auto';
        }
    }

    setupBox(onyomiBoxElement, formatReadingForBox(onyomiReading));
    // Handle the phonetic radical box
    if (radical === "none") {
        // Apply the same font size as the meaning radical box
        setupBox(radicalBoxElement, "no phonetic radical", "0.8em"); // Adjust the font size to match meaningradical-box
    } else {
        // Use the default font size when there is a phonetic radical
        setupBox(
            radicalBoxElement,
            radical && radicalReading ? `${buildPhoneticRadicalChip(radical)}<span class="radical-tail"> → ${radicalReading}</span>` : ""
        );
    }
    setupBox(kunyomiBoxElement, formatReadingForBox(kunyomiReading));
}






// Function to format the message for the meaning radical
function formatMeaningRadicalMessage(kanji) {
    const kanjiReading = readings.find(reading => reading.kanji === kanji);
    const englishMeaning = kanjiReading ? kanjiReading.english : "unknown m.";
    const useAndroidMobileListLayout = isMobileDictionaryLayout();

    function getMeaningKanjiWithJLPT(targetKanji) {
        const level = getJLPTLevel(targetKanji);
        return level
            ? `<span class="kanji-highlight clickable-kanji jlpt-${level.toLowerCase()}">${targetKanji}</span>`
            : `<span class="kanji-highlight clickable-kanji">${targetKanji}</span>`;
    }

    const meaningRadicalInfo = Object.entries(meaningRadicalDatabase).find(([radical, data]) => data.kanjiList.includes(kanji));
    const meaningRadical = meaningRadicalInfo ? meaningRadicalInfo[0] : "Unknown";
    const meaningRadicalTranslation = meaningRadicalInfo ? meaningRadicalInfo[1].radical : "Unknown";

    if (meaningRadical === "Unknown" || meaningRadicalTranslation === "Unknown") {
        return "";
    }

    const kanjiGroups = {
        N5: [],
        N4: [],
        N3: [],
        N2: [],
        N1: [],
        NotInJLPT: []
    };

    meaningRadicalInfo[1].kanjiList.forEach(k => {
        const reading = readings.find(r => r.kanji === k);
        const level = getJLPTLevel(k) || 'NotInJLPT';
        if (reading) {
            kanjiGroups[level].push({ kanji: k, english: reading.english || "No Translation" });
        }
    });

    const meaningRadicalElement = buildMeaningRadicalChip(meaningRadical);
    const meaningRadicalTranslationElement = buildMeaningRadicalChip(meaningRadicalTranslation);

    let message = `The character <span class="kanji-highlight clickable-kanji">${kanji}</span> means <span class="reading-highlight">${englishMeaning}</span>,<br>` +
                  `as it contains the meaning radical ${meaningRadicalElement} (${meaningRadicalTranslationElement}).<br><br>` +
                  `Other kanji that contain the meaning radical ${meaningRadicalElement} are:<br>`;

    function buildMeaningKanjiItem(relatedKanji, detailText) {
        return `<span class="related-kanji-item"><span class="kanji-highlight clickable-kanji">${relatedKanji}</span><span class="related-kanji-detail">${detailText}</span></span>`;
    }

    const jlptLevels = ['N5', 'N4', 'N3', 'N2', 'N1', 'NotInJLPT'];
    for (const level of jlptLevels) {
        if (kanjiGroups[level].length > 0) {
            const levelLabel = level !== 'NotInJLPT' ? `${level} Kanji:` : 'Not in JLPT:';
            const levelColorClass = level !== 'NotInJLPT' ? `inline-level-bubble ${level.toLowerCase()}` : 'inline-level-bubble notinjlpt';
            if (useAndroidMobileListLayout) {
                const kanjiList = formatAndroidMobileRelatedKanjiList(
                    kanjiGroups[level].map((entry) => `${getMeaningKanjiWithJLPT(entry.kanji)} (${escapeHtml(entry.english)})`)
                );
                message += `<div class="kanji-list"><div class="jlpt-header"><span class="${levelColorClass}">${levelLabel}</span></div>${kanjiList}</div><br>`;
            } else {
                const kanjiList = kanjiGroups[level]
                    .map(k => buildMeaningKanjiItem(k.kanji, k.english))
                    .join('');
                message += `<div class="related-kanji-group"><div class="jlpt-header"><span class="${levelColorClass}">${levelLabel}</span></div><div class="kanji-list">${kanjiList}</div></div><br>`;
            }
        }
    }

    if (meaningRadical.startsWith("月")) {
        const moonRadical = meaningRadicalDatabase["月 (moon)"].kanjiList;
        const meatRadical = meaningRadicalDatabase["月 / 肉 / ⺼"].kanjiList;
        if (useAndroidMobileListLayout) {
            const meatKanjiList = formatAndroidMobileRelatedKanjiList(
                meatRadical.map((entry) => `${getMeaningKanjiWithJLPT(entry)} (${escapeHtml(readings.find(r => r.kanji === entry)?.english || "No Translation")})`)
            );
            const moonKanjiList = formatAndroidMobileRelatedKanjiList(
                moonRadical.map((entry) => `${getMeaningKanjiWithJLPT(entry)} (${escapeHtml(readings.find(r => r.kanji === entry)?.english || "No Translation")})`)
            );
            message += `<br><br><div class="kanji-list">Careful! The meaning radical meat (${buildMeaningRadicalChip("月")}) looks exactly the same as the meaning radical moon (${buildMeaningRadicalChip("月")}).<br>` +
                `<div class="jlpt-header">Characters with the meat radical:</div>${meatKanjiList}</div><br>` +
                `<div class="kanji-list"><div class="jlpt-header">Characters with the moon radical:</div>${moonKanjiList}</div>`;
        } else {
            const meatKanjiList = meatRadical
                .map(k => buildMeaningKanjiItem(k, readings.find(r => r.kanji === k)?.english || "No Translation"))
                .join('');
            const moonKanjiList = moonRadical
                .map(k => buildMeaningKanjiItem(k, readings.find(r => r.kanji === k)?.english || "No Translation"))
                .join('');
            message += `<br><br><div class="related-kanji-group related-kanji-note">Careful! The meaning radical meat (${buildMeaningRadicalChip("月")}) looks exactly the same as the meaning radical moon (${buildMeaningRadicalChip("月")}).<br>` +
                       `<div class="jlpt-header">Characters with the meat radical:</div><div class="kanji-list">${meatKanjiList}</div></div><br>` +
                       `<div class="related-kanji-group"><div class="jlpt-header">Characters with the moon radical:</div><div class="kanji-list">${moonKanjiList}</div></div>`;
        }
    } else if (meaningRadical.startsWith("阝")) {
        const hillsRadical = meaningRadicalDatabase["阝 (hills)"].kanjiList;
        const cityRadical = meaningRadicalDatabase["阝 (city)"].kanjiList;
        if (useAndroidMobileListLayout) {
            const hillsKanjiList = formatAndroidMobileRelatedKanjiList(
                hillsRadical.map((entry) => `${getMeaningKanjiWithJLPT(entry)} (${escapeHtml(readings.find(r => r.kanji === entry)?.english || "No Translation")})`)
            );
            const cityKanjiList = formatAndroidMobileRelatedKanjiList(
                cityRadical.map((entry) => `${getMeaningKanjiWithJLPT(entry)} (${escapeHtml(readings.find(r => r.kanji === entry)?.english || "No Translation")})`)
            );
            message += `<br><br><div class="kanji-list">Careful! The meaning radical hills (${buildMeaningRadicalChip("阝")}) looks exactly the same as the meaning radical city (${buildMeaningRadicalChip("阝")}).<br>` +
                `<div class="jlpt-header">Characters with the hills radical:</div>${hillsKanjiList}</div><br>` +
                `<div class="kanji-list"><div class="jlpt-header">Characters with the city radical:</div>${cityKanjiList}</div>`;
        } else {
            const hillsKanjiList = hillsRadical
                .map(k => buildMeaningKanjiItem(k, readings.find(r => r.kanji === k)?.english || "No Translation"))
                .join('');
            const cityKanjiList = cityRadical
                .map(k => buildMeaningKanjiItem(k, readings.find(r => r.kanji === k)?.english || "No Translation"))
                .join('');
            message += `<br><br><div class="related-kanji-group related-kanji-note">Careful! The meaning radical hills (${buildMeaningRadicalChip("阝")}) looks exactly the same as the meaning radical city (${buildMeaningRadicalChip("阝")}).<br>` +
                       `<div class="jlpt-header">Characters with the hills radical:</div><div class="kanji-list">${hillsKanjiList}</div></div><br>` +
                       `<div class="related-kanji-group"><div class="jlpt-header">Characters with the city radical:</div><div class="kanji-list">${cityKanjiList}</div></div>`;
        }
    }

    return message;
}
















// Function to get JLPT level
function getJLPTLevel(kanji) {
    const N1_1 = ["丁", "丑", "且", "丘", "丙", "丞", "丹", "乃", "之", "乏", "乙", "也", "亀", "井", "亘", "亜", "亥", "亦", "亨", "享", "亭", "亮", "仁", "仙", "仮", "仰", "企", "伊", "伍", "伎", "伏", "伐", "伯", "伴", "伶", "伽", "但", "佐", "佑", "佳", "併", "侃", "侍", "侑", "価", "侮", "侯", "侵", "促", "俊", "俗", "保", "修", "俳", "俵", "俸", "倉", "倖", "倣", "倫", "倭", "倹", "偏", "健", "偲", "偵", "偽", "傍", "傑", "傘", "催", "債", "傷", "僕", "僚", "僧", "儀", "儒", "償", "允", "充", "克", "免", "典", "兼", "冒", "冗", "冠", "冴", "冶", "准", "凌", "凜", "凝", "凡", "凪", "凱", "凶", "凸", "凹", "刀", "刃", "刈", "刑", "削", "剖", "剛", "剣", "剤", "剰", "創", "功", "劣", "励", "劾", "勁", "勅", "勘", "勧", "勲", "勺", "匁", "匠", "匡", "匿", "升", "卑", "卓", "博", "卯", "即", "却", "卸", "厄", "厘", "厳", "又", "及", "叔", "叙", "叡", "句", "只", "叶", "司", "吉", "后", "吏", "吐", "吟", "呂", "呈", "呉", "哀", "哉", "哲", "唄", "唆", "唇", "唯", "唱", "啄", "啓", "善", "喚", "喝", "喪", "喬", "嗣", "嘆", "嘉", "嘱", "器", "噴", "嚇", "囚", "圏", "圭", "坑", "坪", "垂", "垣", "執", "培", "基", "堀", "堅", "堕", "堤", "堪", "塀", "塁", "塊", "塑", "塚", "塾", "墓", "墜", "墨", "墳", "墾", "壁", "壇", "壊", "壌", "士", "壮", "壱", "奇", "奈", "奉", "奎", "奏", "契", "奔", "奨", "奪", "奮", "奴", "如", "妃", "妄", "妊", "妙", "妥", "妨", "姫", "姻", "姿", "威", "娠", "娯", "婆", "婿", "媒", "媛", "嫁", "嫌", "嫡", "嬉", "嬢", "孔", "孝", "孟", "孤", "宏", "宗", "宙", "宜", "宣", "宥", "宮", "宰", "宴", "宵", "寂", "寅", "密", "寛", "寡", "寧", "審", "寮", "寸", "射", "尉", "尋", "尚", "尭", "就", "尺", "尼", "尽", "尾", "尿"];
    const N1_2 = ["屈", "展", "属", "履", "屯", "岐", "岡", "岬", "岳", "峠", "峡", "峰", "峻", "崇", "崎", "崚", "崩", "嵐", "嵩", "嵯", "嶺", "巌", "巡", "巣", "巧", "己", "巳", "巴", "巽", "帆", "帝", "帥", "帳", "幕", "幣", "幹", "幻", "幽", "庄", "序", "庶", "康", "庸", "廃", "廉", "廊", "廷", "弁", "弊", "弐", "弓", "弔", "弘", "弥", "弦", "弧", "張", "弾", "彗", "彦", "彩", "彪", "彫", "彬", "彰", "影", "往", "征", "径", "徐", "従", "循", "微", "徳", "徴", "徹", "忌", "忍", "志", "応", "忠", "怜", "怠", "怪", "恒", "恕", "恨", "恩", "恭", "恵", "悌", "悔", "悟", "悠", "悦", "悼", "惇", "惑", "惜", "惟", "惣", "惨", "惰", "愁", "愉", "愚", "慈", "態", "慎", "慕", "慢", "慧", "慨", "慮", "慰", "慶", "憂", "憤", "憧", "憩", "憲", "憶", "憾", "懇", "懐", "懲", "懸", "我", "戒", "戯", "房", "扇", "扉", "扱", "扶", "批", "抄", "把", "抑", "抗", "択", "披", "抵", "抹", "抽", "拍", "拐", "拒", "拓", "拘", "拙", "拠", "拡", "括", "拳", "拷", "挑", "挙", "振", "挿", "据", "捷", "捺", "授", "掌", "排", "控", "推", "措", "掲", "描", "提", "揚", "握", "揮", "援", "揺", "搬", "搭", "携", "搾", "摂", "摘", "摩", "撃", "撤", "撮", "撲", "擁", "操", "擦", "擬", "攻", "故", "敏", "救", "敢", "敦", "整", "敵", "敷", "斉", "斎", "斐", "斗", "斜", "斤", "斥", "於", "施", "旋", "旗", "既", "旦", "旨", "旬", "旭", "旺", "昂", "昆", "昌", "昭", "是", "昴", "晃", "晋", "晏", "晟", "晨", "晶", "智", "暁", "暇", "暉", "暑", "暖", "暢", "暦", "暫", "曙", "曹", "朋", "朔", "朕", "朗", "朱", "朴", "朽", "杉"];
    const N1_3 = ["李", "杏", "杜", "条", "松", "析", "枠", "枢", "架", "柄", "柊", "某", "染", "柚", "柳", "柾", "栓", "栗", "栞", "株", "核", "栽", "桂", "桃", "案", "桐", "桑", "桜", "桟", "梅", "梓", "梢", "梧", "梨", "棄", "棋", "棚", "棟", "棺", "椋", "椎", "検", "椰", "椿", "楊", "楓", "楠", "楼", "概", "榛", "槙", "槻", "槽", "標", "模", "樹", "樺", "橘", "檀", "欄", "欣", "欺", "欽", "款", "歓", "殉", "殊", "殖", "殴", "殻", "毅", "毬", "氏", "汁", "汐", "江", "汰", "汽", "沖", "沙", "没", "沢", "沼", "沿", "泌", "泡", "泣", "泰", "洞", "津", "洪", "洲", "洵", "洸", "派", "浄", "浜", "浦", "浩", "浪", "浸", "涯", "淑", "淡", "淳", "添", "渇", "渉", "渋", "渓", "渚", "渥", "渦", "湧", "源", "溝", "滅", "滉", "滋", "滑", "滝", "滞", "漂", "漆", "漏", "漠", "漫", "漬", "漱", "漸", "潔", "潜", "潟", "潤", "潮", "澄", "澪", "激", "濁", "濫", "瀬", "災", "炉", "炊", "炎", "為", "烈", "焦", "煩", "煮", "熊", "熙", "熟", "燎", "燦", "燿", "爵", "爽", "爾", "牧", "牲", "犠", "狂", "狙", "狩", "独", "狭", "猛", "猟", "猪", "献", "猶", "猿", "獄", "獣", "獲", "玄", "率", "玖", "玲", "珠", "班", "琉", "琢", "琳", "琴", "瑚", "瑛", "瑞", "瑠", "瑳", "瑶", "璃", "環", "甚", "甫", "甲", "畔", "畝", "異", "疎", "疫", "疾", "症", "痘", "痢", "痴", "癒", "癖", "皇", "皐", "皓", "盆", "益", "盛", "盟", "監", "盤", "盲", "盾", "眉", "看", "眸", "眺", "眼", "睡", "督", "睦", "瞬", "瞭", "瞳", "矛", "矢", "矯", "砕", "砲", "硝", "硫", "碁", "碑", "碧", "碩", "磁", "磯", "礁", "礎", "祉", "祐", "祥", "票", "禄", "禅", "禍", "禎", "秀", "秘", "租", "秦", "秩", "称", "稀", "稔", "稚", "稜", "稲", "稼", "稿"];
    const N1_4 = ["穀", "穂", "穏", "穣", "穫", "穴", "窃", "窒", "窮", "窯", "竜", "竣", "端", "笙", "笛", "第", "笹", "筋", "策", "箇", "節", "範", "篤", "簿", "粋", "粗", "粘", "粛", "糖", "糧", "系", "糾", "紀", "紋", "納", "紗", "紘", "級", "紛", "素", "紡", "索", "紫", "紬", "累", "紳", "紺", "絃", "結", "絞", "絢", "統", "絹", "継", "綜", "維", "綱", "網", "綸", "綺", "綾", "緊", "緋", "締", "緩", "緯", "縁", "縄", "縛", "縦", "縫", "縮", "繁", "繊", "織", "繕", "繭", "繰", "罰", "罷", "羅", "羊", "義", "翁", "翔", "翠", "翻", "翼", "耀", "耐", "耗", "耶", "聖", "聡", "聴", "肇", "肖", "肝", "肢", "肥", "肪", "肺", "胆", "胎", "胞", "胡", "胤", "胴", "脅", "脈", "脚", "脩", "脱", "脹", "腐", "腸", "膜", "膨", "臨", "臭", "至", "致", "興", "舌", "舎", "舗", "舜", "舶", "艇", "艦", "艶", "芋", "芙", "芝", "芳", "芹", "芽", "苑", "苗", "茂", "茄", "茅", "茉", "茎", "茜", "荘", "莉", "莞", "菊", "菌", "菖", "菫", "華", "萌", "萩", "葬", "葵", "蒔", "蒼", "蓄", "蓉", "蓮", "蔦", "蕉", "蕗", "薦", "薪", "薫", "藍", "藤", "藩", "藻", "蘭", "虎", "虐", "虚", "虜", "虞", "虹", "蚊", "蚕", "蛇", "蛍", "蛮", "蝶", "融", "衆", "街", "衛", "衝", "衡", "衰", "衷", "衿", "袈", "裁", "裂", "裕", "裟", "裸", "製", "褐", "褒", "襟", "襲", "覆", "覇", "視", "覧", "訂", "討", "託", "訟", "訳", "訴", "診", "証", "詐", "詔", "評", "詠", "詢", "詩", "該", "詳", "誇", "誉", "誓", "誕", "誘", "誠", "誼", "諄", "請", "諒", "諭", "諮", "諾", "謀", "謁", "謄", "謙", "謝", "謡", "謹", "譜", "譲", "護", "豆", "豚", "豪", "貞", "貢", "貫", "貴", "賀", "賃", "賄", "賊", "賓", "賜", "賠", "賦", "購", "赦", "赳", "赴", "趣", "距", "跳", "践", "踏", "躍", "軌", "軸", "較", "載", "輔", "輝", "輩", "轄", "辰", "辱", "迅", "迪", "迫"];
    const N1_5 = ["迭", "透", "逐", "逓", "逝", "逮", "逸", "遂", "遇", "遍", "遣", "遥", "遭", "遮", "遵", "遷", "遺", "遼", "避", "還", "邑", "那", "邦", "邪", "邸", "郁", "郎", "郡", "郭", "郷", "酉", "酌", "酔", "酢", "酪", "酬", "酵", "酷", "酸", "醜", "醸", "采", "釈", "釣", "鈴", "鉛", "鉢", "銃", "銑", "銘", "銭", "鋳", "鋼", "錘", "錠", "錦", "錬", "錯", "鍛", "鎌", "鎖", "鎮", "鏡", "鐘", "鑑", "閑", "閣", "閥", "閲", "闘", "阻", "阿", "附", "陛", "陣", "陥", "陪", "陰", "陳", "陵", "陶", "隆", "隊", "随", "隔", "障", "隠", "隣", "隷", "隼", "雄", "雅", "雌", "雛", "離", "雰", "雷", "需", "霊", "霜", "霞", "霧", "露", "靖", "鞠", "韻", "響", "項", "須", "頌", "頑", "頒", "頻", "顕", "顧", "颯", "飢", "飼", "飽", "飾", "養", "餓", "馨", "駄", "駆", "駒", "駿", "騎", "騒", "騰", "驚", "髄", "鬼", "魁", "魂", "魅", "魔", "鮎", "鮮", "鯉", "鯛", "鯨", "鳩", "鳳", "鴻", "鵬", "鶏", "鶴", "鷹", "鹿", "麗", "麟", "麻", "麿", "黎", "黙", "黛", "鼓"];

    const kanjiDatabase = {
        N1: [...N1_1, ...N1_2, ...N1_3, ...N1_4, ...N1_5],
        N2: ["並", "丸", "久", "乱", "乳", "乾", "了", "介", "仏", "令", "仲", "伸", "伺", "低", "依", "個", "倍", "停", "傾", "像", "億", "兆", "児", "党", "兵", "冊", "再", "凍", "刊", "刷", "券", "刺", "則", "副", "劇", "効", "勇", "募", "勢", "包", "匹", "区", "卒", "協", "占", "印", "卵", "厚", "双", "叫", "召", "史", "各", "含", "周", "咲", "喫", "営", "団", "囲", "固", "圧", "坂", "均", "型", "埋", "城", "域", "塔", "塗", "塩", "境", "央", "奥", "姓", "委", "季", "孫", "宇", "宝", "寺", "封", "専", "将", "尊", "導", "届", "層", "岩", "岸", "島", "州", "巨", "巻", "布", "希", "帯", "帽", "幅", "干", "幼", "庁", "床", "底", "府", "庫", "延", "弱", "律", "復", "快", "恋", "患", "悩", "憎", "戸", "承", "技", "担", "拝", "拾", "挟", "捜", "捨", "掃", "掘", "採", "接", "換", "損", "改", "敬", "旧", "昇", "星", "普", "暴", "曇", "替", "札", "机", "材", "村", "板", "林", "枚", "枝", "枯", "柔", "柱", "査", "栄", "根", "械", "棒", "森", "植", "極", "橋", "欧", "武", "歴", "殿", "毒", "比", "毛", "氷", "永", "汗", "汚", "池", "沈", "河", "沸", "油", "況", "泉", "泊", "波", "泥", "浅", "浴", "涙", "液", "涼", "混", "清", "減", "温", "測", "湖", "湯", "湾", "湿", "準", "溶", "滴", "漁", "濃", "濯", "灯", "灰", "炭", "無", "焼", "照", "燃", "燥", "爆", "片", "版", "玉", "珍", "瓶", "甘", "畜", "略", "畳", "療", "皮", "皿", "省", "県", "短", "砂", "硬", "磨", "祈", "祝", "祭", "禁", "秒", "移", "税", "章", "童", "競", "竹", "符", "筆", "筒", "算", "管", "築", "簡", "籍", "粉", "粒", "糸", "紅", "純", "細", "紹", "絡", "綿", "総", "緑", "線", "編", "練", "績", "缶", "署", "群", "羽", "翌", "耕", "肌", "肩", "肯", "胃", "胸", "脂", "脳", "腕", "腰", "膚", "臓", "臣", "舟", "航", "般", "芸", "荒", "荷", "菓", "菜", "著", "蒸", "蔵", "薄", "虫", "血", "衣", "袋", "被", "装", "裏", "補", "複", "角", "触", "訓", "設", "詞", "詰", "誌", "課", "諸", "講", "谷", "豊", "象", "貝", "貨", "販", "貯", "貿", "賞", "賢", "贈", "超", "跡", "踊", "軍", "軒", "軟", "軽", "輪", "輸", "辛", "農", "辺", "述", "逆", "造", "郊", "郵", "量", "針", "鈍", "鉄", "鉱", "銅", "鋭", "録", "門", "防", "陸", "隅", "階", "隻", "雇", "雲", "零", "震", "革", "順", "預", "領", "額", "香", "駐", "骨", "麦", "黄", "鼻", "齢"],
        N3: ["与", "両", "乗", "予", "争", "互", "亡", "交", "他", "付", "件", "任", "伝", "似", "位", "余", "例", "供", "便", "係", "信", "倒", "候", "値", "偉", "側", "偶", "備", "働", "優", "光", "全", "共", "具", "内", "冷", "処", "列", "初", "判", "利", "到", "制", "刻", "割", "加", "助", "努", "労", "務", "勝", "勤", "化", "単", "危", "原", "参", "反", "収", "取", "受", "可", "号", "合", "向", "君", "否", "吸", "吹", "告", "呼", "命", "和", "商", "喜", "回", "因", "困", "園", "在", "報", "増", "声", "変", "夢", "太", "夫", "失", "好", "妻", "娘", "婚", "婦", "存", "宅", "守", "完", "官", "定", "実", "客", "害", "容", "宿", "寄", "富", "寒", "寝", "察", "対", "局", "居", "差", "市", "師", "席", "常", "平", "幸", "幾", "座", "庭", "式", "引", "当", "形", "役", "彼", "徒", "得", "御", "必", "忘", "忙", "念", "怒", "怖", "性", "恐", "恥", "息", "悲", "情", "想", "愛", "感", "慣", "成", "戦", "戻", "所", "才", "打", "払", "投", "折", "抜", "抱", "押", "招", "指", "捕", "掛", "探", "支", "放", "政", "敗", "散", "数", "断", "易", "昔", "昨", "晩", "景", "晴", "暗", "暮", "曲", "更", "最", "望", "期", "未", "末", "束", "杯", "果", "格", "構", "様", "権", "横", "機", "欠", "次", "欲", "歯", "歳", "残", "段", "殺", "民", "求", "決", "治", "法", "泳", "洗", "活", "流", "浮", "消", "深", "済", "渡", "港", "満", "演", "点", "然", "煙", "熱", "犯", "状", "猫", "王", "現", "球", "産", "由", "申", "留", "番", "疑", "疲", "痛", "登", "皆", "盗", "直", "相", "眠", "石", "破", "確", "示", "礼", "祖", "神", "福", "科", "程", "種", "積", "突", "窓", "笑", "等", "箱", "米", "精", "約", "組", "経", "給", "絵", "絶", "続", "緒", "罪", "置", "美", "老", "耳", "職", "育", "背", "能", "腹", "舞", "船", "良", "若", "苦", "草", "落", "葉", "薬", "術", "表", "要", "規", "覚", "観", "解", "記", "訪", "許", "認", "誤", "説", "調", "談", "論", "識", "警", "議", "負", "財", "貧", "責", "費", "資", "賛", "越", "路", "身", "辞", "込", "迎", "返", "迷", "追", "退", "逃", "途", "速", "連", "進", "遅", "遊", "過", "達", "違", "遠", "適", "選", "部", "都", "配", "酒", "閉", "関", "阪", "降", "限", "除", "険", "陽", "際", "雑", "難", "雪", "静", "非", "面", "靴", "頂", "頭", "頼", "顔", "願", "類", "飛", "首", "馬", "髪", "鳴"],
        N4: ["不", "世", "主", "事", "京", "仕", "代", "以", "会", "住", "体", "作", "使", "借", "元", "兄", "公", "写", "冬", "切", "別", "力", "勉", "動", "医", "去", "口", "古", "台", "同", "味", "品", "員", "問", "図", "地", "堂", "場", "売", "夏", "夕", "多", "夜", "妹", "姉", "始", "字", "安", "室", "家", "少", "屋", "工", "帰", "広", "店", "度", "建", "弟", "強", "待", "心", "思", "急", "悪", "意", "手", "持", "教", "文", "料", "新", "方", "旅", "族", "早", "明", "映", "春", "昼", "曜", "有", "服", "朝", "業", "楽", "歌", "止", "正", "歩", "死", "注", "洋", "海", "漢", "牛", "物", "特", "犬", "理", "用", "田", "町", "画", "界", "病", "発", "的", "目", "真", "着", "知", "研", "社", "私", "秋", "究", "空", "立", "答", "紙", "終", "習", "考", "者", "肉", "自", "色", "花", "英", "茶", "親", "言", "計", "試", "買", "貸", "質", "赤", "走", "起", "足", "転", "近", "送", "通", "週", "運", "道", "重", "野", "銀", "開", "院", "集", "青", "音", "題", "風", "飯", "飲", "館", "駅", "験", "魚", "鳥", "黒"],
        N5: ["日", "月", "火", "水", "木", "金", "土", "大", "中", "小", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "百", "千", "万", "上", "下", "東", "西", "南", "北", "人", "今", "休", "何", "先", "入", "円", "出", "分", "前", "午", "半", "友", "右", "名", "国", "外", "天", "女", "子", "学", "山", "川", "左", "年", "後", "時", "書", "本", "来", "校", "母", "毎", "気", "父", "生", "男", "白", "聞", "行", "見", "話", "語", "読", "車", "長", "間", "雨", "電", "食", "高"]
    };

    for (const [level, kanjiList] of Object.entries(kanjiDatabase)) {
        if (kanjiList.includes(kanji)) {
            return level;
        }
    }
    return null;
}

window.getJLPTLevel = getJLPTLevel;


// Function to get a random kanji with multiple readings
function getRandomKanjiWithMultipleReadings() {
    const radicals = Object.entries(phoneticRadicalDatabase);

    if (radicals.length === 0) return null;

    const [radical, data] = radicals[Math.floor(Math.random() * radicals.length)];

    // Collect all kanji from all types
    const allKanji = [
        ...data.derivedKanji.regular,
        ...data.derivedKanji.modified,
        ...data.derivedKanji.exception,
        ...data.derivedKanji.doublereading
    ];

    if (allKanji.length === 0) return null;

    const randomKanji = allKanji[Math.floor(Math.random() * allKanji.length)];
    return { kanji: randomKanji.kanji, reading: randomKanji.reading, radical, radicalReading: data.defaultReading };
}


// Function to show quiz
function showQuiz() {
    const quizData = getRandomKanjiWithMultipleReadings();
    if (!quizData) {
        document.getElementById("quizResult").textContent = "No kanji with multiple readings found.";
        return;
    }

    const { kanji, reading, radical, radicalReading } = quizData;
    document.getElementById("quizKanji").textContent = kanji;

    // Gather all possible readings from the database
    const allPossibleReadings = Array.from(
        new Set(Object.values(phoneticRadicalDatabase).flatMap(data =>
            [data.defaultReading, ...data.derivedKanji.modified.map(k => k.reading), ...data.derivedKanji.doublereading.map(k => k.reading)]
        ))
    );

    // Filter out the correct reading
    const incorrectOptions = allPossibleReadings
        .filter(opt => opt !== reading)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(text => ({ text, correct: false }));

    const correctOption = { text: reading, correct: true };
    const options = [correctOption, ...incorrectOptions].sort(() => Math.random() - 0.5);

    const optionsContainer = document.getElementById("quizOptions");
    optionsContainer.innerHTML = "";

    options.forEach(({ text, correct }) => {
        const button = document.createElement("button");
        button.textContent = text;
        button.addEventListener("click", () => handleQuizAnswer(correct, kanji, reading, radical, radicalReading));
        optionsContainer.appendChild(button);
    });

    document.getElementById("quiz").classList.remove("hidden");
}

// Function to handle quiz answer selection
function handleQuizAnswer(correct, kanji, reading, radical, radicalReading) {
    const resultElement = document.getElementById("quizResult");
    const retryButton = document.getElementById("retryButton");

    if (correct) {
        resultElement.innerHTML = `Way to go! The character <span class="kanji-highlight">${kanji}</span> is read <span class="reading-highlight">${reading}</span> and contains the phonetic radical <span class="kanji-highlight">${radical}</span>, usually read <span class="reading-highlight">${radicalReading}</span>.`;
    } else {
        resultElement.innerHTML = `Nope! The character <span class="kanji-highlight">${kanji}</span> is read <span class="reading-highlight">${reading}</span> and contains the phonetic radical <span class="kanji-highlight">${radical}</span>, usually read <span class="reading-highlight">${radicalReading}</span>.`;
    }

    retryButton.classList.remove("hidden");
}

// Event listeners
document.getElementById("closeQuiz").addEventListener("click", () => {
    document.getElementById("quiz").classList.add("hidden");
});

document.getElementById("retryButton").addEventListener("click", () => {
    showQuiz();
    document.getElementById("quizResult").textContent = "";
    document.getElementById("retryButton").classList.add("hidden");
});

function countRadicalsAndKanji(database) {
    let totalRadicals = 0;
    let totalSingleReadingRadicals = 0;
    let totalDoubleReadingRadicals = 0;
    let totalRegular = 0;
    let totalModified = 0;
    let totalException = 0;
    let totalDoubleReading = 0;

    for (const [radical, radicalData] of Object.entries(database)) {
        totalRadicals += 1; // Counting each radical

        // Check if the radical has a single reading or double reading
        if (Array.isArray(radicalData.defaultReading)) {
            totalDoubleReadingRadicals += 1;
        } else {
            totalSingleReadingRadicals += 1;
        }

        totalRegular += radicalData.derivedKanji.regular.length;
        totalModified += radicalData.derivedKanji.modified.length;
        totalException += radicalData.derivedKanji.exception.length;
        totalDoubleReading += radicalData.derivedKanji.doublereading.length;
    }

    const totalDerivedKanji = totalRegular + totalModified + totalException + totalDoubleReading;

    return {
        totalRadicals,
        totalSingleReadingRadicals,
        totalDoubleReadingRadicals,
        totalRegular,
        totalModified,
        totalException,
        totalDoubleReading,
        totalDerivedKanji
    };
}

// Example usage
const counts = countRadicalsAndKanji(phoneticRadicalDatabase);
console.log(`Total Phonetic Radicals: ${counts.totalRadicals}`);
console.log(`Total Single Reading Radicals: ${counts.totalSingleReadingRadicals}`);
console.log(`Total Double Reading Radicals: ${counts.totalDoubleReadingRadicals}`);
console.log(`Total Regular Derived Kanji: ${counts.totalRegular}`);
console.log(`Total Modified Derived Kanji: ${counts.totalModified}`);
console.log(`Total Exception Derived Kanji: ${counts.totalException}`);
console.log(`Total Double Reading Derived Kanji: ${counts.totalDoubleReading}`);
console.log(`Total Derived Kanji: ${counts.totalDerivedKanji}`);

function shouldUseCompactSearchButtonLabels() {
    const effectiveWidth = Math.min(
        window.innerWidth || Number.MAX_SAFE_INTEGER,
        document.documentElement?.clientWidth || Number.MAX_SAFE_INTEGER
    );
    const coarsePointer = window.matchMedia?.('(pointer: coarse)').matches;
    const mobileUserAgent = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    const hasAndroidBridge = typeof Android !== 'undefined';
    return hasAndroidBridge || mobileUserAgent || (coarsePointer && effectiveWidth <= 920) || effectiveWidth <= 780;
}

function updateSearchActionLabels() {
    const root = document.documentElement;
    const checkButton = document.getElementById('checkButton');
    const randomButton = document.getElementById('randomButton');
    const handwritingButton = document.getElementById('handwritingButton');
    if (!root || !checkButton || !randomButton || !handwritingButton) return;

    const useCompactLabels = shouldUseCompactSearchButtonLabels();
    root.classList.toggle('compact-ui', useCompactLabels);
    root.classList.toggle('desktop-ui', !useCompactLabels);

    checkButton.setAttribute('aria-label', 'Check');
    randomButton.setAttribute('aria-label', useCompactLabels ? 'Random' : 'Random Kanji');
    handwritingButton.setAttribute('aria-label', useCompactLabels ? 'Handwrite' : 'Handwriting input');
}

window.addEventListener('resize', updateSearchActionLabels);
window.addEventListener('load', updateSearchActionLabels);








// Function to get JLPT level
function getJLPTDatabase() {
    const N1_1 = ["丁", "丑", "且", "丘", "丙", "丞", "丹", "乃", "之", "乏", "乙", "也", "亀", "井", "亘", "亜", "亥", "亦", "亨", "享", "亭", "亮", "仁", "仙", "仮", "仰", "企", "伊", "伍", "伎", "伏", "伐", "伯", "伴", "伶", "伽", "但", "佐", "佑", "佳", "併", "侃", "侍", "侑", "価", "侮", "侯", "侵", "促", "俊", "俗", "保", "修", "俳", "俵", "俸", "倉", "倖", "倣", "倫", "倭", "倹", "偏", "健", "偲", "偵", "偽", "傍", "傑", "傘", "催", "債", "傷", "僕", "僚", "僧", "儀", "儒", "償", "允", "充", "克", "免", "典", "兼", "冒", "冗", "冠", "冴", "冶", "准", "凌", "凜", "凝", "凡", "凪", "凱", "凶", "凸", "凹", "刀", "刃", "刈", "刑", "削", "剖", "剛", "剣", "剤", "剰", "創", "功", "劣", "励", "劾", "勁", "勅", "勘", "勧", "勲", "勺", "匁", "匠", "匡", "匿", "升", "卑", "卓", "博", "卯", "即", "却", "卸", "厄", "厘", "厳", "又", "及", "叔", "叙", "叡", "句", "只", "叶", "司", "吉", "后", "吏", "吐", "吟", "呂", "呈", "呉", "哀", "哉", "哲", "唄", "唆", "唇", "唯", "唱", "啄", "啓", "善", "喚", "喝", "喪", "喬", "嗣", "嘆", "嘉", "嘱", "器", "噴", "嚇", "囚", "圏", "圭", "坑", "坪", "垂", "垣", "執", "培", "基", "堀", "堅", "堕", "堤", "堪", "塀", "塁", "塊", "塑", "塚", "塾", "墓", "墜", "墨", "墳", "墾", "壁", "壇", "壊", "壌", "士", "壮", "壱", "奇", "奈", "奉", "奎", "奏", "契", "奔", "奨", "奪", "奮", "奴", "如", "妃", "妄", "妊", "妙", "妥", "妨", "姫", "姻", "姿", "威", "娠", "娯", "婆", "婿", "媒", "媛", "嫁", "嫌", "嫡", "嬉", "嬢", "孔", "孝", "孟", "孤", "宏", "宗", "宙", "宜", "宣", "宥", "宮", "宰", "宴", "宵", "寂", "寅", "密", "寛", "寡", "寧", "審", "寮", "寸", "射", "尉", "尋", "尚", "尭", "就", "尺", "尼", "尽", "尾", "尿"];
    const N1_2 = ["屈", "展", "属", "履", "屯", "岐", "岡", "岬", "岳", "峠", "峡", "峰", "峻", "崇", "崎", "崚", "崩", "嵐", "嵩", "嵯", "嶺", "巌", "巡", "巣", "巧", "己", "巳", "巴", "巽", "帆", "帝", "帥", "帳", "幕", "幣", "幹", "幻", "幽", "庄", "序", "庶", "康", "庸", "廃", "廉", "廊", "廷", "弁", "弊", "弐", "弓", "弔", "弘", "弥", "弦", "弧", "張", "弾", "彗", "彦", "彩", "彪", "彫", "彬", "彰", "影", "往", "征", "径", "徐", "従", "循", "微", "徳", "徴", "徹", "忌", "忍", "志", "応", "忠", "怜", "怠", "怪", "恒", "恕", "恨", "恩", "恭", "恵", "悌", "悔", "悟", "悠", "悦", "悼", "惇", "惑", "惜", "惟", "惣", "惨", "惰", "愁", "愉", "愚", "慈", "態", "慎", "慕", "慢", "慧", "慨", "慮", "慰", "慶", "憂", "憤", "憧", "憩", "憲", "憶", "憾", "懇", "懐", "懲", "懸", "我", "戒", "戯", "房", "扇", "扉", "扱", "扶", "批", "抄", "把", "抑", "抗", "択", "披", "抵", "抹", "抽", "拍", "拐", "拒", "拓", "拘", "拙", "拠", "拡", "括", "拳", "拷", "挑", "挙", "振", "挿", "据", "捷", "捺", "授", "掌", "排", "控", "推", "措", "掲", "描", "提", "揚", "握", "揮", "援", "揺", "搬", "搭", "携", "搾", "摂", "摘", "摩", "撃", "撤", "撮", "撲", "擁", "操", "擦", "擬", "攻", "故", "敏", "救", "敢", "敦", "整", "敵", "敷", "斉", "斎", "斐", "斗", "斜", "斤", "斥", "於", "施", "旋", "旗", "既", "旦", "旨", "旬", "旭", "旺", "昂", "昆", "昌", "昭", "是", "昴", "晃", "晋", "晏", "晟", "晨", "晶", "智", "暁", "暇", "暉", "暑", "暖", "暢", "暦", "暫", "曙", "曹", "朋", "朔", "朕", "朗", "朱", "朴", "朽", "杉"];
    const N1_3 = ["李", "杏", "杜", "条", "松", "析", "枠", "枢", "架", "柄", "柊", "某", "染", "柚", "柳", "柾", "栓", "栗", "栞", "株", "核", "栽", "桂", "桃", "案", "桐", "桑", "桜", "桟", "梅", "梓", "梢", "梧", "梨", "棄", "棋", "棚", "棟", "棺", "椋", "椎", "検", "椰", "椿", "楊", "楓", "楠", "楼", "概", "榛", "槙", "槻", "槽", "標", "模", "樹", "樺", "橘", "檀", "欄", "欣", "欺", "欽", "款", "歓", "殉", "殊", "殖", "殴", "殻", "毅", "毬", "氏", "汁", "汐", "江", "汰", "汽", "沖", "沙", "没", "沢", "沼", "沿", "泌", "泡", "泣", "泰", "洞", "津", "洪", "洲", "洵", "洸", "派", "浄", "浜", "浦", "浩", "浪", "浸", "涯", "淑", "淡", "淳", "添", "渇", "渉", "渋", "渓", "渚", "渥", "渦", "湧", "源", "溝", "滅", "滉", "滋", "滑", "滝", "滞", "漂", "漆", "漏", "漠", "漫", "漬", "漱", "漸", "潔", "潜", "潟", "潤", "潮", "澄", "澪", "激", "濁", "濫", "瀬", "災", "炉", "炊", "炎", "為", "烈", "焦", "煩", "煮", "熊", "熙", "熟", "燎", "燦", "燿", "爵", "爽", "爾", "牧", "牲", "犠", "狂", "狙", "狩", "独", "狭", "猛", "猟", "猪", "献", "猶", "猿", "獄", "獣", "獲", "玄", "率", "玖", "玲", "珠", "班", "琉", "琢", "琳", "琴", "瑚", "瑛", "瑞", "瑠", "瑳", "瑶", "璃", "環", "甚", "甫", "甲", "畔", "畝", "異", "疎", "疫", "疾", "症", "痘", "痢", "痴", "癒", "癖", "皇", "皐", "皓", "盆", "益", "盛", "盟", "監", "盤", "盲", "盾", "眉", "看", "眸", "眺", "眼", "睡", "督", "睦", "瞬", "瞭", "瞳", "矛", "矢", "矯", "砕", "砲", "硝", "硫", "碁", "碑", "碧", "碩", "磁", "磯", "礁", "礎", "祉", "祐", "祥", "票", "禄", "禅", "禍", "禎", "秀", "秘", "租", "秦", "秩", "称", "稀", "稔", "稚", "稜", "稲", "稼", "稿"];
    const N1_4 = ["穀", "穂", "穏", "穣", "穫", "穴", "窃", "窒", "窮", "窯", "竜", "竣", "端", "笙", "笛", "第", "笹", "筋", "策", "箇", "節", "範", "篤", "簿", "粋", "粗", "粘", "粛", "糖", "糧", "系", "糾", "紀", "紋", "納", "紗", "紘", "級", "紛", "素", "紡", "索", "紫", "紬", "累", "紳", "紺", "絃", "結", "絞", "絢", "統", "絹", "継", "綜", "維", "綱", "網", "綸", "綺", "綾", "緊", "緋", "締", "緩", "緯", "縁", "縄", "縛", "縦", "縫", "縮", "繁", "繊", "織", "繕", "繭", "繰", "罰", "罷", "羅", "羊", "義", "翁", "翔", "翠", "翻", "翼", "耀", "耐", "耗", "耶", "聖", "聡", "聴", "肇", "肖", "肝", "肢", "肥", "肪", "肺", "胆", "胎", "胞", "胡", "胤", "胴", "脅", "脈", "脚", "脩", "脱", "脹", "腐", "腸", "膜", "膨", "臨", "臭", "至", "致", "興", "舌", "舎", "舗", "舜", "舶", "艇", "艦", "艶", "芋", "芙", "芝", "芳", "芹", "芽", "苑", "苗", "茂", "茄", "茅", "茉", "茎", "茜", "荘", "莉", "莞", "菊", "菌", "菖", "菫", "華", "萌", "萩", "葬", "葵", "蒔", "蒼", "蓄", "蓉", "蓮", "蔦", "蕉", "蕗", "薦", "薪", "薫", "藍", "藤", "藩", "藻", "蘭", "虎", "虐", "虚", "虜", "虞", "虹", "蚊", "蚕", "蛇", "蛍", "蛮", "蝶", "融", "衆", "街", "衛", "衝", "衡", "衰", "衷", "衿", "袈", "裁", "裂", "裕", "裟", "裸", "製", "褐", "褒", "襟", "襲", "覆", "覇", "視", "覧", "訂", "討", "託", "訟", "訳", "訴", "診", "証", "詐", "詔", "評", "詠", "詢", "詩", "該", "詳", "誇", "誉", "誓", "誕", "誘", "誠", "誼", "諄", "請", "諒", "諭", "諮", "諾", "謀", "謁", "謄", "謙", "謝", "謡", "謹", "譜", "譲", "護", "豆", "豚", "豪", "貞", "貢", "貫", "貴", "賀", "賃", "賄", "賊", "賓", "賜", "賠", "賦", "購", "赦", "赳", "赴", "趣", "距", "跳", "践", "踏", "躍", "軌", "軸", "較", "載", "輔", "輝", "輩", "轄", "辰", "辱", "迅", "迪", "迫"];
    const N1_5 = ["迭", "透", "逐", "逓", "逝", "逮", "逸", "遂", "遇", "遍", "遣", "遥", "遭", "遮", "遵", "遷", "遺", "遼", "避", "還", "邑", "那", "邦", "邪", "邸", "郁", "郎", "郡", "郭", "郷", "酉", "酌", "酔", "酢", "酪", "酬", "酵", "酷", "酸", "醜", "醸", "采", "釈", "釣", "鈴", "鉛", "鉢", "銃", "銑", "銘", "銭", "鋳", "鋼", "錘", "錠", "錦", "錬", "錯", "鍛", "鎌", "鎖", "鎮", "鏡", "鐘", "鑑", "閑", "閣", "閥", "閲", "闘", "阻", "阿", "附", "陛", "陣", "陥", "陪", "陰", "陳", "陵", "陶", "隆", "隊", "随", "隔", "障", "隠", "隣", "隷", "隼", "雄", "雅", "雌", "雛", "離", "雰", "雷", "需", "霊", "霜", "霞", "霧", "露", "靖", "鞠", "韻", "響", "項", "須", "頌", "頑", "頒", "頻", "顕", "顧", "颯", "飢", "飼", "飽", "飾", "養", "餓", "馨", "駄", "駆", "駒", "駿", "騎", "騒", "騰", "驚", "髄", "鬼", "魁", "魂", "魅", "魔", "鮎", "鮮", "鯉", "鯛", "鯨", "鳩", "鳳", "鴻", "鵬", "鶏", "鶴", "鷹", "鹿", "麗", "麟", "麻", "麿", "黎", "黙", "黛", "鼓"];

    const kanjiDatabaseTwo = {
        N1: [...N1_1, ...N1_2, ...N1_3, ...N1_4, ...N1_5],
        N2: ["並", "丸", "久", "乱", "乳", "乾", "了", "介", "仏", "令", "仲", "伸", "伺", "低", "依", "個", "倍", "停", "傾", "像", "億", "兆", "児", "党", "兵", "冊", "再", "凍", "刊", "刷", "券", "刺", "則", "副", "劇", "効", "勇", "募", "勢", "包", "匹", "区", "卒", "協", "占", "印", "卵", "厚", "双", "叫", "召", "史", "各", "含", "周", "咲", "喫", "営", "団", "囲", "固", "圧", "坂", "均", "型", "埋", "城", "域", "塔", "塗", "塩", "境", "央", "奥", "姓", "委", "季", "孫", "宇", "宝", "寺", "封", "専", "将", "尊", "導", "届", "層", "岩", "岸", "島", "州", "巨", "巻", "布", "希", "帯", "帽", "幅", "干", "幼", "庁", "床", "底", "府", "庫", "延", "弱", "律", "復", "快", "恋", "患", "悩", "憎", "戸", "承", "技", "担", "拝", "拾", "挟", "捜", "捨", "掃", "掘", "採", "接", "換", "損", "改", "敬", "旧", "昇", "星", "普", "暴", "曇", "替", "札", "机", "材", "村", "板", "林", "枚", "枝", "枯", "柔", "柱", "査", "栄", "根", "械", "棒", "森", "植", "極", "橋", "欧", "武", "歴", "殿", "毒", "比", "毛", "氷", "永", "汗", "汚", "池", "沈", "河", "沸", "油", "況", "泉", "泊", "波", "泥", "浅", "浴", "涙", "液", "涼", "混", "清", "減", "温", "測", "湖", "湯", "湾", "湿", "準", "溶", "滴", "漁", "濃", "濯", "灯", "灰", "炭", "無", "焼", "照", "燃", "燥", "爆", "片", "版", "玉", "珍", "瓶", "甘", "畜", "略", "畳", "療", "皮", "皿", "省", "県", "短", "砂", "硬", "磨", "祈", "祝", "祭", "禁", "秒", "移", "税", "章", "童", "競", "竹", "符", "筆", "筒", "算", "管", "築", "簡", "籍", "粉", "粒", "糸", "紅", "純", "細", "紹", "絡", "綿", "総", "緑", "線", "編", "練", "績", "缶", "署", "群", "羽", "翌", "耕", "肌", "肩", "肯", "胃", "胸", "脂", "脳", "腕", "腰", "膚", "臓", "臣", "舟", "航", "般", "芸", "荒", "荷", "菓", "菜", "著", "蒸", "蔵", "薄", "虫", "血", "衣", "袋", "被", "装", "裏", "補", "複", "角", "触", "訓", "設", "詞", "詰", "誌", "課", "諸", "講", "谷", "豊", "象", "貝", "貨", "販", "貯", "貿", "賞", "賢", "贈", "超", "跡", "踊", "軍", "軒", "軟", "軽", "輪", "輸", "辛", "農", "辺", "述", "逆", "造", "郊", "郵", "量", "針", "鈍", "鉄", "鉱", "銅", "鋭", "録", "門", "防", "陸", "隅", "階", "隻", "雇", "雲", "零", "震", "革", "順", "預", "領", "額", "香", "駐", "骨", "麦", "黄", "鼻", "齢"],
        N3: ["与", "両", "乗", "予", "争", "互", "亡", "交", "他", "付", "件", "任", "伝", "似", "位", "余", "例", "供", "便", "係", "信", "倒", "候", "値", "偉", "側", "偶", "備", "働", "優", "光", "全", "共", "具", "内", "冷", "処", "列", "初", "判", "利", "到", "制", "刻", "割", "加", "助", "努", "労", "務", "勝", "勤", "化", "単", "危", "原", "参", "反", "収", "取", "受", "可", "号", "合", "向", "君", "否", "吸", "吹", "告", "呼", "命", "和", "商", "喜", "回", "因", "困", "園", "在", "報", "増", "声", "変", "夢", "太", "夫", "失", "好", "妻", "娘", "婚", "婦", "存", "宅", "守", "完", "官", "定", "実", "客", "害", "容", "宿", "寄", "富", "寒", "寝", "察", "対", "局", "居", "差", "市", "師", "席", "常", "平", "幸", "幾", "座", "庭", "式", "引", "当", "形", "役", "彼", "徒", "得", "御", "必", "忘", "忙", "念", "怒", "怖", "性", "恐", "恥", "息", "悲", "情", "想", "愛", "感", "慣", "成", "戦", "戻", "所", "才", "打", "払", "投", "折", "抜", "抱", "押", "招", "指", "捕", "掛", "探", "支", "放", "政", "敗", "散", "数", "断", "易", "昔", "昨", "晩", "景", "晴", "暗", "暮", "曲", "更", "最", "望", "期", "未", "末", "束", "杯", "果", "格", "構", "様", "権", "横", "機", "欠", "次", "欲", "歯", "歳", "残", "段", "殺", "民", "求", "決", "治", "法", "泳", "洗", "活", "流", "浮", "消", "深", "済", "渡", "港", "満", "演", "点", "然", "煙", "熱", "犯", "状", "猫", "王", "現", "球", "産", "由", "申", "留", "番", "疑", "疲", "痛", "登", "皆", "盗", "直", "相", "眠", "石", "破", "確", "示", "礼", "祖", "神", "福", "科", "程", "種", "積", "突", "窓", "笑", "等", "箱", "米", "精", "約", "組", "経", "給", "絵", "絶", "続", "緒", "罪", "置", "美", "老", "耳", "職", "育", "背", "能", "腹", "舞", "船", "良", "若", "苦", "草", "落", "葉", "薬", "術", "表", "要", "規", "覚", "観", "解", "記", "訪", "許", "認", "誤", "説", "調", "談", "論", "識", "警", "議", "負", "財", "貧", "責", "費", "資", "賛", "越", "路", "身", "辞", "込", "迎", "返", "迷", "追", "退", "逃", "途", "速", "連", "進", "遅", "遊", "過", "達", "違", "遠", "適", "選", "部", "都", "配", "酒", "閉", "関", "阪", "降", "限", "除", "険", "陽", "際", "雑", "難", "雪", "静", "非", "面", "靴", "頂", "頭", "頼", "顔", "願", "類", "飛", "首", "馬", "髪", "鳴"],
        N4: ["不", "世", "主", "事", "京", "仕", "代", "以", "会", "住", "体", "作", "使", "借", "元", "兄", "公", "写", "冬", "切", "別", "力", "勉", "動", "医", "去", "口", "古", "台", "同", "味", "品", "員", "問", "図", "地", "堂", "場", "売", "夏", "夕", "多", "夜", "妹", "姉", "始", "字", "安", "室", "家", "少", "屋", "工", "帰", "広", "店", "度", "建", "弟", "強", "待", "心", "思", "急", "悪", "意", "手", "持", "教", "文", "料", "新", "方", "旅", "族", "早", "明", "映", "春", "昼", "曜", "有", "服", "朝", "業", "楽", "歌", "止", "正", "歩", "死", "注", "洋", "海", "漢", "牛", "物", "特", "犬", "理", "用", "田", "町", "画", "界", "病", "発", "的", "目", "真", "着", "知", "研", "社", "私", "秋", "究", "空", "立", "答", "紙", "終", "習", "考", "者", "肉", "自", "色", "花", "英", "茶", "親", "言", "計", "試", "買", "貸", "質", "赤", "走", "起", "足", "転", "近", "送", "通", "週", "運", "道", "重", "野", "銀", "開", "院", "集", "青", "音", "題", "風", "飯", "飲", "館", "駅", "験", "魚", "鳥", "黒"],
        N5: ["日", "月", "火", "水", "木", "金", "土", "大", "中", "小", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "百", "千", "万", "上", "下", "東", "西", "南", "北", "人", "今", "休", "何", "先", "入", "円", "出", "分", "前", "午", "半", "友", "右", "名", "国", "外", "天", "女", "子", "学", "山", "川", "左", "年", "後", "時", "書", "本", "来", "校", "母", "毎", "気", "父", "生", "男", "白", "聞", "行", "見", "話", "語", "読", "車", "長", "間", "雨", "電", "食", "高"]
    };

    return kanjiDatabaseTwo;
}





function countRadicalsAndKanji(phoneticRadicalDatabase) {
    console.log('Starting countRadicalsAndKanji...');

    // Validate input
    if (!phoneticRadicalDatabase || typeof phoneticRadicalDatabase !== 'object') {
        console.error('Error: phoneticRadicalDatabase is undefined or not an object');
        return null;
    }

    try {
        let totalRadicals = 0;
        let totalRegular = 0;
        let totalModified = 0;
        let totalException = 0;
        let totalDoubleReading = 0;
        const phoneticKanjiSet = new Set();

        // Iterate over radicals
        const radicals = Object.keys(phoneticRadicalDatabase);
        totalRadicals = radicals.length;
        console.log(`Total Radicals: ${totalRadicals}`);

        radicals.forEach(radical => {
            const radicalData = phoneticRadicalDatabase[radical];
            if (!radicalData || typeof radicalData !== 'object') {
                console.warn(`Warning: Invalid data for radical ${radical}`);
                return;
            }

            const derivedKanji = radicalData.derivedKanji;
            if (!derivedKanji || typeof derivedKanji !== 'object') {
                console.warn(`Warning: derivedKanji missing for radical ${radical}`);
                return;
            }

            // Process each category
            ['regular', 'modified', 'exception', 'doublereading'].forEach(type => {
                const items = derivedKanji[type];
                if (Array.isArray(items)) {
                    // Add to counts
                    if (type === 'regular') totalRegular += items.length;
                    if (type === 'modified') totalModified += items.length;
                    if (type === 'exception') totalException += items.length;
                    if (type === 'doublereading') totalDoubleReading += items.length;

                    // Add kanji to set
                    items.forEach(item => {
                        if (item && typeof item === 'object' && item.kanji) {
                            phoneticKanjiSet.add(item.kanji);
                        } else {
                            console.warn(`Warning: Invalid item in ${type} for radical ${radical}:`, item);
                        }
                    });
                } else {
                    console.warn(`Warning: ${type} is not an array for radical ${radical}`);
                }
            });
        });

        const result = {
            totalRadicals,
            totalRegular,
            totalModified,
            totalException,
            totalDoubleReading,
            totalUniqueKanji: phoneticKanjiSet.size
        };
        console.log('Result:', result);
        return result;
    } catch (error) {
        console.error('Error in countRadicalsAndKanji:', error);
        return null;
    }
}

// Execute and log result
try {
    const counts = countRadicalsAndKanji(phoneticRadicalDatabase);
    if (counts) {
        console.log('Counts:', counts);
    } else {
        console.error('No counts returned from countRadicalsAndKanji');
    }
} catch (error) {
    console.error('Error executing countRadicalsAndKanji:', error);
}

async function updateVocabDisplay(input) {
    console.log('updateVocabDisplay called with input:', input);
    console.log('isVocabularyFetched:', isVocabularyFetched);

    const vocabBox = document.getElementById('vocab-box');
    if (!vocabBox) {
        console.error('Vocab box element not found in the DOM');
        return;
    }

    // 1. Validate input early to avoid unnecessary processing
    if (!input || input.trim() === "") {
        console.log("No input provided, skipping vocab display update.");
        window.rankedVocabulary = [];
        showVocabularyIdlePlaceholder();
        return;
    }

    // 2. Check if vocabulary data actually loaded
    if (!isVocabularyFetched) {
        console.log('Vocabulary fetch is not ready yet, skipping vocab render.');
        window.rankedVocabulary = [];
        showVocabularyLoadingPlaceholder(input, 'Waiting for matching vocabulary...');
        return;
    }

    if (!Array.isArray(window.vocabulary) || window.vocabulary.length === 0) {
        window.rankedVocabulary = [];
        if (isVocabularyFetched) {
            showVocabularyNoResultsPlaceholder(input);
            console.warn('Vocabulary array is empty after fetch attempt, cannot render.');
        } else {
            showVocabularyLoadingPlaceholder(input, 'Waiting for matching vocabulary...');
            console.warn('Vocabulary array is empty, fetch may not be complete.');
        }
        return;
    }

    // 4. Clear vocabBox only when rendering new content
    vocabBox.innerHTML = '';

    console.log("Processing input for vocab:", input);
    const isJapanese = isJapaneseSearchTerm(input);
    const inputLower = input.toLowerCase();
    console.log("Input type detected as:", isJapanese ? "Japanese" : "English");

    // 5. Filter Vocabulary Based on Input
    let filteredVocab = [];
    if (isJapanese) {
        filteredVocab = window.vocabulary.filter(entry => {
            if (!entry || !Array.isArray(entry.kanji) || !Array.isArray(entry.reading)) return false;
            const kanjiMatch = entry.kanji.some(k => getEntryText(k).includes(input));
            const readingMatch = entry.reading.some(r => getEntryText(r).includes(input));
            return kanjiMatch || readingMatch;
        });
    } else {
        filteredVocab = window.vocabulary.filter(entry => {
            if (!entry || !Array.isArray(entry.sense)) return false;
            return entry.sense.some(s => {
                if (!s || !s.text) return false;
                return s.text.toLowerCase().includes(inputLower);
            });
        });
    }
    console.log("Initial filtered count:", filteredVocab.length);
    if (filteredVocab.length === 0) {
        window.rankedVocabulary = [];
        showVocabularyNoResultsPlaceholder(input);
        return;
    }

    // 6. Rank and Sort Filtered Vocabulary
    const jlptScoreMap = { "n5": 0, "n4": 0.1, "n3": 0.2, "n2": 0.3, "n1": 0.4, "": 10 }; // Higher score for no JLPT
    function calculateRank(entry, searchInput, isJapaneseInput) {
        let score = 99;
        if (!entry) return score;
        const hasCommonKanji = entry.kanji?.some(k => k && k.common);
        const hasCommonReading = entry.reading?.some(r => r && r.common);
        let commonalityPenalty = 0;
        // Apply commonality penalty only if no JLPT tag
        const hasJLPT = !!entry.jlpt;
        if (!hasJLPT) {
            if (entry.kanji?.length > 0 && !hasCommonKanji) {
                commonalityPenalty += 0.5;
            }
            if (!hasCommonReading && (!hasCommonKanji || !entry.kanji || entry.kanji.length === 0)) {
                commonalityPenalty += 0.5;
            }
        }
        const jlptKey = entry.jlpt ? entry.jlpt.toLowerCase().replace('jlpt ', '').trim() : "";
        const levelScore = jlptScoreMap[jlptKey] ?? 10;
        if (isJapaneseInput) {
            let matchTypeScore = 99;
            let commonBonus = 0;
            const exactKanjiMatch = entry.kanji?.find(k => getEntryText(k) === searchInput);
            if (exactKanjiMatch) {
                matchTypeScore = 1;
                if (exactKanjiMatch.common) commonBonus = -0.5;
            }
            const exactReadingMatch = entry.reading?.find(r => getEntryText(r) === searchInput);
            if (exactReadingMatch && matchTypeScore > 2) {
                matchTypeScore = 2;
                if (exactReadingMatch.common && commonBonus === 0) commonBonus = -0.5;
            }
            if (matchTypeScore > 4 && entry.kanji?.some(k => getEntryText(k).includes(searchInput))) {
                matchTypeScore = 5;
            }
            if (matchTypeScore > 5 && entry.reading?.some(r => getEntryText(r).includes(searchInput))) {
                matchTypeScore = 6;
            }
            score = matchTypeScore + commonBonus + levelScore + commonalityPenalty;
        } else {
            let definitionScore = 99;
            const searchVariations = getSearchVariations(searchInput);
            entry.sense?.forEach((s, index) => {
                if (!s || !s.text) return;
                let currentSenseRank = 99;
                const meaningRank = getEnglishMeaningMatchRank(s.text, searchVariations);
                if (meaningRank !== null) {
                    currentSenseRank = meaningRank + 1;
                } else if (s.text.toLowerCase().includes(searchInput.toLowerCase())) {
                    currentSenseRank = 5;
                }
                const senseIndexPenalty = index * 0.1;
                const scoreForThisSense = currentSenseRank + senseIndexPenalty;
                definitionScore = Math.min(definitionScore, scoreForThisSense);
            });
            let loanwordPenalty = 0;
            const hasOnlyKatakanaReadings = entry.reading?.length > 0 && entry.reading.every(r => /^[ァ-ン・ー]+$/.test(getEntryText(r)));
            const hasOnlyKatakanaKanjiOrNoKanji = !entry.kanji || entry.kanji.length === 0 || entry.kanji.every(k => /^[ァ-ン・ー]+$/.test(getEntryText(k)));
            if (hasOnlyKatakanaReadings && hasOnlyKatakanaKanjiOrNoKanji) {
                loanwordPenalty = 0.2;
            }
            score = definitionScore + commonalityPenalty + levelScore + loanwordPenalty;
        }
        return Math.min(score, 100);
    }

    const rankedVocabWithScore = filteredVocab.map(entry => ({
        ...entry,
        rankScore: calculateRank(entry, input, isJapanese),
        // N14: an entry whose kanji or reading is EXACTLY the search term.
        isExactMatch: isJapanese && (
            (entry.kanji?.some(k => getEntryText(k) === input)) ||
            (entry.reading?.some(r => getEntryText(r) === input))
        )
    }));
    const rankedVocab = rankedVocabWithScore.filter(entry => entry.rankScore < 90);
    rankedVocab.sort((a, b) => {
        // N14: exact-term matches come first, even with no JLPT level / uncommon
        // (e.g. 律 before 法律).
        if (a.isExactMatch && !b.isExactMatch) return -1;
        if (!a.isExactMatch && b.isExactMatch) return 1;
        const aHasJLPT = !!a.jlpt;
        const bHasJLPT = !!b.jlpt;
        // Prioritize JLPT-tagged words
        if (aHasJLPT && !bHasJLPT) return -1;
        if (!aHasJLPT && bHasJLPT) return 1;
        // If both have JLPT or neither have JLPT, sort by rankScore
        if (a.rankScore === b.rankScore) {
            const aIsCommon = a.kanji?.some(k => k.common) || a.reading?.some(r => r.common);
            const bIsCommon = b.kanji?.some(k => k.common) || b.reading?.some(r => r.common);
            if (aIsCommon && !bIsCommon) return -1;
            if (!aIsCommon && bIsCommon) return 1;
            return (a.id || 0) - (b.id || 0);
        }
        return a.rankScore - b.rankScore;
    });

    window.rankedVocabulary = rankedVocab;

    console.log("Ranked Vocab Sample (Top 5 AFTER SORT):", rankedVocab.slice(0, 5).map(e => ({
        id: e.id,
        score: e.rankScore.toFixed(2),
        kanji: e.kanji?.map(getEntryText)[0],
        reading: e.reading?.map(getEntryText)[0],
        sense: e.sense?.[0]?.text
    })));

    // 7. Render the Sorted Vocabulary
    let wordsToShow = 5;
   function renderWords(limit) {
        vocabBox.innerHTML = '';
        const entriesToRender = rankedVocab.slice(0, limit);
        console.log(`Rendering ${entriesToRender.length} words (limit: ${limit})`);

        if (entriesToRender.length === 0) {
            if (rankedVocab.length > 0) {
                console.warn("Attempted to render 0 words, but rankedVocab has entries. Check slicing/limit logic.");
                showVocabularyUnavailablePlaceholder('Something went wrong while rendering the matching vocabulary.');
            } else {
                showVocabularyNoResultsPlaceholder(input);
            }
            return;
        }

        entriesToRender.forEach((entry) => {
            const box = document.createElement('div');
            box.classList.add('vocab-entry');
            const cleanedJlptKey = (entry.jlpt || '').toString().toLowerCase().replace('jlpt ', '').trim();
            if (['n1', 'n2', 'n3', 'n4', 'n5'].includes(cleanedJlptKey)) {
                box.classList.add(`vocab-entry-jlpt-${cleanedJlptKey}`);
            }

            // Set data-term attribute to the primary kanji or reading
            const primaryTerm = getEntryText(entry.kanji?.[0]) || getEntryText(entry.reading?.[0]) || '';
            box.setAttribute('data-term', primaryTerm); // Add data-term attribute

            // Word and reading section
            const word = document.createElement('div');
            word.classList.add('word');
            let kanjiHtml = '';

            if (entry.kanji && entry.kanji.length > 0) {
                // Show the searched kanji first within the entry (match Android),
                // even when it is an uncommon written form. Only reorder when the
                // first form does not already contain the searched term, so normal
                // word searches are unaffected.
                let kanjiFormsForDisplay = entry.kanji;
                if (isJapanese && input) {
                    const containsInput = (k) => (getEntryText(k) || '').includes(input);
                    if (!containsInput(entry.kanji[0]) && entry.kanji.some(containsInput)) {
                        kanjiFormsForDisplay = [
                            ...entry.kanji.filter(containsInput),
                            ...entry.kanji.filter((k) => !containsInput(k))
                        ];
                    }
                }
                kanjiHtml = kanjiFormsForDisplay.map(k => {
                    const text = getEntryText(k);
                    if (!text) return '';
                    const span = document.createElement('span');
                    span.textContent = text;
                    span.style.color = k.common ? '#eef7fa' : '#7c8a92';
                    span.style.marginRight = '0.2em';
                    return span.outerHTML;
                }).join('');
            }

            let kanaHtml = '';
            if (entry.reading && entry.reading.length > 0) {
                kanaHtml = entry.reading.map(r => {
                    const text = getEntryText(r);
                    if (!text) return '';
                    const color = r.common ? '#eef7fa' : '#7c8a92';
                    const appliesTo = (r.appliesToKanji && r.appliesToKanji[0] !== '*' && entry.kanji?.length > 1)
                        ? `<i style="font-size:0.8em; opacity: 0.6;">(${r.appliesToKanji.join(',')})</i>`
                        : '';
                    return `<span style="color: ${color};">${text}</span>${appliesTo}`;
                }).join('、');
            }

            if (kanjiHtml.trim()) {
                word.innerHTML = `${kanjiHtml.trim()}（${kanaHtml.trim()}）`;
            } else {
                word.innerHTML = kanaHtml.trim();
            }
            box.appendChild(word);

            // Sense/definition section
            entry.sense?.forEach((s) => {
                if (!s || !s.text) return;
                const senseContainer = document.createElement('div');
                senseContainer.classList.add('sense-container');

                const grammar = document.createElement('div');
                grammar.classList.add('grammar');
                let posText = Array.isArray(s.partOfSpeech) ? s.partOfSpeech.join(', ') : (s.partOfSpeech || '');
                let extraInfoText = Array.isArray(s.extraInfo) ? s.extraInfo.join('; ') : (s.extraInfo || '');
                extraInfoText = extraInfoText.replace(/^; |^, |; $|, $/g, '').trim();

                let grammarHtml = posText;
                if (posText && extraInfoText) {
                    grammarHtml += '; ';
                }
                if (extraInfoText) {
                    grammarHtml += `<style="color: #00b4d8;">${extraInfoText}</i>`;
                }
                grammar.innerHTML = grammarHtml;

                if (grammar.innerHTML.trim()) {
                    senseContainer.appendChild(grammar);
                }

                const english = document.createElement('div');
                english.classList.add('english-meaning');

                function boldInputWord(text, inputWord, isJpInput) {
                    if (!text || !inputWord || isJpInput) return text;
                    try {
                        const escapedInput = inputWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                        const regex = new RegExp(`\\b(${escapedInput})\\b`, 'gi');
                        return text.replace(regex, '<b style="color: #00b4d8;">$1</b>');
                    } catch (e) {
                        console.error("Regex error in boldInputWord:", e);
                        return text;
                    }
                }

                english.innerHTML = boldInputWord(s.text, input, isJapanese);
                senseContainer.appendChild(english);
                box.appendChild(senseContainer);
            });

            // JLPT bubble
            if (entry.jlpt) {
                if (cleanedJlptKey) {
                    const jlptBubble = document.createElement('div');
                    jlptBubble.classList.add('jlpt-vocab-bubble', cleanedJlptKey);
                    jlptBubble.innerHTML = entry.jlpt.toUpperCase();
                    box.appendChild(jlptBubble);
                }
            }

            // Sentence expansion functionality
            box.addEventListener('click', async function(e) {
                // Prevent toggling when clicking "Display More Sentences"
                if (e.target.classList.contains('show-more-sentences')) return;

                showDictionaryToast('If the kanji or kana is black, they are common. If gray, uncommon.');

                console.log('Box clicked, expanding:', this);
                this.classList.toggle('expanded');

                if (this.classList.contains('expanded')) {
                    if (!this.querySelector('.sentences-container')) {
                        const loadingDiv = document.createElement('div');
                        loadingDiv.classList.add('sentences-loading');
                        loadingDiv.textContent = 'Loading example sentences...';

                        const sentencesContainer = document.createElement('div');
                        sentencesContainer.classList.add('sentences-container');
                        sentencesContainer.appendChild(loadingDiv);
                        this.appendChild(sentencesContainer);

                        try {
                            // Get the search term from the box's data-term attribute
                            let searchTerm = this.getAttribute('data-term') || '';

                            // Fallback to input only if no term is found
                            if (!searchTerm && input && typeof input === 'string') {
                                searchTerm = input.trim();
                            }

                            console.log('Fetching sentences for searchTerm:', searchTerm);
                            console.log('searchTerm (raw):', JSON.stringify(searchTerm));

                            if (!searchTerm) {
                                sentencesContainer.innerHTML = '<div class="no-sentences">No example sentences found.</div>';
                                return;
                            }

                            console.log('Supabase URL:', supabaseClient.supabaseUrl);

                            // Check table contents
                            console.log('Checking sentences table contents');
                            const { data: allSentences, error: tableError } = await supabaseClient
                                .from('sentences')
                                .select('*')
                                .limit(10);
                            console.log('First 10 sentences:', allSentences, 'Error:', tableError);
                            if (tableError || !allSentences?.length) {
                                console.warn('Sentences table is empty or inaccessible');
                                sentencesContainer.innerHTML = '<div class="sentences-error">Sentences table is empty or inaccessible.</div>';
                                return;
                            }

                            // Main query
                            let sentences = [];
                            let error = null;
                            const { data: orData, error: orError } = await supabaseClient
                                .from('sentences')
                                .select('*')
                                .or(`japanese.ilike.%${searchTerm}%,english.ilike.%${searchTerm}%`);
                            console.log('Or query result:', orData, 'Error:', orError);

                            if (orError) {
                                console.error('Or query error:', orError);
                                error = orError;
                            } else if (orData && orData.length > 0) {
                                sentences = orData;
                            } else {
                                console.log('Falling back to individual ilike queries');
                                const { data: japaneseMatches, error: japaneseError } = await supabaseClient
                                    .from('sentences')
                                    .select('*')
                                    .ilike('japanese', `%${searchTerm}%`);
                                console.log('Japanese matches:', japaneseMatches, 'Error:', japaneseError);

                                const { data: englishMatches, error: englishError } = await supabaseClient
                                    .from('sentences')
                                    .select('*')
                                    .ilike('english', `%${searchTerm}%`);
                                console.log('English matches:', englishMatches, 'Error:', englishError);

                                if (japaneseError || englishError) {
                                    error = japaneseError || englishError;
                                } else {
                                    sentences = [...(japaneseMatches || []), ...(englishMatches || [])];
                                    sentences = Array.from(new Map(sentences.map(s => [s.sentence_id, s])).values());
                                }
                            }

                            console.log('Final sentences:', sentences, 'Error:', error);
                            if (error) throw error;

                            sentencesContainer.innerHTML = '';
                            console.log('Number of sentences:', sentences?.length);

                            // Store all sentences in the box for later use
                            box.sentences = sentences;
                            box.sentencesDisplayed = 0;

                            // Function to render sentences
                            function renderSentences(startIndex, count) {
                                const endIndex = Math.min(startIndex + count, sentences.length);
                                for (let i = startIndex; i < endIndex; i++) {
                                    const sentence = sentences[i];
                                    const sentenceItem = document.createElement('div');
                                    sentenceItem.classList.add('sentence-item');

                                    const japaneseDiv = document.createElement('div');
                                    japaneseDiv.classList.add('sentence-japanese');
                                    let japaneseText = sentence.japanese || '';
                                    if (japaneseText && searchTerm) {
                                        japaneseText = japaneseText.replace(
                                            new RegExp(searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
                                            `<span class="highlight">${searchTerm}</span>`
                                        );
                                    }
                                    japaneseDiv.innerHTML = japaneseText;

                                    const englishDiv = document.createElement('div');
                                    englishDiv.classList.add('sentence-english');
                                    let englishText = sentence.english || '';
                                    if (englishText && searchTerm) {
                                        const regex = new RegExp(searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
                                        englishText = englishText.replace(
                                            regex,
                                            `<span class="highlight">$&</span>`
                                        );
                                    }
                                    englishDiv.innerHTML = englishText;

                                    sentenceItem.appendChild(japaneseDiv);
                                    sentenceItem.appendChild(englishDiv);
                                    sentencesContainer.appendChild(sentenceItem);
                                }
                                box.sentencesDisplayed = endIndex;

                                // Add "Display More Sentences" link if there are more sentences
                                const existingMoreLink = sentencesContainer.querySelector('.show-more-sentences');
                                if (existingMoreLink) existingMoreLink.remove();

                                if (box.sentencesDisplayed < sentences.length) {
                                    const showMoreSentences = document.createElement('div');
                                    showMoreSentences.classList.add('show-more-sentences');
                                    showMoreSentences.innerHTML = `Display More Sentences (${sentences.length - box.sentencesDisplayed} remaining)`;
                                    showMoreSentences.addEventListener('click', (e) => {
                                        e.stopPropagation(); // Prevent box click event
                                        renderSentences(box.sentencesDisplayed, 5);
                                    });
                                    sentencesContainer.appendChild(showMoreSentences);
                                }
                            }

                            if (sentences && sentences.length > 0) {
                                // Render first 5 sentences (or all if fewer than 5)
                                renderSentences(0, 5);
                            } else {
                                sentencesContainer.innerHTML = '<div class="no-sentences">No example sentences found.</div>';
                            }
                        } catch (error) {
                            console.error('Error fetching sentences:', error);
                            sentencesContainer.innerHTML = '<div class="sentences-error">Error loading sentences.</div>';
                        }
                    }
                }
            });

            vocabBox.appendChild(box);
        });

        // Show more button
        if (rankedVocab.length > limit) {
            const existingButton = vocabBox.querySelector('.show-more');
            if (existingButton) existingButton.remove();

            const showMore = document.createElement('div');
            showMore.classList.add('show-more');
            showMore.innerHTML = `Show more (${rankedVocab.length - limit} remaining)`;
            showMore.addEventListener('click', () => {
                wordsToShow += 5;
                renderWords(wordsToShow);
            }, { once: true });
            vocabBox.appendChild(showMore);
        }
    }

    // 8. Initial Render Call
    renderWords(wordsToShow);
}


// Call this function when the user looks up a kanji
// Initial display
bindDictionaryHelpToasts();

if (!currentInput) {
    updateVocabDisplay('');
}
syncResultContainerVisibility();

setTimeout(showDownloadBanner, 1500);

})
