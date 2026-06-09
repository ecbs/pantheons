import * as d3 from 'd3';
import { useMemo, useState, useRef, useCallback, useEffect } from 'react';
import { categoryColors } from '../data/sources';
import InfoPanel from './InfoPanel';

const SIZE    = 1400;
const C       = SIZE / 2;
const INNER_R = 80;

function getBranchColor(node, branchColors) {
  let cur = node;
  while (cur.parent && cur.parent.parent) cur = cur.parent;
  return branchColors[cur.data.id] || '#888';
}

export default function RadialTree({ source }) {
  const [selected,  setSelected]  = useState(null);
  const [focused,   setFocused]   = useState(null);
  const [vb,        setVb]        = useState([-100, -100, SIZE + 200, SIZE + 200]);
  const [rotation,  setRotation]  = useState(0);
  const svgRef   = useRef();
  const panning  = useRef(false);
  const panStart = useRef(null);

  // Сбрасываем фокус при смене источника
  useEffect(() => {
    setSelected(null);
    setFocused(null);
  }, [source]);

  const { nodes, linkGroups, groups, ringArcR } = useMemo(() => {
    const root = d3.hierarchy(source.treeData);

    const CHAR_W = [0, 10, 9, 8, 7.5];
    const GAP    = 35;

    const maxTW = {};
    root.descendants().forEach(n => {
      if (n.depth === 0) return;
      const tw = n.data.name.length * CHAR_W[Math.min(n.depth, 4)];
      maxTW[n.depth] = Math.max(maxTW[n.depth] || 0, tw);
    });

    const ringArcR = [INNER_R];
    const ringY = [0, 130];
    for (let d = 2; d <= root.height; d++) {
      ringArcR[d - 1] = ringY[d - 1] + INNER_R + 12 + (maxTW[d - 1] || 0) + 8;
      ringY[d] = ringArcR[d - 1] + GAP - INNER_R;
    }
    ringArcR[root.height] = ringY[root.height] + INNER_R + 12 + (maxTW[root.height] || 0) + 8;

    d3.tree()
      .size([2 * Math.PI, ringY[root.height]])
      .separation((a, b) => (a.parent === b.parent ? 1 : 2) / a.depth)
      (root);

    root.descendants().forEach(n => { n.y = ringY[n.depth] ?? 0; });
    const nodes = root.descendants();

    const map = new Map();
    root.links().forEach(lnk => {
      const id = lnk.source.data.id;
      if (!map.has(id)) map.set(id, []);
      map.get(id).push(lnk);
    });
    const linkGroups = Array.from(map.values());

    const groups = source.nodeGroups.map(grp => {
      const members = grp.members
        .map(id => nodes.find(n => n.data.id === id))
        .filter(Boolean);
      if (members.length < 2) return null;
      const sorted = [...members].sort((a, b) => a.x - b.x);
      const depth  = sorted[0].depth;
      const charW  = [8.5, 7.5, 6.5, 6][Math.min(depth - 1, 3)];
      const maxLen = Math.max(...members.map(m => m.data.name.length));
      const nodeR  = sorted[0].y + INNER_R;
      const bracketR = nodeR + 12 + maxLen * charW + 18;
      return { ...grp, minX: sorted[0].x, maxX: sorted[sorted.length - 1].x, r: nodeR, bracketR };
    }).filter(Boolean);

    return { nodes, linkGroups, groups, ringArcR };
  }, [source]);

  const focusedIds = useMemo(() => {
    if (!focused) return null;
    const hn = nodes.find(n => n.data.id === focused);
    if (!hn) return null;
    const ids = new Set();
    let cur = hn;
    while (cur) { ids.add(cur.data.id); cur = cur.parent; }
    return ids;
  }, [focused, nodes]);

  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const f = e.deltaY > 0 ? 1.13 : 1 / 1.13;
    setVb(([x, y, w, h]) => {
      const nw = Math.max(200, Math.min(4000, w * f));
      const nh = Math.max(200, Math.min(4000, h * f));
      return [x + (w - nw) / 2, y + (h - nh) / 2, nw, nh];
    });
  }, []);

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  const rotating    = useRef(false);
  const rotateStart = useRef(null);
  const didDrag     = useRef(false);

  const getSvgCenter = () => {
    const rect = svgRef.current.getBoundingClientRect();
    return { cx: rect.left + rect.width / 2, cy: rect.top + rect.height / 2 };
  };

  // Фон — панорама
  const onMouseDown = useCallback((e) => {
    if (e.button !== 0) return;
    panning.current  = true;
    panStart.current = { cx: e.clientX, cy: e.clientY, vb: vb.slice() };
  }, [vb]);

  // Узел — вращение
  const onNodeMouseDown = useCallback((e, nodeId, nodeData) => {
    e.stopPropagation();
    if (e.button !== 0) return;
    const { cx, cy } = getSvgCenter();
    const angle = Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI;
    rotating.current    = true;
    rotateStart.current = { angle, rotation, nodeId, nodeData };
    didDrag.current     = false;
  }, [rotation]);

  const onMouseMove = useCallback((e) => {
    if (panning.current) {
      const { cx, cy, vb: sv } = panStart.current;
      const el = svgRef.current;
      const dx = ((e.clientX - cx) / el.clientWidth)  * sv[2];
      const dy = ((e.clientY - cy) / el.clientHeight) * sv[3];
      setVb([sv[0] - dx, sv[1] - dy, sv[2], sv[3]]);
    }
    if (rotating.current) {
      const { cx, cy } = getSvgCenter();
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI;
      const delta = angle - rotateStart.current.angle;
      setRotation(rotateStart.current.rotation + delta);
      didDrag.current = true;
    }
  }, []);

  const onMouseUp = useCallback(() => {
    if (rotating.current && !didDrag.current) {
      // Короткий клик без движения — выбор персонажа
      const { nodeId, nodeData } = rotateStart.current;
      if (focused === nodeId) { setFocused(null); setSelected(null); }
      else { setFocused(nodeId); setSelected(nodeData); }
    }
    panning.current  = false;
    rotating.current = false;
    rotateStart.current = null;
  }, [focused]);

  const { branchColors } = source;

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#f5f0e8', position: 'relative', overflow: 'hidden' }}>

      {/* Legend */}
      <div style={{ position: 'fixed', bottom: 20, left: 20, zIndex: 5, display: 'flex', gap: 14, pointerEvents: 'none' }}>
        {Object.entries(categoryColors).map(([k, c]) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: c.border }} />
            <span style={{ color: '#999', fontSize: 11 }}>{c.label}</span>
          </div>
        ))}
      </div>

      {/* Hint */}
      <div style={{ position: 'fixed', bottom: 20, right: selected ? 310 : 20, zIndex: 5, color: '#bbb', fontSize: 11, pointerEvents: 'none' }}>
        колесо — зум · фон — панорама · персонаж — поворот/выбор
      </div>

      <svg ref={svgRef} viewBox={vb.join(' ')}
        style={{ width: '100%', height: '100%', cursor: panning.current ? 'grabbing' : 'grab' }}
        onMouseDown={onMouseDown} onMouseMove={onMouseMove}
        onMouseUp={onMouseUp} onMouseLeave={onMouseUp}
        onClick={() => { setSelected(null); setFocused(null); }}
      >
        <g transform={`translate(${C},${C}) rotate(${rotation})`}>

          {/* ── Links ── */}
          {linkGroups.map((group, gi) => {
            const src   = group[0].source;
            const color = getBranchColor(group[0].target, branchColors);
            const arcR  = src.depth === 0 ? INNER_R : ringArcR[src.depth];
            const r0    = src.y + INNER_R;
            const a0    = src.x - Math.PI / 2;
            const w     = src.depth === 0 ? 2.2 : src.depth === 1 ? 1.8 : 1.3;
            const children = group.map(l => l.target).sort((a, b) => a.x - b.x);

            if (src.depth === 0) {
              return (
                <g key={gi}>
                  {children.map(c => {
                    const a1 = c.x - Math.PI / 2;
                    const r1 = c.y + INNER_R;
                    const faded = focusedIds && !focusedIds.has(c.data.id);
                    return (
                      <path key={c.data.id}
                        d={`M${arcR * Math.cos(a1)},${arcR * Math.sin(a1)}L${r1 * Math.cos(a1)},${r1 * Math.sin(a1)}`}
                        fill="none" stroke={getBranchColor(c, branchColors)} strokeWidth={w} strokeLinecap="round"
                        opacity={faded ? 0.2 : 1} style={{ transition: 'opacity 0.25s' }} />
                    );
                  })}
                </g>
              );
            }

            // Стебель начинается ПОСЛЕ имени узла, не с точки
            // Более точные значения ширины символа по fontSize (0.6 * fontSize)
            const nameCharW = [8, 7, 6.5, 6.5][Math.min(src.depth - 1, 3)];
            const stemStartR = r0 + 10 + src.data.name.length * nameCharW + 10;
            const stemD = `M${stemStartR * Math.cos(a0)},${stemStartR * Math.sin(a0)}L${arcR * Math.cos(a0)},${arcR * Math.sin(a0)}`;
            const focusedChild = focusedIds ? children.find(c => focusedIds.has(c.data.id)) : null;
            // Стебель фадится если нет фокуса на этом узле И нет ребёнка в цепочке предков
            const stemFaded = focusedIds && (!focusedIds.has(src.data.id) || !focusedChild);

            let arcBarD = '';
            let trimmedArcD = '';
            if (children.length > 1) {
              const aMin = children[0].x - Math.PI / 2;
              const aMax = children[children.length - 1].x - Math.PI / 2;
              arcBarD = `M${arcR*Math.cos(aMin)},${arcR*Math.sin(aMin)}A${arcR},${arcR},0,${aMax-aMin > Math.PI ? 1 : 0},1,${arcR*Math.cos(aMax)},${arcR*Math.sin(aMax)}`;
              // Для предка на пути: яркий отрезок дуги только до нужного ребёнка
              if (focusedChild && !stemFaded) {
                const aF = focusedChild.x - Math.PI / 2;
                const da = focusedChild.x - src.x;
                trimmedArcD = `M${arcR*Math.cos(a0)},${arcR*Math.sin(a0)}A${arcR},${arcR},0,${Math.abs(da) > Math.PI ? 1 : 0},${da > 0 ? 1 : 0},${arcR*Math.cos(aF)},${arcR*Math.sin(aF)}`;
              }
            }

            // Дуга: если есть фокус и этот узел — предок, рисуем фадед полную + яркий отрезок
            const arcOpacity = stemFaded ? 0.2 : (focusedIds && focusedChild ? 0.2 : 1);

            return (
              <g key={gi}>
                {/* Стебель — всегда полный, яркость по цепочке предков */}
                <path d={stemD} fill="none" stroke={color} strokeWidth={w}
                  strokeLinecap="round" opacity={stemFaded ? 0.2 : 1}
                  style={{ transition: 'opacity 0.25s' }} />
                {/* Полная дуга — всегда, но может быть фадед */}
                {arcBarD && <path d={arcBarD} fill="none" stroke={color} strokeWidth={w}
                  strokeLinecap="round" opacity={arcOpacity}
                  style={{ transition: 'opacity 0.25s' }} />}
                {/* Яркий отрезок дуги к предку */}
                {trimmedArcD && <path d={trimmedArcD} fill="none" stroke={color} strokeWidth={w}
                  strokeLinecap="round" opacity={1}
                  style={{ transition: 'opacity 0.25s' }} />}
                {children.map(c => {
                  const a1 = c.x - Math.PI / 2;
                  const r1 = c.y + INNER_R;
                  const faded = focusedIds && !focusedIds.has(c.data.id);
                  return (
                    <path key={c.data.id}
                      d={`M${arcR * Math.cos(a1)},${arcR * Math.sin(a1)}L${r1 * Math.cos(a1)},${r1 * Math.sin(a1)}`}
                      fill="none" stroke={color} strokeWidth={w} strokeLinecap="round"
                      opacity={faded ? 0.2 : 1} style={{ transition: 'opacity 0.25s' }} />
                  );
                })}
              </g>
            );
          })}

          {/* ── Group brackets ── */}
          {groups.map(grp => {
            const pad = 0.06;
            const aMin = grp.minX - pad - Math.PI / 2;
            const aMax = grp.maxX + pad - Math.PI / 2;
            const bR   = grp.bracketR;
            const span = aMax - aMin;
            const isRight = (grp.minX + grp.maxX) / 2 < Math.PI;
            const rotDeg  = ((grp.minX + grp.maxX) / 2 * 180 / Math.PI) - 90;
            const x0 = bR * Math.cos(aMin), y0 = bR * Math.sin(aMin);
            const x1 = bR * Math.cos(aMax), y1 = bR * Math.sin(aMax);
            const tR = bR + 5;
            const tx0 = tR * Math.cos(aMin), ty0 = tR * Math.sin(aMin);
            const tx1 = tR * Math.cos(aMax), ty1 = tR * Math.sin(aMax);
            return (
              <g key={grp.id} opacity={focusedIds ? 0.15 : 1} style={{ transition: 'opacity 0.25s' }}>
                <path d={`M${x0},${y0}A${bR},${bR},0,${span > Math.PI ? 1 : 0},1,${x1},${y1}`}
                  fill="none" stroke="#bbb" strokeWidth={1.5} />
                <line x1={x0} y1={y0} x2={tx0} y2={ty0} stroke="#bbb" strokeWidth={1.5} />
                <line x1={x1} y1={y1} x2={tx1} y2={ty1} stroke="#bbb" strokeWidth={1.5} />
                <g transform={`rotate(${rotDeg}) translate(${bR + 10}, 0)`}>
                  <g transform={isRight ? undefined : 'rotate(180)'}>
                    <text textAnchor={isRight ? 'start' : 'end'} dominantBaseline="middle"
                      fontSize={9.5} fill="#999" fontStyle="italic" style={{ userSelect: 'none' }}>
                      {grp.label}
                    </text>
                  </g>
                </g>
              </g>
            );
          })}

          {/* ── Nodes ── */}
          {nodes.slice(1).map((node) => {
            const isRight  = node.x < Math.PI;
            const rotDeg   = (node.x * 180 / Math.PI) - 90;
            const r        = node.y + INNER_R;
            const color    = getBranchColor(node, branchColors);
            const hasCh    = !!node.children;
            const catColor = categoryColors[node.data.category];
            const faded    = focusedIds && !focusedIds.has(node.data.id);
            const isFocus  = focused === node.data.id;

            return (
              <g key={node.data.id}
                transform={`rotate(${rotDeg}) translate(${r}, 0)`}
                onMouseDown={(e) => onNodeMouseDown(e, node.data.id, node.data)}
                style={{ cursor: 'grab', transition: 'opacity 0.25s', opacity: faded ? 0.2 : 1 }}
              >
                <circle r={isFocus ? 6 : hasCh ? 4.5 : 3} fill={color}
                  stroke={isFocus ? '#1a1a2e' : hasCh ? catColor?.border : 'none'}
                  strokeWidth={isFocus ? 1.5 : 1} />
                <circle r={10} fill="transparent" />
                <g transform={isRight ? undefined : 'rotate(180)'}>
                  <text textAnchor={isRight ? 'start' : 'end'} dx={isRight ? 10 : -10} dy="0.32em"
                    fontSize={node.depth <= 1 ? 14 : node.depth === 2 ? 12 : 11}
                    fontWeight={isFocus ? 700 : hasCh ? 600 : 400}
                    fill={isFocus ? '#000' : hasCh ? '#1a1a2e' : '#555'}
                    stroke="#f5f0e8" strokeWidth={5} paintOrder="stroke"
                    style={{ userSelect: 'none' }}>
                    {node.data.name}
                  </text>
                </g>
              </g>
            );
          })}

          {/* ── Centre circle ── */}
          <circle r={INNER_R + 1} fill="#f5f0e8" />
          <circle r={INNER_R}     fill="#ffffff" stroke="#1a1a2e" strokeWidth={1.5} />
          <circle r={INNER_R - 9} fill="none"    stroke="#ccc" strokeWidth={0.8} strokeDasharray="4 3" />
          <text textAnchor="middle" dy="-0.25em" fill="#1a1a2e" fontSize={19} fontWeight={800} letterSpacing="2.5" style={{ userSelect: 'none' }}>
            {source.rootLabel}
          </text>
          <text textAnchor="middle" dy="1.2em" fill="#888" fontSize={11} style={{ userSelect: 'none' }}>
            {source.rootGreek}
          </text>
        </g>
      </svg>

      {selected && (
        <InfoPanel node={{ data: selected }} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
