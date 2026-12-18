/* ============================================================
   ここだけ編集すれば、プロフィール・IDカード・作品が差し替わります。
   （ビルド不要。保存してブラウザを再読み込み）
   ・画像は works/ に入れて image のファイル名を書き換える
   ・temp: true を消すと「仮画像」の表示が消える
   ============================================================ */
window.PORTFOLIO = {
  artist: {
    name: "Kasaiyuu",
    realName: "Sato junsei",               // カードの名前をタップすると入れ替わる（"" にすると機能ごと消える）
    portrait: "images/portrait.webp",      // 背景を透過した PNG / WebP
    basedIn: "YOKOHAMA",
    email: "kasaiyuu121@gmail.com",
    // ** ** で囲んだ部分が太いサンセリフ、それ以外がセリフ体になります
    intro: "**Kasaiyuu** is an artist **working with screens** and leftover interfaces. **Media art, 3D and moving image,** and record sleeves.",
  },

  card: {
    title: "ARTIST IDENTITY CARD",
    serial: "001",
    birth: "1.21",                    // カードの生年月日
    number: "0121",                    // カード番号
    note: "Opens one portfolio. Not valid for travel.",
  },

  // 音量（0〜1）。音を使わないときは両方 0
  sound: { bgm: 0.42, fx: 0.8 },

  links: [
    { label: "Instagram", handle: "@matchabentou", url: "https://www.instagram.com/matchabentou/" },
    { label: "X",         handle: "@yuu_kasai",    url: "https://x.com/yuu_kasai" },
  ],

  // type: "project"（映像・メディアアート・インスタレーション・3D） / "artwork"（コラージュ・イラスト・グラフィック）
  works: [
    { id: "junkpop", type: "artwork", title: "JunkPop Remix", en: "Cover artwork for ผ้าอ้อม99999",
      year: "2026", medium: "Graphic, record sleeve", tech: "Digital collage", image: "works/junkpop.webp", square: true,   // square: 正方形のまま、端を切らずに表示
      text: "使われなくなったデスクトップ。機能を失ったUIの、情報学ではない散らばり。",
      textEn: "A desktop nobody uses any more: interface without function, scattered in a way no system would sort it." },
  ],

  about: {
    lead: "I would rather explain my work out loud than write it down. So the work usually speaks first.",
    statement: [
      "情報をきれいに整理して見せることに、ずっと疑いがあります。使われなくなったデスクトップのように役目を終えたインターフェースには、情報学では説明できない散らばり方があります。",
      "その散らばりを映像・音・3Dや手で触れられるものとして取り出しています。",
    ],
    cv: [
      { year: "",      text: "Born in Yokohama, raised in Suzuka" },
      { year: "2026",  text: "Cover artwork, JunkPop Remix, ผ้าอ้อม99999" },
    ],
    tools: ["Blender", "Processing", "Ableton Live", "Xcode / SwiftUI"],
    household: "One miniature schnauzer",
  },

  // 過去作品。works と同じ書き方で何件でも追加できます（works の作品も自動で並びます）
  archive: [
    // { id: "old-1", title: "作品名", en: "English title", year: "2024", medium: "Video", tech: "", image: "works/old-1.webp", text: "", textEn: "" },
  ],
};
