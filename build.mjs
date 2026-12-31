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
const NAV = [['cars', 'Stock', '販売車両'], ['export', 'Export', '海外輸出'], ['sell', 'We buy', '買取・廃車'], ['company', 'Company', '会社概要']];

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
<div>${brand}<p>${t('Sales and export of used cars, trucks and heavy equipment.', '中古車・トラック・重機の販売、輸出、買取。廃車も引き取ります。')}</p></div>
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

// ---------- export map ----------
const J = [658, 130];
const D = [[321, 171, 'Dubai', 'ドバイ', -12, -14, 'end'], [259, 288, 'Mombasa', 'モンバサ', -14, 6, 'end'], [224, 392, 'Durban', 'ダーバン', 16, 14, 'start'], [368, 172, 'Karachi', 'カラチ', 10, 26, 'start'], [420, 244, 'Colombo', 'コロンボ', -12, 22, 'end'], [506, 260, 'Port Klang', 'ポートクラン', 6, 28, 'middle'], [799, 419, 'Auckland', 'オークランド', 14, 6, 'start'], [1233, 200, 'Kingston', 'キングストン', 0, 30, 'middle']];
const map = `<div class="map"><svg viewBox="90 40 1250 410" role="img" aria-label="日本からの航路例を示す世界地図"><path class="d" d="${dots}"/>${D.map(([x, y, e, j, dx, dy, a], i) => {
  const d = `M${J}Q${(J[0] + x) / 2} ${Math.min(J[1], y) - 40 - Math.abs(J[0] - x) * .12} ${x} ${y}`;
  return `<path class="r" pathLength="1" d="${d}" style="animation-delay:${i * .35}s"/><circle class="mv" r="5" fill="#f5b700"><animateMotion dur="7s" begin="${i * .35}s" repeatCount="indefinite" path="${d}" calcMode="spline" keyTimes="0;.35;1" keyPoints="0;1;1" keySplines=".42 0 .58 1;0 0 1 1"/></circle><circle cx="${x}" cy="${y}" r="6" fill="#fff"/><g class="dest" text-anchor="${a}"><text class="en" x="${x + dx}" y="${y + dy}">${e}</text><text class="ja" x="${x + dx}" y="${y + dy}">${j}</text></g>`;
}).join('')}<circle cx="${J[0]}" cy="${J[1]}" r="11" fill="#f5b700" stroke="#fff" stroke-width="3"/><g><text class="en" x="${J[0] + 20}" y="${J[1] + 7}">Japan</text><text class="ja" x="${J[0] + 20}" y="${J[1] + 7}">日本</text></g></svg></div>`;

// ---------- truck and heavy equipment drawings ----------
const whl = (x, y, R) => `<circle cx="${x}" cy="${y}" r="${R}" fill="#0a0a0a"/><circle cx="${x}" cy="${y}" r="${R * .58}" fill="#e6e6e4"/><circle cx="${x}" cy="${y}" r="${R * .42}" fill="#4a4d52"/><circle cx="${x}" cy="${y}" r="${R * .14}" fill="#e6e6e4"/>`;
const DRAW = {
  truck: `<path d="M56 236H574v18H56z" fill="#4a4d52"/><path d="M190 56H576V232H190z" fill="#e6e6e4"/><path d="M190 206H576V232H190z" fill="#c4c5c5"/><path d="M254 56v176M319 56v176M383 56v176M448 56v176M512 56v176" stroke="#c4c5c5" stroke-width="4"/><path d="M36 252V172l24-70q5-14 20-14h98V252z" fill="#f5b700"/><path d="M36 222H178V252H36z" fill="#cf9a00"/><path d="M62 164l17-48q3-7 10-7h36v55z" fill="#7fb3ba"/><path d="M137 109h28v55h-28z" fill="#7fb3ba"/><path d="M137 176h22v7h-22z" fill="#4a4d52"/><path d="M34 194h22v18H34z" fill="#fff"/><path d="M28 236h30v18H28z" fill="#4a4d52"/>${[104, 440, 512].map(x => whl(x, 258, 33)).join('')}`,
  loader: `<path d="M330 128H486q20 0 25 20l14 72H330z" fill="#f5b700"/><path d="M330 192H520l5 28H330z" fill="#cf9a00"/><path d="M402 146h76M402 160h80M402 174h84" stroke="#4a4d52" stroke-width="6"/><path d="M456 92h12v38h-12z" fill="#4a4d52"/><path d="M250 128V52q0-10 10-10h82q10 0 12 10l12 76v66H250z" fill="#4a4d52"/><path d="M264 56h34v82h-34zM308 56h32l12 82h-44z" fill="#7fb3ba"/><path d="M176 172h170v52H176z" fill="#cf9a00"/><path d="M262 140L128 196l-14 34 24 8 20-20 122-46z" fill="#f5b700"/><path d="M250 190L150 206" stroke="#abadb0" stroke-width="9"/><path d="M52 160q-4 10-2 22l70 30 18 58-84 14q-44-46-20-118z" fill="#f5b700"/><path d="M34 274l106-6 2 14H30z" fill="#abadb0"/>${whl(222, 232, 58)}${whl(436, 232, 58)}`,
  digger: `<rect x="262" y="238" width="260" height="52" rx="26" fill="#0a0a0a"/>${[290, 336, 392, 448, 494].map(x => `<circle cx="${x}" cy="264" r="15" fill="#abadb0"/><circle cx="${x}" cy="264" r="6" fill="#4a4d52"/>`).join('')}<path d="M350 222h90v18h-90z" fill="#4a4d52"/><path d="M296 154H520q18 0 18 18v50H296z" fill="#f5b700"/><path d="M296 200H538v22H296z" fill="#cf9a00"/><path d="M452 168h66M452 180h66" stroke="#4a4d52" stroke-width="6"/><path d="M372 160L262 34 128 90" fill="none" stroke="#f5b700" stroke-width="30" stroke-linejoin="round"/><path d="M348 178L280 84M236 32L142 60" stroke="#abadb0" stroke-width="9"/><path d="M130 74L92 214" stroke="#cf9a00" stroke-width="24" stroke-linecap="round"/><path d="M74 200l42 8q18 38-8 72-46 10-72-22l24-8q24 4 26-14z" fill="#f5b700"/><path d="M36 258l-10 14 24-2 6 14 14-10 10 12 14-10 14 6" fill="none" stroke="#abadb0" stroke-width="8"/><path d="M296 222V92q0-12 12-12h58q12 0 14 12l8 130z" fill="#4a4d52"/><path d="M308 94h54l6 68h-60z" fill="#7fb3ba"/>`,
};
const DN = { truck: ['Truck', 'トラックのイラスト'], loader: ['Wheel loader', 'ホイールローダーのイラスト'], digger: ['Excavator', '油圧ショベルのイラスト'], car: ['Car', '自動車のイラスト'] };
const drawing = k => `<svg viewBox="${k === 'car' ? '130 70 890 360' : '10 20 580 280'}" ${k === 'car' ? 'preserveAspectRatio="xMidYMax meet" ' : ''}role="img" aria-label="${DN[k][1]}">${k === 'car' ? whole : DRAW[k]}</svg>`;
const pd = k => `<div class="ph draw">${drawing(k)}</div>`;

// ---------- sample stock: replace with real vehicles ----------
// [photo, name, type (car | truck | heavy), year, mileage, condition en, condition ja]
const CARS = [
  ['c-lc200', 'Toyota Land Cruiser 200', 'car', 2018, '68,000 km', 'Clean, running', '良好・走行可'],
  ['c-prado', 'Toyota Land Cruiser Prado', 'car', 2019, '54,000 km', 'Clean, running', '良好・走行可'],
  ['c-lc60', 'Toyota Land Cruiser 60', 'car', 1988, '210,000 km', 'Running, older paint', '走行可・塗装に経年あり'],
  ['c-86', 'Toyota 86', 'car', 2017, '47,000 km', 'Clean, running', '良好・走行可'],
  ['c-lc200w', 'Land Cruiser 200, white', 'car', 2020, '39,000 km', 'Clean, running', '良好・走行可'],
  ['c-qx50', 'Infiniti QX50', 'car', 2019, '61,000 km', 'Clean, running', '良好・走行可'],
];
const TYPE = { car: ['Used car', '中古車'], truck: ['Truck', 'トラック'], heavy: ['Heavy equipment', '重機'] };
const badge = k => `<span class="st">${t(...TYPE[k])}</span>`;
const carCard = ([f, n, k, y, km, e, j]) => `<article class="car-c" data-k="${k}"><div class="ph">${img(f, n)}${badge(k)}</div><h3>${t(n, ALT[n] || n)}</h3><dl><dt>${t('Year', '年式')}</dt><dd>${y}</dd><dt>${t('Mileage', '走行距離')}</dt><dd>${km}</dd><dt>${t('Condition', '状態')}</dt><dd>${t(e, j)}</dd></dl><a class="txt" href="contact.html#car-${n.replace(/,/g, '').replace(/ /g, '-')}">${t('Ask for the price', '価格を問い合わせる')}</a></article>`;
// Shown until real trucks and machines are listed above.
const askCard = (d, k, e, j, pe, pj) => `<article class="car-c" data-k="${k}"><div class="ph draw">${drawing(d)}${badge(k)}</div><h3>${t(e, j)}</h3><p>${t(pe, pj)}</p><a class="txt" href="contact.html#${k}">${t('Ask about stock', '在庫を問い合わせる')}</a></article>`;
const ASK = [
  askCard('truck', 'truck', 'Trucks', 'トラック', 'Tell us the size, body type and budget you need.', 'サイズ、架装、ご予算をお知らせください。'),
  askCard('loader', 'heavy', 'Wheel loaders', 'ホイールローダー', 'Tell us the maker, model and year you need.', 'ご希望のメーカー、型式、年式をお知らせください。'),
  askCard('digger', 'heavy', 'Excavators', '油圧ショベル', 'Tell us the maker, model and year you need.', 'ご希望のメーカー、型式、年式をお知らせください。'),
];
const sampleNote = `<p class="note">${t('Sample listings shown for layout. Real stock will replace them.', '掲載車両はレイアウト用のサンプルです。実際の在庫に差し替えます。')}</p>`;

const steps = a => `<ol class="steps">${a.map(([e, j, pe, pj]) => `<li><h3>${t(e, j)}</h3><p>${t(pe, pj)}</p></li>`).join('')}</ol>`;
const list = a => `<ul class="list">${a.map(([e, j, pe, pj]) => `<li><b>${t(e, j)}</b>${pe ? t(pe, pj) : ''}</li>`).join('')}</ul>`;
const head = (en, ja, pe, pj, f, alt, b = '') => `<section class="phead"><div><h1>${t(en, ja)}</h1><p class="lead">${t(pe, pj)}</p>${b ? `<div class="btns">${b}</div>` : ''}</div><div class="im">${img(f, alt, false)}</div></section>`;
const cta = (en, ja, b) => `<section class="band sea"><div class="in cta"><h2>${t(en, ja)}</h2><div class="btns">${b}</div></div></section>`;

page('index', 'Used cars, trucks and heavy equipment', '中古車・トラック・重機の販売・輸出', '香川県丸亀市の株式会社ホメールディーヌインターナショナル。中古車、トラック、重機の販売・輸出・買取。廃車も引き取ります。', `
<section>
<div class="wipe"><img class="good" src="img/hero-good.jpg" alt="傷のないヘッドライト"><img class="bad" src="img/hero-damaged.jpg" alt="事故で割れたヘッドライトとつぶれたボンネット"><span class="tag l">${t('Scrap cars collected', '廃車引き取り')}</span><span class="tag r">${t('Good cars for sale', '良質中古車')}</span><div class="bar"></div><input type="range" id="wipe" min="0" max="100" value="50" aria-label="廃車と良質車を比較"></div>
<div class="sea"><div class="hero in"><h1>${t('Used cars, trucks and heavy equipment. Sales and export.', '中古車・トラック・重機の販売と輸出')}</h1>
<div><p>${t('From Kagawa, Japan, we sell used cars, trucks and heavy equipment, and export them overseas. We also buy vehicles and collect scrap cars.', '香川県から、中古車・トラック・重機を国内で販売し、海外へ輸出しています。買取、廃車の引き取りも承ります。')}</p>
<div class="btns">${btn('cars.html', 'See stock', '販売車両を見る', 'w')}<a class="txt" href="contact.html">${t('Contact us', 'お問い合わせ')}</a></div></div></div></div>
</section>

<section class="band"><div class="in"><h2>${t('What we do', '事業内容')}</h2><div class="svc">
<a href="cars.html">${ph('c-prado', 'A dark Toyota Land Cruiser Prado parked in Japan')}<h3>${t('Used cars', '中古車')}</h3><p>${t('Everyday cars, SUVs and vans, for sale in Japan and for export.', '乗用車、SUV、バンなど。国内販売にも輸出にも対応します。')}</p></a>
<a href="cars.html#truck">${pd('truck')}<h3>${t('Trucks', 'トラック')}</h3><p>${t('Used trucks for work, sold in Japan and overseas.', '仕事で使える中古トラックを、国内・海外へ販売します。')}</p></a>
<a href="cars.html#heavy">${pd('loader')}<h3>${t('Heavy equipment', '重機')}</h3><p>${t('Wheel loaders, excavators and other used machines.', 'ホイールローダー、油圧ショベルなどの中古重機。')}</p></a>
<a href="export.html">${ph('carrier', 'A car carrier ship at sea')}<h3>${t('Export', '海外輸出')}</h3><p>${t('Cars, trucks and machines shipped from Japan.', '中古車、トラック、重機を日本から世界へ。')}</p></a>
</div></div></section>

<section class="boom sea"><div class="pin"><div class="hd in" style="width:100%"><h2>${t('We tell you its condition, part by part', '細部まで、状態をお伝えします')}</h2><p>${t('Engine, body, wheels: we describe the vehicle with photos before you buy.', 'エンジン、外装、足回りなど、ご購入前に写真と説明で車両の状態をご案内します。')}</p></div>${boomCar}<ul class="plist">${P.filter(p => p[2]).map(p => `<li>${t(p[4], p[5])}</li>`).join('')}</ul></div></section>

<section class="band"><div class="in"><div class="cta"><h2>${t('Stock', '販売車両')}</h2><a class="txt" href="cars.html">${t('See all stock', 'すべての車両を見る')}</a></div><div class="cars">${carCard(CARS[0])}${ASK[0]}${ASK[2]}</div>${sampleNote}</div></section>

<section class="band sea"><div class="in"><div class="two"><h2>${t('From Japan to ports around the world', '日本から、世界の港へ')}</h2><div><p>${t('Tell us your port and the vehicle you need. We quote it together with shipping.', 'ご希望の港と車両をお知らせください。輸送費を含めてお見積りします。')}</p><div class="btns">${btn('export.html', 'About export', '海外輸出について', 'w')}</div></div></div>${map}<p class="note">${t('Example routes. Ask us about shipping to your port.', '航路は一例です。ご希望の港についてはお問い合わせください。')}</p></div></section>

<section class="band"><div class="in"><h2>${t('Selling or scrapping a vehicle', '買取・廃車引き取りの流れ')}</h2>${steps([
  ['Contact us', 'お問い合わせ', 'Tell us the model, year and condition.', '車種、年式、状態をお知らせください。'],
  ['Get an offer', '査定額のご提示', 'We review the vehicle and reply with a price.', '内容を確認し、買取価格をご連絡します。'],
  ['Hand it over', '車両の引き渡し', 'We agree a time and arrange collection.', '日程を調整し、引き取りを手配します。'],
  ['Get paid', 'お支払い', 'We check the documents and complete payment.', '書類を確認のうえ、お支払いします。']])}<p style="margin-top:28px"><a class="txt" href="sell.html">${t('More about selling to us', '買取・廃車について詳しく')}</a></p></div></section>
${cta('Looking for a car, truck or machine?', '中古車・トラック・重機をお探しですか？', btn('contact.html', 'Contact us', 'お問い合わせ', 'w'))}`);

page('cars', 'Stock', '販売車両（中古車・トラック・重機）', '中古車、トラック、重機の販売。国内販売・海外輸出に対応します。', `
${head('Cars, trucks and heavy equipment', '販売車両', 'For sale in Japan and for export.', '中古車、トラック、重機。国内販売・輸出に対応します。', 'lot', 'Rows of cars parked in a large lot')}
<section class="band"><div class="in"><h2>${t('Current stock', '在庫一覧')}</h2><div class="flt" role="group" aria-label="種類で絞り込む"><button type="button" data-f="all" aria-pressed="true">${t('All', 'すべて')}</button>${Object.entries(TYPE).map(([k, n]) => `<button type="button" data-f="${k}" aria-pressed="false">${t(...n)}</button>`).join('')}</div><div class="cars">${CARS.map(carCard).join('')}${ASK.join('')}</div>${sampleNote}</div></section>
${cta('Not seeing what you want? Tell us and we will look for it.', 'ご希望の車両が見つからない場合は、お探しします', btn('contact.html#buy', 'Request a vehicle', '車両をリクエスト', 'w'))}`);

page('export', 'Export', '海外輸出', '日本の中古車、トラック、重機の海外輸出。ご依頼から船積み、書類送付までの流れをご案内します。', `
${head('From Japan to the world', '日本の中古車・トラック・重機を、世界へ', 'Tell us the vehicle you need and your destination port.', 'ご希望の車両と仕向港をお知らせください。', 'ship-top', 'A container ship being loaded, seen from above', btn('contact.html#export', 'Ask about export', '輸出について相談する', 'w'))}
<section class="band sea"><div class="in"><h2>${t('What we export', '輸出できる車両')}</h2><div class="cuts">${[['car', 'Used cars', '中古車', 'Everyday cars, SUVs and vans.', '乗用車、SUV、バンなど。'], ['truck', 'Trucks', 'トラック', 'Tell us the size and body type.', 'サイズと架装をお知らせください。'], ['digger', 'Heavy equipment', '重機', 'Excavators, wheel loaders and more.', '油圧ショベル、ホイールローダーなど。']].map(([k, e, j, pe, pj]) => `<div>${drawing(k)}<h3>${t(e, j)}</h3><p>${t(pe, pj)}</p></div>`).join('')}</div></div></section>
<section class="band"><div class="in"><h2>${t('How export works', '輸出の流れ')}</h2>${steps([
  ['Your request', 'ご依頼', 'Vehicle, destination port and quantity.', '車両、仕向港、台数をお知らせください。'],
  ['Quote and photos', 'お見積り・写真', 'We confirm the vehicle, its condition and shipping cost.', '現車の状態と輸送費をご案内します。'],
  ['Shipping', '船積み', 'We arrange shipping from Japan to your port.', '日本からご希望の港への輸送を手配します。'],
  ['Documents', '書類送付', 'You receive the shipping papers to clear customs.', '通関に必要な船積書類をお送りします。']])}<p class="note">${t('Import rules on vehicle age and steering side differ by country. Please check yours before ordering.', '年式やハンドル位置などの輸入規制は国により異なります。ご注文前にご確認ください。')}</p></div></section>
<div class="full">${img('port', 'Container port at dusk')}</div>
${cta('Tell us the vehicle and your port.', '車両と仕向港をお知らせください', btn('contact.html#export', 'Ask about export', '輸出について相談する', 'w'))}`);
// old address of the export page
writeFileSync(at('site/parts.html'), '<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>海外輸出</title><meta name="description" content="海外輸出のページへ移動します。"><meta http-equiv="refresh" content="0;url=export.html"></head><body><a href="export.html">海外輸出</a></body></html>\n');

page('sell', 'We buy vehicles', '買取・廃車引き取り', '中古車、トラック、重機の買取と、廃車の引き取り。買取の流れと必要書類をご案内します。', `
${head('We buy vehicles and collect scrap cars', '買取も、廃車の引き取りも', 'Cars, trucks and heavy equipment. Ask us before you pay to scrap it.', '中古車、トラック、重機を買い取ります。廃車にする前に、まずはご相談ください。', 'towed', 'A red car with rear damage on a flatbed truck', btn('contact.html#sell', 'Sell a vehicle', '買取を相談する', 'w') + `<a class="txt" href="contact.html#scrap">${t('Scrap a car', '廃車を相談する')}</a>`)}
<section class="band"><div class="in two"><div><h2>${t('What we take', '買取・引き取りの対象')}</h2>${list([
  ['Used cars', '中古車', 'Everyday cars, SUVs, vans and sports cars.', '乗用車、SUV、バン、スポーツカーなど。'],
  ['Trucks', 'トラック', 'Tell us the maker, model, year and mileage.', 'メーカー、型式、年式、走行距離をお知らせください。'],
  ['Heavy equipment', '重機', 'Tell us the maker, model, year and hours.', 'メーカー、型式、年式、稼働時間をお知らせください。'],
  ['Scrap cars', '廃車', 'We collect cars you no longer want.', '廃車、引き取ります。まずはご連絡ください。'],
  ['Accident damage or not running', '事故車・不動車', 'Send photos of the damage and we will advise.', '損傷部の写真をお送りください。']])}</div>${ph('pile', 'Stacked wrecked cars seen from above')}</div></section>
<section class="band sea"><div class="in"><h2>${t('How it works', '買取の流れ')}</h2>${steps([
  ['Contact us', 'お問い合わせ', 'Send the model, year, mileage and photos of all four sides and the damage.', '車種、年式、走行距離、四方向と損傷部の写真をお送りください。'],
  ['We value it', '査定', 'We look at resale, repair and parts value.', '再販、修理、部品としての価値を確認します。'],
  ['You decide', 'ご検討', 'Take the offer or keep the car. Your choice.', '金額をご確認のうえ、ご判断ください。'],
  ['Collection', '引き取り', 'We agree a date, including for vehicles that cannot be driven.', '自走できない車両も含め、日程を調整します。'],
  ['Payment', 'お支払い', 'Payment follows once car and papers are checked.', '車両と書類の確認後にお支払いします。']])}</div></section>
<section class="band"><div class="in two"><div><h2>${t('Papers to have ready', '必要書類')}</h2><p class="lead">${t('For a standard registered car in Japan, these are usually needed. Kei cars need fewer. We confirm the exact list for your car.', '普通車の一般的な必要書類です。軽自動車は一部異なります。詳細は車両ごとにご案内します。')}</p></div>${list([['Vehicle inspection certificate', '自動車検査証（車検証）'], ['Seal registration certificate and registered seal', '印鑑登録証明書・実印'], ['Transfer certificate', '譲渡証明書'], ['Power of attorney', '委任状'], ['Compulsory insurance certificate', '自賠責保険証明書'], ['Recycling ticket', 'リサイクル券']])}</div></section>
${cta('Send us photos of your car', 'まずは写真をお送りください', btn('contact.html#sell', 'Ask for an offer', '査定を依頼する', 'w'))}`);

const both = (a, f) => t(`${a.en}<br>${f}`, `${nb(a.ja)}<br>${f}`);
const office = both(C.address, `TEL / FAX: ${tel(C.phone)}`), factory = both(C.factory.address, `TEL: ${tel(C.factory.phone)}<br>FAX: ${esc(C.factory.fax)}`);
const has = v => typeof v === 'string' ? v : v.ja || v.en;
const rows = [['Company name', '会社名', name], ['Representative', '代表者', val(C.representative)], ['Established', '設立', has(C.established) && val(C.established)], ['Office', '本社', office], ['Factory', '工場', factory], ['Email', 'メール', mail(C.email)], ['Opening hours', '営業時間', has(C.hours) && val(C.hours)], ['Used goods dealer licence', '古物商許可番号', val(C.licenceUsedGoods)], ['Dismantling licence', '解体業許可番号', has(C.licenceDismantling) && val(C.licenceDismantling)]].filter(x => x[2]);
page('company', 'Company', '会社概要', '株式会社ホメールディーヌインターナショナルの会社概要、事業内容、所在地。', `
${head('Used vehicles from Kagawa to the world', '香川から、世界へ', 'We sell and export used cars, trucks and heavy equipment from our base in Kagawa, Japan.', '香川県丸亀市を拠点に、中古車・トラック・重機の販売と輸出を行っています。', 'tokyo-day', 'A wide city road in Japan lined with tall buildings')}
<section class="band"><div class="in two"><div><h2>${t('Company profile', '会社概要')}</h2><p class="lead">${t('Business: sales, export and purchase of used cars, trucks and heavy equipment. Scrap car collection.', '事業内容：中古車・トラック・重機の販売、輸出、買取。廃車の引き取り。')}</p></div><table class="prof">${rows.map(([e, j, v]) => `<tr><th scope="row">${t(e, j)}</th><td>${v}</td></tr>`).join('')}</table></div></section>
<div class="full">${img('workshop', 'A mechanic working under the bonnet of a car in a bright workshop')}</div>
<section class="band stone"><div class="in"><h2>${t('How we work', '私たちの姿勢')}</h2>${steps([
  ['Say what is wrong', '状態を正直に', 'Damage is described and photographed before you buy.', '損傷は写真と説明で、ご購入前にお伝えします。'],
  ['Cars, trucks and machines', '車両も重機も', 'One contact for cars, trucks and heavy equipment.', '中古車、トラック、重機をまとめてご相談いただけます。'],
  ['Speak plainly', 'わかりやすい対応', 'English and Japanese, for sellers and buyers.', '日本語と英語で、売主様にも買主様にも対応します。']])}</div></section>
${cta('Talk to us', 'お気軽にご相談ください', btn('contact.html', 'Contact us', 'お問い合わせ', 'w'))}`);

const fld = (id, n, ja, tag, w = '') => `<label for="${id}" class="${w}">${t(n, ja)}${tag.replace('ID', `id="${id}" name="${id}" data-n="${ja}"`)}</label>`;
page('contact', 'Contact', 'お問い合わせ', '中古車、トラック、重機の購入・輸出・買取、廃車引き取りのお問い合わせ。', `
<section class="band"><div class="in two" style="grid-template-columns:1fr 1.35fr"><div><h1>${t('Contact us', 'お問い合わせ')}</h1><p class="lead">${t('Tell us about the vehicle. The more detail you give, the faster we can answer.', '車両についてお知らせください。詳しい情報があるほど、早くご回答できます。')}</p>${list([['Office', '本社', office, office], ['Factory', '工場', factory, factory], ['Email', 'メール', mail(C.email), mail(C.email)], ['WhatsApp', 'WhatsApp', C.whatsapp, C.whatsapp], ['Opening hours', '営業時間', has(C.hours) && val(C.hours), val(C.hours)]].filter(x => x[2]))}</div>
<form data-email="${esc(C.email)}" data-endpoint="${esc(C.formEndpoint)}">
${fld('kind', 'I want to', 'ご用件', `<select ID>${[['buy', '中古車を買いたい / Buy a used car'], ['truck', 'トラックを買いたい / Buy a truck'], ['heavy', '重機を買いたい / Buy heavy equipment'], ['export', '輸出について相談したい / Ask about export'], ['sell', '車両を売りたい / Sell a vehicle'], ['scrap', '廃車を引き取ってほしい / Scrap a car'], ['other', 'その他 / Something else']].map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>`, 'wide')}
${fld('fullname', 'Your name', 'お名前', '<input ID autocomplete="name" required>')}
${fld('country', 'Country or prefecture', '国・都道府県', '<input ID>')}
${fld('email', 'Email', 'メール', '<input ID type="email" autocomplete="email" required>')}
${fld('phone', 'Phone or WhatsApp', '電話・WhatsApp', '<input ID type="tel" autocomplete="tel">')}
${fld('vehicle', 'Vehicle or model', '車種・型式', '<input ID>', 'wide')}
${fld('message', 'Details', '詳細', '<textarea ID required></textarea>', 'wide')}
<div class="wide"><button class="btn" type="submit">${t('Send enquiry', '送信する')}</button></div>
<div id="out" role="status" hidden><b data-s="sent">${t('Thank you. Your enquiry has been sent.', '送信しました。ありがとうございます。')}</b><b data-s="fail">${t('It could not be sent. Please copy your message and contact us directly.', '送信できませんでした。内容をコピーして直接ご連絡ください。')}</b><b data-s="mail">${t('Your email app should open with this message. Send it from there and attach your photos.', 'メールアプリが開きます。写真を添付して送信してください。')}</b><b data-s="none">${t('Not sent: this site has no contact address yet. Your message is below.', '未送信：連絡先が未設定です。入力内容は以下のとおりです。')}</b><pre></pre><button class="btn" type="button" id="copy">${t('Copy message', '内容をコピー')}</button></div>
</form></div></section>
<div class="full">${img('tokyo', 'Cars on a Tokyo street at night')}</div>`);
console.log('Built 6 pages');
