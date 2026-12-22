import type { CommanderProfile } from './commanders';
import { MAJOR_WORLD_WARS_WAVE2 } from './wars/majorWorldWarsWave2';
import { WAR_BELLIGERENT_FLAGS } from './warFlags';
import { MONARCH_META_BY_ISO_NAME } from './monarchBloodlinesAndPortraits';
import { normalizeSearchVi } from '../utils/yearParser';

function slugifyCommanderId(raw: string): string {
  return (
    'cmd-w2-' +
    normalizeSearchVi(raw.split('(')[0].trim())
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48)
  );
}

function extractCorePersonName(label: string): string {
  const withoutParens = label.split('(')[0].split('—')[0].trim();
  return withoutParens
    .replace(
      /^(hoàng đế|quốc vương|nữ hoàng nhiếp chính anh hùng|nữ nhiếp chính|nữ đô đốc|nữ tướng|nữ điều dưỡng tiên phong|bình khôi công chúa|phục ba tướng quân|lâu thuyền tướng quân|thái thú|đại mạc ly chi|đại tướng tổng tư lệnh|đại tướng thống chế|đại tướng|thượng tướng|trung tướng công binh|trung tướng|thiếu tướng tổng chỉ huy|thiếu tướng anh|thiếu tướng|chuẩn tướng|nguyên soái tổng chỉ huy|nguyên soái mông cổ|nguyên soái|thống chế công tước|thống chế hoàng thân|thống chế anh huân tước|thống chế huân tước|thống chế pháp|thống chế|huân tước bảo hộ|tổng tư lệnh sir|tổng tư lệnh|tổng tham mưu trưởng ai cập|tổng tham mưu trưởng|bộ trưởng quốc phòng ai cập|bộ trưởng quốc phòng|bộ trưởng nội vụ|chủ tịch quốc hội|chủ tịch|tổng thống ai cập|tổng thống syria|tổng thống croatia|tổng thống bosnia|tổng thống argentina|tổng thống uruguay|tổng thống transvaal|tổng thống|thủ tướng sắt|thủ tướng|lãnh tụ tối cao ayatollah|đại tể tướng|tể tướng|đốc sư|binh bộ thượng thư|nhiếp chính vương|bình tây vương|quốc tính gia|thanh đô vương|tây định vương|định nam vương|đoan quận công|chúa sãi|chúa thượng|chúa hiền|quân sư|danh tướng|hiệp sĩ|thân vương|hoàng thân|công tước|bá tước|hầu tước|đô đốc anh|đô đốc|đại tá phòng không|đại tá|tướng dù|tướng biệt kích|tướng|xạ thủ bắn tỉa huyền thoại)\s+/i,
      ''
    )
    .trim();
}

function lookupVerifiedHumanPortrait(coreName: string): string | undefined {
  const norm = normalizeSearchVi(coreName);
  if (!norm || norm.length < 4) return undefined;
  for (const [key, meta] of Object.entries(MONARCH_META_BY_ISO_NAME)) {
    if (!meta?.img) continue;
    const namePart = key.split('::')[1] || '';
    if (namePart === norm || (norm.length >= 7 && namePart.includes(norm))) {
      return meta.img;
    }
  }
  return undefined;
}

/**
 * Fixes historical flag codes on legacy base commanders where an earlier generic
 * flag code was shared across distinct dynasties or allied kingdoms.
 */
function refineBaseCommanderFlagCode(c: CommanderProfile): string {
  const al = normalizeSearchVi(c.allegiance);
  const nm = normalizeSearchVi(c.name);

  if (al.includes('dong han') || nm.includes('ban sieu') || nm.includes('dau hien')) {
    return 'eastern-han';
  }
  if (al.includes('hau chu') || nm.includes('sai vinh')) {
    return 'later-zhou';
  }
  if (al.includes('nam tong') && c.flagCode === 'tang-dynasty') {
    return 'song-dynasty';
  }
  if (al.includes('khwarazm')) {
    return 'khwarazm-empire';
  }
  if (al.includes('burgundy')) {
    return 'duchy-burgundy';
  }
  if (al.includes('na uy') && c.relatedWarIds.includes('norman-conquest')) {
    return 'norway-viking';
  }
  if (al.includes('visigoth')) {
    return 'visigoth-kingdom';
  }
  if (al.includes('tlaxcala') || al.includes('texcoco')) {
    return 'tlaxcala-alliance';
  }
  return c.flagCode;
}

/**
 * Resolves exact dynasty/nation flagCode for coalition & multi-dynasty Wave 2 wars
 * so every individual commander displays their true historical flag.
 */
function resolveWave2CommanderFlag(
  warId: string,
  sideKey: 'sideA' | 'sideB',
  rawLabel: string,
  defaultFlagCode: string
): string {
  const s = normalizeSearchVi(rawLabel);

  switch (warId) {
    case 'goguryeo-sui-tang-wars':
      if (sideKey === 'sideA') return 'goguryeo';
      if (s.includes('tuy ') || s.includes('vu van thuat') || s.includes('duong quang')) {
        return 'sui-dynasty';
      }
      if (s.includes('kim yu-sin') || s.includes('tan la') || s.includes('muyeol')) {
        return 'silla-kingdom';
      }
      return 'tang-dynasty';

    case 'reconquista-iberian-wars':
      if (sideKey === 'sideA') {
        if (s.includes('bo dao nha') || s.includes('afonso henriques')) {
          return 'kingdom-portugal';
        }
        return 'castile-aragon';
      }
      if (s.includes('boabdil') || s.includes('granada') || s.includes('muhammad xii')) {
        return 'nasrid-granada';
      }
      return 'umayyad';

    case 'ottoman-habsburg-lepanto-vienna':
      if (sideKey === 'sideB') return 'ottoman';
      if (s.includes('sobieski') || s.includes('ba lan')) return 'poland-lithuania';
      if (s.includes('venier') || s.includes('venice') || s.includes('morosini')) return 'venice';
      if (s.includes('don juan') || s.includes('bazan') || s.includes('doria')) return 'spanish-empire';
      if (s.includes('giao hoang') || s.includes('pius') || s.includes('innocent')) return 'papal-states';
      return 'habsburg-austria';

    case 'qing-ming-transition-war':
      if (sideKey === 'sideA') return 'qing-dynasty';
      if (s.includes('trinh thanh cong') || s.includes('koxinga') || s.includes('dong ninh')) {
        return 'zheng-tungning';
      }
      return 'ming-dynasty';

    case 'spanish-armada-1588':
      if (sideKey === 'sideA') {
        if (s.includes('justinus') || s.includes('nassau') || s.includes('ha lan')) {
          return 'dutch-republic';
        }
        return 'england-st-george';
      }
      return 'spanish-empire';

    case 'haitian-revolution':
      if (sideKey === 'sideA') return 'haiti';
      if (s.includes('anh') || s.includes('maitland')) return 'uk';
      return 'france';

    case 'greek-war-independence-1821':
      if (sideKey === 'sideA') {
        if (s.includes('codrington') || s.includes('anh')) return 'royal-navy';
        if (s.includes('rigny') || s.includes('maison') || s.includes('phap')) return 'france';
        if (s.includes('geiden') || s.includes('nga')) return 'russia';
        return 'greece';
      }
      if (s.includes('ibrahim pasha') || s.includes('muhammad ali') || s.includes('ai cap')) {
        return 'egypt-khedivate';
      }
      return 'ottoman';

    case 'crimean-war':
      if (sideKey === 'sideB') return 'russia';
      if (s.includes('pelissier') || s.includes('saint-arnaud') || s.includes('canrobert') || s.includes('macmahon') || s.includes('phap')) {
        return 'france';
      }
      if (s.includes('omer pasha') || s.includes('ottoman')) return 'ottoman';
      if (s.includes('la marmora') || s.includes('sardinia')) return 'kingdom-italy';
      return 'uk';

    case 'paraguayan-triple-alliance-war':
      if (sideKey === 'sideB') return 'paraguay';
      if (s.includes('mitre') || s.includes('argentina')) return 'argentina';
      if (s.includes('flores') || s.includes('uruguay')) return 'uruguay';
      return 'empire-brazil';

    case 'second-boer-war':
      if (sideKey === 'sideA') return 'uk';
      if (s.includes('de wet') || s.includes('steyn') || s.includes('orange')) {
        return 'orange-free-state';
      }
      return 'transvaal-boer';

    case 'spanish-civil-war':
      if (sideKey === 'sideA') {
        if (s.includes('richthofen') || s.includes('sperrle') || s.includes('condor')) {
          return 'wehrmacht-germany';
        }
        return 'spain-nationalist';
      }
      return 'spain-second-republic';

    case 'soviet-japanese-manchuria-1945':
      if (sideKey === 'sideA') {
        if (s.includes('choibalsan') || s.includes('mong co')) return 'mongolia';
        return 'ussr';
      }
      if (s.includes('pho nghi') || s.includes('man chau quoc')) return 'manchukuo';
      return 'empire-japan';

    case 'yom-kippur-war-1973':
      if (sideKey === 'sideB') return 'israel';
      if (s.includes('assad') || s.includes('tlass') || s.includes('syria')) {
        return 'syria-baath';
      }
      return 'egypt-uar';

    case 'southwest-border-khmer-rouge-1979':
      if (sideKey === 'sideB') return 'khmer-rouge-dk';
      if (s.includes('heng samrin') || s.includes('hun sen') || s.includes('chea sim') || s.includes('pen sovan')) {
        return 'kampuchia-funsk';
      }
      return 'vietnam';

    case 'yugoslav-wars-1991':
      if (sideKey === 'sideB') return 'yugoslavia-fr';
      if (s.includes('izetbegovic') || s.includes('bosnia')) return 'bosnia';
      if (s.includes('wesley clark') || s.includes('nato')) return 'nato';
      return 'croatia';

    default:
      return defaultFlagCode;
  }
}

/**
 * Enriches existing commanders with relatedWarIds from MAJOR_WORLD_WARS_WAVE2,
 * refines historical dynasty/polity flag codes, and generates complete Vietnamese
 * biographies + compiled deeds for all new commanders.
 */
export function attachWave2Commanders(
  baseCommanders: CommanderProfile[]
): CommanderProfile[] {
  const out: CommanderProfile[] = baseCommanders.map((c) => ({
    ...c,
    flagCode: refineBaseCommanderFlagCode(c),
    relatedWarIds: [...c.relatedWarIds],
    matchKeywords: [...c.matchKeywords],
    campaignsAndDeeds: [...c.campaignsAndDeeds],
  }));

  const byNormKw = new Map<string, CommanderProfile>();
  for (const c of out) {
    byNormKw.set(normalizeSearchVi(c.name), c);
    for (const kw of c.matchKeywords) {
      const nkw = normalizeSearchVi(kw);
      if (nkw.length >= 4 && !byNormKw.has(nkw)) {
        byNormKw.set(nkw, c);
      }
    }
  }

  const newProfilesById = new Map<string, CommanderProfile>();

  for (const war of MAJOR_WORLD_WARS_WAVE2) {
    const flagMap = WAR_BELLIGERENT_FLAGS[war.id];
    const sideEntries: Array<{
      sideKey: 'sideA' | 'sideB';
      sideObj: typeof war.belligerents.sideA;
      otherObj: typeof war.belligerents.sideB;
      defaultFlagCode: string;
    }> = [
      {
        sideKey: 'sideA',
        sideObj: war.belligerents.sideA,
        otherObj: war.belligerents.sideB,
        defaultFlagCode: flagMap?.sideA?.[0] || 'vietnam',
      },
      {
        sideKey: 'sideB',
        sideObj: war.belligerents.sideB,
        otherObj: war.belligerents.sideA,
        defaultFlagCode: flagMap?.sideB?.[0] || 'rome-spqr',
      },
    ];

    for (const { sideKey, sideObj, otherObj, defaultFlagCode } of sideEntries) {
      for (const rawLabel of sideObj.commanders) {
        const parts =
          rawLabel.includes(' & ') && !rawLabel.includes('(')
            ? rawLabel.split(' & ').map((s) => s.trim())
            : [rawLabel.trim()];

        for (const label of parts) {
          const coreName = extractCorePersonName(label);
          const normCore = normalizeSearchVi(coreName);
          const normFull = normalizeSearchVi(label.split('(')[0].trim());

          const existing =
            byNormKw.get(normFull) ||
            (normCore.length >= 5 ? byNormKw.get(normCore) : undefined);

          if (existing) {
            if (!existing.relatedWarIds.includes(war.id)) {
              existing.relatedWarIds.push(war.id);
              existing.campaignsAndDeeds.push(
                `Tham gia chỉ huy trong ${war.name} (${war.dateDisplay}): giữ vai trò trọng yếu phía ${sideObj.name} đối đầu ${otherObj.name}.`
              );
            }
            if (!existing.matchKeywords.includes(coreName) && coreName.length >= 3) {
              existing.matchKeywords.push(coreName);
            }
            if (!existing.matchKeywords.includes(label)) {
              existing.matchKeywords.push(label);
            }
            continue;
          }

          const cmdId = slugifyCommanderId(coreName || label);
          const alreadyNew = newProfilesById.get(cmdId);
          if (alreadyNew) {
            if (!alreadyNew.relatedWarIds.includes(war.id)) {
              alreadyNew.relatedWarIds.push(war.id);
              alreadyNew.campaignsAndDeeds.push(
                `Chiến trường ${war.name} (${war.dateDisplay}): Lãnh đạo lực lượng ${sideObj.badge} (${sideObj.troopStrength}).`
              );
            }
            if (!alreadyNew.matchKeywords.includes(label)) {
              alreadyNew.matchKeywords.push(label);
            }
            continue;
          }

          const resolvedFlagCode = resolveWave2CommanderFlag(
            war.id,
            sideKey,
            label,
            defaultFlagCode
          );

          const cleanDisplayName = label.split('(')[0].trim();
          const altOrNote = label.includes('(')
            ? label.slice(label.indexOf('(') + 1, label.lastIndexOf(')')).trim()
            : `${sideObj.badge} • ${war.englishName}`;

          const verifiedPortrait = lookupVerifiedHumanPortrait(coreName);
          const battleDeeds = war.keyBattles.map(
            (b) =>
              `Chiến dịch ${war.name} — ${b.name} (${b.date}): ${b.summary} (Quy mô đối đầu: ${b.combatants}).`
          );

          const tacticLine =
            war.weaponsAndTactics[0]?.replace(/\*\*/g, '') ||
            `Chỉ huy hiệp đồng tác chiến trong ${war.name}.`;

          const profile: CommanderProfile = {
            id: cmdId,
            name: cleanDisplayName,
            originalOrAltName: altOrNote || coreName,
            title: `Chỉ huy Chiến lược / Nguyên thủ — ${sideObj.badge}`,
            lifespan: `Thời kỳ chiến sự: ${war.dateDisplay}`,
            allegiance: sideObj.name,
            flagCode: resolvedFlagCode,
            eraId: war.eraId,
            ...(verifiedPortrait
              ? {
                  portraitUrl: verifiedPortrait,
                  portraitSource:
                    'Wikimedia Commons (Chân dung / Tượng khắc nhân vật lịch sử xác thực)',
                }
              : {}),
            relatedWarIds: [war.id],
            matchKeywords: Array.from(
              new Set([label, cleanDisplayName, coreName].filter((s) => s.length >= 3))
            ),
            tacticalSignature: tacticLine,
            careerHighlight: `Giữ cương vị chỉ huy chủ chốt của ${sideObj.name} trong ${war.name} (${war.dateDisplay}). Cục diện chung cuộc: ${war.outcome}`,
            biography: `${cleanDisplayName} (${altOrNote}) là nhân vật chỉ huy quân sự – chính trị trọng yếu của ${sideObj.name} trong ${war.name} (${war.dateDisplay}) tại khu vực ${war.region}. Dưới bối cảnh ${war.causes.charAt(0).toLowerCase() + war.causes.slice(1)} lực lượng do ${cleanDisplayName} tham gia lãnh đạo đã huy động quy mô ${sideObj.troopStrength}. Dấu ấn chiến thuật gắn liền với chiến dịch: ${tacticLine}`,
            campaignsAndDeeds: [
              `Vai trò lịch sử trọng tâm: Chỉ huy phía ${sideObj.name} trong ${war.name} (${war.dateDisplay}).`,
              `Đặc trưng vũ khí & nghệ thuật tác chiến của chiến dịch: ${tacticLine}`,
              ...battleDeeds,
              `Kết cục & Tầm ảnh hưởng lịch sử: ${war.outcome} ${war.historicalImpact}`,
            ],
          };

          newProfilesById.set(cmdId, profile);
          byNormKw.set(normFull, profile);
          if (normCore.length >= 5) {
            byNormKw.set(normCore, profile);
          }
        }
      }
    }
  }

  return [...out, ...newProfilesById.values()];
}
