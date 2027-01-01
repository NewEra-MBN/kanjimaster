export const JLPT_LEVELS = ['N5', 'N4', 'N3', 'N2'];

export const KANJI_DATA = [
  // ================= N5 (30 Kanji = 6 Sets = 2 Blocks) =================
  {
    id: 'n5-1', level: 'N5', kanji: '一', meaning: 'one', onyomi: 'イチ', kunyomi: 'ひと-つ',
    parts: ['一'], story: 'A single horizontal stroke representing the number one.',
    lookAlikes: ['二', '三', '十'],
    words: [
      { word: '一つ', reading: 'ひとつ', meaning: 'one (thing)', sentence: 'りんごを 一つ ください。' },
      { word: '一日', reading: 'いちにち', meaning: 'one day', sentence: '一日 やすみます。' }
    ]
  },
  {
    id: 'n5-2', level: 'N5', kanji: '二', meaning: 'two', onyomi: 'ニ', kunyomi: 'ふた-つ',
    parts: ['二'], story: 'Two horizontal strokes stacked together.',
    lookAlikes: ['一', '三', '工'],
    words: [
      { word: '二つ', reading: 'ふたつ', meaning: 'two (things)', sentence: 'みかんを 二つ たべました。' },
      { word: '二月', reading: 'にがつ', meaning: 'February', sentence: '二月は さむいです。' }
    ]
  },
  {
    id: 'n5-3', level: 'N5', kanji: '三', meaning: 'three', onyomi: 'サン', kunyomi: 'みっ-つ',
    parts: ['三'], story: 'Three horizontal lines representing three.',
    lookAlikes: ['二', '王', '川'],
    words: [
      { word: '三つ', reading: 'みっつ', meaning: 'three (things)', sentence: 'いすが 三つ あります。' },
      { word: '三月', reading: 'さんがつ', meaning: 'March', sentence: '三月に とうきょうへ いきます。' }
    ]
  },
  {
    id: 'n5-4', level: 'N5', kanji: '日', meaning: 'day / sun', onyomi: 'ニチ', kunyomi: 'ひ / か',
    parts: ['日'], story: 'A window framing the bright sun.',
    lookAlikes: ['月', '目', '白'],
    words: [
      { word: '日本', reading: 'にほん', meaning: 'Japan', sentence: '日本へ いきたいです。' },
      { word: '毎日', reading: 'まいにち', meaning: 'every day', sentence: '毎日 かんじを べんきょうします。' }
    ]
  },
  {
    id: 'n5-5', level: 'N5', kanji: '月', meaning: 'month / moon', onyomi: 'ゲツ / ガツ', kunyomi: 'つき',
    parts: ['月'], story: 'A crescent moon with two soft clouds across it.',
    lookAlikes: ['日', '目', '円'],
    words: [
      { word: '月曜日', reading: 'げつようび', meaning: 'Monday', sentence: '月曜日に しごとが あります。' },
      { word: '今月', reading: 'こんげつ', meaning: 'this month', sentence: '今月は いそがしいです。' }
    ]
  },
  // Set 2
  {
    id: 'n5-6', level: 'N5', kanji: '火', meaning: 'fire', onyomi: 'カ', kunyomi: 'ひ',
    parts: ['火'], story: 'A campfire with sparks flying off both sides.',
    lookAlikes: ['水', '木', '人'],
    words: [
      { word: '火曜日', reading: 'かようび', meaning: 'Tuesday', sentence: '火曜日に テストが あります。' },
      { word: '火事', reading: 'かじ', meaning: 'fire (disaster)', sentence: 'きのう 火事が ありました。' }
    ]
  },
  {
    id: 'n5-7', level: 'N5', kanji: '水', meaning: 'water', onyomi: 'スイ', kunyomi: 'みず',
    parts: ['水'], story: 'A flowing river with splashes on the left and right.',
    lookAlikes: ['火', '木', '氷'],
    words: [
      { word: '水', reading: 'みず', meaning: 'water', sentence: 'つめたい 水を のみます。' },
      { word: '水曜日', reading: 'すいようび', meaning: 'Wednesday', sentence: '水曜日は やすみです。' }
    ]
  },
  {
    id: 'n5-8', level: 'N5', kanji: '木', meaning: 'tree / wood', onyomi: 'モク', kunyomi: 'き',
    parts: ['木'], story: 'A tree trunk with branches and roots.',
    lookAlikes: ['本', '休', '林'],
    words: [
      { word: '木', reading: 'き', meaning: 'tree', sentence: 'おおきい 木が あります。' },
      { word: '木曜日', reading: 'もくようび', meaning: 'Thursday', sentence: '木曜日に ともだちと あいます。' }
    ]
  },
  {
    id: 'n5-9', level: 'N5', kanji: '金', meaning: 'gold / money', onyomi: 'キン', kunyomi: 'かね',
    parts: ['金'], story: 'Nuggets of gold buried under a mountain roof.',
    lookAlikes: ['全', '今', '会'],
    words: [
      { word: 'お金', reading: 'おかね', meaning: 'money', sentence: 'お金が ありません。' },
      { word: '金曜日', reading: 'きんようび', meaning: 'Friday', sentence: '金曜日の よるは たのしいです。' }
    ]
  },
  {
    id: 'n5-10', level: 'N5', kanji: '土', meaning: 'earth / soil', onyomi: 'ド', kunyomi: 'つち',
    parts: ['土'], story: 'A small sprout growing out of the ground.',
    lookAlikes: ['士', '上', '下'],
    words: [
      { word: '土曜日', reading: 'どようび', meaning: 'Saturday', sentence: '土曜日に かいものを します。' },
      { word: '土地', reading: 'とち', meaning: 'land', sentence: 'ひろい 土地です。' }
    ]
  },
  // Set 3
  {
    id: 'n5-11', level: 'N5', kanji: '人', meaning: 'person', onyomi: 'ジン / ニン', kunyomi: 'ひと',
    parts: ['人'], story: 'A person walking on two legs.',
    lookAlikes: ['入', '八', '大'],
    words: [
      { word: '人', reading: 'ひと', meaning: 'person', sentence: 'あの 人は だれですか。' },
      { word: '日本人', reading: 'にほんじん', meaning: 'Japanese person', sentence: 'ともだちは 日本人です。' }
    ]
  },
  {
    id: 'n5-12', level: 'N5', kanji: '口', meaning: 'mouth', onyomi: 'コウ', kunyomi: 'くち',
    parts: ['口'], story: 'A wide-open mouth.',
    lookAlikes: ['日', '目', '田'],
    words: [
      { word: '入口', reading: 'いりぐち', meaning: 'entrance', sentence: '入口は あちらです。' },
      { word: '出口', reading: 'でぐち', meaning: 'exit', sentence: '出口で まってください。' }
    ]
  },
  {
    id: 'n5-13', level: 'N5', kanji: '目', meaning: 'eye', onyomi: 'モク', kunyomi: 'め',
    parts: ['目'], story: 'An eye turned sideways with two pupils/lids.',
    lookAlikes: ['日', '自', '見'],
    words: [
      { word: '目', reading: 'め', meaning: 'eye', sentence: '目が つかれました。' },
      { word: '目的', reading: 'もくてき', meaning: 'purpose', sentence: 'りょこうの 目的は なんですか。' }
    ]
  },
  {
    id: 'n5-14', level: 'N5', kanji: '耳', meaning: 'ear', onyomi: 'ジ', kunyomi: 'みみ',
    parts: ['耳'], story: 'The shape of an ear listening closely.',
    lookAlikes: ['目', '取', '聞'],
    words: [
      { word: '耳', reading: 'みみ', meaning: 'ear', sentence: '耳が いたいです。' }
    ]
  },
  {
    id: 'n5-15', level: 'N5', kanji: '手', meaning: 'hand', onyomi: 'シュ', kunyomi: 'て',
    parts: ['手'], story: 'A hand with fingers spread out.',
    lookAlikes: ['毛', '牛', '生'],
    words: [
      { word: '手', reading: 'て', meaning: 'hand', sentence: '手を あらいます。' },
      { word: '上手', reading: 'じょうず', meaning: 'skillful', sentence: 'にほんごが 上手ですね。' }
    ]
  },
  // Set 4
  {
    id: 'n5-16', level: 'N5', kanji: '大', meaning: 'big', onyomi: 'ダイ / タイ', kunyomi: 'おお-きい',
    parts: ['大'], story: 'A person stretching both arms wide to show something big.',
    lookAlikes: ['太', '犬', '天'],
    words: [
      { word: '大きい', reading: 'おおきい', meaning: 'big', sentence: '大きい いぬが います。' },
      { word: '大学', reading: 'だいがく', meaning: 'university', sentence: '大学で べんきょうします。' }
    ]
  },
  {
    id: 'n5-17', level: 'N5', kanji: '小', meaning: 'small', onyomi: 'ショウ', kunyomi: 'ちい-さい',
    parts: ['小'], story: 'A tiny object split into three small pieces.',
    lookAlikes: ['少', '水', '心'],
    words: [
      { word: '小さい', reading: 'ちいさい', meaning: 'small', sentence: '小さい ねこが すきです。' },
      { word: '小学校', reading: 'しょうがっこう', meaning: 'elementary school', sentence: '小学校へ あるいて いきます。' }
    ]
  },
  {
    id: 'n5-18', level: 'N5', kanji: '上', meaning: 'up / above', onyomi: 'ジョウ', kunyomi: 'うえ / あ-がる',
    parts: ['上'], story: 'A line pointing upward from the ground.',
    lookAlikes: ['下', '土', '止'],
    words: [
      { word: '上', reading: 'うえ', meaning: 'up / on top', sentence: 'つくえの 上に ほんが あります。' },
      { word: '上手', reading: 'じょうず', meaning: 'good at', sentence: 'りょうりが 上手です。' }
    ]
  },
  {
    id: 'n5-19', level: 'N5', kanji: '下', meaning: 'down / below', onyomi: 'カ / ゲ', kunyomi: 'した / さ-がる',
    parts: ['下'], story: 'A line hanging downward from a ceiling.',
    lookAlikes: ['上', '不', '木'],
    words: [
      { word: '下', reading: 'した', meaning: 'under / below', sentence: 'いすの 下に ねこが います。' },
      { word: '地下鉄', reading: 'ちかてつ', meaning: 'subway', sentence: '地下鉄で いきます。' }
    ]
  },
  {
    id: 'n5-20', level: 'N5', kanji: '中', meaning: 'inside / middle', onyomi: 'チュウ', kunyomi: 'なか',
    parts: ['中'], story: 'A line piercing right through the middle of a box.',
    lookAlikes: ['口', '申', '半'],
    words: [
      { word: '中', reading: 'なか', meaning: 'inside', sentence: 'かばんの 中に あります。' },
      { word: '中国', reading: 'ちゅうごく', meaning: 'China', sentence: '中国へ いったことが あります。' }
    ]
  },
  // Set 5
  {
    id: 'n5-21', level: 'N5', kanji: '山', meaning: 'mountain', onyomi: 'サン', kunyomi: 'やま',
    parts: ['山'], story: 'Three mountain peaks rising up.',
    lookAlikes: ['川', '出', '仙'],
    words: [
      { word: '山', reading: 'やま', meaning: 'mountain', sentence: 'あした 山に のぼります。' },
      { word: '富士山', reading: 'ふじさん', meaning: 'Mt. Fuji', sentence: '富士山は きれいです。' }
    ]
  },
  {
    id: 'n5-22', level: 'N5', kanji: '川', meaning: 'river', onyomi: 'セン', kunyomi: 'かわ',
    parts: ['川'], story: 'Three streams of water flowing down a river.',
    lookAlikes: ['山', '州', '三'],
    words: [
      { word: '川', reading: 'かわ', meaning: 'river', sentence: 'きれいな 川が ながれています。' }
    ]
  },
  {
    id: 'n5-23', level: 'N5', kanji: '本', meaning: 'book / origin', onyomi: 'ホン', kunyomi: 'もと',
    parts: ['木', '一'], story: 'A tree (木) with a mark at its root (一) = origin / book.',
    lookAlikes: ['木', '体', '休'],
    words: [
      { word: '本', reading: 'ほん', meaning: 'book', sentence: 'まいにち 本を よみます。' },
      { word: '日本', reading: 'にほん', meaning: 'Japan', sentence: '日本の たべものが すきです。' }
    ]
  },
  {
    id: 'n5-24', level: 'N5', kanji: '学', meaning: 'study / learning', onyomi: 'ガク', kunyomi: 'まな-ぶ',
    parts: ['子'], story: 'A child (子) under a roof learning.',
    lookAlikes: ['字', '校', '生'],
    words: [
      { word: '学生', reading: 'がくせい', meaning: 'student', sentence: 'わたしは 学生です。' },
      { word: '学校', reading: 'がっこう', meaning: 'school', sentence: '学校へ いきます。' }
    ]
  },
  {
    id: 'n5-25', level: 'N5', kanji: '生', meaning: 'life / birth', onyomi: 'セイ / ショウ', kunyomi: 'い-きる / う-まれる',
    parts: ['生'], story: 'A plant sprouting fresh life from the soil.',
    lookAlikes: ['牛', '先', '年'],
    words: [
      { word: '先生', reading: 'せんせい', meaning: 'teacher', sentence: '先生に しつもんします。' },
      { word: '学生', reading: 'がくせい', meaning: 'student', sentence: 'あたらしい 学生です。' }
    ]
  },
  // Set 6
  {
    id: 'n5-26', level: 'N5', kanji: '行', meaning: 'go', onyomi: 'コウ / ギョウ', kunyomi: 'い-く',
    parts: ['行'], story: 'A crossroads where people go in different directions.',
    lookAlikes: ['待', '後', '得'],
    words: [
      { word: '行く', reading: 'いく', meaning: 'to go', sentence: 'えきへ 行く。' },
      { word: '銀行', reading: 'ぎんこう', meaning: 'bank', sentence: '銀行で おかねを おろします。' }
    ]
  },
  {
    id: 'n5-27', level: 'N5', kanji: '来', meaning: 'come', onyomi: 'ライ', kunyomi: 'く-る',
    parts: ['来'], story: 'A person walking toward you carrying grain.',
    lookAlikes: ['米', '木', '未'],
    words: [
      { word: '来る', reading: 'くる', meaning: 'to come', sentence: 'ともだちが 来る。' },
      { word: '来年', reading: 'らいねん', meaning: 'next year', sentence: '来年 にほんへ いきます。' }
    ]
  },
  {
    id: 'n5-28', level: 'N5', kanji: '見', meaning: 'see / look', onyomi: 'ケン', kunyomi: 'み-る',
    parts: ['目', '儿'], story: 'An eye (目) on legs walking around to see.',
    lookAlikes: ['目', '貝', '現'],
    words: [
      { word: '見る', reading: 'みる', meaning: 'to see / watch', sentence: 'えいがを 見る。' },
      { word: '見せる', reading: 'みせる', meaning: 'to show', sentence: 'しゃしんを 見せる。' }
    ]
  },
  {
    id: 'n5-29', level: 'N5', kanji: '食', meaning: 'eat / food', onyomi: 'ショク', kunyomi: 'た-べる',
    parts: ['食'], story: 'A roof over good food.',
    lookAlikes: ['飲', '飯', '館'],
    words: [
      { word: '食べる', reading: 'たべる', meaning: 'to eat', sentence: 'あさごはんを 食べる。' },
      { word: '食堂', reading: 'しょくどう', meaning: 'cafeteria', sentence: '食堂で ひるごはんを たべます。' }
    ]
  },
  {
    id: 'n5-30', level: 'N5', kanji: '飲', meaning: 'drink', onyomi: 'イン', kunyomi: 'の-む',
    parts: ['食', '欠'], story: 'Food (食) taken in with an open mouth (欠) = drink.',
    lookAlikes: ['食', '飯', '館'],
    words: [
      { word: '飲む', reading: 'のむ', meaning: 'to drink', sentence: 'みずを 飲む。' },
      { word: '飲み物', reading: 'のみもの', meaning: 'beverage', sentence: 'つめたい 飲み物。' }
    ]
  },

  // ================= N4 (15 Kanji = 3 Sets = 1 Block) =================
  {
    id: 'n4-1', level: 'N4', kanji: '会', meaning: 'meet / society', onyomi: 'カイ', kunyomi: 'あ-う',
    parts: ['人', '云'], story: 'People gathering under one roof to meet.',
    lookAlikes: ['合', '今', '金'],
    words: [
      { word: '会う', reading: 'あう', meaning: 'to meet', sentence: 'えきで ともだちに 会う。' },
      { word: '会社', reading: 'かいしゃ', meaning: 'company', sentence: '会社へ いきます。' }
    ]
  },
  {
    id: 'n4-2', level: 'N4', kanji: '社', meaning: 'company / shrine', onyomi: 'シャ', kunyomi: 'やしろ',
    parts: ['ネ', '土'], story: 'An altar on the earth (土) where a community gathers.',
    lookAlikes: ['神', '礼', '祖'],
    words: [
      { word: '会社', reading: 'かいしゃ', meaning: 'company', sentence: 'おおきい 会社です。' },
      { word: '社長', reading: 'しゃちょう', meaning: 'company president', sentence: '社長と はなします。' }
    ]
  },
  {
    id: 'n4-3', level: 'N4', kanji: '働', meaning: 'work', onyomi: 'ドウ', kunyomi: 'はたら-く',
    parts: ['イ', '動'], story: 'A person (イ) who moves (動) = work.',
    lookAlikes: ['動', '重', '種'],
    words: [
      { word: '働く', reading: 'はたらく', meaning: 'to work', sentence: 'とうきょうで 働く。' }
    ]
  },
  {
    id: 'n4-4', level: 'N4', kanji: '使', meaning: 'use', onyomi: 'シ', kunyomi: 'つか-う',
    parts: ['イ', '吏'], story: 'A person (イ) carrying out an official task.',
    lookAlikes: ['便', '借', '作'],
    words: [
      { word: '使う', reading: 'つかう', meaning: 'to use', sentence: 'パソコンを 使う。' }
    ]
  },
  {
    id: 'n4-5', level: 'N4', kanji: '作', meaning: 'make / create', onyomi: 'サク / サ', kunyomi: 'つく-る',
    parts: ['イ', '乍'], story: 'A person (イ) crafting something.',
    lookAlikes: ['昨', '借', '使'],
    words: [
      { word: '作る', reading: 'つくる', meaning: 'to make', sentence: 'ばんごはんを 作る。' },
      { word: '作文', reading: 'さくぶん', meaning: 'essay', sentence: 'にほんごで 作文を かきます。' }
    ]
  },
  // N4 Set 2
  {
    id: 'n4-6', level: 'N4', kanji: '思', meaning: 'think', onyomi: 'シ', kunyomi: 'おも-う',
    parts: ['田', '心'], story: 'A brain/field (田) connected to the heart (心) = think.',
    lookAlikes: ['息', '意', '急'],
    words: [
      { word: '思う', reading: 'おもう', meaning: 'to think', sentence: 'いい と 思う。' }
    ]
  },
  {
    id: 'n4-7', level: 'N4', kanji: '知', meaning: 'know', onyomi: 'チ', kunyomi: 'し-る',
    parts: ['矢', '口'], story: 'Words from the mouth (口) as fast as an arrow (矢).',
    lookAlikes: ['和', '短', '医'],
    words: [
      { word: '知る', reading: 'しる', meaning: 'to know', sentence: 'その ひとを 知る。' }
    ]
  },
  {
    id: 'n4-8', level: 'N4', kanji: '持', meaning: 'hold / have', onyomi: 'ジ', kunyomi: 'も-つ',
    parts: ['扌', '寺'], story: 'A hand (扌) at a temple (寺) holding an offering.',
    lookAlikes: ['待', '時', '特'],
    words: [
      { word: '持つ', reading: 'もつ', meaning: 'to hold / have', sentence: 'かばんを 持つ。' }
    ]
  },
  {
    id: 'n4-9', level: 'N4', kanji: '待', meaning: 'wait', onyomi: 'タイ', kunyomi: 'ま-つ',
    parts: ['彳', '寺'], story: 'Walking (彳) to the temple (寺) and waiting.',
    lookAlikes: ['持', '時', '特'],
    words: [
      { word: '待つ', reading: 'まつ', meaning: 'to wait', sentence: 'ここで 待つ。' }
    ]
  },
  {
    id: 'n4-10', level: 'N4', kanji: '帰', meaning: 'return home', onyomi: 'キ', kunyomi: 'かえ-る',
    parts: ['帰'], story: 'Sweeping up and heading back home.',
    lookAlikes: ['掃', '婦', '急'],
    words: [
      { word: '帰る', reading: 'かえる', meaning: 'to return home', sentence: 'うちへ 帰る。' }
    ]
  },
  // N4 Set 3
  {
    id: 'n4-11', level: 'N4', kanji: '急', meaning: 'hurry', onyomi: 'キュウ', kunyomi: 'いそ-ぐ',
    parts: ['心'], story: 'A heart (心) beating fast in a hurry.',
    lookAlikes: ['思', '息', '悪'],
    words: [
      { word: '急ぐ', reading: 'いそぐ', meaning: 'to hurry', sentence: 'えきへ 急ぐ。' }
    ]
  },
  {
    id: 'n4-12', level: 'N4', kanji: '始', meaning: 'begin', onyomi: 'シ', kunyomi: 'はじ-める',
    parts: ['女', '台'], story: 'A woman (女) standing on a platform (台) to begin.',
    lookAlikes: ['姉', '妹', '治'],
    words: [
      { word: '始める', reading: 'はじめる', meaning: 'to begin', sentence: 'しごとを 始める。' }
    ]
  },
  {
    id: 'n4-13', level: 'N4', kanji: '終', meaning: 'end / finish', onyomi: 'シュウ', kunyomi: 'お-わる',
    parts: ['糸', '冬'], story: 'Thread (糸) tied off in winter (冬) = end.',
    lookAlikes: ['冬', '寒', '図'],
    words: [
      { word: '終わる', reading: 'おわる', meaning: 'to finish', sentence: 'じゅぎょうが 終わる。' }
    ]
  },
  {
    id: 'n4-14', level: 'N4', kanji: '走', meaning: 'run', onyomi: 'ソウ', kunyomi: 'はし-る',
    parts: ['土', '足'], story: 'Feet kicking up dust (土) while running.',
    lookAlikes: ['起', '足', '徒'],
    words: [
      { word: '走る', reading: 'はしる', meaning: 'to run', sentence: 'こうえんを 走る。' }
    ]
  },
  {
    id: 'n4-15', level: 'N4', kanji: '起', meaning: 'wake up / rise', onyomi: 'キ', kunyomi: 'お-きる',
    parts: ['走', '己'], story: 'Self (己) getting up to run (走).',
    lookAlikes: ['走', '記', '己'],
    words: [
      { word: '起きる', reading: 'おきる', meaning: 'to wake up', sentence: 'あさ ろくじに 起きる。' }
    ]
  },

  // ================= N3 (15 Kanji = 3 Sets = 1 Block) =================
  {
    id: 'n3-1', level: 'N3', kanji: '決', meaning: 'decide', onyomi: 'ケツ', kunyomi: 'き-める',
    parts: ['氵', '夬'], story: 'Water (氵) breaking through a dam — a final decision.',
    lookAlikes: ['快', '消', '法'],
    words: [
      { word: '決める', reading: 'きめる', meaning: 'to decide', sentence: 'じぶんで 決める。' }
    ]
  },
  {
    id: 'n3-2', level: 'N3', kanji: '変', meaning: 'change / strange', onyomi: 'ヘン', kunyomi: 'か-わる',
    parts: ['亦', '攵'], story: 'Striking (攵) something so it changes.',
    lookAlikes: ['恋', '赤', '湾'],
    words: [
      { word: '変わる', reading: 'かわる', meaning: 'to change', sentence: 'てんきが 変わる。' },
      { word: '大変', reading: 'たいへん', meaning: 'tough / very', sentence: 'しごとが 大変です。' }
    ]
  },
  {
    id: 'n3-3', level: 'N3', kanji: '覚', meaning: 'remember / wake', onyomi: 'カク', kunyomi: 'おぼ-える',
    parts: ['見'], story: 'Seeing (見) clearly in your mind to remember.',
    lookAlikes: ['学', '見', '観'],
    words: [
      { word: '覚える', reading: 'おぼえる', meaning: 'to memorize', sentence: 'かんじを 覚える。' }
    ]
  },
  {
    id: 'n3-4', level: 'N3', kanji: '忘', meaning: 'forget', onyomi: 'ボウ', kunyomi: 'わす-れる',
    parts: ['亡', '心'], story: 'When something dies (亡) from the heart (心), you forget.',
    lookAlikes: ['忙', '望', '亡'],
    words: [
      { word: '忘れる', reading: 'わすれる', meaning: 'to forget', sentence: 'なまえを 忘れる。' }
    ]
  },
  {
    id: 'n3-5', level: 'N3', kanji: '信', meaning: 'believe / trust', onyomi: 'シン', kunyomi: '-',
    parts: ['イ', '言'], story: 'A person (イ) who stands by their words (言).',
    lookAlikes: ['言', '語', '話'],
    words: [
      { word: '信じる', reading: 'しんじる', meaning: 'to believe', sentence: 'ともだちを 信じる。' }
    ]
  },
  // N3 Set 2
  {
    id: 'n3-6', level: 'N3', kanji: '必', meaning: 'certain / necessary', onyomi: 'ヒツ', kunyomi: 'かなら-ず',
    parts: ['心'], story: 'A line cutting straight through the heart (心) — absolute necessity.',
    lookAlikes: ['心', '秘', '沁'],
    words: [
      { word: '必要', reading: 'ひつよう', meaning: 'necessary', sentence: 'じかんが 必要です。' }
    ]
  },
  {
    id: 'n3-7', level: 'N3', kanji: '要', meaning: 'need / main point', onyomi: 'ヨウ', kunyomi: 'い-る',
    parts: ['西', '女'], story: 'Essential core.',
    lookAlikes: ['西', '腰', '悪'],
    words: [
      { word: '要る', reading: 'いる', meaning: 'to need', sentence: 'おかねが 要る。' }
    ]
  },
  {
    id: 'n3-8', level: 'N3', kanji: '続', meaning: 'continue', onyomi: 'ゾク', kunyomi: 'つづ-く',
    parts: ['糸', '売'], story: 'A thread (糸) that keeps going without breaking.',
    lookAlikes: ['読', '売', '絵'],
    words: [
      { word: '続ける', reading: 'つづける', meaning: 'to continue', sentence: 'れんしゅうを 続ける。' }
    ]
  },
  {
    id: 'n3-9', level: 'N3', kanji: '伝', meaning: 'convey / pass on', onyomi: 'デン', kunyomi: 'つた-える',
    parts: ['イ', '云'], story: 'A person (イ) speaking (云) to pass a message.',
    lookAlikes: ['転', '会', '芸'],
    words: [
      { word: '伝える', reading: 'つたえる', meaning: 'to convey', sentence: 'きもちを 伝える。' }
    ]
  },
  {
    id: 'n3-10', level: 'N3', kanji: '願', meaning: 'wish / request', onyomi: 'ガン', kunyomi: 'ねが-う',
    parts: ['原', '頁'], story: 'Bowing one’s head (頁) with a sincere wish.',
    lookAlikes: ['顔', '頭', '題'],
    words: [
      { word: '願う', reading: 'ねがう', meaning: 'to wish', sentence: 'しあわせを 願う。' }
    ]
  },
  // N3 Set 3
  {
    id: 'n3-11', level: 'N3', kanji: '笑', meaning: 'laugh / smile', onyomi: 'ショウ', kunyomi: 'わら-う',
    parts: ['竹', '夭'], story: 'Bamboo swaying like someone laughing.',
    lookAlikes: ['答', '第', '等'],
    words: [
      { word: '笑う', reading: 'わらう', meaning: 'to laugh', sentence: 'みんなで 笑う。' }
    ]
  },
  {
    id: 'n3-12', level: 'N3', kanji: '泣', meaning: 'cry', onyomi: 'キュウ', kunyomi: 'な-く',
    parts: ['氵', '立'], story: 'Standing (立) with water/tears (氵) falling.',
    lookAlikes: ['立', '位', '音'],
    words: [
      { word: '泣く', reading: 'なく', meaning: 'to cry', sentence: 'あかちゃんが 泣く。' }
    ]
  },
  {
    id: 'n3-13', level: 'N3', kanji: '怒', meaning: 'angry', onyomi: 'ド', kunyomi: 'おこ-る',
    parts: ['奴', '心'], story: 'A heart (心) boiling over with anger.',
    lookAlikes: ['努', '心', '忘'],
    words: [
      { word: '怒る', reading: 'おこる', meaning: 'to get angry', sentence: 'せんせいが 怒る。' }
    ]
  },
  {
    id: 'n3-14', level: 'N3', kanji: '喜', meaning: 'rejoice / happy', onyomi: 'キ', kunyomi: 'よろこ-ぶ',
    parts: ['吉', '口'], story: 'A joyful mouth (口) celebrating good fortune (吉).',
    lookAlikes: ['善', '苦', '吉'],
    words: [
      { word: '喜ぶ', reading: 'よろこぶ', meaning: 'to be delighted', sentence: 'プレゼントを 喜ぶ。' }
    ]
  },
  {
    id: 'n3-15', level: 'N3', kanji: '驚', meaning: 'surprised', onyomi: 'キョウ', kunyomi: 'おどろ-く',
    parts: ['敬', '馬'], story: 'A startled horse (馬) jumping in surprise.',
    lookAlikes: ['馬', '駅', '験'],
    words: [
      { word: '驚く', reading: 'おどろく', meaning: 'to be surprised', sentence: 'ニュースに 驚く。' }
    ]
  },

  // ================= N2 (15 Kanji = 3 Sets = 1 Block) =================
  {
    id: 'n2-1', level: 'N2', kanji: '認', meaning: 'recognize / admit', onyomi: 'ニン', kunyomi: 'みと-める',
    parts: ['言', '忍'], story: 'Words (言) spoken with patience (忍) to recognize truth.',
    lookAlikes: ['記', '話', '語'],
    words: [
      { word: '認める', reading: 'みとめる', meaning: 'to recognize / admit', sentence: 'まちがいを 認める。' }
    ]
  },
  {
    id: 'n2-2', level: 'N2', kanji: '論', meaning: 'theory / argue', onyomi: 'ロン', kunyomi: '-',
    parts: ['言', '侖'], story: 'Orderly words (言) forming a logical theory.',
    lookAlikes: ['語', '談', '議'],
    words: [
      { word: '議論', reading: 'ぎろん', meaning: 'discussion / debate', sentence: 'みんなで 議論する。' }
    ]
  },
  {
    id: 'n2-3', level: 'N2', kanji: '議', meaning: 'deliberate / discuss', onyomi: 'ギ', kunyomi: '-',
    parts: ['言', '義'], story: 'Words (言) about righteousness (義) in a meeting.',
    lookAlikes: ['論', '義', '儀'],
    words: [
      { word: '会議', reading: 'かいぎ', meaning: 'meeting', sentence: 'あした 会議が あります。' }
    ]
  },
  {
    id: 'n2-4', level: 'N2', kanji: '増', meaning: 'increase', onyomi: 'ゾウ', kunyomi: 'ふ-える',
    parts: ['土', '曽'], story: 'Piling up more earth (土) to increase.',
    lookAlikes: ['減', '贈', '層'],
    words: [
      { word: '増える', reading: 'ふえる', meaning: 'to increase', sentence: 'おきゃくが 増える。' }
    ]
  },
  {
    id: 'n2-5', level: 'N2', kanji: '減', meaning: 'decrease', onyomi: 'ゲン', kunyomi: 'へ-る',
    parts: ['氵', '咸'], story: 'Water (氵) draining away and decreasing.',
    lookAlikes: ['増', '滅', '感'],
    words: [
      { word: '減る', reading: 'へる', meaning: 'to decrease', sentence: 'じかんが 減る。' }
    ]
  },
  // N2 Set 2
  {
    id: 'n2-6', level: 'N2', kanji: '保', meaning: 'protect / maintain', onyomi: 'ホ', kunyomi: 'たも-つ',
    parts: ['イ', '呆'], story: 'A person (イ) guarding and maintaining safety.',
    lookAlikes: ['休', '体', '信'],
    words: [
      { word: '保つ', reading: 'たもつ', meaning: 'to maintain', sentence: 'けんこうを 保つ。' }
    ]
  },
  {
    id: 'n2-7', level: 'N2', kanji: '支', meaning: 'support / branch', onyomi: 'シ', kunyomi: 'ささ-える',
    parts: ['十', '又'], story: 'A hand (又) holding up a branch (十) for support.',
    lookAlikes: ['技', '枝', '友'],
    words: [
      { word: '支える', reading: 'ささえる', meaning: 'to support', sentence: 'かぞくを 支える。' }
    ]
  },
  {
    id: 'n2-8', level: 'N2', kanji: '求', meaning: 'seek / request', onyomi: 'キュウ', kunyomi: 'もと-める',
    parts: ['求'], story: 'Reaching out to seek what you need.',
    lookAlikes: ['救', '球', '水'],
    words: [
      { word: '求める', reading: 'もとめる', meaning: 'to seek / demand', sentence: 'へいわを 求める。' }
    ]
  },
  {
    id: 'n2-9', level: 'N2', kanji: '救', meaning: 'rescue / save', onyomi: 'キュウ', kunyomi: 'すく-う',
    parts: ['求', '攵'], story: 'Seeking (求) someone out to rescue them.',
    lookAlikes: ['求', '球', '数'],
    words: [
      { word: '救う', reading: 'すくう', meaning: 'to rescue', sentence: 'いのちを 救う。' }
    ]
  },
  {
    id: 'n2-10', level: 'N2', kanji: '迷', meaning: 'lost / hesitate', onyomi: 'メイ', kunyomi: 'まよ-う',
    parts: ['米', '辶'], story: 'Walking (辶) in circles like scattered rice (米) — lost.',
    lookAlikes: ['道', '送', '逃'],
    words: [
      { word: '迷う', reading: 'まよう', meaning: 'to get lost / hesitate', sentence: 'みちに 迷う。' }
    ]
  },
  // N2 Set 3
  {
    id: 'n2-11', level: 'N2', kanji: '逃', meaning: 'escape', onyomi: 'トウ', kunyomi: 'に-げる',
    parts: ['兆', '辶'], story: 'Running down the road (辶) to escape.',
    lookAlikes: ['迷', '追', '遠'],
    words: [
      { word: '逃げる', reading: 'にげる', meaning: 'to escape', sentence: 'はやく 逃げる。' }
    ]
  },
  {
    id: 'n2-12', level: 'N2', kanji: '追', meaning: 'chase / pursue', onyomi: 'ツイ', kunyomi: 'お-う',
    parts: ['辶'], story: 'Following footprints down the road (辶) to chase.',
    lookAlikes: ['逃', '帰', '師'],
    words: [
      { word: '追う', reading: 'おう', meaning: 'to chase', sentence: 'ゆめを 追う。' }
    ]
  },
  {
    id: 'n2-13', level: 'N2', kanji: '比', meaning: 'compare', onyomi: 'ヒ', kunyomi: 'くら-べる',
    parts: ['比'], story: 'Two figures standing side by side to compare.',
    lookAlikes: ['北', '昆', '皆'],
    words: [
      { word: '比べる', reading: 'くらべる', meaning: 'to compare', sentence: 'ふたつを 比べる。' }
    ]
  },
  {
    id: 'n2-14', level: 'N2', kanji: '混', meaning: 'mix', onyomi: 'コン', kunyomi: 'ま-ざる',
    parts: ['氵', '昆'], story: 'Water (氵) swirling together to mix.',
    lookAlikes: ['比', '温', '減'],
    words: [
      { word: '混ぜる', reading: 'まぜる', meaning: 'to mix', sentence: 'よく 混ぜる。' }
    ]
  },
  {
    id: 'n2-15', level: 'N2', kanji: '破', meaning: 'break / tear', onyomi: 'ハ', kunyomi: 'やぶ-る',
    parts: ['石', '皮'], story: 'A rock (石) tearing through skin/paper (皮).',
    lookAlikes: ['彼', '被', '石'],
    words: [
      { word: '破る', reading: 'やぶる', meaning: 'to tear / break', sentence: 'かみを 破る。' }
    ]
  }
];
