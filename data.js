// ============================================================
// data.js — このサイトの唯一のデータ置き場（Single Source of Truth）
// グループ追加・修正はここだけ直せば全ページに反映されます。
//
// データ方針:
// - 順位は「地下アイドル戦線 X Powerランキング（Xフォロワー−フォロー中）」
//   を2026-12-05に確認した時点のもの。
// - 元ランキング17位「まりえ(45)」はソロのため除外。
// - 29〜30位は補完枠（Appare! / Jams Collection）。supplementary: true で明示。
// - ジャンルタグは大まかな仮タグです（provisional: true）。公式確認後に直すこと。
// - メンバー情報は公式プロフィールの公開項目のみを使うこと。
//   使う項目: 名前 / 所属グループ / 担当カラー / 誕生日 / 出身地 /
//             血液型 / 趣味・特技 / 公式SNSリンク
//   ※上記以外の身体的・性的項目は絶対に入れない。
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
  { id: "imin",         rank: 17, name: "iMiN!",                          agency: "HEROINES",                    area: "東京", genres: ["王道", "かわいい"], provisional: true, supplementary: false },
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

// ジャンル絞り込み用の候補（data.js の genres から自動生成してもよいが、
// 表示順を固定するためここに明示する）
const GENRES = ["王道", "かわいい", "ポップ", "ロック", "ダンス", "個性派"];

// ============================================================
// MEMBERS — メンバーはグループを横断して検索できる形にする。
// ここにあるのは iLiFE! の「サンプル（仮）」のみ。
// 実在メンバーの名前・誕生日などを推測で書かないこと。
// 本番では公式プロフィールを確認してから、sample: false にして差し替える。
// 使える項目は公式公開項目のみ（上部のデータ方針を参照）。
// ============================================================
const MEMBERS = [
  {
    id: "sample-ilife-a",
    sample: true,
    name: "サンプルメンバーA（仮）",
    groupId: "ilife",
    color: "（仮）担当カラー未設定",
    birthday: "（仮）公式確認後に記入",
    birthplace: "（仮）公式確認後に記入",
    bloodType: "（仮）公式確認後に記入",
    hobby: "（仮）公式プロフィールの趣味・特技を記入",
    sns: { x: "", instagram: "" },
  },
  {
    id: "sample-ilife-b",
    sample: true,
    name: "サンプルメンバーB（仮）",
    groupId: "ilife",
    color: "（仮）担当カラー未設定",
    birthday: "（仮）公式確認後に記入",
    birthplace: "（仮）公式確認後に記入",
    bloodType: "（仮）公式確認後に記入",
    hobby: "（仮）公式プロフィールの趣味・特技を記入",
    sns: { x: "", instagram: "" },
  },
  {
    id: "sample-ilife-c",
    sample: true,
    name: "サンプルメンバーC（仮）",
    groupId: "ilife",
    color: "（仮）担当カラー未設定",
    birthday: "（仮）公式確認後に記入",
    birthplace: "（仮）公式確認後に記入",
    bloodType: "（仮）公式確認後に記入",
    hobby: "（仮）公式プロフィールの趣味・特技を記入",
    sns: { x: "", instagram: "" },
  },
];
