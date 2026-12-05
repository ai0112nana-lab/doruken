// ============================================================
// data.js — このサイトの唯一のデータ置き場（Single Source of Truth）
// グループ・メンバー追加・修正はここだけ直せば全ページに反映されます。
//
// データ方針:
// - グループ順位は「地下アイドル戦線 X Powerランキング（Xフォロワー−フォロー中）」
//   を2026-12-05に確認した時点のもの。
// - 元ランキング17位「まりえ(45)」はソロのため除外。
// - 29〜30位は補完枠（Appare! / Jams Collection）。supplementary: true で明示。
// - ジャンルタグは大まかな仮タグです（provisional: true）。公式確認後に直すこと。
// - メンバーは実在メンバーの「名前」を公開情報（公式発表・Wikipedia等）で
//   確認できた範囲で掲載。担当カラー／誕生日（月日のみ）／出身地／身長は
//   確認できた人だけ記入し、不明な項目は空欄（"" / null）にすること。
//   推測で個人情報を書かないこと。
// - メンバーのタイプタグ（types）は編集部による仮タグ（provisional: true）。
// - バッジ（badges: 人気 / 新メンバー / 本日ライブ）はサンプル表示です。
// - メンバー構成は入れ替わりが多いため、公開前に必ず公式プロフィールで再確認すること。
// - 使う項目は公式公開項目のみ: 名前 / 所属 / 担当カラー / 誕生日 / 出身地 /
//   身長 / 趣味・特技 / 公式SNS。これ以外の身体的・性的項目は絶対に入れない。
// ============================================================

const GROUPS = [
  { id: "ilife",        rank: 1,  name: "iLiFE!",                         agency: "HEROINES",                    area: "東京", genres: ["王道", "かわいい"], provisional: true, supplementary: false },
  { id: "fruitszipper", rank: 2,  name: "FRUITS ZIPPER",                  agency: "KAWAII LAB.",                 area: "東京", genres: ["かわいい", "ポップ"], provisional: true, supplementary: false },
  { id: "cutiestreet",  rank: 3,  name: "CUTIE STREET",                   agency: "ASOBISYSTEM（KAWAII LAB.）", area: "東京", genres: ["かわいい", "ポップ"], provisional: true, supplementary: false },
  { id: "candytune",    rank: 4,  name: "CANDY TUNE",                     agency: "ASOBISYSTEM（KAWAII LAB.）", area: "東京", genres: ["かわいい", "ポップ"], provisional: true, supplementary: false },
  { id: "kyururin",     rank: 5,  name: "きゅるりんってしてみて",         agency: "",                             area: "東京", genres: ["かわいい", "個性派"], provisional: true, supplementary: false },
  { id: "zocx",         rank: 6,  name: "ZOCX",                           agency: "",                             area: "東京", genres: ["個性派", "ロック"], provisional: true, supplementary: false },
  { id: "mameshiba",    rank: 7,  name: "豆柴の大群",                     agency: "",                             area: "東京", genres: ["個性派", "王道"], provisional: true, supplementary: false },
  { id: "nonfic",       rank: 8,  name: "のんふぃく！",                   agency: "HEROINES",                    area: "東京", genres: ["王道", "かわいい"], provisional: true, supplementary: false },
  { id: "menewyear",    rank: 9,  name: "メノニューイヤー",               agency: "",                             area: "東京", genres: ["王道"], provisional: true, supplementary: false },
  { id: "sweetsteady",  rank: 10, name: "SWEET STEADY",                   agency: "ASOBISYSTEM（KAWAII LAB.）", area: "東京", genres: ["かわいい", "王道"], provisional: true, supplementary: false },
  { id: "ion",          rank: 11, name: "iON!",                           agency: "HEROINES",                    area: "東京", genres: ["王道", "ダンス"], provisional: true, supplementary: false },
  { id: "yakousei",     rank: 12, name: "夜光性アミューズ",               agency: "HEROINES",                    area: "東京", genres: ["王道", "かわいい"], provisional: true, supplementary: false },
  { id: "cerisier",     rank: 13, name: "スリジエ",                       agency: "",                             area: "東京", genres: ["王道"], provisional: true, supplementary: false },
  { id: "ill",          rank: 14, name: "Ill",                            agency: "HEROINES",                    area: "東京", genres: ["王道", "ダンス"], provisional: true, supplementary: false },
  { id: "avam",         rank: 15, name: "AVAM",                           agency: "",                             area: "東京", genres: ["かわいい"], provisional: true, supplementary: false },
  { id: "reirie",       rank: 16, name: "REIRIE",                         agency: "",                             area: "東京", genres: ["ダンス", "個性派"], provisional: true, supplementary: false },
  { id: "imin",         rank: 17, name: "iMiN!",                          agency: "HEROINES",                    area: "東京", genres: ["かわいい", "王道"], provisional: true, supplementary: false },
  { id: "icol",         rank: 18, name: "i-COL",                          agency: "HEROINES",                    area: "東京", genres: ["王道"], provisional: true, supplementary: false },
  { id: "takanenonadeshiko", rank: 19, name: "高嶺のなでしこ",           agency: "",                             area: "東京", genres: ["王道", "かわいい"], provisional: true, supplementary: false },
  { id: "tenrin",       rank: 20, name: "TENRIN",                         agency: "HEROINES",                    area: "東京", genres: ["ロック", "ダンス"], provisional: true, supplementary: false },
  { id: "yumemiruadolescence", rank: 21, name: "夢みるアドレセンス",     agency: "",                             area: "東京", genres: ["王道"], provisional: true, supplementary: false },
  { id: "giltygilty",   rank: 22, name: "GILTY×GILTY",                    agency: "HEROINES",                    area: "東京", genres: ["かわいい", "個性派"], provisional: true, supplementary: false },
  { id: "passcode",     rank: 23, name: "PassCode",                       agency: "",                             area: "東京", genres: ["ロック", "ダンス"], provisional: true, supplementary: false },
  { id: "nijicon",      rank: 24, name: "虹のコンキスタドール",           agency: "",                             area: "東京", genres: ["王道", "かわいい"], provisional: true, supplementary: false },
  { id: "gangparade",   rank: 25, name: "GANG PARADE",                    agency: "",                             area: "東京", genres: ["ロック", "個性派"], provisional: true, supplementary: false },
  { id: "neojaponism",  rank: 26, name: "NEO JAPONISM",                   agency: "",                             area: "東京", genres: ["ロック", "ダンス"], provisional: true, supplementary: false },
  { id: "bandjanai",    rank: 27, name: "バンドじゃないもん！MAXX NAKAYOSHI", agency: "",                         area: "東京", genres: ["ポップ", "個性派"], provisional: true, supplementary: false },
  { id: "morestar",     rank: 28, name: "MORE STAR",                      agency: "ASOBISYSTEM（KAWAII LAB.）", area: "東京", genres: ["かわいい", "ポップ"], provisional: true, supplementary: false },
  // --- 補完枠（ランキング外・人気ライブアイドルとして追加） ---
  { id: "appare",       rank: 29, name: "Appare!",                        agency: "",                             area: "東京", genres: ["王道", "ポップ"], provisional: true, supplementary: true },
  { id: "jamscollection", rank: 30, name: "Jams Collection",              agency: "",                             area: "東京", genres: ["王道", "かわいい"], provisional: true, supplementary: true },
];

// グループのジャンル絞り込み用
const GENRES = ["王道", "かわいい", "ポップ", "ロック", "ダンス", "個性派"];

// メンバーのタイプ（系統）タグ — 好みで探すための編集部仮タグ
const TYPES = ["王道かわいい", "清楚", "クール", "元気", "癒し系", "大人っぽい"];

// 出身エリアの選択肢（birthplace から自動判定できない場合の表示順）
const AREAS = ["北海道", "東北", "関東", "中部", "近畿", "中国・四国", "九州・沖縄", "海外"];

// ============================================================
// MEMBERS — メンバーが主役。グループ横断で「好みの子」を探すためのデータ。
// provisional: true は「公開情報で確認したが、公開前に公式で再確認が必要」の印。
// color / birthday / birthplace / heightCm は確認できた人だけ記入。
// birthday は月日のみ（年齢は出さない）。birthMonth は誕生月フィルタ用。
// badges はサンプル表示: "人気" / "新メンバー" / "本日ライブ"
// ============================================================
const MEMBERS = [
  // ---------- iLiFE!（名前のみ確認。詳細は公式確認後に追加） ----------
  { id: "ilife-riri",  groupId: "ilife", name: "心花りり",   color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["王道かわいい", "元気"], badges: ["人気", "本日ライブ"], provisional: true },
  { id: "ilife-aisu",  groupId: "ilife", name: "あいす",     color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["王道かわいい", "癒し系"], badges: [], provisional: true },
  { id: "ilife-usa",   groupId: "ilife", name: "福丸うさ",   color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["元気", "王道かわいい"], badges: [], provisional: true },
  { id: "ilife-noa",   groupId: "ilife", name: "若葉のあ",   color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["清楚", "癒し系"], badges: [], provisional: true },
  { id: "ilife-karen", groupId: "ilife", name: "空詩かれん", color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["クール", "大人っぽい"], badges: [], provisional: true },
  { id: "ilife-mini",  groupId: "ilife", name: "虹羽みに",   color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["元気", "王道かわいい"], badges: [], provisional: true },
  { id: "ilife-miki",  groupId: "ilife", name: "純嶺みき",   color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["清楚", "クール"], badges: [], provisional: true },
  { id: "ilife-mamu",  groupId: "ilife", name: "小熊まむ",   color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["癒し系", "王道かわいい"], badges: [], provisional: true },

  // ---------- FRUITS ZIPPER（名前のみ確認。詳細は公式確認後に追加） ----------
  { id: "fz-amane",  groupId: "fruitszipper", name: "月足天音",   color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["王道かわいい", "元気"], badges: ["人気", "本日ライブ"], provisional: true },
  { id: "fz-suzuka", groupId: "fruitszipper", name: "鎮西寿々歌", color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["元気", "癒し系"], badges: [], provisional: true },
  { id: "fz-yui",    groupId: "fruitszipper", name: "櫻井優衣",   color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["王道かわいい", "清楚"], badges: [], provisional: true },
  { id: "fz-runa",   groupId: "fruitszipper", name: "仲川瑠夏",   color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["元気", "クール"], badges: [], provisional: true },
  { id: "fz-mana",   groupId: "fruitszipper", name: "真中まな",   color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["清楚", "癒し系"], badges: [], provisional: true },
  { id: "fz-karen",  groupId: "fruitszipper", name: "松本かれん", color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["王道かわいい", "癒し系"], badges: [], provisional: true },
  { id: "fz-noel",   groupId: "fruitszipper", name: "早瀬ノエル", color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["クール", "大人っぽい"], badges: [], provisional: true },

  // ---------- CUTIE STREET（名前のみ確認。詳細は公式確認後に追加） ----------
  { id: "cs-risa",   groupId: "cutiestreet", name: "古澤里紗", color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["クール", "大人っぽい"], badges: ["人気"], provisional: true },
  { id: "cs-aika",   groupId: "cutiestreet", name: "佐野愛花", color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["王道かわいい", "元気"], badges: [], provisional: true },
  { id: "cs-kana",   groupId: "cutiestreet", name: "板倉可奈", color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["元気", "王道かわいい"], badges: [], provisional: true },
  { id: "cs-ayano",  groupId: "cutiestreet", name: "増田彩乃", color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["清楚", "癒し系"], badges: [], provisional: true },
  { id: "cs-emiru",  groupId: "cutiestreet", name: "川本笑瑠", color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["王道かわいい", "元気"], badges: [], provisional: true },
  { id: "cs-miyu",   groupId: "cutiestreet", name: "梅田みゆ", color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["クール", "清楚"], badges: [], provisional: true },
  { id: "cs-nagisa", groupId: "cutiestreet", name: "真鍋凪咲", color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["大人っぽい", "クール"], badges: [], provisional: true },
  { id: "cs-haruka", groupId: "cutiestreet", name: "桜庭遥花", color: "", birthday: "", birthMonth: null, birthplace: "", heightCm: null, types: ["王道かわいい", "癒し系"], badges: [], provisional: true },

  // ---------- CANDY TUNE（公開プロフィールで確認できた項目まで記入） ----------
  { id: "ct-rino",    groupId: "candytune", name: "福山梨乃",   color: "水色",         birthday: "12月24日", birthMonth: 12, birthplace: "東京都",   heightCm: 155,   types: ["大人っぽい", "クール"], badges: ["人気", "本日ライブ"], provisional: true },
  { id: "ct-nanako",  groupId: "candytune", name: "小川奈々子", color: "ミントグリーン", birthday: "10月1日",  birthMonth: 10, birthplace: "北海道",   heightCm: 160,   types: ["清楚", "癒し系"], badges: [], provisional: true },
  { id: "ct-bibian",  groupId: "candytune", name: "村川緋杏",   color: "ピンク",       birthday: "12月3日",  birthMonth: 12, birthplace: "福岡県",   heightCm: 158,   types: ["元気", "王道かわいい"], badges: [], provisional: true },
  { id: "ct-natsu",   groupId: "candytune", name: "南なつ",     color: "オレンジ",     birthday: "3月17日",  birthMonth: 3,  birthplace: "東京都",   heightCm: 156,   types: ["元気", "癒し系"], badges: [], provisional: true },
  { id: "ct-kotomi",  groupId: "candytune", name: "立花琴未",   color: "赤",           birthday: "5月25日",  birthMonth: 5,  birthplace: "福岡県",   heightCm: 165,   types: ["大人っぽい", "清楚"], badges: [], provisional: true },
  { id: "ct-shizuka", groupId: "candytune", name: "宮野静",     color: "紫",           birthday: "5月30日",  birthMonth: 5,  birthplace: "神奈川県", heightCm: 157,   types: ["清楚", "クール"], badges: [], provisional: true },
  { id: "ct-mizuki",  groupId: "candytune", name: "桐原美月",   color: "青",           birthday: "2月21日",  birthMonth: 2,  birthplace: "茨城県",   heightCm: 151,   types: ["王道かわいい", "元気"], badges: [], provisional: true },

  // ---------- のんふぃく！（公開プロフィールで確認できた項目まで記入） ----------
  { id: "nf-haruka", groupId: "nonfic", name: "恋星はるか", color: "ピンク", birthday: "10月7日",  birthMonth: 10, birthplace: "沖縄県",   heightCm: 148,   types: ["王道かわいい", "元気"], badges: ["人気"], provisional: true },
  { id: "nf-piano",  groupId: "nonfic", name: "水瀬ぴあの", color: "水色",   birthday: "8月10日",  birthMonth: 8,  birthplace: "フィリピン", heightCm: 160, types: ["大人っぽい", "癒し系"], badges: [], provisional: true },
  { id: "nf-touka",  groupId: "nonfic", name: "永月十華",   color: "黄色",   birthday: "10月1日",  birthMonth: 10, birthplace: "北海道",   heightCm: 153,   types: ["元気", "癒し系"], badges: [], provisional: true },
  { id: "nf-marin",  groupId: "nonfic", name: "海まりん",   color: "緑色",   birthday: "12月29日", birthMonth: 12, birthplace: "北海道",   heightCm: 156.5, types: ["清楚", "大人っぽい"], badges: [], provisional: true },
  { id: "nf-korune", groupId: "nonfic", name: "こるね",     color: "赤色",   birthday: "4月23日",  birthMonth: 4,  birthplace: "神奈川県", heightCm: 158,   types: ["元気", "王道かわいい"], badges: [], provisional: true },
  { id: "nf-niina",  groupId: "nonfic", name: "澪織にいな", color: "青色",   birthday: "3月2日",   birthMonth: 3,  birthplace: "愛知県",   heightCm: 167,   types: ["クール", "清楚"], badges: [], provisional: true },
  { id: "nf-amu",    groupId: "nonfic", name: "香月あむ",   color: "紫色",   birthday: "1月30日",  birthMonth: 1,  birthplace: "埼玉県",   heightCm: 158,   types: ["クール", "大人っぽい"], badges: [], provisional: true },
  { id: "nf-kokoa",  groupId: "nonfic", name: "小枝ここあ", color: "オレンジ", birthday: "2月14日",  birthMonth: 2,  birthplace: "",         heightCm: 160,   types: ["元気", "王道かわいい"], badges: ["新メンバー"], provisional: true },
  { id: "nf-miruku", groupId: "nonfic", name: "砂糖みるく", color: "白色",   birthday: "11月5日",  birthMonth: 11, birthplace: "",         heightCm: 155,   types: ["王道かわいい", "癒し系"], badges: ["新メンバー"], provisional: true },
];
