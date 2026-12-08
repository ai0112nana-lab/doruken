// ============================================================
// data.js — このサイトの唯一のデータ置き場（Single Source of Truth）
// グループ・メンバー追加・修正はここだけ直せば全ページに反映されます。
//
// データ方針:
// - グループ順位は「地下アイドル戦線 X Powerランキング（Xフォロワー−フォロー中）」
//   を2026-12-05に確認した時点のもの。
// - 元ランキング17位「まりえ(45)」はソロのため除外。
// - 29〜30位は補完枠（Appare! / Jams Collection）。supplementary: true で明示。
// - 2026-12-08に大阪エリア追加枠30組を追加（全60組）。大阪枠はランキング
//   対象外のため rank を持たない（#/ranking には出さない）。拠点（大阪）は
//   地下アイドル戦線DB・公式発表・公式プロフィール等で確認できたものだけ。
//   大阪枠のメンバーは未投入（詳細ページでは「メンバー情報は準備中」と表示）。
// - ジャンルタグは大まかな仮タグです（provisional: true）。公式確認後に直すこと。
// - メンバーは実在メンバーの「名前」を公開情報（公式発表・Wikipedia等）で
//   確認できた範囲で掲載。担当カラー／誕生日（月日のみ）／出身地／身長は
//   確認できた人だけ記入し、不明な項目は空欄（"" / null）にすること。
//   推測で個人情報を書かないこと。
// - メンバーのタイプタグ（types）は編集部による仮タグ（provisional: true）。
// - バッジのうち「人気 / 本日ライブ」はサンプル表示です。「新人」は joined と
//   isNew が確認できたメンバーだけに付け、推測で付けないこと。
// - メンバー構成は入れ替わりが多いため、公開前に必ず公式プロフィールで再確認すること。
// - 使う項目は公式公開項目のみ: 名前 / 所属 / 担当カラー / 誕生日 / 出身地 /
//   身長 / 趣味・特技 / 公式SNS。これ以外の身体的・性的項目は絶対に入れない。
// - SNSリンク（グループ: officialSite / sns{x,instagram,youtube,tiktok}、
//   メンバー: sns{x,instagram,tiktok}）は、公式サイト・事務所ページ・
//   公式アカウント（公式YouTube概要欄など）が案内しているものだけを
//   2026-12-08に確認して記入。確認できなかったものは空欄（""）のままにし、
//   ハンドルを名前からの推測で入れないこと。
// - 写真（photo）は、公式サイト／事務所公式ページに載っている公式
//   アーティスト写真のURLを「リンク表示」するだけ。画像ファイル自体は
//   保存・コピーしない。ファンが撮った写真（ライブ撮影・チェキ・SNS投稿・
//   まとめサイト転載）は絶対に使わない。公式の個人写真が確認できない
//   メンバーは "" のまま（プレースホルダ表示になる）。2026-12-08確認:
//   iLiFE!＝公式サイトのプロフィール写真、FRUITS ZIPPER／CUTIE STREET／
//   CANDY TUNE＝アソビシステム公式タレントページのアーティスト写真。
//   のんふぃく！は公式に個人写真の掲載ページが確認できなかったため全員 ""。
// - 生年月日（birthdate: "YYYY-MM-DD"）は、生年まで公表されている
//   メンバーだけ記入する（出典: CANDY TUNEはアソビシステム公式ページに
//   全員分明記。その他はWikipedia等で公表されている生年月日と、公式
//   プロフィールの月日が一致することを照合して記入）。年齢そのものは
//   データに書かず、表示時に自動計算する。生年が未公表なら "" にすること。
// ============================================================

const GROUPS = [
  { id: "ilife",        rank: 1,  name: "iLiFE!",                         agency: "HEROINES",                    area: "東京", genres: ["王道", "かわいい"], provisional: true, supplementary: false, photo: "https://ilife-heroines.com/files/profile/profile_20260710142402_fd7c0b1d5e15c6c9e45a8973db712fcd6a5081f2cc3a2.jpg", officialSite: "https://ilife-heroines.com/", sns: { x: "https://x.com/iLiFE_official", instagram: "https://www.instagram.com/ilife.idol/", youtube: "https://www.youtube.com/@iLiFE_official", tiktok: "https://www.tiktok.com/@ilife_official" } },
  { id: "fruitszipper", rank: 2,  name: "FRUITS ZIPPER",                  agency: "KAWAII LAB.",                 area: "東京", genres: ["かわいい", "ポップ"], provisional: true, supplementary: false, photo: "https://asobisystem.com/wp-content/uploads/2023/03/fruits-zipper_artistphoto2026_topthum.jpg", officialSite: "https://fruitszipper.asobisystem.com/", sns: { x: "https://x.com/FRUITS_ZIPPER", instagram: "https://www.instagram.com/fruits_zipper", youtube: "https://www.youtube.com/@fruitszipper3040", tiktok: "https://www.tiktok.com/@fruits_zipper" } },
  { id: "cutiestreet",  rank: 3,  name: "CUTIE STREET",                   agency: "ASOBISYSTEM（KAWAII LAB.）", area: "東京", genres: ["かわいい", "ポップ"], provisional: true, supplementary: false, photo: "https://asobisystem.com/wp-content/uploads/2024/07/cutiestreet2026_mainthum.jpg", officialSite: "https://cutiestreet.asobisystem.com/", sns: { x: "https://x.com/CUTIE_STREET_", instagram: "https://www.instagram.com/cutie_street_/", youtube: "https://www.youtube.com/@CUTIE_STREET", tiktok: "https://www.tiktok.com/@cutie_street" } },
  { id: "candytune",    rank: 4,  name: "CANDY TUNE",                     agency: "ASOBISYSTEM（KAWAII LAB.）", area: "東京", genres: ["かわいい", "ポップ"], provisional: true, supplementary: false, photo: "https://asobisystem.com/wp-content/uploads/2023/03/261021_CANDYTUNE_main.jpg", officialSite: "https://candytune.asobisystem.com/", sns: { x: "https://x.com/CANDY_TUNE_", instagram: "https://www.instagram.com/candy__tune/", youtube: "https://www.youtube.com/@candy_tune", tiktok: "https://www.tiktok.com/@candy_tune" } },
  { id: "kyururin",     rank: 5,  name: "きゅるりんってしてみて",         agency: "",                             area: "東京", genres: ["かわいい", "個性派"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "zocx",         rank: 6,  name: "ZOCX",                           agency: "",                             area: "東京", genres: ["個性派", "ロック"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "mameshiba",    rank: 7,  name: "豆柴の大群",                     agency: "",                             area: "東京", genres: ["個性派", "王道"], provisional: true, supplementary: false, officialSite: "https://www.mameshiba-no-taigun.jp/", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "nonfic",       rank: 8,  name: "のんふぃく！",                   agency: "HEROINES",                    area: "東京", genres: ["王道", "かわいい"], provisional: true, supplementary: false, officialSite: "https://www.imaginate.jp/artist/non%C2%ACfiction/", sns: { x: "https://x.com/Nonfic_official", instagram: "https://www.instagram.com/nonfic_official/", youtube: "https://www.youtube.com/@nonficheroines", tiktok: "https://www.tiktok.com/@nonfic_official" } },
  { id: "menewyear",    rank: 9,  name: "メノニューイヤー",               agency: "",                             area: "東京", genres: ["王道"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "sweetsteady",  rank: 10, name: "SWEET STEADY",                   agency: "ASOBISYSTEM（KAWAII LAB.）", area: "東京", genres: ["かわいい", "王道"], provisional: true, supplementary: false, officialSite: "https://sweetsteady.asobisystem.com/", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "ion",          rank: 11, name: "iON!",                           agency: "HEROINES",                    area: "東京", genres: ["王道", "ダンス"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "yakousei",     rank: 12, name: "夜光性アミューズ",               agency: "HEROINES",                    area: "東京", genres: ["王道", "かわいい"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "cerisier",     rank: 13, name: "スリジエ",                       agency: "",                             area: "東京", genres: ["王道"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "ill",          rank: 14, name: "Ill",                            agency: "HEROINES",                    area: "東京", genres: ["王道", "ダンス"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "avam",         rank: 15, name: "AVAM",                           agency: "",                             area: "東京", genres: ["かわいい"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "reirie",       rank: 16, name: "REIRIE",                         agency: "",                             area: "東京", genres: ["ダンス", "個性派"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "imin",         rank: 17, name: "iMiN!",                          agency: "HEROINES",                    area: "東京", genres: ["かわいい", "王道"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "icol",         rank: 18, name: "i-COL",                          agency: "HEROINES",                    area: "東京", genres: ["王道"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "takanenonadeshiko", rank: 19, name: "高嶺のなでしこ",           agency: "",                             area: "東京", genres: ["王道", "かわいい"], provisional: true, supplementary: false, officialSite: "https://takanenonadeshiko.jp/", sns: { x: "https://x.com/takanenofficial", instagram: "https://www.instagram.com/takanenofficial/", youtube: "https://www.youtube.com/@official_takaneko", tiktok: "https://www.tiktok.com/@takanenofficial" } },
  { id: "tenrin",       rank: 20, name: "TENRIN",                         agency: "HEROINES",                    area: "東京", genres: ["ロック", "ダンス"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "yumemiruadolescence", rank: 21, name: "夢みるアドレセンス",     agency: "",                             area: "東京", genres: ["王道"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "giltygilty",   rank: 22, name: "GILTY×GILTY",                    agency: "HEROINES",                    area: "東京", genres: ["かわいい", "個性派"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "passcode",     rank: 23, name: "PassCode",                       agency: "",                             area: "東京", genres: ["ロック", "ダンス"], provisional: true, supplementary: false, officialSite: "https://passcode-official.com/", sns: { x: "https://x.com/passcodeo", instagram: "https://www.instagram.com/passcodeo/", youtube: "https://www.youtube.com/user/PASSCODE0000", tiktok: "" } },
  { id: "nijicon",      rank: 24, name: "虹のコンキスタドール",           agency: "",                             area: "東京", genres: ["王道", "かわいい"], provisional: true, supplementary: false, officialSite: "https://2zicon.tokyo/", sns: { x: "https://x.com/2zicon", instagram: "https://www.instagram.com/2zicon/", youtube: "https://www.youtube.com/@2zicon", tiktok: "https://www.tiktok.com/@2zicon_official" } },
  { id: "gangparade",   rank: 25, name: "GANG PARADE",                    agency: "",                             area: "東京", genres: ["ロック", "個性派"], provisional: true, supplementary: false, officialSite: "https://gangparade.jp/", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "neojaponism",  rank: 26, name: "NEO JAPONISM",                   agency: "",                             area: "東京", genres: ["ロック", "ダンス"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "bandjanai",    rank: 27, name: "バンドじゃないもん！MAXX NAKAYOSHI", agency: "",                         area: "東京", genres: ["ポップ", "個性派"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "morestar",     rank: 28, name: "MORE STAR",                      agency: "ASOBISYSTEM（KAWAII LAB.）", area: "東京", genres: ["かわいい", "ポップ"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  // --- 補完枠（ランキング外・人気ライブアイドルとして追加） ---
  { id: "appare",       rank: 29, name: "Appare!",                        agency: "",                             area: "東京", genres: ["王道", "ポップ"], provisional: true, supplementary: true, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "jamscollection", rank: 30, name: "Jams Collection",              agency: "",                             area: "東京", genres: ["王道", "かわいい"], provisional: true, supplementary: true, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  // --- 大阪エリア追加枠（2026-12-08追加。X Powerランキング対象外のため rank なし） ---
  // 大阪拠点・大阪のライブハウスを主戦場とする現役グループのみ。
  // 拠点は地下アイドル戦線DB・公式発表・公式プロフィール等で確認できたものだけ掲載。
  { id: "nanakorobi",      name: "ナナコロビヤオキ",       agency: "HEROINES",               area: "大阪", genres: ["王道", "かわいい"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "heroines-rs-osaka", name: "ヒロインズ研究生大阪", agency: "HEROINES",               area: "大阪", genres: ["王道"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "naniwa-noise",    name: "NANIWA NOISE",           agency: "HEROINES",               area: "大阪", genres: ["王道", "個性派"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "colorfulscream",  name: "カラフルスクリーム",     agency: "Nord Tune Records",      area: "大阪", genres: ["ポップ", "かわいい"], provisional: true, supplementary: false, officialSite: "https://ntrecords.com/colorfulscream", sns: { x: "https://x.com/colorful_scream", instagram: "https://www.instagram.com/colorfulscream", youtube: "https://www.youtube.com/channel/UCBzZX8-psAoq1S_Xen91aLQ", tiktok: "https://www.tiktok.com/@colorfulscream" } },
  { id: "shinsekaihero",   name: "シンセカイヒーロー",     agency: "クリーブラッツ",         area: "大阪", genres: ["ポップ", "個性派"], provisional: true, supplementary: false, officialSite: "https://escalier.jp/osaka/", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "whats-circle",    name: "ワッツ◎さーくる",       agency: "SCOT",                   area: "大阪", genres: ["王道", "かわいい"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "pannana",         name: "#PANnana",               agency: "SCOT",                   area: "大阪", genres: ["かわいい", "個性派"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "happinesscracker", name: "ハピネスクラッカー！",  agency: "",                       area: "大阪", genres: ["かわいい", "ポップ"], provisional: true, supplementary: false, officialSite: "", sns: { x: "https://x.com/hpcr_idol", instagram: "", youtube: "", tiktok: "" } },
  { id: "luvhz",           name: "LuvHz",                  agency: "NeonSign",               area: "大阪", genres: ["かわいい", "王道"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "naniwa-palette",  name: "なにわぱれっと",         agency: "サウンドルーツ",         area: "大阪", genres: ["かわいい", "王道"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "osaka24girls",    name: "大阪24区ガールズ",       agency: "サウンドルーツ",         area: "大阪", genres: ["かわいい", "王道"], provisional: true, supplementary: false, officialSite: "http://www.osaka24.jp/", sns: { x: "https://x.com/osaka24girls", instagram: "", youtube: "", tiktok: "" } },
  { id: "little-chainon",  name: "リトルシェノン",         agency: "サウンドルーツ",         area: "大阪", genres: ["かわいい", "王道"], provisional: true, supplementary: false, officialSite: "", sns: { x: "https://x.com/little_chainon", instagram: "", youtube: "", tiktok: "" } },
  { id: "niyon",           name: "にぃよん！",             agency: "サウンドルーツ",         area: "大阪", genres: ["かわいい", "王道"], provisional: true, supplementary: false, officialSite: "", sns: { x: "https://x.com/niyon_ogp", instagram: "", youtube: "", tiktok: "" } },
  { id: "fille-mimi",      name: "Fille mimi",             agency: "LadyPromotion",          area: "大阪", genres: ["王道", "かわいい"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "melucharm",       name: "MeluCharm",              agency: "LadyPromotion",          area: "大阪", genres: ["王道", "かわいい"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "wirumeri",        name: "うぃるめり！",           agency: "",                       area: "大阪", genres: ["かわいい"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "mugenkonze",      name: "むげんこんぜ",           agency: "",                       area: "大阪", genres: ["かわいい", "個性派"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "ribbon-present",  name: "リボンのないぷれぜんと", agency: "",                       area: "大阪", genres: ["かわいい"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "fortuness",       name: "Fortuness",              agency: "",                       area: "大阪", genres: ["王道"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "kimini-aitai",    name: "KiMiNiAiTAi",            agency: "",                       area: "大阪", genres: ["かわいい"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "kanjosen",        name: "感情線は時をこえて",     agency: "",                       area: "大阪", genres: ["個性派"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "gutcrew",         name: "グットクルー",           agency: "",                       area: "大阪", genres: ["王道"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "qualy",           name: "Qu♡Aly",                agency: "Fine Promotion",         area: "大阪", genres: ["かわいい"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "planexia",        name: "宇宙∞プラネクシア",     agency: "mint Music ENTERTAINMENT", area: "大阪", genres: ["個性派", "ポップ"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "tune-time-capsule", name: "tune time capsule",    agency: "Nord Tune Records",      area: "大阪", genres: ["ポップ"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "neterudia",       name: "ネテルダイヤ",           agency: "HapinomaSound",          area: "大阪", genres: ["ロック", "個性派"], provisional: true, supplementary: false, officialSite: "https://neterudia.com", sns: { x: "https://x.com/ndia_official", instagram: "", youtube: "", tiktok: "" } },
  { id: "galnoa",          name: "GΛLNØA",                 agency: "",                       area: "大阪", genres: ["ロック"], provisional: true, supplementary: false, officialSite: "", sns: { x: "", instagram: "", youtube: "", tiktok: "" } },
  { id: "w-doublev",       name: "W.ダブルヴィー",         agency: "mint Music ENTERTAINMENT", area: "大阪", genres: ["王道", "かわいい"], provisional: true, supplementary: false, officialSite: "https://www.mme.tokyo/w", sns: { x: "https://x.com/w__official", instagram: "https://www.instagram.com/w.__official", youtube: "", tiktok: "" } },
  { id: "syukasyun",       name: "新章 大阪☆春夏秋冬",    agency: "ハッピータイム事務所",   area: "大阪", genres: ["ロック", "ポップ"], provisional: true, supplementary: false, officialSite: "https://syukasyun.com/", sns: { x: "https://x.com/syukasyun", instagram: "https://www.instagram.com/ssfw_syukasyun", youtube: "", tiktok: "https://www.tiktok.com/@osaka_syukasyun" } },
  { id: "fantas",          name: "ふぁんたす！",           agency: "Atlast",                 area: "大阪", genres: ["かわいい", "ポップ"], provisional: true, supplementary: false, officialSite: "", sns: { x: "https://x.com/fantas_idol", instagram: "https://www.instagram.com/fantas_idol", youtube: "", tiktok: "https://www.tiktok.com/@fantas_idol" } },
];

// グループのジャンル絞り込み用
const GENRES = ["王道", "かわいい", "ポップ", "ロック", "ダンス", "個性派"];

// メンバーのタイプ（系統）タグ — 好みで探すための編集部仮タグ
const TYPES = ["王道かわいい", "清楚", "クール", "元気", "癒し系", "大人っぽい"];

// ※拠点フィルターの選択肢は GROUPS の area（グループの活動拠点）から
// index.html 側で動的に生成する。メンバーの出身地（birthplace）は
// プロフィール表示専用で、検索の絞り込みには使わない。

// ============================================================
// MEMBERS — メンバーが主役。グループ横断で「好みの子」を探すためのデータ。
// provisional: true は「公開情報で確認したが、公開前に公式で再確認が必要」の印。
// color / birthday / birthplace / heightCm は確認できた人だけ記入。
// birthday は月日のみ（年齢は出さない）。birthMonth は誕生月フィルタ用。
// badges はサンプル表示: "人気" / "本日ライブ"
// joined は加入日（YYYY-MM-DD）。isNew は joined が公式発表等で確認できた
// 新人メンバーだけ true にし、検索の「新人のみ」フィルターと新人バッジに使う。
// photo は公式アーティスト写真のURL（リンク表示のみ・ファイル保存なし）。
// birthdate は生年まで公表されている場合のみ "YYYY-MM-DD"、年齢検索と
// 詳細ページの年齢表示に使う（年齢は表示時に自動計算）。
// ============================================================
const MEMBERS = [
  // ---------- iLiFE!（2026-12-06にWikipediaの現メンバー表で確認。真守みゅうを追加） ----------
  { id: "ilife-riri",  groupId: "ilife", name: "心花りり", photo: "https://ilife-heroines.com/files/member/member_20260710141902_4192e61b6218148286937fe977451d5d6a5080c6b180a.jpg", birthdate: "",   color: "赤色", birthday: "5月19日", birthMonth: 5, birthplace: "宮城県", heightCm: 156, types: ["王道かわいい", "元気"], badges: ["人気", "本日ライブ"], provisional: true, sns: { x: "https://x.com/iLiFE_riri", instagram: "", tiktok: "" } },
  { id: "ilife-aisu",  groupId: "ilife", name: "あいす", photo: "https://ilife-heroines.com/files/member/member_20260710141711_a3b203cde92c12e9328c1b5c3171e3996a50805799c93.jpg", birthdate: "2006-01-23",     color: "白色", birthday: "1月23日", birthMonth: 1, birthplace: "東京都", heightCm: 151, types: ["王道かわいい", "癒し系"], badges: [], provisional: true, sns: { x: "https://x.com/ice_icol", instagram: "", tiktok: "" } },
  { id: "ilife-usa",   groupId: "ilife", name: "福丸うさ", photo: "https://ilife-heroines.com/files/member/member_20260710141918_865a3309e2fb9f02b90cc1bbe980ac296a5080d68d5f0.jpg", birthdate: "2004-01-26",   color: "黄色", birthday: "1月26日", birthMonth: 1, birthplace: "", heightCm: 159, types: ["元気", "王道かわいい"], badges: [], provisional: true, sns: { x: "https://x.com/iLiFE_fukumaru", instagram: "", tiktok: "" } },
  { id: "ilife-noa",   groupId: "ilife", name: "若葉のあ", photo: "https://ilife-heroines.com/files/member/member_20260710141941_2fc90722624dd87b3df54b2adfc835356a5080ed24f92.jpg", birthdate: "2008-07-07",   color: "緑色", birthday: "7月7日", birthMonth: 7, birthplace: "千葉県", heightCm: 166, types: ["清楚", "癒し系"], badges: [], provisional: true, sns: { x: "https://x.com/iLiFE_wakaba", instagram: "", tiktok: "" } },
  { id: "ilife-karen", groupId: "ilife", name: "空詩かれん", photo: "https://ilife-heroines.com/files/member/member_20260710141833_3c5ed839df51a11602556716c811b0726a5080a94579d.jpg", birthdate: "2000-07-10", color: "青色", birthday: "7月10日", birthMonth: 7, birthplace: "東京都", heightCm: 155, types: ["クール", "大人っぽい"], badges: [], provisional: true, sns: { x: "https://x.com/iLiFE_karen", instagram: "", tiktok: "" } },
  { id: "ilife-mini",  groupId: "ilife", name: "虹羽みに", photo: "https://ilife-heroines.com/files/member/member_20260710141956_3e61505053d870df49f5f3352d65cb3d6a5080fc39a4a.jpg", birthdate: "2010-03-02",   color: "水色", birthday: "3月2日", birthMonth: 3, birthplace: "", heightCm: 152, types: ["元気", "王道かわいい"], badges: [], provisional: true, sns: { x: "https://x.com/iLiFE_mini", instagram: "", tiktok: "" } },
  { id: "ilife-miki",  groupId: "ilife", name: "純嶺みき", photo: "https://ilife-heroines.com/files/member/member_20260710142024_90fbd6dae1eb9619de83eb431c8ed4646a508118186a4.jpg", birthdate: "2003-04-12",   color: "紫色", birthday: "4月12日", birthMonth: 4, birthplace: "神奈川県", heightCm: 164, types: ["清楚", "クール"], badges: [], provisional: true, sns: { x: "https://x.com/iLiFE_sumire", instagram: "", tiktok: "" } },
  { id: "ilife-mamu",  groupId: "ilife", name: "小熊まむ", photo: "https://ilife-heroines.com/files/member/member_20260710142012_f33fd6572aeb67381c5685fa205de5256a50810c302ed.jpg", birthdate: "2004-11-23",   color: "オレンジ", birthday: "11月23日", birthMonth: 11, birthplace: "長野県", heightCm: 168, types: ["癒し系", "王道かわいい"], badges: [], provisional: true, sns: { x: "https://x.com/iLiFE_koguma", instagram: "", tiktok: "" } },
  { id: "ilife-miyu",  groupId: "ilife", name: "真守みゅう", photo: "https://ilife-heroines.com/files/member/member_20260710141649_c84e5cee38cffef35cdcb4d088e464816a50804185e94.jpg", birthdate: "", color: "ピンク", birthday: "10月6日", birthMonth: 10, birthplace: "三重県", heightCm: 162, types: ["王道かわいい", "癒し系"], badges: [], joined: "2026-05-30", isNew: true, provisional: true, sns: { x: "https://x.com/iLiFE_mew", instagram: "", tiktok: "" } },

  // ---------- FRUITS ZIPPER（2026-12-06に公式発表ベースで確認。松本かれんの身長は158cm：アソビシステム公式・2022年デビュー発表・モデルプレス取材で一致。Wikipediaのみ159cmで出典なし） ----------
  { id: "fz-amane",  groupId: "fruitszipper", name: "月足天音", photo: "https://asobisystem.com/wp-content/uploads/2022/07/tsukiashi_fz2026_web-683x1024.jpg", birthdate: "1999-10-26",   color: "赤", birthday: "10月26日", birthMonth: 10, birthplace: "福岡県", heightCm: 153, types: ["王道かわいい", "元気"], badges: ["人気", "本日ライブ"], provisional: true, sns: { x: "https://x.com/amane_fz1026", instagram: "https://www.instagram.com/am1026_official", tiktok: "https://www.tiktok.com/@am1026_official" } },
  { id: "fz-suzuka", groupId: "fruitszipper", name: "鎮西寿々歌", photo: "https://asobisystem.com/wp-content/uploads/2022/07/chinzei_fz2026_web-683x1024.jpg", birthdate: "1998-11-24", color: "オレンジ", birthday: "11月24日", birthMonth: 11, birthplace: "兵庫県", heightCm: 163, types: ["元気", "癒し系"], badges: [], provisional: true, sns: { x: "https://x.com/suzuka_fz1124", instagram: "https://www.instagram.com/tarasuzuka24", tiktok: "" } },
  { id: "fz-yui",    groupId: "fruitszipper", name: "櫻井優衣", photo: "https://asobisystem.com/wp-content/uploads/2022/07/sakurai_fz2026_web-683x1024.jpg", birthdate: "2000-02-21",   color: "ミントグリーン", birthday: "2月21日", birthMonth: 2, birthplace: "東京都", heightCm: 157, types: ["王道かわいい", "清楚"], badges: [], provisional: true, sns: { x: "https://x.com/yui_fz0221", instagram: "https://www.instagram.com/yui.sakurai_7", tiktok: "https://www.tiktok.com/@sakuraiyui2" } },
  { id: "fz-runa",   groupId: "fruitszipper", name: "仲川瑠夏", photo: "https://asobisystem.com/wp-content/uploads/2022/07/nakagawa_fz2026_web-683x1024.jpg", birthdate: "1997-07-03",   color: "紫", birthday: "7月3日", birthMonth: 7, birthplace: "神奈川県", heightCm: 154, types: ["元気", "クール"], badges: [], provisional: true, sns: { x: "https://x.com/luna_fz0703", instagram: "https://www.instagram.com/luna_7373", tiktok: "https://www.tiktok.com/@luna_luna073" } },
  { id: "fz-mana",   groupId: "fruitszipper", name: "真中まな", photo: "https://asobisystem.com/wp-content/uploads/2022/07/manaka_fz2026_web-683x1024.jpg", birthdate: "1999-04-22",   color: "水色", birthday: "4月22日", birthMonth: 4, birthplace: "神奈川県", heightCm: 163, types: ["清楚", "癒し系"], badges: [], provisional: true, sns: { x: "https://x.com/manafy_fz0422", instagram: "https://www.instagram.com/manafy_baby", tiktok: "https://www.tiktok.com/@manafy_fz0422" } },
  { id: "fz-karen",  groupId: "fruitszipper", name: "松本かれん", photo: "https://asobisystem.com/wp-content/uploads/2022/07/matsumoto_fz2026_web-683x1024.jpg", birthdate: "2002-03-28", color: "ベビーピンク", birthday: "3月28日", birthMonth: 3, birthplace: "千葉県", heightCm: 158, types: ["王道かわいい", "癒し系"], badges: [], provisional: true, sns: { x: "https://x.com/karen_fz0328", instagram: "https://www.instagram.com/__matsumotokaren", tiktok: "https://www.tiktok.com/@__matsumotokaren" } },
  { id: "fz-noel",   groupId: "fruitszipper", name: "早瀬ノエル", photo: "https://asobisystem.com/wp-content/uploads/2022/07/hayase_fz2026_web-683x1024.jpg", birthdate: "2003-12-29", color: "黄色", birthday: "12月29日", birthMonth: 12, birthplace: "ドイツ・ミュンヘン", heightCm: 156, types: ["クール", "大人っぽい"], badges: [], provisional: true, sns: { x: "https://x.com/noel_fz1229", instagram: "https://www.instagram.com/noel_hayase", tiktok: "https://www.tiktok.com/@hysnl1229" } },

  // ---------- CUTIE STREET（2026-12-06にアソビシステム公式発表2024-07-30ベースで確認） ----------
  { id: "cs-risa",   groupId: "cutiestreet", name: "古澤里紗", photo: "https://asobisystem.com/wp-content/uploads/2024/07/CS_furusawa-681x1024.jpg", birthdate: "2000-11-08", color: "黄色", birthday: "11月8日", birthMonth: 11, birthplace: "熊本県", heightCm: 158, types: ["クール", "大人っぽい"], badges: ["人気"], provisional: true, sns: { x: "https://x.com/risa_cs1108", instagram: "https://www.instagram.com/fuuuuu_ri", tiktok: "https://www.tiktok.com/@fuuuuu_ri" } },
  { id: "cs-aika",   groupId: "cutiestreet", name: "佐野愛花", photo: "https://asobisystem.com/wp-content/uploads/2024/07/CS_sano_260129_0539_0227-684x1024.jpg", birthdate: "2000-11-26", color: "赤色", birthday: "11月26日", birthMonth: 11, birthplace: "東京都", heightCm: 151, types: ["王道かわいい", "元気"], badges: [], provisional: true, sns: { x: "https://x.com/aika_cs1126", instagram: "https://www.instagram.com/aika.sano_official", tiktok: "https://www.tiktok.com/@aika_sano_" } },
  { id: "cs-kana",   groupId: "cutiestreet", name: "板倉可奈", photo: "https://asobisystem.com/wp-content/uploads/2024/07/CS_itakura-683x1024.jpg", birthdate: "2001-11-11", color: "ミントグリーン", birthday: "11月11日", birthMonth: 11, birthplace: "千葉県", heightCm: 157, types: ["元気", "王道かわいい"], badges: [], provisional: true, sns: { x: "https://x.com/kana_cs1111", instagram: "https://www.instagram.com/kana.sii.i", tiktok: "https://www.tiktok.com/@kana.sii.i" } },
  { id: "cs-ayano",  groupId: "cutiestreet", name: "増田彩乃", photo: "https://asobisystem.com/wp-content/uploads/2024/07/CS_masuda_260129_0324_0227-688x1024.jpg", birthdate: "2003-05-26", color: "青色", birthday: "5月26日", birthMonth: 5, birthplace: "愛知県", heightCm: 156, types: ["清楚", "癒し系"], badges: [], provisional: true, sns: { x: "https://x.com/ayano_cs0526", instagram: "https://www.instagram.com/m_ayano26", tiktok: "https://www.tiktok.com/@m_ayano26" } },
  { id: "cs-emiru",  groupId: "cutiestreet", name: "川本笑瑠", photo: "https://asobisystem.com/wp-content/uploads/2024/07/CS_kawamoto_0540_0227-683x1024.jpg", birthdate: "2002-04-22", color: "オレンジ", birthday: "4月22日", birthMonth: 4, birthplace: "神奈川県", heightCm: 149, types: ["王道かわいい", "元気"], badges: [], provisional: true, sns: { x: "https://x.com/emiru_cs0422", instagram: "https://www.instagram.com/_emiru._", tiktok: "https://www.tiktok.com/@_emiru._" } },
  { id: "cs-miyu",   groupId: "cutiestreet", name: "梅田みゆ", photo: "https://asobisystem.com/wp-content/uploads/2024/07/CS_umeda_260129_0214_0227-685x1024.jpg", birthdate: "2004-09-13", color: "水色", birthday: "9月13日", birthMonth: 9, birthplace: "熊本県", heightCm: 150, types: ["クール", "清楚"], badges: [], provisional: true, sns: { x: "https://x.com/miyu_cs0913", instagram: "https://www.instagram.com/miyu_.0913", tiktok: "https://www.tiktok.com/@miyu_ume" } },
  { id: "cs-nagisa", groupId: "cutiestreet", name: "真鍋凪咲", photo: "https://asobisystem.com/wp-content/uploads/2024/07/CS_manabe_260129_0409_0227-687x1024.jpg", birthdate: "2004-06-28", color: "紫色", birthday: "6月28日", birthMonth: 6, birthplace: "神奈川県", heightCm: 161, types: ["大人っぽい", "クール"], badges: [], provisional: true, sns: { x: "https://x.com/nagisa_cs0628", instagram: "https://www.instagram.com/nagisa_manabe", tiktok: "https://www.tiktok.com/@nagisa_manabe" } },
  { id: "cs-haruka", groupId: "cutiestreet", name: "桜庭遥花", photo: "https://asobisystem.com/wp-content/uploads/2024/07/CS_sakuraba_260129_0305_0226_02-680x1024.jpg", birthdate: "2006-01-29", color: "ピンク", birthday: "1月29日", birthMonth: 1, birthplace: "北海道", heightCm: 154, types: ["王道かわいい", "癒し系"], badges: [], provisional: true, sns: { x: "https://x.com/haruka_cs0129", instagram: "https://www.instagram.com/pa___.ru", tiktok: "" } },

  // ---------- CANDY TUNE（公開プロフィールで確認できた項目まで記入） ----------
  { id: "ct-rino",    groupId: "candytune", name: "福山梨乃", photo: "https://asobisystem.com/wp-content/uploads/2023/03/fukuyama_profile-768x1024.jpg", birthdate: "1997-12-24",   color: "水色",         birthday: "12月24日", birthMonth: 12, birthplace: "東京都",   heightCm: 155,   types: ["大人っぽい", "クール"], badges: ["人気", "本日ライブ"], provisional: true, sns: { x: "https://x.com/rino_ct1224", instagram: "https://www.instagram.com/rinomaru_", tiktok: "https://www.tiktok.com/@rinomaru_" } },
  { id: "ct-nanako",  groupId: "candytune", name: "小川奈々子", photo: "https://asobisystem.com/wp-content/uploads/2023/03/ogawa_profile-768x1024.jpg", birthdate: "1999-10-01", color: "ミントグリーン", birthday: "10月1日",  birthMonth: 10, birthplace: "北海道",   heightCm: 160,   types: ["清楚", "癒し系"], badges: [], provisional: true, sns: { x: "https://x.com/nachico_ct1001", instagram: "https://www.instagram.com/__nchisan__", tiktok: "https://www.tiktok.com/@__nachisan__" } },
  { id: "ct-bibian",  groupId: "candytune", name: "村川緋杏", photo: "https://asobisystem.com/wp-content/uploads/2023/03/murakawa_profile-768x1024.jpg", birthdate: "1999-12-03",   color: "ピンク",       birthday: "12月3日",  birthMonth: 12, birthplace: "福岡県",   heightCm: 158,   types: ["元気", "王道かわいい"], badges: [], provisional: true, sns: { x: "https://x.com/bibian_ct1203", instagram: "https://www.instagram.com/murakawabibiann", tiktok: "https://www.tiktok.com/@murakawabibiann" } },
  { id: "ct-natsu",   groupId: "candytune", name: "南なつ", photo: "https://asobisystem.com/wp-content/uploads/2023/03/minami_profile-768x1024.jpg", birthdate: "2001-03-17",     color: "オレンジ",     birthday: "3月17日",  birthMonth: 3,  birthplace: "東京都",   heightCm: 156,   types: ["元気", "癒し系"], badges: [], provisional: true, sns: { x: "https://x.com/natsu_ct0317", instagram: "https://www.instagram.com/nattanntan", tiktok: "https://www.tiktok.com/@nattanntan" } },
  { id: "ct-kotomi",  groupId: "candytune", name: "立花琴未", photo: "https://asobisystem.com/wp-content/uploads/2023/03/tachibana_profile-768x1024.jpg", birthdate: "2002-05-25",   color: "赤",           birthday: "5月25日",  birthMonth: 5,  birthplace: "福岡県",   heightCm: 165,   types: ["大人っぽい", "清楚"], badges: [], provisional: true, sns: { x: "https://x.com/kotomi_ct0525", instagram: "https://www.instagram.com/kotomi_5chan", tiktok: "https://www.tiktok.com/@kotomi_5chan" } },
  { id: "ct-shizuka", groupId: "candytune", name: "宮野静", photo: "https://asobisystem.com/wp-content/uploads/2023/03/miyano_profile-768x1024.jpg", birthdate: "2002-05-30",     color: "紫",           birthday: "5月30日",  birthMonth: 5,  birthplace: "神奈川県", heightCm: 157,   types: ["清楚", "クール"], badges: [], provisional: true, sns: { x: "https://x.com/shizuka_ct0530", instagram: "https://www.instagram.com/miyano_shizuka", tiktok: "https://www.tiktok.com/@miyano_shicha" } },
  { id: "ct-mizuki",  groupId: "candytune", name: "桐原美月", photo: "https://asobisystem.com/wp-content/uploads/2023/03/kirihara_profile-768x1024.jpg", birthdate: "2003-02-21",   color: "青",           birthday: "2月21日",  birthMonth: 2,  birthplace: "茨城県",   heightCm: 151,   types: ["王道かわいい", "元気"], badges: [], provisional: true, sns: { x: "https://x.com/mizuki_ct0221", instagram: "https://www.instagram.com/kirihara_mizuki", tiktok: "https://www.tiktok.com/@kirihara_mizuki" } },

  // ---------- のんふぃく！（公開プロフィールで確認できた項目まで記入） ----------
  { id: "nf-haruka", groupId: "nonfic", name: "恋星はるか", photo: "", birthdate: "2001-10-07", color: "ピンク", birthday: "10月7日",  birthMonth: 10, birthplace: "沖縄県",   heightCm: 148,   types: ["王道かわいい", "元気"], badges: ["人気"], provisional: true, sns: { x: "https://x.com/Haru_nonfic", instagram: "", tiktok: "" } },
  { id: "nf-piano",  groupId: "nonfic", name: "水瀬ぴあの", photo: "", birthdate: "1996-08-10", color: "水色",   birthday: "8月10日",  birthMonth: 8,  birthplace: "フィリピン", heightCm: 160, types: ["大人っぽい", "癒し系"], badges: [], provisional: true, sns: { x: "https://x.com/Piano_nonfic", instagram: "", tiktok: "" } },
  { id: "nf-touka",  groupId: "nonfic", name: "永月十華", photo: "", birthdate: "2001-10-01",   color: "黄色",   birthday: "10月1日",  birthMonth: 10, birthplace: "北海道",   heightCm: 153,   types: ["元気", "癒し系"], badges: [], provisional: true, sns: { x: "https://x.com/Touka_nonfic", instagram: "", tiktok: "" } },
  { id: "nf-marin",  groupId: "nonfic", name: "海まりん", photo: "", birthdate: "1999-12-29",   color: "緑色",   birthday: "12月29日", birthMonth: 12, birthplace: "北海道",   heightCm: 156.5, types: ["清楚", "大人っぽい"], badges: [], provisional: true, sns: { x: "https://x.com/Marin_nonfic", instagram: "", tiktok: "" } },
  { id: "nf-korune", groupId: "nonfic", name: "こるね", photo: "", birthdate: "2002-04-23",     color: "赤色",   birthday: "4月23日",  birthMonth: 4,  birthplace: "神奈川県", heightCm: 158,   types: ["元気", "王道かわいい"], badges: [], provisional: true, sns: { x: "https://x.com/colne_icol", instagram: "", tiktok: "" } },
  { id: "nf-niina",  groupId: "nonfic", name: "澪織にいな", photo: "", birthdate: "2008-03-02", color: "青色",   birthday: "3月2日",   birthMonth: 3,  birthplace: "愛知県",   heightCm: 167,   types: ["クール", "清楚"], badges: [], provisional: true, sns: { x: "https://x.com/Niina_nonfic", instagram: "", tiktok: "" } },
  { id: "nf-amu",    groupId: "nonfic", name: "香月あむ", photo: "", birthdate: "2001-01-30",   color: "紫色",   birthday: "1月30日",  birthMonth: 1,  birthplace: "埼玉県",   heightCm: 158,   types: ["クール", "大人っぽい"], badges: [], provisional: true, sns: { x: "https://x.com/Amu_nonfic", instagram: "", tiktok: "" } },
  { id: "nf-kokoa",  groupId: "nonfic", name: "小枝ここあ", photo: "", birthdate: "2010-02-14", color: "オレンジ", birthday: "2月14日",  birthMonth: 2,  birthplace: "",         heightCm: 160,   types: ["元気", "王道かわいい"], badges: [], provisional: true, sns: { x: "https://x.com/Cocoa_nonfic", instagram: "", tiktok: "" } },
  { id: "nf-miruku", groupId: "nonfic", name: "砂糖みるく", photo: "", birthdate: "2011-11-05", color: "白色",   birthday: "11月5日",  birthMonth: 11, birthplace: "",         heightCm: 155,   types: ["王道かわいい", "癒し系"], badges: [], provisional: true, sns: { x: "https://x.com/Milk_nonfic", instagram: "", tiktok: "" } },
];

// ============================================================
// LIVES — ライブ予定（唯一の管理場所）
// ここを直すだけで、トップの速報バー／
// グループ詳細・メンバー詳細の「次のライブ」／ライブ予定ページ（#/lives）
// のすべてに反映されます。
// ※ライブ予定の一覧はトップには置かず、#/lives（ヘッダーの「ライブ予定」）でのみ表示します。
//
// 記入ルール:
// - 公式サイト・公式ニュース・公式チケットページで確認できた公演だけ入れる。
//   日付・会場・時間を推測で書かない。未確認の項目は "" のままにする。
// - sourceUrl には確認した公式ページのURLを必ず入れる。
// - checkedAt には確認した日（"YYYY-MM-DD"）を入れる。
// - 終わった公演は消さなくてよい（表示側で過去分は自動で隠れる）。
// - 同じフェス等に複数グループが出る場合は、グループごとに1件ずつ入れる。
// ============================================================
const LIVES = [
  // ---------- CANDY TUNE ----------
  { id: "live-ct-20261208-tokyo", date: "2026-12-08", groupId: "candytune", title: "CANDY TUNE JAPAN TOUR 2026 - AUTUMN - 東京公演", venue: "東京ガーデンシアター", area: "東京", openTime: "", startTime: "", ticketUrl: "", sourceUrl: "https://candytune.asobisystem.com/live_information/detail/40742", checkedAt: "2026-12-08" },
  { id: "live-ct-20261209-tokyo", date: "2026-12-09", groupId: "candytune", title: "CANDY TUNE JAPAN TOUR 2026 - AUTUMN - 東京公演", venue: "東京ガーデンシアター", area: "東京", openTime: "", startTime: "", ticketUrl: "", sourceUrl: "https://candytune.asobisystem.com/live_information/detail/40743", checkedAt: "2026-12-08" },
  { id: "live-ct-20261212-session1", date: "2026-12-12", groupId: "candytune", title: "KAWAII LAB. Christmas SESSION 2026 Day1", venue: "有明アリーナ", area: "東京", openTime: "", startTime: "", ticketUrl: "", sourceUrl: "https://candytune.asobisystem.com/live_information/schedule/list", checkedAt: "2026-12-08" },
  { id: "live-ct-20261216-rino", date: "2026-12-16", groupId: "candytune", title: "福山梨乃 生誕祭2026", venue: "", area: "東京", openTime: "", startTime: "", ticketUrl: "", sourceUrl: "https://candytune.asobisystem.com/live_information/schedule/list", checkedAt: "2026-12-08" },

  // ---------- FRUITS ZIPPER ----------
  { id: "live-fz-20261212-session", date: "2026-12-12", groupId: "fruitszipper", title: "KAWAII LAB. Christmas SESSION 2026", venue: "有明アリーナ", area: "東京", openTime: "", startTime: "", ticketUrl: "", sourceUrl: "https://fruitszipper.asobisystem.com/live_information/detail/42961", checkedAt: "2026-12-08" },
  { id: "live-fz-20261213-session", date: "2026-12-13", groupId: "fruitszipper", title: "KAWAII LAB. Christmas SESSION 2026", venue: "有明アリーナ", area: "東京", openTime: "", startTime: "", ticketUrl: "", sourceUrl: "https://fruitszipper.asobisystem.com/live_information/detail/42961", checkedAt: "2026-12-08" },
  { id: "live-fz-20261217-noel", date: "2026-12-17", groupId: "fruitszipper", title: "FRUITS ZIPPER 早瀬ノエル 生誕祭 2026", venue: "SGCホール有明", area: "東京", openTime: "17:30", startTime: "19:00", ticketUrl: "", sourceUrl: "https://fruitszipper.asobisystem.com/live_information/detail/46190", checkedAt: "2026-12-08" },
  { id: "live-fz-20261226-cdj", date: "2026-12-26", groupId: "fruitszipper", title: "COUNTDOWN JAPAN 26/27", venue: "幕張メッセ", area: "千葉", openTime: "", startTime: "", ticketUrl: "", sourceUrl: "https://fruitszipper.asobisystem.com/live_information/schedule/list", checkedAt: "2026-12-08" },

  // ---------- CUTIE STREET ----------
  { id: "live-cs-20261212-session1", date: "2026-12-12", groupId: "cutiestreet", title: "KAWAII LAB. Christmas SESSION 2026 Day1", venue: "有明アリーナ", area: "東京", openTime: "15:00", startTime: "17:00", ticketUrl: "", sourceUrl: "https://cutiestreet.asobisystem.com/live_information/detail/46376", checkedAt: "2026-12-08" },
  { id: "live-cs-20261213-session2", date: "2026-12-13", groupId: "cutiestreet", title: "KAWAII LAB. Christmas SESSION 2026 Day2", venue: "有明アリーナ", area: "東京", openTime: "", startTime: "", ticketUrl: "", sourceUrl: "https://cutiestreet.asobisystem.com/live_information/schedule/list", checkedAt: "2026-12-08" },
  { id: "live-cs-20261227-cdj", date: "2026-12-27", groupId: "cutiestreet", title: "COUNTDOWN JAPAN 26/27", venue: "幕張メッセ国際展示場", area: "千葉", openTime: "", startTime: "", ticketUrl: "", sourceUrl: "https://cutiestreet.asobisystem.com/live_information/schedule/list", checkedAt: "2026-12-08" },

  // ---------- iLiFE! ----------
  { id: "live-ilife-20261215-osaka", date: "2026-12-15", groupId: "ilife", title: "iLiVE! TOUR OSAKA", venue: "Zepp Namba", area: "大阪", openTime: "12:00", startTime: "13:00", ticketUrl: "https://ticketdive.com/event/iLiVE1215", sourceUrl: "https://ticketdive.com/event/iLiVE1215", checkedAt: "2026-12-08" },
  { id: "live-ilife-20261220-sister", date: "2026-12-20", groupId: "ilife", title: "SiSTER!!!!! 2部（iLiFE!／のんふぃく！）", venue: "Shibuya LOVEZ", area: "東京", openTime: "17:00", startTime: "18:00", ticketUrl: "https://ticketdive.com/event/sister1220", sourceUrl: "https://ticketdive.com/event/sister1220", checkedAt: "2026-12-08" },
  { id: "live-ilife-20261224-xmas1", date: "2026-12-24", groupId: "ilife", title: "HEROINES X'mas 2026 DAY1", venue: "Kanadevia Hall", area: "東京", openTime: "9:30", startTime: "10:15", ticketUrl: "https://ticketdive.com/event/HEROINES-Xmas-26122425", sourceUrl: "https://ticketdive.com/event/HEROINES-Xmas-26122425", checkedAt: "2026-12-08" },
  { id: "live-ilife-20261225-xmas2", date: "2026-12-25", groupId: "ilife", title: "HEROINES X'mas 2026 DAY2", venue: "Kanadevia Hall", area: "東京", openTime: "9:30", startTime: "10:15", ticketUrl: "https://ticketdive.com/event/HEROINES-Xmas-26122425", sourceUrl: "https://ticketdive.com/event/HEROINES-Xmas-26122425", checkedAt: "2026-12-08" },

  // ---------- のんふぃく！ ----------
  { id: "live-nonfic-20261220-sister", date: "2026-12-20", groupId: "nonfic", title: "SiSTER!!!!! 2部（iLiFE!／のんふぃく！）", venue: "Shibuya LOVEZ", area: "東京", openTime: "17:00", startTime: "18:00", ticketUrl: "https://ticketdive.com/event/sister1220", sourceUrl: "https://ticketdive.com/event/sister1220", checkedAt: "2026-12-08" },
  { id: "live-nonfic-20261224-xmas1", date: "2026-12-24", groupId: "nonfic", title: "HEROINES X'mas 2026 DAY1", venue: "Kanadevia Hall", area: "東京", openTime: "9:30", startTime: "10:15", ticketUrl: "https://ticketdive.com/event/HEROINES-Xmas-26122425", sourceUrl: "https://ticketdive.com/event/HEROINES-Xmas-26122425", checkedAt: "2026-12-08" },
];
