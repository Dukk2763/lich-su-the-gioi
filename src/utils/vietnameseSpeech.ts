const VI_DIGITS = [
  'không',
  'một',
  'hai',
  'ba',
  'bốn',
  'năm',
  'sáu',
  'bảy',
  'tám',
  'chín',
];

function readThreeDigits(num: number, fullHundreds: boolean): string {
  const h = Math.floor(num / 100);
  const rem = num % 100;
  const t = Math.floor(rem / 10);
  const o = rem % 10;

  if (h === 0 && t === 0 && o === 0) return '';

  const parts: string[] = [];
  if (h > 0) {
    parts.push(`${VI_DIGITS[h]} trăm`);
  } else if (fullHundreds) {
    parts.push('không trăm');
  }

  if (t === 0) {
    if (o > 0) {
      if (h > 0 || fullHundreds) {
        parts.push(`linh ${VI_DIGITS[o]}`);
      } else {
        parts.push(VI_DIGITS[o]);
      }
    }
  } else if (t === 1) {
    if (o === 0) {
      parts.push('mười');
    } else if (o === 5) {
      parts.push('mười lăm');
    } else {
      parts.push(`mười ${VI_DIGITS[o]}`);
    }
  } else {
    let tenStr = `${VI_DIGITS[t]} mươi`;
    if (o === 1) {
      tenStr += ' mốt';
    } else if (o === 4) {
      tenStr += ' tư';
    } else if (o === 5) {
      tenStr += ' lăm';
    } else if (o > 0) {
      tenStr += ` ${VI_DIGITS[o]}`;
    }
    parts.push(tenStr);
  }

  return parts.join(' ');
}

/**
 * Chuyển số nguyên không âm sang chữ tiếng Việt tự nhiên (nghìn, triệu, tỷ),
 * tuyệt đối không để sót dấu chấm/phẩy phân tách hàng nghìn.
 */
export function numberToVietnameseWords(n: number): string {
  if (!Number.isFinite(n)) return '';
  const abs = Math.round(Math.abs(n));
  if (abs === 0) return 'không';

  const units = ['', 'nghìn', 'triệu', 'tỷ', 'nghìn tỷ'];
  const groups: number[] = [];
  let temp = abs;
  while (temp > 0) {
    groups.push(temp % 1000);
    temp = Math.floor(temp / 1000);
  }

  const out: string[] = [];
  for (let i = groups.length - 1; i >= 0; i--) {
    const grp = groups[i];
    if (grp === 0) continue;
    const isHighest = i === groups.length - 1;
    const grpWords = readThreeDigits(grp, !isHighest);
    const unit = units[i] || '';
    out.push(unit ? `${grpWords} ${unit}` : grpWords);
  }

  const res = out.join(' ').replace(/\s+/g, ' ').trim();
  return n < 0 ? `âm ${res}` : res;
}

const SCALE_MULTIPLIERS: Record<string, number> = {
  tỷ: 1_000_000_000,
  tỉ: 1_000_000_000,
  triệu: 1_000_000,
  vạn: 10_000,
  nghìn: 1_000,
  ngàn: 1_000,
};

/**
 * Chuẩn hóa toàn diện văn bản lịch sử tiếng Việt trước khi đọc thuyết minh:
 * - TCN -> "trước Công nguyên", SCN -> "sau Công nguyên", TK -> "thế kỷ"
 * - Đọc chuẩn các số hàng nghìn, vạn, triệu, tỷ (13.000 -> "mười ba nghìn", 3,3 triệu -> "ba triệu ba trăm nghìn")
 * - Loại bỏ hoàn toàn dấu chấm (.) và dấu phẩy (,) trong số, chữ viết tắt và ký hiệu để giọng đọc không bao giờ phát âm "chấm" hay "phẩy".
 */
export function formatTextForVietnameseSpeech(rawText: string): string[] {
  if (!rawText) return [];

  let s = rawText;

  // 1. Loại bỏ tọa độ địa lý thô như (39.53°, -97.48°) nếu có
  s = s.replace(/\(\s*-?\d+[.,]\d+°?\s*,\s*-?\d+[.,]\d+°?\s*\)/g, ' ');

  // 2. Mở rộng các từ viết tắt địa danh & danh hiệu phổ biến trước khi xử lý dấu chấm
  s = s
    .replace(/Washington\s*,\s*D\.C\./gi, 'Washington D C')
    .replace(/\bD\.C\./g, 'D C')
    .replace(/\bU\.S\.A\./g, 'Hoa Kỳ')
    .replace(/\bU\.S\./g, 'Hoa Kỳ')
    .replace(/\bv\.v\.+/gi, 'vân vân')
    .replace(/\bvv\.?\b/gi, 'vân vân')
    .replace(/\bTP\.\s*/g, 'Thành phố ')
    .replace(/\bSt\.\s+/g, 'Saint ')
    .replace(/\bJr\./g, 'Junior')
    .replace(/\bDr\.\s+/g, 'Tiến sĩ ');

  // Chữ cái viết tắt tên đệm tiếng Anh: "John A. Macdonald" -> "John A Macdonald"
  s = s.replace(/\b([A-Z])\.\s+/g, '$1 ');

  // 3. Mở rộng viết tắt niên đại & đơn vị lịch sử
  s = s
    .replace(/\bTCN\b/g, ' trước Công nguyên ')
    .replace(/\bSCN\b/g, ' sau Công nguyên ')
    .replace(/(\d)\s*CN\b/g, '$1 Công nguyên ')
    .replace(/\bTK\s*(\d+)\s*[–—-]\s*(\d+)\b/g, 'thế kỷ $1 đến thế kỷ $2')
    .replace(/\bTK\s*(\d+)\b/g, 'thế kỷ $1')
    .replace(/tr\.km²|tr\.km2/gi, ' triệu ki-lô-mét vuông ')
    .replace(/triệu\s*km²|triệu\s*km2/gi, ' triệu ki-lô-mét vuông ')
    .replace(/km²|km2/gi, ' ki-lô-mét vuông ')
    .replace(/(\d)\s*km\b/gi, '$1 ki-lô-mét')
    .replace(/(\d)\s*m\b(?![a-zA-ZÀ-ỹ])/g, '$1 mét')
    .replace(/(\d)\s*%/g, '$1 phần trăm')
    .replace(/\bLHQ\b/g, 'Liên Hợp Quốc')
    .replace(/\bCHXHCN\b/g, 'Cộng hòa Xã hội Chủ nghĩa')
    .replace(/\bCHND\b/g, 'Cộng hòa Nhân dân')
    .replace(/\bVNCH\b/g, 'Việt Nam Cộng hòa');

  // 4. Chuẩn hóa ký hiệu toán học & mũi tên tiến trình
  s = s
    .replace(/[→➔➜]+/g, '; tiếp nối bởi ')
    .replace(/[~≈]\s*(?=\d)/g, 'khoảng ')
    .replace(/[>≥]\s*(?=\d)/g, 'hơn ')
    .replace(/[<≤]\s*(?=\d)/g, 'dưới ');

  // 5. Chuẩn hóa ngày/tháng/năm: DD/MM/YYYY và MM/YYYY
  s = s.replace(
    /\b(0?[1-9]|[12]\d|3[01])\/(0?[1-9]|1[0-2])\/(\d{3,4})\b/g,
    (_, d, m, y) =>
      `ngày ${parseInt(d, 10)} tháng ${parseInt(m, 10)} năm ${parseInt(y, 10)}`
  );
  s = s.replace(
    /\b(0?[1-9]|1[0-2])\/(1\d{3}|20\d{2})\b/g,
    (_, m, y) => `tháng ${parseInt(m, 10)} năm ${parseInt(y, 10)}`
  );

  // 6. Số thập phân đi kèm đơn vị bậc lớn: "3,3 triệu" -> 3.300.000 -> "ba triệu ba trăm nghìn"
  //    "2,5 vạn" -> 25.000 -> "hai vạn rưỡi" / "hai mươi lăm nghìn"
  s = s.replace(
    /\b(\d+)[,.](\d+)\s*(tỷ|tỉ|triệu|vạn|nghìn|ngàn)\b/gi,
    (_, intPart: string, fracPart: string, unitRaw: string) => {
      const unitKey = unitRaw.toLowerCase();
      const mult = SCALE_MULTIPLIERS[unitKey] || 1;
      const val = parseFloat(`${intPart}.${fracPart}`);
      if (unitKey === 'vạn' && fracPart === '5') {
        return `${numberToVietnameseWords(parseInt(intPart, 10))} vạn rưỡi`;
      }
      const expanded = Math.round(val * mult);
      return numberToVietnameseWords(expanded);
    }
  );

  // 7. Số nguyên có dấu chấm hoặc dấu phẩy phân tách hàng nghìn:
  //    ví dụ: 13.000, 3.300.000, 10.984, 20.000, 100,000
  s = s.replace(/\b\d{1,3}(?:\.\d{3})+\b/g, (match) => {
    const cleanNum = parseInt(match.replace(/\./g, ''), 10);
    return Number.isNaN(cleanNum) ? match : numberToVietnameseWords(cleanNum);
  });
  s = s.replace(/\b\d{1,3}(?:,\d{3})+\b/g, (match) => {
    const cleanNum = parseInt(match.replace(/,/g, ''), 10);
    return Number.isNaN(cleanNum) ? match : numberToVietnameseWords(cleanNum);
  });

  // 8. Dấu gạch nối khoảng số / khoảng năm: "1789 – 1797" hoặc "hai mươi nghìn – sáu mươi nghìn"
  s = s.replace(
    /(\d|nghìn|vạn|triệu|tỷ|ngàn|trăm|mươi|mười|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|nguyên)\s*[–—-]\s*(?=\d|khoảng|hơn|tháng|ngày|năm|thế kỷ|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)/gi,
    '$1 đến '
  );

  // 9. Số thập phân lẻ còn lại (ví dụ "2,5 năm" -> "hai rưỡi năm", "68,4" -> "sáu mươi tám lẻ bốn")
  //    Đảm bảo tuyệt đối không còn dấu chấm/phẩy giữa các chữ số
  s = s.replace(/\b(\d+)[,.](\d+)\b/g, (_, intPart: string, fracPart: string) => {
    const a = numberToVietnameseWords(parseInt(intPart, 10));
    if (fracPart === '5') {
      return `${a} rưỡi`;
    }
    const b = numberToVietnameseWords(parseInt(fracPart, 10));
    return `${a} lẻ ${b}`;
  });

  // 10. Mọi số nguyên còn lại (năm 1776, 2026, 257, số thứ tự...) -> đọc trọn vẹn bằng chữ tiếng Việt
  s = s.replace(/\b\d+\b/g, (match) => {
    const n = parseInt(match, 10);
    return Number.isNaN(n) ? match : numberToVietnameseWords(n);
  });

  // 11. Dọn dẹp ký tự trang trí nhưng GIỮ NGUYÊN dấu câu tự nhiên (, . ; : ? ! …)
  //     để giọng đọc AI/Neural nhận diện ngữ điệu lên-xuống giọng và ngắt nghỉ đúng nhịp!
  s = s
    .replace(/[•★✦⚔👑🏛️🪶✝️]/g, '; ')
    .replace(/[""„‟«»]/g, '"')
    .replace(/\s*\(\s*/g, ', ')
    .replace(/\s*\)\s*/g, ', ')
    .replace(/\[\s*|\s*\]/g, ' ')
    .replace(/\.{3,}|…/g, '… ')
    .replace(/\s*—\s*|\s*–\s*/g, ', ')
    .replace(/\s+([,.;:!?…])/g, '$1')
    .replace(/([,.;:!?…])(?=[^\s"'])/g, '$1 ')
    .replace(/,{2,}/g, ',')
    .replace(/\s+/g, ' ')
    .trim();

  // Tách thành từng câu hoàn chỉnh GIỮ NGUYÊN dấu kết câu (. ! ? ; …)
  // giúp giọng đọc AI hạ giọng cuối câu trần thuật, lên giọng ở câu hỏi và nghỉ ngắn đúng dấu phẩy.
  const rawSentences = s.match(/[^.!?;…]+[.!?;…]*\s*/g) || [s];
  const naturalChunks: string[] = [];

  for (const raw of rawSentences) {
    const sentence = raw
      .replace(/^[,;:\s]+/, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!sentence || !/[a-zA-ZÀ-ỹ0-9]/.test(sentence)) continue;

    // Nếu câu ngắn/vừa (<= 175 ký tự), giữ nguyên trọn câu kèm dấu phẩy & dấu chấm cuối câu
    if (sentence.length <= 175) {
      naturalChunks.push(sentence);
      continue;
    }

    // Nếu câu quá dài (> 175 ký tự), tách nhẹ theo dấu phẩy/hai chấm nhưng vẫn giữ nguyên dấu phẩy cuối nhịp
    const subParts = sentence.match(/[^,:]+[,:]*\s*/g) || [sentence];
    let buf = '';
    for (const part of subParts) {
      const piece = part.trim();
      if (!piece) continue;
      if (!buf) {
        buf = piece;
      } else if (buf.length + 1 + piece.length <= 170) {
        buf = `${buf} ${piece}`;
      } else {
        naturalChunks.push(buf);
        buf = piece;
      }
    }
    if (buf) naturalChunks.push(buf);
  }

  return naturalChunks
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line) => /[a-zA-ZÀ-ỹ0-9]/.test(line));
}

/**
 * Tính khoảng nghỉ tự nhiên (ms) sau mỗi câu đọc dựa theo dấu câu cuối câu,
 * giúp nhịp đọc truyện giống người kể chuyện thật.
 */
export function getNaturalPauseMs(chunk: string, speed = 1): number {
  const trimmed = (chunk || '').trim();
  const rate = Math.max(0.65, Math.min(2.2, speed || 1));
  if (/[.!?…]["']?$/.test(trimmed)) return Math.round(380 / rate);
  if (/[;:]["']?$/.test(trimmed)) return Math.round(240 / rate);
  if (/,["']?$/.test(trimmed)) return Math.round(150 / rate);
  return Math.round(180 / rate);
}

/**
 * Chấm điểm để tự động chọn giọng đọc AI / Neural tiếng Việt tự nhiên nhất trên thiết bị
 * (ưu tiên Edge Neural HoaiMy / NamMinh, Apple Linh/Siri, Google Tiếng Việt).
 */
export function pickBestVietnameseVoice(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  const viVoices = voices.filter((v) =>
    v.lang.toLowerCase().replace('_', '-').startsWith('vi')
  );
  if (viVoices.length === 0) return null;

  const score = (v: SpeechSynthesisVoice): number => {
    const n = `${v.name} ${v.voiceURI}`.toLowerCase();
    let pts = 0;
    if (n.includes('natural') || n.includes('neural')) pts += 100;
    if (n.includes('hoaimy') || n.includes('namminh')) pts += 80;
    if (n.includes('enhanced') || n.includes('premium') || n.includes('siri')) pts += 70;
    if (n.includes('linh')) pts += 50;
    if (n.includes('google')) pts += 45;
    if (n.includes('microsoft')) pts += 35;
    if (!v.localService) pts += 15; // Cloud neural voices usually sound much more natural
    return pts;
  };

  return [...viVoices].sort((a, b) => score(b) - score(a))[0] || viVoices[0];
}
