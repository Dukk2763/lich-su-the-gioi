import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../public/images/literature');
const UA = 'ChronosWorldHistoryEncyclopedia/1.0 (local museum encyclopedia; contact: local@chronos.dev)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SPECS = [
  // 10 Vietnam
  { id: 'cung-oan-ngam-khuc', wiki: [['vi', 'Cung oán ngâm khúc'], ['vi', 'Thăng Long'], ['en', 'Imperial_City_of_Thăng_Long']], commons: 'Hue Imperial City palace night' },
  { id: 'bich-cau-ky-ngo', wiki: [['vi', 'Bích Câu đạo quán'], ['vi', 'Văn Miếu – Quốc Tử Giám'], ['en', 'Temple_of_Literature,_Hanoi']], commons: 'Temple of Literature Hanoi pavilion' },
  { id: 'hoa-tien-truyen', wiki: [['vi', 'Truyện Hoa tiên'], ['vi', 'Chữ Nôm'], ['en', 'Chữ_Nôm']], commons: 'Chu Nom woodblock book Vietnam' },
  { id: 'nhi-do-mai', wiki: [['vi', 'Nhị độ mai'], ['en', 'Prunus_mume'], ['vi', 'Mai mơ']], commons: 'Chinese plum blossom painting classical' },
  { id: 'vu-trung-tuy-but', wiki: [['vi', 'Khuê Văn Các'], ['vi', 'Vũ trung tùy bút'], ['en', 'Temple_of_Literature,_Hanoi']], commons: 'Khue Van Cac Hanoi' },
  { id: 'nam-hai-di-nhan-liet-truyen', wiki: [['vi', 'Trần Hưng Đạo'], ['en', 'Trần_Hưng_Đạo']], commons: 'Tran Hung Dao statue' },
  { id: 'chua-tau-kim-quy', wiki: [['vi', 'Hồ Biểu Chánh'], ['vi', 'Hà Tiên'], ['en', 'Cochinchina']], commons: 'Saigon river boats 1920' },
  { id: 'giot-mau-chung-tinh', wiki: [['vi', 'Cải lương'], ['vi', 'Tân Dân Tử'], ['en', 'Cải_lương']], commons: 'Cochinchina historical illustration' },
  { id: 'gia-long-tau-quoc', wiki: [['vi', 'Hoàng thành Huế'], ['vi', 'Gia Long'], ['en', 'Gia_Long']], commons: 'Imperial City Hue Ngo Mon' },
  { id: 'song-mai-voi-thu-do', wiki: [['vi', 'Nguyễn Huy Tưởng'], ['vi', 'Trận Hà Nội 1946'], ['en', 'Battle_of_Hanoi_(1946)']], commons: 'Battle of Hanoi 1946' },

  // 10 Oriental
  { id: 'phong-than-dien-nghia', wiki: [['en', 'Investiture_of_the_Gods'], ['zh', '封神演義'], ['en', 'Nezha']], commons: 'Fengshen Yanyi illustration' },
  { id: 'tuy-duong-dien-nghia', wiki: [['en', 'Emperor_Taizong_of_Tang'], ['zh', '隋唐演義'], ['en', 'Qin_Shubao']], commons: 'Emperor Taizong of Tang portrait' },
  { id: 'thuyet-nhac-toan-truyen', wiki: [['en', 'Yue_Fei'], ['zh', '說岳全傳']], commons: 'Yue Fei portrait' },
  { id: 'tam-hiep-ngu-nghia', wiki: [['en', 'The_Seven_Heroes_and_Five_Gallants'], ['en', 'Bao_Zheng'], ['zh', '三俠五義']], commons: 'Bao Zheng portrait' },
  { id: 'lieu-trai-chi-di', wiki: [['en', 'Strange_Tales_from_a_Chinese_Studio'], ['en', 'Pu_Songling']], commons: 'Liaozhai Zhiyi illustration' },
  { id: 'nho-lam-ngoai-su', wiki: [['en', 'The_Scholars_(novel)'], ['en', 'Wu_Jingzi']], commons: 'Rulin Waishi Wu Jingzi' },
  { id: 'canh-hoa-duyen', wiki: [['en', 'Flowers_in_the_Mirror'], ['en', 'Wu_Zetian']], commons: 'Flowers in the Mirror Jinghuayuan' },
  { id: 'su-thi-ramayana', wiki: [['en', 'Ramayana']], gutenbergId: 24869, commons: 'Ramayana painting Rama Sita' },
  { id: 'gitanjali-tho-dang', wiki: [['en', 'Gitanjali'], ['en', 'Rabindranath_Tagore']], gutenbergId: 7164, commons: 'Rabindranath Tagore portrait' },
  { id: 'botchan-cau-am-soseki', wiki: [['en', 'Botchan'], ['en', 'Natsume_Sōseki']], gutenbergId: 1056, commons: 'Natsume Soseki photo' },

  // 10 Classical/Romantic Europe
  { id: 'su-thi-aeneid', wiki: [['en', 'Aeneid']], gutenbergId: 228, commons: 'Aeneas fleeing Troy Barocci' },
  { id: 'muoi-ngay-decameron', wiki: [['en', 'The_Decameron']], gutenbergId: 23700, commons: 'A Tale from the Decameron Waterhouse' },
  { id: 'bi-kich-macbeth', wiki: [['en', 'Macbeth']], gutenbergId: 1533, commons: 'Macbeth and the Witches painting' },
  { id: 'robinson-crusoe', wiki: [['en', 'Robinson_Crusoe']], gutenbergId: 521, commons: 'Robinson Crusoe Wyeth' },
  { id: 'gulliver-du-ky', wiki: [['en', 'Gulliver\'s_Travels']], gutenbergId: 829, commons: 'Gulliver Lilliput illustration' },
  { id: 'hiep-si-ivanhoe', wiki: [['en', 'Ivanhoe']], gutenbergId: 82, commons: 'Ivanhoe tournament illustration' },
  { id: 'nha-tho-duc-ba-paris', wiki: [['en', 'The_Hunchback_of_Notre-Dame']], gutenbergId: 2610, commons: 'Notre Dame de Paris Victor Hugo illustration' },
  { id: 'ba-bovary', wiki: [['en', 'Madame_Bovary']], gutenbergId: 2413, commons: 'Madame Bovary illustration' },
  { id: 'dao-giau-vang', wiki: [['en', 'Treasure_Island']], gutenbergId: 120, commons: 'Treasure Island N C Wyeth' },
  { id: 'ba-tuoc-dracula', wiki: [['en', 'Dracula']], gutenbergId: 345, commons: 'Dracula 1897 first edition cover' },

  // 10 Modern Realism Eurasia / Americas
  { id: 'anna-karenina', wiki: [['en', 'Anna_Karenina']], gutenbergId: 1399, commons: 'Anna Karenina painting illustration' },
  { id: 'cha-va-con-turgenev', wiki: [['en', 'Fathers_and_Sons_(novel)'], ['en', 'Ivan_Turgenev']], gutenbergId: 30723, commons: 'Ivan Turgenev Repin portrait' },
  { id: 'tuyen-tap-truyen-ngan-chekhov', wiki: [['en', 'Anton_Chekhov']], gutenbergId: 13415, commons: 'Anton Chekhov Braz portrait' },
  { id: 'lao-goriot', wiki: [['en', 'Père_Goriot'], ['en', 'Honoré_de_Balzac']], gutenbergId: 1237, commons: 'Pere Goriot Balzac' },
  { id: 'doi-gio-hu', wiki: [['en', 'Wuthering_Heights']], gutenbergId: 768, commons: 'Wuthering Heights first edition' },
  { id: 'jane-eyre', wiki: [['en', 'Jane_Eyre']], gutenbergId: 1260, commons: 'Jane Eyre illustration' },
  { id: 'oliver-twist', wiki: [['en', 'Oliver_Twist']], gutenbergId: 730, commons: 'Oliver Twist Cruikshank Please sir I want some more' },
  { id: 'vong-quanh-the-gioi-80-ngay', wiki: [['en', 'Around_the_World_in_Eighty_Days']], gutenbergId: 103, commons: 'Tour du monde en quatre-vingts jours illustration' },
  { id: 'nhung-cuoc-phieu-luu-tom-sawyer', wiki: [['en', 'The_Adventures_of_Tom_Sawyer']], gutenbergId: 74, commons: 'Tom Sawyer 1876 frontispiece' },
  { id: 'co-may-thoi-gian-wells', wiki: [['en', 'The_Time_Machine']], gutenbergId: 35, commons: 'The Time Machine 1895 cover' },
];

async function getWikiThumb(lang, title) {
  const url = `https://${lang}.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=thumbnail|original&pithumbsize=900&redirects=1&titles=${encodeURIComponent(
    title
  )}&format=json`;
  const r = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!r.ok) return null;
  const d = await r.json();
  const p = Object.values(d?.query?.pages || {})[0];
  const src = p?.thumbnail?.source || p?.original?.source;
  if (src && !/\.svg$/i.test(src)) return src;
  return p?.thumbnail?.source || null;
}

async function getCommonsThumb(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
    query
  )}&gsrlimit=5&prop=imageinfo&iiprop=url|mime&iiurlwidth=900&format=json`;
  const r = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!r.ok) return null;
  const d = await r.json();
  for (const p of Object.values(d?.query?.pages || {})) {
    const ii = p?.imageinfo?.[0];
    if (ii && /^image\/(jpeg|png|webp)$/i.test(ii.mime || '')) {
      return ii.thumburl || ii.url;
    }
  }
  return null;
}

async function downloadToFile(imgUrl, destPath) {
  const r = await fetch(imgUrl, { headers: { 'User-Agent': UA } });
  if (!r.ok) return false;
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.length < 2500) return false;
  fs.writeFileSync(destPath, buf);
  return true;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  let okCount = 0;

  for (const sp of SPECS) {
    const dest = path.join(OUT_DIR, `${sp.id}.jpg`);
    if (fs.existsSync(dest) && fs.statSync(dest).size >= 2500) {
      console.log('Exists:', sp.id);
      okCount++;
      continue;
    }

    let downloaded = false;

    for (const [lang, title] of sp.wiki || []) {
      const imgUrl = await getWikiThumb(lang, title);
      await sleep(320);
      if (imgUrl && (await downloadToFile(imgUrl, dest))) {
        console.log(`Downloaded [${lang}.wiki:${title}] -> ${sp.id}.jpg`);
        downloaded = true;
        break;
      }
      await sleep(320);
    }

    if (!downloaded && sp.commons) {
      const cUrl = await getCommonsThumb(sp.commons);
      await sleep(350);
      if (cUrl && (await downloadToFile(cUrl, dest))) {
        console.log(`Downloaded [commons:${sp.commons}] -> ${sp.id}.jpg`);
        downloaded = true;
      }
    }

    if (!downloaded && sp.gutenbergId) {
      const gUrl = `https://www.gutenberg.org/cache/epub/${sp.gutenbergId}/pg${sp.gutenbergId}.cover.medium.jpg`;
      if (await downloadToFile(gUrl, dest)) {
        console.log(`Downloaded [gutenberg:#${sp.gutenbergId}] -> ${sp.id}.jpg`);
        downloaded = true;
      }
    }

    if (downloaded) okCount++;
    else console.warn('MISSING COVER:', sp.id);
  }

  console.log(`Finished Wave 2 covers: ${okCount} / ${SPECS.length}`);
  if (okCount < SPECS.length) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
