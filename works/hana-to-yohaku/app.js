const catalog = [
  ["春を束ねて","ミモザとユーカリの小さな花束",3300,"yellow",["お礼","自宅用"]],
  ["静かな朝","白いトルコキキョウとユーカリ",4400,"white",["お礼","誕生日"]],
  ["桃色の手紙","淡いピンクのラナンキュラス",5500,"pink",["誕生日","お礼"]],
  ["深紅のドレス","赤バラとバーガンディの花材",8800,"red",["記念日","誕生日"]],
  ["紫の余韻","リシアンサスとスターチス",4950,"violet",["お礼","自宅用"]],
  ["花のカーニバル","ガーベラと季節の花のミックス",6600,"mixed",["お祝い","誕生日"]],
  ["ひまわりの昼下がり","ヒマワリと香りのあるグリーン",5500,"yellow",["誕生日","お祝い"]],
  ["白百合の窓辺","白ユリとリキュウソウ",6600,"white",["お祝い","自宅用"]],
  ["いちごミルク","ピンクのガーベラと小花",3850,"pink",["誕生日","自宅用"]],
  ["冬の赤","赤いアマリリスとヒムロ杉",7700,"red",["記念日","お祝い"]],
  ["藤色の便箋","淡紫のスイートピーと小花",4400,"violet",["お礼","誕生日"]],
  ["マルシェの朝","色違いのチューリップを束ねた作例",4950,"mixed",["誕生日","自宅用"]],
  ["レモンの光","黄色のフリージアと白い小花",3850,"yellow",["お礼","自宅用"]],
  ["すずらんの小径","スズラン風の白い小花とグリーン",3850,"white",["自宅用","お礼"]],
  ["優しい約束","ピンクのカーネーションとユーカリ",4400,"pink",["記念日","お礼"]],
  ["ルビーの花束","赤いダリアと濃色の葉もの",6600,"red",["記念日","お祝い"]],
  ["宵の庭","紫のアネモネと銀葉",5500,"violet",["記念日","誕生日"]],
  ["晴れの日","ピンク・オレンジ・白のバラ",8800,"mixed",["お祝い","記念日"]],
  ["金色の小径","黄バラとソリダゴ",6050,"yellow",["お礼","お祝い"]],
  ["雪解けの緑","白いカラーと深緑の葉",7700,"white",["記念日","お祝い"]],
  ["桜色の窓","ピンクのストックとスイートピー",4950,"pink",["お礼","自宅用"]],
  ["夕陽のリボン","赤いチューリップと季節の葉もの",4950,"red",["誕生日","記念日"]],
  ["ラベンダーの風","紫のデルフィニウムと白い小花",6050,"violet",["お祝い","記念日"]],
  ["季節の詰め合わせ","ダリア、マム、ガーベラを合わせた作例",7700,"mixed",["お祝い","誕生日"]]
];
const paints={red:[0,'#fcebe5','#942f22'],white:[1,'#eef2e6','#385535'],yellow:[2,'#fff7d9','#694806'],violet:[3,'#f1ecf8','#593175'],pink:[4,'#fff0f2','#933a57'],mixed:[5,'#e8f4f6','#235269'],'':[0,'white','#732f25']}
const cost=document.getElementById('cost'),use=document.getElementById('use'),more=document.getElementById('more')
let tone='',limit=6
function filterFlowers(){
 const matches=catalog.filter(([, ,price,key,why])=>(!tone||tone===key)&&price/5<=+cost.value&&(!use.value||why.includes(use.value)))
 document.querySelector('output').value=matches.length?matches.length+' 束　／　税込参考価格':'該当なし。条件を一つ外してみてください。'
 document.querySelector('.paper ol').replaceChildren(...matches.slice(0,limit).map(item=>{
 const [name,what,price]=item
 const line=document.createElement('li'), open=document.createElement('button')
 open.innerHTML='<strong>'+name+'</strong><span>'+what+'　'+(price/5).toLocaleString('ja-JP')+'円〜</span>'
 open.setAttribute('aria-haspopup','dialog')
 open.onclick=()=>seeFlower(catalog.indexOf(item))
 line.append(open)
 return line
 }))
 more.hidden=matches.length<=limit
}
const colors=[...document.querySelectorAll('#tones button')]
colors.forEach(btn=>{
 btn.style.setProperty('--swatch',paints[btn.dataset.tone][2])
 btn.onclick=()=>{
 tone=btn.dataset.tone
 const [id,wash,ink]=paints[tone]
 document.body.style.setProperty('--wash',wash);document.body.style.setProperty('--tone',ink)
 document.querySelectorAll('#stem,.paper img').forEach(img=>{img.src='stem'+id+'.webp';img.alt=['ポピー','白いバラ','ラナンキュラス','アネモネ','チューリップ','デルフィニウム'][id]})
 colors.forEach(el=>el.setAttribute('aria-pressed',el===btn))
 limit=6;filterFlowers()
 }
})
cost.onchange=use.onchange=()=>{limit=6;filterFlowers()}
more.onclick=()=>{limit+=6;filterFlowers()}
colors[0].click()
document.querySelector('.act').onclick=()=>document.querySelector('#notice').showModal()

function seeFlower(index){
 const [name,description,price]=catalog[index]
 get('chosen').textContent=name
 const picture=new Image()
 picture.alt=name+'の参考写真'
 picture.width=506;picture.height=506
 picture.className=[3,7,18,20,22,23].includes(index)?'small-print':'large-print'
 picture.src='b'+index+'.webp'
 get('photo').replaceChildren(picture)
 get('details').textContent=description+'　'+money(demoPrice(price))+'〜（参考）'
 get('askThis').onclick=()=>{get('bouquet').close();openChat();submitQuestion(name+'について教えてください')}
 get('bouquet').showModal()
 get('bouquet').scrollTop=0
}
document.querySelector('.dismiss').onclick=()=>document.getElementById('bouquet').close()
const get = (id) => document.getElementById(id);
const marketShare = 0.20;
const money = (value) => new Intl.NumberFormat("ja-JP").format(value) + "円";
const demoPrice = (marketPrice) => Math.round(marketPrice * marketShare);
const mimosaMarketPrice = 3300;
const mimosaPrice = money(demoPrice(mimosaMarketPrice));
const sample = {
  title: "ミモザとユーカリ、春の小さな花束",
  caption: "小さな黄色の花をユーカリと合わせて。春の贈りものに。",
  draft: "黄色いミモザと香りのあるユーカリを合わせた、季節の花束をご紹介します。お礼の贈りものや、自宅で飾る一束に。",
  example: "ミモザの小さな花束は" + mimosaPrice + "から。取り置きは受け取りの前日18時までにご相談ください。入荷状況により内容が変わります。"
};
const palettes = {
  yellow: "黄色系", white: "白・緑系", pink: "ピンク系",
  red: "赤系", violet: "紫系", mixed: "ミックス"
};
const bouquets = catalog.map(([name,description,marketPrice,palette,occasions],index) => ({
  name,description,palette,occasions,colors:palettes[palette],
  price:demoPrice(marketPrice),image:index===0
}));
const key = "hana-to-yohaku-demo-v1";
let published = null;
try { published = JSON.parse(localStorage.getItem(key)); } catch { /* The demo can also run in memory. */ }
if (published?.note === sample.example.replace(mimosaPrice, "2,800円")) {
  published.note = sample.example;
}
let imported = false;
const dateIn = (days = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,"0"), String(date.getDate()).padStart(2,"0")].join("-");
};
function isCurrent(post, today = dateIn()) {
  return Boolean(post && /^\d{4}-\d{2}-\d{2}$/.test(post.expiry) && today <= post.expiry);
}
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function showPage(studio) {
  get("studio").hidden = !studio;
  get("store").hidden = studio;
  get("switch").textContent = studio ? "お店に戻る" : "店主の編集室";
  window.scrollTo(0,0);
}
get("switch").onclick = () => {
  if (location.hash) history.replaceState(null, "", location.href.split("#")[0]);
  showPage(get("studio").hidden);
};
get("home").onclick = () => showPage(false);
document.querySelectorAll("[data-store]").forEach(link => link.onclick = () => showPage(false));
get("viewPost").onclick = () => showPage(false);
function renderJournal() {
  const target = get("articles");
  if (!isCurrent(published)) {
    target.replaceChildren(element("p","現在掲載中の花だよりはありません。","muted"));
    return;
  }
  const article = element("article");
  article.id = "mimosa-news";
  article.append(element("h3",published.title), element("p",published.draft || sample.draft),
    element("p",published.note), element("p","掲載期限 " + published.expiry.replaceAll("-","/"),"muted"));
  target.replaceChildren(article);
}
function updateSteps() {
  const done = isCurrent(published) ? 3 : imported ? (get("note").value.trim() ? 2 : 1) : 0;
  Array.from(get("steps").children).forEach((step,index) => {
    step.classList.toggle("done",index < done);
    step.setAttribute("aria-label",(index < done ? "完了 " : "未完了 ") + step.textContent);
  });
  get("viewPost").hidden = !isCurrent(published);
}
get("import").onclick = () => {
  imported = true;
  get("editor").querySelector("fieldset").disabled = false;
  get("title").value = sample.title;
  get("draft").value = sample.draft;
  get("expiry").value = dateIn(14);
  get("expiry").min = dateIn();
  get("status").textContent = "投稿を取り込みました。店主のひと言を足して記事に反映できます。";
  get("note").focus();
  updateSteps();
};
get("example").onclick = () => { get("note").value = sample.example; updateSteps(); };
get("note").oninput = updateSteps;
get("editor").onsubmit = (event) => {
  event.preventDefault();
  const title = get("title").value.trim();
  const draft = get("draft").value.trim();
  const note = get("note").value.trim();
  const expiry = get("expiry").value;
  if (!title || !draft || !note || expiry < dateIn()) {
    get("status").textContent = "タイトル、下書き、ひと言、本日以降の掲載期限を入力してください。";
    return;
  }
  published = {title,draft,note,expiry};
  let saved = true;
  try { localStorage.setItem(key,JSON.stringify(published)); } catch { saved = false; }
  get("status").textContent = saved ? "この端末の花だよりに反映しました。チャットでも同じ案内を使います。" : "この画面の花だよりに反映しました。再読み込みすると内容は消えます。";
  renderJournal();
  updateSteps();
};
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (Recognition && "processLocally" in Recognition.prototype) {
  const button = get("mic");
  button.hidden = false;
  button.onclick = () => {
    const recognizer = new Recognition();
    recognizer.processLocally = true;
    recognizer.lang = "ja-JP";
    recognizer.onstart = () => { button.disabled = true; get("status").textContent = "聞き取り中です。"; };
    recognizer.onresult = (event) => { get("note").value = event.results[0][0].transcript.slice(0,400); updateSteps(); };
    recognizer.onerror = () => { get("status").textContent = "音声入力を使えませんでした。手入力でも続けられます。"; };
    recognizer.onend = () => {
      button.disabled = false;
      if (get("status").textContent === "聞き取り中です。") get("status").textContent = "入力された文章を確認してください。";
    };
    try { recognizer.start(); } catch { get("status").textContent = "音声入力を開始できませんでした。"; }
  };
}

function answerText(question, post) {
  const text = question.normalize("NFKC");
  const current = isCurrent(post);
  const bouquet = bouquets.find(item => text.includes(item.name));
  if (/営業時間|何時.*開/.test(text)) return {text:"営業時間は11:00〜18:00で、火・水曜が定休日です（デモ設定）。"};
  if (/住所|アクセス|最寄/.test(text)) return {text:"花綴町・枝折駅から徒歩三分。小路の奥、白い格子戸の花屋です（架空の町です）。"};
  if (/取り置き|取置|在庫|当日|ミモザ/.test(text) || bouquet?.image) {
    if (current) return {text:post.note + "\n現在の在庫や注文の確定は、実際の店舗への確認が必要です。", source:true};
    if (!/取り置き|取置|在庫|当日/.test(text)) return {text:"ミモザとユーカリを合わせた参考作例は" + mimosaPrice + "〜です。現在の入荷・取り置き情報は掲載されていません。"};
    return {text:"現在、取り置きや在庫の案内は掲載されていません。価格の目安は花束の作例をご覧ください。"};
  }
  if (bouquet) return {text:bouquet.description + "で、参考価格は" + money(bouquet.price) + "〜です。入荷によって花材が変わります。"};
  if (/黄色|3000|3,000|予算/.test(text)) return {text:"黄色系の作例「春を束ねて」は" + mimosaPrice + "〜です。ミモザとユーカリを使った参考作例です。"};
  return {text:"掲載情報からは回答できませんでした。花束の予算、営業時間、ミモザの取り置きについてお尋ねください。"};
}
function message(text, user = false, source = false) {
  const log = get("messages");
  const bubble = element("div",text,"message" + (user ? " user" : ""));
  if (source) {
    const link = element("a","出典を読む");
    link.href = "#mimosa-news";
    link.onclick = () => { get("chat").close(); showPage(false); };
    bubble.append(document.createElement("br"),link);
  }
  log.append(bubble);
  log.scrollTop = log.scrollHeight;
}
function openChat() {
  if (!get("messages").children.length) message("こんにちは。花束の予算や、掲載中の入荷情報についてご案内します。");
  get("chat").showModal();
}
function submitQuestion(value) {
  const text = value.trim();
  if (!text) return;
  message(text,true);
  const answer = answerText(text,published);
  message(answer.text,false,answer.source);
}
get("chatOpen").onclick = openChat;
get("closeChat").onclick = () => get("chat").close();
get("chatForm").onsubmit = (event) => {
  event.preventDefault();
  submitQuestion(get("question").value);
  get("question").value = "";
};
document.querySelectorAll("[data-question]").forEach(button => button.onclick = () => submitQuestion(button.dataset.question));

renderJournal();
updateSteps();
