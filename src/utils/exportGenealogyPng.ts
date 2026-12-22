import { GenealogyNodeRecord, RoyalGenealogyTree } from '../data/royalGenealogies';

export interface KinshipCalculationResult {
  nodeA: GenealogyNodeRecord;
  nodeB: GenealogyNodeRecord;
  connected: boolean;
  commonAncestorNode: GenealogyNodeRecord | null;
  commonAncestorLabel: string | null;
  stepsUpFromA: number;
  stepsUpFromB: number;
  generationDiff: number; // positive means B is younger generation than A
  vietnameseTitleSummary: string;
  detailedExplanation: string;
  pathNodesOrdered: GenealogyNodeRecord[];
  pathNodeIdSet: Set<string>;
}

/**
 * Computes the exact biological kinship relationship (Lowest Common Ancestor)
 * between any two nodes in a RoyalGenealogyTree.
 */
export function computeKinshipBetweenNodes(
  tree: RoyalGenealogyTree,
  nodeAId: string,
  nodeBId: string
): KinshipCalculationResult | null {
  const nodeMap: Record<string, GenealogyNodeRecord> = Object.fromEntries(
    tree.nodes.map((n) => [n.id, n])
  );
  const nodeA = nodeMap[nodeAId];
  const nodeB = nodeMap[nodeBId];
  if (!nodeA || !nodeB) return null;

  if (nodeA.id === nodeB.id) {
    return {
      nodeA,
      nodeB,
      connected: true,
      commonAncestorNode: nodeA,
      commonAncestorLabel: nodeA.name,
      stepsUpFromA: 0,
      stepsUpFromB: 0,
      generationDiff: 0,
      vietnameseTitleSummary: 'Cùng một nhân vật lịch sử',
      detailedExplanation: `Bạn đang chọn cùng một nhân vật: ${nodeA.name} (${nodeA.reignOrRolePeriod}). Hãy chọn nhân vật B khác để đo khoảng cách thế hệ và danh xưng huyết thống.`,
      pathNodesOrdered: [nodeA],
      pathNodeIdSet: new Set([nodeA.id]),
    };
  }

  // Build ancestor chains: index 0 = node itself, index k = k generations up
  const chainA: GenealogyNodeRecord[] = [];
  const seenA = new Set<string>();
  let curA: GenealogyNodeRecord | undefined = nodeA;
  while (curA && !seenA.has(curA.id) && chainA.length < 80) {
    seenA.add(curA.id);
    chainA.push(curA);
    curA = curA.parentNodeId ? nodeMap[curA.parentNodeId] : undefined;
  }

  const chainB: GenealogyNodeRecord[] = [];
  const seenB = new Set<string>();
  let curB: GenealogyNodeRecord | undefined = nodeB;
  while (curB && !seenB.has(curB.id) && chainB.length < 80) {
    seenB.add(curB.id);
    chainB.push(curB);
    curB = curB.parentNodeId ? nodeMap[curB.parentNodeId] : undefined;
  }

  // 1. Check direct node Lowest Common Ancestor
  let lcaNode: GenealogyNodeRecord | null = null;
  let upA = -1;
  let upB = -1;

  for (let i = 0; i < chainA.length; i++) {
    const idxInB = chainB.findIndex((b) => b.id === chainA[i].id);
    if (idxInB !== -1) {
      lcaNode = chainA[i];
      upA = i;
      upB = idxInB;
      break;
    }
  }

  // 2. Fallback: shared non-node biologicalParentLabel at top of two branches
  let virtualAncestorLabel: string | null = null;
  if (!lcaNode) {
    const topA = chainA[chainA.length - 1];
    const topB = chainB[chainB.length - 1];
    if (
      topA.biologicalParentLabel &&
      topB.biologicalParentLabel &&
      topA.biologicalParentLabel === topB.biologicalParentLabel
    ) {
      virtualAncestorLabel = topA.biologicalParentLabel;
      upA = chainA.length;
      upB = chainB.length;
    }
  }

  if (!lcaNode && !virtualAncestorLabel) {
    const genDiff = nodeB.generation - nodeA.generation;
    return {
      nodeA,
      nodeB,
      connected: false,
      commonAncestorNode: null,
      commonAncestorLabel: null,
      stepsUpFromA: -1,
      stepsUpFromB: -1,
      generationDiff: genDiff,
      vietnameseTitleSummary:
        'Khác nhánh huyết thống trực tiếp (hoặc chuyển giao quyền lực ngoài dòng trực hệ)',
      detailedExplanation: `${nodeA.name} (Thế hệ #${nodeA.generation}) và ${nodeB.name} (Thế hệ #${nodeB.generation}) không có nút tổ tiên trực hệ chung trong sơ đồ này (chênh nhau ${Math.abs(genDiff)} bậc thế hệ). Trường hợp này thường xảy ra ở các chính thể phi quân chủ, ngoại thích nhiếp chính hoặc hai nhánh hoàng tộc xa nối qua tiên tổ trước khi dựng triều.`,
      pathNodesOrdered: [nodeA, nodeB],
      pathNodeIdSet: new Set([nodeA.id, nodeB.id]),
    };
  }

  const ancName = lcaNode ? lcaNode.name : virtualAncestorLabel!;
  const pathFromAToLca = lcaNode ? chainA.slice(0, upA + 1) : [...chainA];
  const pathFromLcaToB = lcaNode
    ? chainB.slice(0, upB).reverse()
    : [...chainB].reverse();
  const pathNodesOrdered = [...pathFromAToLca, ...pathFromLcaToB];
  const pathNodeIdSet = new Set(pathNodesOrdered.map((n) => n.id));

  let title = '';
  if (upA === 0 && upB === 1) {
    title = `Cha / Mẹ – Con ruột (${nodeA.name} là thân phụ/mẫu của ${nodeB.name})`;
  } else if (upA === 1 && upB === 0) {
    title = `Con ruột – Cha / Mẹ (${nodeA.name} là con của ${nodeB.name})`;
  } else if (upA === 0 && upB === 2) {
    title = `Ông / Bà nội – Cháu nội (${nodeA.name} là tổ phụ/mẫu trực hệ của ${nodeB.name})`;
  } else if (upA === 2 && upB === 0) {
    title = `Cháu nội – Ông / Bà nội (${nodeA.name} là hoàng tôn của ${nodeB.name})`;
  } else if (upA === 0 && upB === 3) {
    title = `Cụ nội (Tằng tổ) – Chắt nội (cách 3 thế hệ trực hệ)`;
  } else if (upA === 3 && upB === 0) {
    title = `Chắt nội (Tằng tôn) – Cụ nội (cách 3 thế hệ trực hệ)`;
  } else if (upA === 0 && upB === 4) {
    title = `Kỵ nội (Cao tổ) – Chút nội (cách 4 thế hệ trực hệ)`;
  } else if (upA === 4 && upB === 0) {
    title = `Chút nội (Huyền tôn) – Kỵ nội (cách 4 thế hệ trực hệ)`;
  } else if (upA === 0 && upB > 4) {
    title = `Tiên tổ trực hệ – Hậu duệ đời thứ ${upB + 1} (cách ${upB} thế hệ)`;
  } else if (upA > 4 && upB === 0) {
    title = `Hậu duệ trực hệ đời thứ ${upA + 1} – Tiên tổ (cách ${upA} thế hệ)`;
  } else if (upA === 1 && upB === 1) {
    title = `Anh chị em ruột ngang hàng (cùng thân phụ/mẫu ${ancName})`;
  } else if (upA === 1 && upB === 2) {
    title = `Bác / Chú / Cô ruột – Cháu ruột (${nodeA.name} thuộc bậc chú/bác của ${nodeB.name})`;
  } else if (upA === 2 && upB === 1) {
    title = `Cháu ruột – Bác / Chú / Cô ruột (${nodeA.name} gọi ${nodeB.name} bằng bác/chú/cô)`;
  } else if (upA === 2 && upB === 2) {
    title = `Anh chị em họ (con chú – con bác ruột, chung Ông/Bà nội ${ancName})`;
  } else if (upA === 1 && upB === 3) {
    title = `Ông bác / Ông chú ruột – Cháu gọi bằng Ông bác/chú (chung tổ tiên ${ancName})`;
  } else if (upA === 3 && upB === 1) {
    title = `Cháu – Ông bác / Ông chú ruột (chung tổ tiên ${ancName})`;
  } else if (upA === 2 && upB === 3) {
    title = `Bác / Chú họ – Cháu họ (chung Cụ nội ${ancName})`;
  } else if (upA === 3 && upB === 2) {
    title = `Cháu họ – Bác / Chú họ (chung Cụ nội ${ancName})`;
  } else if (upA === 3 && upB === 3) {
    title = `Anh chị em họ đời thứ 3 (chắt con chú – con bác, chung Cụ nội ${ancName})`;
  } else {
    title = `Hoàng thân đồng tộc (chung tiên tổ ${ancName}: A cách ${upA} đời, B cách ${upB} đời)`;
  }

  const totalDegrees = upA + upB;
  const genDiff = upB - upA;
  const genDiffText =
    genDiff === 0
      ? 'cùng một thế hệ huyết thống ngang hàng'
      : genDiff > 0
      ? `${nodeB.name} thuộc bậc hậu bối thấp hơn ${genDiff} thế hệ so với ${nodeA.name}`
      : `${nodeA.name} thuộc bậc hậu bối thấp hơn ${Math.abs(genDiff)} thế hệ so với ${nodeB.name}`;

  const detailedExplanation = `Tổ tiên chung gần nhất (LCA): ${ancName}. Từ ${nodeA.name} đi ngược lên ${upA} bậc thế hệ và từ ${ancName} truyền xuống ${upB} bậc thế hệ tới ${nodeB.name} (tổng khoảng cách phả hệ: ${totalDegrees} bước huyết thống; ${genDiffText}).`;

  return {
    nodeA,
    nodeB,
    connected: true,
    commonAncestorNode: lcaNode,
    commonAncestorLabel: ancName,
    stepsUpFromA: upA,
    stepsUpFromB: upB,
    generationDiff: genDiff,
    vietnameseTitleSummary: title,
    detailedExplanation,
    pathNodesOrdered,
    pathNodeIdSet,
  };
}

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 3
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    lines[maxLines - 1] = lines[maxLines - 1].replace(/\.*$/, '') + '…';
  }
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function loadCorsPortrait(url: string, timeoutMs = 2400): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    let done = false;
    const finish = (res: HTMLImageElement | null) => {
      if (done) return;
      done = true;
      resolve(res);
    };
    const timer = window.setTimeout(() => finish(null), timeoutMs);
    img.onload = () => {
      window.clearTimeout(timer);
      finish(img);
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      finish(null);
    };
    img.src = url;
  });
}

/**
 * Exports a crisp 2x-Retina museum-grade PNG poster of the active RoyalGenealogyTree
 * (with generational rows, sibling horizontal brackets, portraits, reign spans, and parent tags).
 */
export async function exportRoyalGenealogyPng(tree: RoyalGenealogyTree): Promise<void> {
  // Group nodes by generation
  const genMap = new Map<number, GenealogyNodeRecord[]>();
  for (const node of tree.nodes) {
    const arr = genMap.get(node.generation) || [];
    arr.push(node);
    genMap.set(node.generation, arr);
  }
  const genRows = [...genMap.entries()].sort((a, b) => a[0] - b[0]);
  const nodeMap: Record<string, GenealogyNodeRecord> = Object.fromEntries(
    tree.nodes.map((n) => [n.id, n])
  );

  // Preload CORS-safe portraits in parallel
  const portraitEntries = await Promise.all(
    tree.nodes.map(async (n) => {
      if (!n.portraitUrl) return [n.id, null] as const;
      const img = await loadCorsPortrait(n.portraitUrl);
      return [n.id, img] as const;
    })
  );
  const portraitById = new Map<string, HTMLImageElement | null>(portraitEntries);

  // Compute dynamic layout dimensions (wrap super-wide generations to max 5 columns per visual sub-row)
  const MAX_COLS = 5;
  const CARD_W = 276;
  const CARD_H = 122;
  const GAP_X = 20;
  const SUBROW_GAP_Y = 18;
  const GEN_BLOCK_PADDING_TOP = 46;
  const GEN_BLOCK_PADDING_BOTTOM = 18;
  const GEN_ARROW_GAP = 28;

  const maxRowCols = Math.min(
    MAX_COLS,
    Math.max(2, ...genRows.map(([, list]) => list.length))
  );
  const logicalWidth = Math.max(1220, maxRowCols * (CARD_W + GAP_X) + 120);

  const HEADER_H = 205;
  const FOOTER_H = 64;
  let totalGenHeight = 0;
  for (const [, list] of genRows) {
    const subRowCount = Math.ceil(list.length / MAX_COLS);
    const blockH =
      GEN_BLOCK_PADDING_TOP +
      subRowCount * CARD_H +
      (subRowCount - 1) * SUBROW_GAP_Y +
      GEN_BLOCK_PADDING_BOTTOM;
    totalGenHeight += blockH + GEN_ARROW_GAP;
  }
  const logicalHeight = HEADER_H + totalGenHeight + FOOTER_H;

  const scale = 2; // 2x Retina Crispness
  const canvas = document.createElement('canvas');
  canvas.width = logicalWidth * scale;
  canvas.height = logicalHeight * scale;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(scale, scale);

  // 1. Background & Royal Museum Frame
  const bgGrad = ctx.createLinearGradient(0, 0, 0, logicalHeight);
  bgGrad.addColorStop(0, '#070b15');
  bgGrad.addColorStop(0.5, '#0b1222');
  bgGrad.addColorStop(1, '#060912');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, logicalWidth, logicalHeight);

  ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 16, 16, logicalWidth - 32, logicalHeight - 32, 18);
  ctx.stroke();

  // 2. Header Poster Banner
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 13px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(
    `CHRONOS & STRATEGOS • SƠ ĐỒ PHẢ HỆ & THẾ THỨ HUYẾT THỐNG HOÀNG GIA (${tree.countryName.toUpperCase()})`,
    44,
    52
  );

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 26px system-ui, -apple-system, Segoe UI, sans-serif';
  const titleLines = wrapCanvasLines(ctx, tree.title, logicalWidth - 90, 2);
  let headerCursorY = 86;
  for (const tl of titleLines) {
    ctx.fillText(tl, 44, headerCursorY);
    headerCursorY += 32;
  }

  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 14px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(
    `Niên đại: ${tree.periodDisplay}   •   Kinh đô / Trung tâm: ${tree.capitalDisplay}   •   Tổng số: ${tree.nodes.length} nhân vật (${genRows.length} thế hệ huyết thống)`,
    44,
    headerCursorY + 4
  );

  ctx.fillStyle = '#94a3b8';
  ctx.font = '13px system-ui, -apple-system, Segoe UI, sans-serif';
  const ruleLines = wrapCanvasLines(
    ctx,
    `Quy luật kế vị: ${tree.successionRuleSummary}`,
    logicalWidth - 90,
    2
  );
  let ruleY = headerCursorY + 28;
  for (const rl of ruleLines) {
    ctx.fillText(rl, 44, ruleY);
    ruleY += 18;
  }

  // Divider line
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(44, HEADER_H - 14);
  ctx.lineTo(logicalWidth - 44, HEADER_H - 14);
  ctx.stroke();

  // 3. Draw Each Biological Generation Row
  let cursorY = HEADER_H;
  for (let rIdx = 0; rIdx < genRows.length; rIdx++) {
    const [genNum, list] = genRows[rIdx];
    const subRowCount = Math.ceil(list.length / MAX_COLS);
    const blockH =
      GEN_BLOCK_PADDING_TOP +
      subRowCount * CARD_H +
      (subRowCount - 1) * SUBROW_GAP_Y +
      GEN_BLOCK_PADDING_BOTTOM;

    // Generation container
    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.85)';
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, 40, cursorY, logicalWidth - 80, blockH, 14);
    ctx.fill();
    ctx.stroke();

    // Generation pill
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 12px system-ui, -apple-system, Segoe UI, sans-serif';
    ctx.fillText(
      `THẾ HỆ HUYẾT THỐNG THỨ ${genNum} (${list.length} nhân vật${
        list.length >= 2 ? ' • Anh chị em / Tông thất đồng thế hệ xếp ngang' : ''
      })`,
      58,
      cursorY + 24
    );

    // Horizontal sibling connector line if multiple siblings share a sub-row
    for (let sr = 0; sr < subRowCount; sr++) {
      const slice = list.slice(sr * MAX_COLS, (sr + 1) * MAX_COLS);
      const rowTotalW = slice.length * CARD_W + (slice.length - 1) * GAP_X;
      const startX = (logicalWidth - rowTotalW) / 2;
      const cardY = cursorY + GEN_BLOCK_PADDING_TOP + sr * (CARD_H + SUBROW_GAP_Y);

      if (slice.length >= 2) {
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
        ctx.lineWidth = 2;
        const firstCenter = startX + CARD_W / 2;
        const lastCenter = startX + (slice.length - 1) * (CARD_W + GAP_X) + CARD_W / 2;
        ctx.beginPath();
        ctx.moveTo(firstCenter, cardY - 8);
        ctx.lineTo(lastCenter, cardY - 8);
        ctx.stroke();
      }

      slice.forEach((node, cIdx) => {
        const cardX = startX + cIdx * (CARD_W + GAP_X);

        if (slice.length >= 2) {
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cardX + CARD_W / 2, cardY - 8);
          ctx.lineTo(cardX + CARD_W / 2, cardY);
          ctx.stroke();
        }

        // Card fill & border
        ctx.fillStyle = '#111827';
        ctx.strokeStyle =
          node.successionMode === 'founder'
            ? '#fbbf24'
            : node.successionMode === 'brother-or-kin'
            ? '#38bdf8'
            : '#34d399';
        ctx.lineWidth = 1.6;
        drawRoundedRect(ctx, cardX, cardY, CARD_W, CARD_H, 11);
        ctx.fill();
        ctx.stroke();

        const portraitImg = portraitById.get(node.id) || null;
        let textLeftX = cardX + 12;
        if (portraitImg) {
          const pW = 54;
          const pH = 72;
          const pX = cardX + 10;
          const pY = cardY + 12;
          ctx.save();
          drawRoundedRect(ctx, pX, pY, pW, pH, 7);
          ctx.clip();
          ctx.drawImage(portraitImg, pX, pY, pW, pH);
          ctx.restore();
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
          ctx.lineWidth = 1;
          drawRoundedRect(ctx, pX, pY, pW, pH, 7);
          ctx.stroke();
          textLeftX = pX + pW + 10;
        }

        const textMaxW = cardX + CARD_W - textLeftX - 10;

        // Throne order badge
        ctx.fillStyle = '#fcd34d';
        ctx.font = 'bold 10.5px system-ui, -apple-system, Segoe UI, sans-serif';
        ctx.fillText(node.throneOrder || `Thế hệ #${node.generation}`, textLeftX, cardY + 24);

        // Monarch Name
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 13px system-ui, -apple-system, Segoe UI, sans-serif';
        const nameLines = wrapCanvasLines(ctx, node.name, textMaxW, 2);
        let ny = cardY + 43;
        for (const nl of nameLines) {
          ctx.fillText(nl, textLeftX, ny);
          ny += 16;
        }

        // Reign span
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 11px system-ui, -apple-system, Segoe UI, sans-serif';
        const reignLines = wrapCanvasLines(ctx, node.reignOrRolePeriod, textMaxW, 1);
        ctx.fillText(reignLines[0] || '', textLeftX, ny + 2);

        // Parent footer
        const pObj = node.parentNodeId ? nodeMap[node.parentNodeId] : null;
        const parentText = pObj
          ? `Thân phụ/mẫu: ${pObj.name}`
          : node.biologicalParentLabel
          ? `Thân phụ/mẫu: ${node.biologicalParentLabel}`
          : node.relationToParent;

        ctx.fillStyle = '#94a3b8';
        ctx.font = '10.5px system-ui, -apple-system, Segoe UI, sans-serif';
        const pLine = wrapCanvasLines(ctx, parentText, CARD_W - 24, 1);
        ctx.fillText(pLine[0] || '', cardX + 12, cardY + CARD_H - 11);
      });
    }

    cursorY += blockH;

    // Downward connector arrow to next generation
    if (rIdx < genRows.length - 1) {
      const midX = logicalWidth / 2;
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(midX, cursorY + 4);
      ctx.lineTo(midX, cursorY + GEN_ARROW_GAP - 6);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(midX - 5, cursorY + GEN_ARROW_GAP - 10);
      ctx.lineTo(midX + 5, cursorY + GEN_ARROW_GAP - 10);
      ctx.lineTo(midX, cursorY + GEN_ARROW_GAP - 2);
      ctx.closePath();
      ctx.fill();

      cursorY += GEN_ARROW_GAP;
    }
  }

  // 4. Footer signature
  ctx.fillStyle = '#64748b';
  ctx.font = '12px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(
    `Xuất từ hệ thống Bách khoa Lịch sử & Quân sự Thế giới CHRONOS & STRATEGOS • Mã hồ sơ: ${tree.id}`,
    44,
    logicalHeight - 28
  );

  // Trigger instant PNG download
  await new Promise<void>((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve();
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `pha-he-${tree.id}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 3000);
      resolve();
    }, 'image/png');
  });
}
