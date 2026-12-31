// Run: node build.mjs   (writes the HTML pages into ./site)
// Name, logo and contact details live in site.config.json. Page text and stock live here.
import { readFileSync, writeFileSync } from 'node:fs';
const at = p => new URL(p, import.meta.url);
const C = JSON.parse(readFileSync(at('site.config.json'), 'utf8'));
const dots = readFileSync(at('map-dots.txt'), 'utf8');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const t = (en, ja) => `<span class="en">${en}</span><span class="ja" lang="ja">${ja}</span>`;
const name = t(esc(C.name.en), esc(C.name.ja));
const ALT = {
  'Toyota Land Cruiser 200': 'トヨタ ランドクルーザー200', 'Toyota Land Cruiser Prado': 'トヨタ ランドクルーザープラド', 'Toyota 86': 'トヨタ 86', 'Toyota Land Cruiser 60': 'トヨタ ランドクルーザー60', 'White saloon': '白のセダン', 'Land Cruiser 200, white': 'ランドクルーザー200（白）', 'Infiniti QX50': 'インフィニティ QX50', 'Red hatchback': '赤のハッチバック',
  'A red car with rear damage on a flatbed truck': '積載車に載った後部損傷の赤い車', 'A dark Toyota Land Cruiser Prado parked in Japan': '駐車場の黒いランドクルーザープラド', 'Close view of a car engine with gears and chain exposed': '自動車エンジンの内部', 'A car carrier ship at sea': '海上を進む自動車運搬船', 'White car with front corner damage': '前部を損傷した白い車', 'Stacked wrecked cars seen from above': '積み重なった事故車', 'Rows of cars parked in a large lot': '広い駐車場に並ぶ車両', 'A container ship being loaded, seen from above': '上空から見たコンテナ船の荷役', 'Container port at dusk': '夕暮れのコンテナ港', 'A wide city road in Japan lined with tall buildings': '日本の街並みと道路', 'A mechanic working under the bonnet of a car in a bright workshop': '工場でエンジンを整備する整備士', 'Cars on a Tokyo street at night': '夜の東京を走る車',
  'Engines and gearboxes': 'エンジン・ミッション', 'Electrical': '電装部品', 'Lights and body': '灯火類・外装', 'Wheels and tyres': 'ホイール・タイヤ', 'Exhaust': '排気系', 'Suspension and more': '足回り・その他',
};
const img = (f, alt, lazy = true) => `<img src="img/${f}.jpg" alt="${esc(ALT[alt] || alt)}"${lazy ? ' loading="lazy"' : ''}>`;
const ph = (f, alt) => `<div class="ph">${img(f, alt)}</div>`;
const btn = (h, en, ja, c = '') => `<a class="btn ${c}" href="${h}">${t(en, ja)}</a>`;
const tba = `<span class="tba">${t('To be added', '準備中')}</span>`;
const val = v => typeof v === 'string' ? (v ? esc(v) : tba) : (v.en || v.ja ? t(esc(v.en || v.ja), esc(v.ja || v.en)) : tba);

const mark = `<svg viewBox="248 60 520 520"><rect x="248" y="60" width="520" height="520" rx="60" fill="#f5b700"/><g fill="#1a1a1a"><path fill-rule="evenodd" d="M280 227H360C335 252 328 275 330 300H455C455 275 450 250 428 227H505C580 227 628 268 628 320.5S580 414 505 414H428C450 391 455 368 455 345H330C328 368 335 389 360 414H280ZM505 258V383C555 380 582 356 582 320.5S555 261 505 258Z"/><path d="M632 227H736V414H632C665 393 680 360 680 320.5S665 248 632 227Z"/></g></svg>`;
const nb = v => v.replace(/(\d[\d-]*)$/, '<span class="nb">$1</span>');
const tel = n => `<a href="tel:${esc(n.replace(/-/g, ''))}">${esc(n)}</a>`;
const mail = n => `<a href="mailto:${esc(n)}">${esc(n)}</a>`;
const brand = `<a class="brand" href="index.html" aria-label="${esc(C.name.ja)}"><img src="${esc(C.logo)}" alt=""><span class="en"><b>HUMER DIN</b><small>INTERNATIONAL CO., LTD.</small></span><span class="ja" lang="ja"><small>株式会社</small><b>ホメールディーヌ<wbr>インターナショナル</b></span></a>`;
const NAV = [['sell', 'Sell your car', '買取'], ['cars', 'Cars for sale', '販売車両'], ['parts', 'Parts and export', '部品・輸出'], ['company', 'Company', '会社概要']];

const page = (file, title, jt, desc, body) => writeFileSync(at(`site/${file}.html`), `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>${esc(`${jt}｜${C.name.ja}`)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#f5b700">
<script>{let l;try{l=localStorage.getItem('site-lang')}catch{}document.documentElement.lang=l||'ja'}</script>
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(mark.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'))}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="top">${brand}
<nav class="nav" id="nav" aria-label="メインメニュー">${NAV.map(([h, e, j]) => `<a href="${h}.html"${h === file ? ' aria-current="page"' : ''}>${t(e, j)}</a>`).join('')}${btn('contact.html', 'Contact us', 'お問い合わせ')}</nav>
<button class="lang" type="button" aria-label="言語切替 / Switch language">English</button>
<button class="burger" type="button" aria-label="メニュー" aria-controls="nav" aria-expanded="false"><i></i><i></i></button>
</header>
<main>
${body}
</main>
<footer class="foot"><div class="in"><div class="g">
<div>${brand}<p>${t('Used cars, trucks, heavy equipment and parts. Bought and sold in Japan, exported worldwide.', '中古車・事故車・トラック・重機の買取と販売、車両・部品の海外輸出。')}</p></div>
<ul>${NAV.concat([['contact', 'Contact', 'お問い合わせ']]).map(([h, e, j]) => `<li><a href="${h}.html">${t(e, j)}</a></li>`).join('')}</ul>
<div><p>${t('Office', '本社')}: ${t(C.address.en, nb(C.address.ja))}</p><p>TEL / FAX: ${tel(C.phone)}</p><p>${t('Factory', '工場')}: ${t(C.factory.address.en, nb(C.factory.address.ja))}</p><p>TEL: ${tel(C.factory.phone)}</p><p>${t('Email', 'メール')}: ${mail(C.email)}</p><p>${t('Used goods dealer licence', '古物商許可番号')}: ${val(C.licenceUsedGoods)}</p></div>
</div><small>© ${new Date().getFullYear()} ${name}</small></div></footer>
<script src="site.js"></script>
</body>
</html>
`);

// ---------- car drawing (side view, facing left); m = where each part travels ----------
const P = [
  ['30,70', `<path d="M400 384H700q10-14 24-14h90q14 0 18 14h130v9H832q-4 13-18 13h-90q-14 0-24-13H400z" fill="#9a9c9f"/>`, 760, 424, 'Exhaust', 'マフラー', 1],
  ['-60,-74', `<g><path d="M292 206h84l14 16v56l-16 12h-84l-12-14v-54z" fill="#abadb0"/><path d="M298 196h72v16h-72z" fill="#f5b700"/><path d="M304 226h60v8h-60zm0 16h60v8h-60z" fill="#7c7e82"/><circle cx="284" cy="266" r="17" fill="#4a4d52"/><circle cx="284" cy="266" r="7" fill="#e6e6e4"/><circle cx="286" cy="230" r="10" fill="#4a4d52"/></g>`, 430, 232, 'Engine', 'エンジン'],
  ['-60,0', `<path d="M264 232C320 214 390 204 452 202l-3 170h-67c0-56-36-102-82-102-14 0-28 4-38 10l-16-12c12-6 18-18 18-36z" fill="#f5b700"/><path d="M382 372c0-20-4-38-11-54l79-10-1 64z" fill="#cf9a00"/>`, 0],
  ['-90,-150', `<path d="M178 236c32-30 152-52 268-50l6 14c-72 4-152 14-188 30z" fill="#ffcf40"/><path d="M178 236l86-6c36-16 116-26 188-30l-2-5c-90 4-180 14-272 41z" fill="#cf9a00"/>`, 310, 174, 'Bonnet', 'ボンネット'],
  ['-125,24', `<path d="M172 262c-16 28-22 68-12 106h62c2-38 18-68 40-82l-12-16z" fill="#f5b700"/><path d="M158 322h72l-7 46h-63c-4-16-4-32-2-46z" fill="#4a4d52"/>`, 196, 398, 'Front bumper', 'バンパー'],
  ['-140,-36', `<path d="M176 240l86-8c0 20-16 34-36 36l-52-8z" fill="#ffe9a8"/><circle cx="210" cy="250" r="11" fill="#fff"/>`, 196, 222, 'Headlight', 'ヘッドライト'],
  ['-38,-66', `<path d="M456 190l86-82 14 10-80 74z" fill="#7fb3ba"/>`, 493, 86, 'Windscreen', 'ガラス', 1],
  ['25,-88', `<path d="M540 100c100-18 260-16 360 4l12 14c-112-20-262-20-364-4z" fill="#ffcf40"/><path d="M548 114c102-16 252-16 364 4l-5-6c-108-18-260-19-364-3z" fill="#cf9a00"/>`, 720, 74, 'Roof', 'ルーフ', 1],
  ['-14,0', `<path fill-rule="evenodd" d="M454 202l106-90 112-6 8 266H452zM490 196l80-70 90-6 4 74z" fill="#f5b700"/><path d="M490 196l80-70 90-6 4 74z" fill="#7fb3ba" opacity=".85"/><path d="M452 310h226l2 62H452z" fill="#cf9a00"/><path d="M630 222h34v7h-34z" fill="#4a4d52"/><path d="M478 200l-8-20 24-4 6 22z" fill="#4a4d52"/>`, 566, 404, 'Front door', 'フロントドア', 1],
  ['50,0', `<path d="M676 106c64-2 114 0 144 6l22 88 4 62c-30 20-44 58-46 110H684z" fill="#f5b700"/><path d="M682 120l124 4 18 70H686z" fill="#7fb3ba" opacity=".85"/><path d="M682 310h127c-6 18-9 40-9 62H684z" fill="#cf9a00"/><path d="M790 222h34v7h-34z" fill="#4a4d52"/>`, 0],
  ['105,0', `<path d="M824 112l88 6c38 32 56 62 64 92l2 90-16 30c-6-36-38-62-82-62-12 0-22 2-30-4l-6-66z" fill="#f5b700"/><path d="M836 128l64 2c24 22 36 42 42 64h-92z" fill="#7fb3ba" opacity=".85"/>`, 0],
  ['165,-34', `<path d="M950 206l30 4 4 52-26-4z" fill="#ff5a45"/>`, 975, 186, 'Tail lamp', 'テールランプ'],
  ['145,26', `<path d="M980 268c20 22 20 72 10 104h-46c0-14 6-30 18-42l16-30z" fill="#f5b700"/><path d="M996 326c0 16-2 32-6 46h-46c0-14 6-30 14-38z" fill="#4a4d52"/>`, 975, 400, 'Rear bumper', 'リアバンパー', 1],
  ...[[300, '-60,74', 1], [880, '105,74', 0]].map(([x, m, l]) => [m, `<circle cx="${x}" cy="350" r="60" fill="#0a0a0a"/><circle cx="${x}" cy="350" r="41" fill="#e6e6e4"/><circle cx="${x}" cy="350" r="34" fill="#4a4d52"/>${[0, 72, 144, 216, 288].map(a => `<path d="M${x - 6} 350l2-36h8l2 36z" fill="#e6e6e4" transform="rotate(${a} ${x} 350)"/>`).join('')}<circle cx="${x}" cy="350" r="9" fill="#e6e6e4"/>`, ...(l ? [x, 442, 'Wheels and tyres', 'ホイール・タイヤ'] : [0])]),
];
const label = p => p[2] ? `<g class="lb${p[6] ? ' minor' : ''}"><text class="en" x="${p[2]}" y="${p[3]}">${p[4]}</text><text class="ja" x="${p[2]}" y="${p[3]}">${p[5]}</text></g>` : '';
const boomCar = `<svg class="car" viewBox="-30 -40 1240 580" role="img" aria-label="エンジン、ボンネット、バンパー、ライト、ドア、ホイール、マフラーに分かれる自動車の図">${P.map(p => `<g data-m="${p[0]}" transform="translate(${p[0]})">${p[1]}${label(p)}</g>`).join('')}</svg>`;
const whole = P.map(p => p[1]).join('');
const cut = (id, x) => `<svg viewBox="130 70 890 360" aria-hidden="true"><defs><clipPath id="${id}"><rect x="130" y="60" width="${x - 130}" height="380"/></clipPath></defs><g opacity=".16">${whole}</g><g clip-path="url(#${id})">${whole}</g>${x < 1000 ? `<path d="M${x} 76V424" stroke="#fff" stroke-width="5" stroke-dasharray="14 10"/>` : ''}</svg>`;

// ---------- export map ----------
const J = [658, 130];
const D = [[321, 171, 'Dubai', 'ドバイ', -12, -14, 'end'], [259, 288, 'Mombasa', 'モンバサ', -14, 6, 'end'], [224, 392, 'Durban', 'ダーバン', 16, 14, 'start'], [368, 172, 'Karachi', 'カラチ', 10, 26, 'start'], [420, 244, 'Colombo', 'コロンボ', -12, 22, 'end'], [506, 260, 'Port Klang', 'ポートクラン', 6, 28, 'middle'], [799, 419, 'Auckland', 'オークランド', 14, 6, 'start'], [1233, 200, 'Kingston', 'キングストン', 0, 30, 'middle']];
const map = `<div class="map"><svg viewBox="90 40 1250 410" role="img" aria-label="日本からの航路例を示す世界地図"><path class="d" d="${dots}"/>${D.map(([x, y, e, j, dx, dy, a], i) => {
  const d = `M${J}Q${(J[0] + x) / 2} ${Math.min(J[1], y) - 40 - Math.abs(J[0] - x) * .12} ${x} ${y}`;
  return `<path class="r" pathLength="1" d="${d}" style="animation-delay:${i * .35}s"/><circle class="mv" r="5" fill="#f5b700"><animateMotion dur="7s" begin="${i * .35}s" repeatCount="indefinite" path="${d}" calcMode="spline" keyTimes="0;.35;1" keyPoints="0;1;1" keySplines=".42 0 .58 1;0 0 1 1"/></circle><circle cx="${x}" cy="${y}" r="6" fill="#fff"/><g class="dest" text-anchor="${a}"><text class="en" x="${x + dx}" y="${y + dy}">${e}</text><text class="ja" x="${x + dx}" y="${y + dy}">${j}</text></g>`;
}).join('')}<circle cx="${J[0]}" cy="${J[1]}" r="11" fill="#f5b700" stroke="#fff" stroke-width="3"/><g><text class="en" x="${J[0] + 20}" y="${J[1] + 7}">Japan</text><text class="ja" x="${J[0] + 20}" y="${J[1] + 7}">日本</text></g></svg></div>`;

// ---------- sample stock: replace with real cars ----------
const CARS = [
  ['c-lc200', 'Toyota Land Cruiser 200', 'good', 2018, '68,000 km', 'Clean, running', '良好・走行可'],
  ['c-prado', 'Toyota Land Cruiser Prado', 'good', 2019, '54,000 km', 'Clean, running', '良好・走行可'],
  ['wreck-86', 'Toyota 86', 'damaged', 2014, '91,000 km', 'Front bumper missing', 'フロントバンパー欠品'],
  ['c-lc60', 'Toyota Land Cruiser 60', 'good', 1988, '210,000 km', 'Running, older paint', '走行可・塗装に経年あり'],
  ['c-86', 'Toyota 86', 'good', 2017, '47,000 km', 'Clean, running', '良好・走行可'],
  ['wreck-white', 'White saloon', 'damaged', 2011, '122,000 km', 'Front corner impact', '左前部損傷'],
  ['c-lc200w', 'Land Cruiser 200, white', 'good', 2020, '39,000 km', 'Clean, running', '良好・走行可'],
  ['c-qx50', 'Infiniti QX50', 'good', 2019, '61,000 km', 'Clean, running', '良好・走行可'],
  ['towed', 'Red hatchback', 'damaged', 2016, '83,000 km', 'Rear side impact', '後部側面損傷'],
];
const carCard = ([f, n, k, y, km, e, j]) => `<article class="car-c" data-k="${k}"><div class="ph">${img(f, n)}<span class="st ${k === 'damaged' ? 'd' : ''}">${k === 'damaged' ? t('Damaged', '事故・損傷車') : t('Good condition', '良質車')}</span></div><h3>${t(n, ALT[n] || n)}</h3><dl><dt>${t('Year', '年式')}</dt><dd>${y}</dd><dt>${t('Mileage', '走行距離')}</dt><dd>${km}</dd><dt>${t('Condition', '状態')}</dt><dd>${t(e, j)}</dd></dl><a class="txt" href="contact.html#car-${n.replace(/,/g, '').replace(/ /g, '-')}">${t('Ask for the price', '価格を問い合わせる')}</a></article>`;
const sampleNote = `<p class="note">${t('Sample listings shown for layout. Real stock will replace them.', '掲載車両はレイアウト用のサンプルです。実際の在庫に差し替えます。')}</p>`;

const steps = a => `<ol class="steps">${a.map(([e, j, pe, pj]) => `<li><h3>${t(e, j)}</h3><p>${t(pe, pj)}</p></li>`).join('')}</ol>`;
const list = a => `<ul class="list">${a.map(([e, j, pe, pj]) => `<li><b>${t(e, j)}</b>${pe ? t(pe, pj) : ''}</li>`).join('')}</ul>`;
const head = (en, ja, pe, pj, f, alt, b = '') => `<section class="phead"><div><h1>${t(en, ja)}</h1><p class="lead">${t(pe, pj)}</p>${b ? `<div class="btns">${b}</div>` : ''}</div><div class="im">${img(f, alt, false)}</div></section>`;
const cta = (en, ja, b) => `<section class="band sea"><div class="in cta"><h2>${t(en, ja)}</h2><div class="btns">${b}</div></div></section>`;

page('index', 'Used cars, damaged cars and parts from Japan', '中古車・事故車の買取・販売・輸出', '香川県丸亀市の自動車会社。中古車、事故車、トラック、重機の買取・販売と、車両・自動車部品の海外輸出を行っています。', `
<section>
<div class="wipe"><img class="good" src="img/hero-good.jpg" alt="傷のないヘッドライト"><img class="bad" src="img/hero-damaged.jpg" alt="事故で割れたヘッドライトとつぶれたボンネット"><span class="tag l">${t('Damaged? We buy it.', '事故車、買います。')}</span><span class="tag r">${t('Perfect? We buy it.', '良質車も、買います。')}</span><div class="bar"></div><input type="range" id="wipe" min="0" max="100" value="50" aria-label="事故車と良質車を比較"></div>
<div class="sea"><div class="hero in"><h1>${t('We buy, sell and export cars in any condition', 'どんな状態のクルマも、買取・販売・輸出')}</h1>
<div><p>${t('From accident damage to showroom condition, we buy cars across Japan, sell the good ones, and ship parts to buyers overseas.', '事故車から良質な中古車まで日本国内で買い取り、販売。使える部品は海外のお客様へお届けします。')}</p>
<div class="btns">${btn('sell.html', 'Sell your car', 'クルマを売る', 'w')}<a class="txt" href="cars.html">${t('See cars for sale', '販売車両を見る')}</a></div></div></div></div>
</section>

<section class="band"><div class="in"><h2>${t('What we do', '事業内容')}</h2><div class="svc">
<a href="sell.html">${ph('towed', 'A red car with rear damage on a flatbed truck')}<h3>${t('Damaged car buying', '事故車・故障車の買取')}</h3><p>${t('Accident, flood, engine failure or simply not running. Send photos and we will tell you what it is worth. We also collect scrap cars.', '事故、水没、エンジン故障、不動車もご相談ください。写真をもとに査定します。廃車の引き取りも承ります。')}</p></a>
<a href="cars.html">${ph('c-prado', 'A dark Toyota Land Cruiser Prado parked in Japan')}<h3>${t('Quality used cars and trucks', '良質中古車・トラックの売買')}</h3><p>${t('We buy and sell good cars, trucks and heavy equipment, ready for their next owner.', '状態の良い中古車、トラック、重機も買取・販売しています。')}</p></a>
<a href="parts.html">${ph('engine', 'Close view of a car engine with gears and chain exposed')}<h3>${t('Used parts', '中古部品')}</h3><p>${t('Engines, body panels, lights and wheels removed from cars in Japan.', 'エンジン、外装、灯火類、ホイールなど、国内車両から取り外した部品。')}</p></a>
<a href="parts.html#export">${ph('carrier', 'A car carrier ship at sea')}<h3>${t('Overseas export', '海外輸出')}</h3><p>${t('Whole cars, cut sections and parts, prepared and shipped from Japan.', '完成車、カット車両、部品を日本から世界へ。')}</p></a>
</div></div></section>

<section class="boom sea"><div class="pin"><div class="hd in" style="width:100%"><h2>${t('One damaged car, many good parts', '一台の事故車に、多くの使える部品')}</h2><p>${t('A crash rarely ruins everything. We take the car apart and send the sound parts to people who need them.', '事故で全てが壊れるわけではありません。使える部品を取り外し、必要とする方へ届けます。')}</p></div>${boomCar}<ul class="plist">${P.filter(p => p[2]).map(p => `<li>${t(p[4], p[5])}</li>`).join('')}</ul></div></section>

<section class="band"><div class="in"><div class="cta"><h2>${t('Cars for sale', '販売車両')}</h2><a class="txt" href="cars.html">${t('See all cars', 'すべての車両を見る')}</a></div><div class="cars">${CARS.slice(0, 3).map(carCard).join('')}</div>${sampleNote}</div></section>

<section class="band sea"><div class="in"><div class="two"><h2>${t('From Japan to ports around the world', '日本から、世界の港へ')}</h2><div><p>${t('Tell us your port and what you need. We quote the car or parts together with shipping.', 'ご希望の港と車両・部品をお知らせください。輸送費を含めてお見積りします。')}</p><div class="btns">${btn('parts.html', 'Parts and export', '部品・輸出について', 'w')}</div></div></div>${map}<p class="note">${t('Example routes. Ask us about shipping to your port.', '航路は一例です。ご希望の港についてはお問い合わせください。')}</p></div></section>

<section class="band"><div class="in"><h2>${t('Selling to us is simple', '売却の流れ')}</h2>${steps([
  ['Send photos', '写真を送る', 'Tell us the model, year and what is wrong with it.', '車種、年式、損傷の状態をお知らせください。'],
  ['Get an offer', '査定額のご提示', 'We review the car and reply with a price.', '内容を確認し、買取価格をご連絡します。'],
  ['Hand it over', '車両の引き渡し', 'We agree a time and arrange collection.', '日程を調整し、引き取りを手配します。'],
  ['Get paid', 'お支払い', 'We check the documents and complete payment.', '書類を確認のうえ、お支払いします。']])}</div></section>
${cta('Have a car to sell, or looking for one?', '売りたいクルマ、探しているクルマはありませんか？', btn('contact.html', 'Contact us', 'お問い合わせ', 'w'))}`);

page('sell', 'Sell your car', '事故車・中古車の買取', '事故車、故障車、水没車、廃車、良質中古車、トラック、重機の買取・引き取り。買取の流れと必要書類をご案内します。', `
${head('Sell us your car, damaged or not', '事故車も良質車も、買い取ります', 'Before you pay to scrap it, ask us. Even a car that no longer moves can have value in its parts.', '廃車にする前にご相談ください。動かないクルマでも、部品に価値が残っていることがあります。', 'wreck-white', 'White car with front corner damage', btn('contact.html#sell-damaged', 'Sell a damaged car', '事故車を売る', 'w') + `<a class="txt" href="contact.html#sell-good">${t('Sell a good car', '良質車を売る')}</a>`)}
<section class="band"><div class="in two"><div><h2>${t('What we buy', '買取対象')}</h2>${list([
  ['Accident damage', '事故車', 'Front, side or rear impact, including cars with airbags deployed.', '前後・側面の損傷、エアバッグ展開車も対象です。'],
  ['Mechanical failure', '故障車・不動車', 'Engine, gearbox or electrical faults, and cars that do not start.', 'エンジン、ミッション、電装系の故障や始動しない車両。'],
  ['Flood damage', '水没車', 'Tell us how high the water reached.', '浸水した高さをお知らせください。'],
  ['Scrap cars', '廃車', 'We collect cars you no longer want.', '廃車、引き取ります。まずはご連絡ください。'],
  ['Old or high mileage', '低年式・過走行車', 'Including cars whose shaken inspection has expired.', '車検切れの車両もご相談ください。'],
  ['Good used cars', '良質な中古車', 'Everyday cars, SUVs, vans and sports cars in sound condition.', '乗用車、SUV、バン、スポーツカーなど。'],
  ['Trucks and heavy equipment', 'トラック・重機', 'Tell us the maker, model, year and hours or mileage.', 'メーカー、型式、年式、走行距離または稼働時間をお知らせください。']])}</div>${ph('pile', 'Stacked wrecked cars seen from above')}</div></section>
<section class="band sea"><div class="in"><h2>${t('How it works', '買取の流れ')}</h2>${steps([
  ['Contact us', 'お問い合わせ', 'Send the model, year, mileage and photos of all four sides and the damage.', '車種、年式、走行距離、四方向と損傷部の写真をお送りください。'],
  ['We value it', '査定', 'We look at resale, repair and parts value.', '再販、修理、部品としての価値を確認します。'],
  ['You decide', 'ご検討', 'Take the offer or keep the car. Your choice.', '金額をご確認のうえ、ご判断ください。'],
  ['Collection', '引き取り', 'We agree a date, including for cars that cannot be driven.', '自走できない車両も含め、日程を調整します。'],
  ['Payment', 'お支払い', 'Payment follows once car and papers are checked.', '車両と書類の確認後にお支払いします。']])}</div></section>
<section class="band"><div class="in two"><div><h2>${t('Papers to have ready', '必要書類')}</h2><p class="lead">${t('For a standard registered car in Japan, these are usually needed. Kei cars need fewer. We confirm the exact list for your car.', '普通車の一般的な必要書類です。軽自動車は一部異なります。詳細は車両ごとにご案内します。')}</p></div>${list([['Vehicle inspection certificate', '自動車検査証（車検証）'], ['Seal registration certificate and registered seal', '印鑑登録証明書・実印'], ['Transfer certificate', '譲渡証明書'], ['Power of attorney', '委任状'], ['Compulsory insurance certificate', '自賠責保険証明書'], ['Recycling ticket', 'リサイクル券']])}</div></section>
${cta('Send us photos of your car', 'まずは写真をお送りください', btn('contact.html#sell-damaged', 'Ask for an offer', '査定を依頼する', 'w'))}`);

page('cars', 'Cars for sale', '販売車両', '良質中古車から修理・部品取り用の事故車まで。国内販売・輸出に対応します。', `
${head('Cars for sale', '販売車両', 'Good cars to drive, and damaged cars to repair or use for parts. Available in Japan and for export.', 'すぐに乗れる良質車から、修理・部品取り用の事故車まで。国内販売・輸出に対応します。', 'lot', 'Rows of cars parked in a large lot')}
<section class="band"><div class="in"><h2>${t('Current stock', '在庫一覧')}</h2><div class="flt" role="group" aria-label="状態で絞り込む">${[['all', 'All', 'すべて'], ['good', 'Good condition', '良質車'], ['damaged', 'Damaged', '事故・損傷車']].map(([k, e, j]) => `<button type="button" data-f="${k}" aria-pressed="${k === 'all'}">${t(e, j)}</button>`).join('')}</div><div class="cars">${CARS.map(carCard).join('')}</div>${sampleNote}</div></section>
${cta('Not seeing the car you want? Tell us and we will look for it.', 'ご希望の車両が見つからない場合は、お探しします', btn('contact.html#buy', 'Request a car', '車両をリクエスト', 'w'))}`);

page('parts', 'Parts and export', '中古部品・海外輸出', '日本の中古自動車部品、カット車両、完成車の海外輸出。ご注文の流れをご案内します。', `
${head('Used parts from Japan, shipped to you', '日本の中古部品を、世界へ', 'Single parts, cut sections or whole cars. Send a part number, a chassis number or a photo.', '部品単体からカット車両、完成車まで。部品番号、車台番号、写真でお問い合わせください。', 'ship-top', 'A container ship being loaded, seen from above', btn('contact.html#parts', 'Request a part', '部品を問い合わせる', 'w'))}
<section class="band"><div class="in"><h2>${t('Parts we handle', '取扱部品')}</h2><div class="pcs">${[
  ['engine', 'Engines and gearboxes', 'エンジン・ミッション', 'Complete units and major assemblies.', '本体および主要アッセンブリー。'],
  ['alternator', 'Electrical', '電装部品', 'Alternators, starters, air conditioning compressors.', 'オルタネーター、スターター、コンプレッサー。'],
  ['lamp', 'Lights and body', '灯火類・外装', 'Headlights, tail lamps, doors, bonnets, bumpers.', 'ヘッドライト、テールランプ、ドア、ボンネット、バンパー。'],
  ['wheels', 'Wheels and tyres', 'ホイール・タイヤ', 'Factory and aftermarket alloy sets.', '純正・社外アルミホイール。'],
  ['exhaust', 'Exhaust', '排気系', 'Manifolds, pipes and silencers.', 'マニホールド、パイプ、マフラー。'],
  ['hands', 'Suspension and more', '足回り・その他', 'Ask for anything. We will check the car it comes from.', 'その他の部品もお気軽にご相談ください。'],
].map(([f, e, j, pe, pj]) => `<div>${ph(f, e)}<h3>${t(e, j)}</h3><p>${t(pe, pj)}</p></div>`).join('')}</div></div></section>
<section class="band sea"><div class="in"><h2>${t('Choose how much of the car you need', '必要な部分だけ、カットして輸出')}</h2><div class="cuts">${[[448, 'Nose cut', 'ノーズカット', 'The front end: lights, bumper, bonnet, radiator and panels.', 'ライト、バンパー、ボンネット、ラジエーターなどの前部。'], [678, 'Half cut', 'ハーフカット', 'The front half, including engine, gearbox and dashboard.', 'エンジン、ミッション、ダッシュボードを含む前半分。'], [1020, 'Whole car', '完成車', 'Complete, to drive, repair or dismantle locally.', '走行用、修理用、部品取り用の一台丸ごと。']].map(([x, e, j, pe, pj], i) => `<div>${cut('k' + i, x)}<h3>${t(e, j)}</h3><p>${t(pe, pj)}</p></div>`).join('')}</div></div></section>
<section class="band" id="export"><div class="in"><h2>${t('How export works', '輸出の流れ')}</h2>${steps([
  ['Your request', 'ご依頼', 'Part or car, destination port and quantity.', '部品・車両、仕向港、数量をお知らせください。'],
  ['Quote and photos', 'お見積り・写真', 'We confirm the item, its condition, and shipping cost.', '現物の状態と輸送費をご案内します。'],
  ['Packing', '梱包・船積み', 'Parts are packed and loaded. Cars go by container or car carrier.', '部品は梱包、車両はコンテナまたは自動車船で輸送します。'],
  ['Documents', '書類送付', 'You receive the shipping papers to clear customs.', '通関に必要な船積書類をお送りします。']])}<p class="note">${t('Import rules on vehicle age, steering side and used parts differ by country. Please check yours before ordering.', '年式、ハンドル位置、中古部品の輸入規制は国により異なります。ご注文前にご確認ください。')}</p></div></section>
<div class="full">${img('port', 'Container port at dusk')}</div>
${cta('Need a part? Send us a photo or part number.', '部品をお探しですか？写真か品番をお送りください', btn('contact.html#parts', 'Request a part', '部品を問い合わせる', 'w'))}`);

const both = (a, f) => t(`${a.en}<br>${f}`, `${nb(a.ja)}<br>${f}`);
const office = both(C.address, `TEL / FAX: ${tel(C.phone)}`), factory = both(C.factory.address, `TEL: ${tel(C.factory.phone)}<br>FAX: ${esc(C.factory.fax)}`);
const has = v => typeof v === 'string' ? v : v.ja || v.en;
const rows = [['Company name', '会社名', name], ['Representative', '代表者', val(C.representative)], ['Established', '設立', has(C.established) && val(C.established)], ['Office', '本社', office], ['Factory', '工場', factory], ['Email', 'メール', mail(C.email)], ['Opening hours', '営業時間', has(C.hours) && val(C.hours)], ['Used goods dealer licence', '古物商許可番号', val(C.licenceUsedGoods)], ['Dismantling licence', '解体業許可番号', has(C.licenceDismantling) && val(C.licenceDismantling)]].filter(x => x[2]);
page('company', 'Company', '会社概要', '株式会社ホメールディーヌインターナショナルの会社概要、事業内容、所在地。', `
${head('A car business that wastes little', 'クルマの価値を、最後まで活かす', 'We trade in good cars and find a use for damaged ones, from our base in Kagawa, Japan.', '香川県丸亀市を拠点に、良質な中古車を次のオーナーへ。事故車の部品も、必要とする方へつなぎます。', 'tokyo-day', 'A wide city road in Japan lined with tall buildings')}
<section class="band"><div class="in two"><div><h2>${t('Company profile', '会社概要')}</h2><p class="lead">${t('Business: buying, selling and exporting used cars, damaged cars, trucks, heavy equipment and parts. Scrap car collection.', '事業内容：中古車・事故車・トラック・重機の販売、輸出、買取。廃車の引き取り。自動車部品の輸出。')}</p></div><table class="prof">${rows.map(([e, j, v]) => `<tr><th scope="row">${t(e, j)}</th><td>${v}</td></tr>`).join('')}</table></div></section>
<div class="full">${img('workshop', 'A mechanic working under the bonnet of a car in a bright workshop')}</div>
<section class="band stone"><div class="in"><h2>${t('How we work', '私たちの姿勢')}</h2>${steps([
  ['Say what is wrong', '状態を正直に', 'Damage is described and photographed before you buy.', '損傷は写真と説明で、ご購入前にお伝えします。'],
  ['Use what still works', '使えるものを活かす', 'Sound parts are kept in use instead of scrapped.', '使える部品は廃棄せず、再利用につなげます。'],
  ['Speak plainly', 'わかりやすい対応', 'English and Japanese, for sellers and buyers.', '日本語と英語で、売主様にも買主様にも対応します。']])}</div></section>
${cta('Talk to us', 'お気軽にご相談ください', btn('contact.html', 'Contact us', 'お問い合わせ', 'w'))}`);

const fld = (id, n, ja, tag, w = '') => `<label for="${id}" class="${w}">${t(n, ja)}${tag.replace('ID', `id="${id}" name="${id}" data-n="${ja}"`)}</label>`;
page('contact', 'Contact', 'お問い合わせ', '車両の売却・購入、部品のご注文に関するお問い合わせ。', `
<section class="band"><div class="in two" style="grid-template-columns:1fr 1.35fr"><div><h1>${t('Contact us', 'お問い合わせ')}</h1><p class="lead">${t('Tell us about the car or part. The more detail you give, the faster we can answer.', '車両や部品についてお知らせください。詳しい情報があるほど、早くご回答できます。')}</p>${list([['Office', '本社', office, office], ['Factory', '工場', factory, factory], ['Email', 'メール', mail(C.email), mail(C.email)], ['WhatsApp', 'WhatsApp', C.whatsapp, C.whatsapp], ['Opening hours', '営業時間', has(C.hours) && val(C.hours), val(C.hours)]].filter(x => x[2]))}</div>
<form data-email="${esc(C.email)}" data-endpoint="${esc(C.formEndpoint)}">
${fld('kind', 'I want to', 'ご用件', `<select ID>${[['sell-damaged', '事故車を売りたい / Sell a damaged car'], ['sell-good', '良質車を売りたい / Sell a good car'], ['buy', '車を買いたい / Buy a car'], ['parts', '部品を買いたい / Order parts'], ['other', 'その他 / Something else']].map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>`, 'wide')}
${fld('fullname', 'Your name', 'お名前', '<input ID autocomplete="name" required>')}
${fld('country', 'Country or prefecture', '国・都道府県', '<input ID>')}
${fld('email', 'Email', 'メール', '<input ID type="email" autocomplete="email" required>')}
${fld('phone', 'Phone or WhatsApp', '電話・WhatsApp', '<input ID type="tel" autocomplete="tel">')}
${fld('vehicle', 'Car or part', '車種・部品名', '<input ID>', 'wide')}
${fld('message', 'Details', '詳細', '<textarea ID required></textarea>', 'wide')}
<div class="wide"><button class="btn" type="submit">${t('Send enquiry', '送信する')}</button></div>
<div id="out" role="status" hidden><b data-s="sent">${t('Thank you. Your enquiry has been sent.', '送信しました。ありがとうございます。')}</b><b data-s="fail">${t('It could not be sent. Please copy your message and contact us directly.', '送信できませんでした。内容をコピーして直接ご連絡ください。')}</b><b data-s="mail">${t('Your email app should open with this message. Send it from there and attach your photos.', 'メールアプリが開きます。写真を添付して送信してください。')}</b><b data-s="none">${t('Not sent: this site has no contact address yet. Your message is below.', '未送信：連絡先が未設定です。入力内容は以下のとおりです。')}</b><pre></pre><button class="btn" type="button" id="copy">${t('Copy message', '内容をコピー')}</button></div>
</form></div></section>
<div class="full">${img('tokyo', 'Cars on a Tokyo street at night')}</div>`);
console.log('Built 6 pages');
