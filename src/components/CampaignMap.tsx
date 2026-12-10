import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Crosshair, Minus, Plus, RotateCcw, X, MapPin, Swords, Landmark, Flag, Crown } from 'lucide-react';
import {
  LAND_PATHS,
  LAKE_PATHS,
  MAP_BBOX,
  MAP_HEIGHT,
  MAP_PROJECTION,
  MAP_WIDTH,
  RIVER_PATHS,
} from '../data/geography';
import { mapLabels, mapPoints, mapRoutes, type MapPoint } from '../data/map';

const { kx, scale, offsetX, offsetY } = MAP_PROJECTION;

function project(lon: number, lat: number): [number, number] {
  return [
    offsetX + (lon - MAP_BBOX.minLon) * kx * scale,
    offsetY + (MAP_BBOX.maxLat - lat) * scale,
  ];
}

function routePath(points: [number, number][]) {
  return points
    .map(([lon, lat], i) => {
      const [x, y] = project(lon, lat);
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

const pointColor: Record<string, string> = {
  russian: '#6b2131',
  ottoman: '#3d5a45',
  swedish: '#2e4a6b',
  moldavian: '#8b6d3b',
  neutral: '#3b3630',
};

function PointIcon({ type, size = 15 }: { type: MapPoint['type']; size?: number }) {
  if (type === 'battle') return <Swords size={size} />;
  if (type === 'fortress') return <Landmark size={size} />;
  if (type === 'capital') return <Crown size={size} />;
  if (type === 'camp') return <Flag size={size} />;
  return <MapPin size={size} />;
}

const riverWidth = (name: string, rank: number) => {
  if (name === 'Danube') return 3.4;
  if (name === 'Prut') return 2.7;
  if (name === 'Dniester' || name === 'Dnipro') return 2.4;
  if (rank <= 4) return 1.7;
  return 1.05;
};

export function CampaignMap({ compact = false, dark = false }: { compact?: boolean; dark?: boolean }) {
  const [view, setView] = useState({ x: 0, y: 0, k: 1 });
  const [selected, setSelected] = useState<MapPoint | null>(null);
  const [showRoute, setShowRoute] = useState(true);
  const [showPoints, setShowPoints] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<{ x: number; y: number; moved: number } | null>(null);

  const clamp = (next: { x: number; y: number; k: number }) => {
    const k = Math.min(5, Math.max(1, next.k));
    return {
      k,
      x: Math.min(0, Math.max(MAP_WIDTH - MAP_WIDTH * k, next.x)),
      y: Math.min(0, Math.max(MAP_HEIGHT - MAP_HEIGHT * k, next.y)),
    };
  };

  const zoomAt = (factor: number, cx = MAP_WIDTH / 2, cy = MAP_HEIGHT / 2) => {
    setView((v) => {
      const k = Math.min(5, Math.max(1, v.k * factor));
      const ratio = k / v.k;
      return clamp({ k, x: cx - (cx - v.x) * ratio, y: cy - (cy - v.y) * ratio });
    });
  };

  const focusPrut = () => {
    const [cx, cy] = project(28.05, 46.65);
    const k = 2.4;
    setView(clamp({ k, x: MAP_WIDTH / 2 - cx * k, y: MAP_HEIGHT / 2 - cy * k }));
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches) {
      focusPrut();
    }
  }, []);

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      const cx = ((event.clientX - rect.left) / rect.width) * MAP_WIDTH;
      const cy = ((event.clientY - rect.top) / rect.height) * MAP_HEIGHT;
      const factor = event.deltaY < 0 ? 1.16 : 0.86;
      setView((v) => {
        const k = Math.min(5, Math.max(1, v.k * factor));
        const ratio = k / v.k;
        return clamp({ k, x: cx - (cx - v.x) * ratio, y: cy - (cy - v.y) * ratio });
      });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const onPointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
    dragRef.current = { x: event.clientX, y: event.clientY, moved: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current) return;
    const dx = event.clientX - dragRef.current.x;
    const dy = event.clientY - dragRef.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 2) dragRef.current.moved += Math.abs(dx) + Math.abs(dy);
    dragRef.current.x = event.clientX;
    dragRef.current.y = event.clientY;
    const rect = event.currentTarget.getBoundingClientRect();
    const factor = MAP_WIDTH / rect.width;
    setView((v) => clamp({ ...v, x: v.x + dx * factor, y: v.y + dy * factor }));
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  const seaGradient = useMemo(
    () => (
      <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b9cbcb" />
          <stop offset="60%" stopColor="#a9c0c3" />
          <stop offset="100%" stopColor="#9db6bb" />
        </linearGradient>
        <linearGradient id="landg" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="#efe3c6" />
          <stop offset="100%" stopColor="#e2d1ab" />
        </linearGradient>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#8b6d3b" strokeWidth="0.35" opacity="0.16" />
        </pattern>
        <marker id="arrow-rus" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#6b2131" />
        </marker>
        <marker id="arrow-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#b08d4f" />
        </marker>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1.2" stdDeviation="1.4" floodColor="#3b2c14" floodOpacity="0.35" />
        </filter>
      </defs>
    ),
    [],
  );

  return (
    <div className={compact ? '' : 'paper-panel p-3 sm:p-4'}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { key: 'route', label: 'Маршрут', active: showRoute, toggle: () => setShowRoute((v) => !v) },
            { key: 'points', label: 'Пункты', active: showPoints, toggle: () => setShowPoints((v) => !v) },
            { key: 'labels', label: 'Подписи', active: showLabels, toggle: () => setShowLabels((v) => !v) },
          ].map((control) => (
            <button
              key={control.key}
              type="button"
              onClick={control.toggle}
              className={`border px-2.5 py-1.5 font-ui text-[9px] uppercase tracking-[0.12em] transition-colors ${
                control.active
                  ? 'border-burgundy bg-burgundy text-cream'
                  : dark
                    ? 'border-cream/30 text-cream/60 hover:border-gold-light hover:text-cream'
                    : 'border-gold/40 text-muted hover:border-burgundy'
              }`}
              aria-pressed={control.active}
            >
              {control.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => zoomAt(1.3)}
            className={`grid h-8 w-8 place-items-center border transition-colors ${
              dark
                ? 'border-cream/30 text-cream hover:border-gold-light hover:text-gold-light'
                : 'border-gold/40 text-ink hover:border-burgundy hover:text-burgundy'
            }`}
            aria-label="Приблизить карту"
          >
            <Plus size={15} />
          </button>
          <button
            type="button"
            onClick={() => zoomAt(0.77)}
            className={`grid h-8 w-8 place-items-center border transition-colors ${
              dark
                ? 'border-cream/30 text-cream hover:border-gold-light hover:text-gold-light'
                : 'border-gold/40 text-ink hover:border-burgundy hover:text-burgundy'
            }`}
            aria-label="Отдалить карту"
          >
            <Minus size={15} />
          </button>
          <button
            type="button"
            onClick={focusPrut}
            className={`hidden h-8 items-center gap-1.5 border px-2.5 font-ui text-[9px] uppercase tracking-[0.12em] transition-colors sm:flex ${
              dark
                ? 'border-cream/30 text-cream hover:border-gold-light hover:text-gold-light'
                : 'border-gold/40 text-ink hover:border-burgundy hover:text-burgundy'
            }`}
            aria-label="Приблизить район Прута"
          >
            <Crosshair size={12} /> К Пруту
          </button>
          <button
            type="button"
            onClick={() => {
              setView({ x: 0, y: 0, k: 1 });
              setSelected(null);
            }}
            className={`flex h-8 items-center gap-1.5 border px-2.5 font-ui text-[9px] uppercase tracking-[0.12em] transition-colors ${
              dark
                ? 'border-cream/30 text-cream hover:border-gold-light hover:text-gold-light'
                : 'border-gold/40 text-ink hover:border-burgundy hover:text-burgundy'
            }`}
          >
            <RotateCcw size={12} /> Сброс
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden border border-gold/40 bg-[#b9cbcb]">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="map-canvas block h-auto w-full touch-none select-none"
          style={{ aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}` }}
          role="img"
          aria-label="Интерактивная учебная карта Прутского похода 1711 года"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {seaGradient}
          <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="url(#sea)" />

          <g transform={`translate(${view.x} ${view.y}) scale(${view.k})`}>
            <g>
              {LAND_PATHS.map((d, i) => (
                <path
                  key={`land-${i}`}
                  d={d}
                  fill="url(#landg)"
                  stroke="none"
                  strokeLinejoin="round"
                />
              ))}
              {LAND_PATHS.map((d, i) => (
                <path key={`hatch-${i}`} d={d} fill="url(#hatch)" stroke="none" />
              ))}
              {LAKE_PATHS.map((d, i) => (
                <path key={`lake-${i}`} d={d} fill="url(#sea)" stroke="#7d969a" strokeWidth={0.7} />
              ))}
            </g>

            <g>
              {RIVER_PATHS.map((river, i) => (
                <path
                  key={`river-${i}`}
                  d={river.d}
                  fill="none"
                  stroke="#5f7f8f"
                  strokeWidth={riverWidth(river.name, river.rank)}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={0.92}
                />
              ))}
            </g>

            {showRoute &&
              mapRoutes.map((route) => (
                <g key={route.id}>
                  <path
                    d={routePath(route.points)}
                    fill="none"
                    stroke={route.color}
                    strokeWidth={route.dashed ? 2.2 : 3}
                    strokeDasharray={route.dashed ? '7 6' : undefined}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={0.9}
                    markerEnd={route.dashed ? 'url(#arrow-gold)' : 'url(#arrow-rus)'}
                  />
                  {!route.dashed && (
                    <path
                      d={routePath(route.points)}
                      fill="none"
                      stroke="#f4ecd9"
                      strokeWidth={1.1}
                      strokeDasharray="2 9"
                      opacity={0.7}
                    />
                  )}
                </g>
              ))}

            {showLabels && (
              <g className="pointer-events-none">
                {mapLabels.map((label) => {
                  const [x, y] = project(label.lon, label.lat);
                  return (
                    <text
                      key={label.text}
                      x={x}
                      y={y}
                      transform={label.rotate ? `rotate(${label.rotate} ${x} ${y})` : undefined}
                      textAnchor="middle"
                      fontFamily='"Cormorant Garamond", Georgia, serif'
                      fontWeight={600}
                      fontSize={label.size}
                      letterSpacing={label.kind === 'water' ? '0.22em' : '0.12em'}
                      fill={label.kind === 'water' ? '#476a74' : label.kind === 'country' ? '#6f5a37' : '#4b3d26'}
                      opacity={label.kind === 'water' ? 0.72 : 0.62}
                      style={{ paintOrder: 'stroke', stroke: '#efe3c6', strokeWidth: 2.6, strokeOpacity: 0.55 }}
                    >
                      {label.text}
                    </text>
                  );
                })}
              </g>
            )}

            {showPoints && (
              <g>
                {mapPoints.map((point) => {
                  const major = ['kiev', 'kamianets', 'soroca', 'iasi', 'falciu', 'stanilesti', 'braila', 'bender', 'ochakiv'].includes(
                    point.id,
                  );
                  if (!major && view.k < 2.8 && !selected) return null;
                  const [x, y] = project(point.lon, point.lat);
                  const color = pointColor[point.side ?? 'neutral'];
                  const isSelected = selected?.id === point.id;
                  const r = point.type === 'battle' ? 11 : 8.5;
                  return (
                    <g
                      key={point.id}
                      transform={`translate(${x} ${y})`}
                      className="cursor-pointer"
                      onPointerDown={(event) => event.stopPropagation()}
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelected(point);
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`${point.name}: ${point.short}`}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') setSelected(point);
                      }}
                    >
                      <circle r={r + 7} fill="transparent" />
                      <circle r={r + 3.5} fill={color} opacity={isSelected ? 0.25 : 0.12} />
                      <circle
                        r={r}
                        fill={isSelected ? '#f4ecd9' : color}
                        stroke={isSelected ? color : '#f4ecd9'}
                        strokeWidth={isSelected ? 3 : 1.8}
                        filter="url(#soft)"
                      />
                      <g
                        transform={`translate(${-r * 0.52} ${-r * 0.52}) scale(${(r * 1.04) / 15})`}
                        color={isSelected ? color : '#f4ecd9'}
                      >
                        <PointIcon type={point.type} size={15} />
                      </g>
                      {(isSelected || point.type === 'battle') && (
                        <circle r={r + 6.5} fill="none" stroke={color} strokeWidth={1} opacity={0.5} />
                      )}
                      {(view.k > 2.8 ||
                        ['kiev', 'kamianets', 'soroca', 'iasi', 'falciu', 'stanilesti', 'braila', 'bender', 'ochakiv'].includes(
                          point.id,
                        )) && (
                        <text
                          x={point.labelDx ?? 14}
                          y={(point.labelDy ?? 4) + 4}
                          textAnchor={point.anchor ?? 'start'}
                          fontFamily='"PT Serif", Georgia, serif'
                          fontSize={15.5}
                          fontWeight={700}
                          fill="#2b2419"
                          style={{ paintOrder: 'stroke', stroke: '#f4ecd9', strokeWidth: 3.4, strokeOpacity: 0.92 }}
                        >
                          {point.name}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            )}
          </g>

          <g transform="translate(42 760)">
            <g transform="translate(0 0)">
              <circle cx="20" cy="20" r="19" fill="#f4ecd9" opacity="0.75" stroke="#8c7548" strokeWidth="0.8" />
              <path d="M20 4 L24 20 L20 18 L16 20 Z" fill="#6b2131" />
              <path d="M20 36 L16 20 L20 22 L24 20 Z" fill="#3b3630" opacity="0.75" />
              <text x="20" y="52" textAnchor="middle" fontFamily='"Inter", sans-serif' fontSize="7" letterSpacing="1.4" fill="#5e4c2e">
                N
              </text>
            </g>
            <g transform="translate(58 20)">
              <line x1="0" y1="0" x2={100 / 111 * scale} y2="0" stroke="#3b3630" strokeWidth="1.2" />
              <line x1="0" y1="-4" x2="0" y2="4" stroke="#3b3630" strokeWidth="1" />
              <line x1={100 / 111 * scale} y1="-4" x2={100 / 111 * scale} y2="4" stroke="#3b3630" strokeWidth="1" />
              <text x={50 / 111 * scale} y="-8" textAnchor="middle" fontFamily='"Inter", sans-serif' fontSize="8" letterSpacing="0.8" fill="#3b3630">
                100 КМ
              </text>
            </g>
          </g>

          <g transform={`translate(${MAP_WIDTH - 26} ${MAP_HEIGHT - 20})`} textAnchor="end">
            <text fontFamily='"Inter", sans-serif' fontSize="8" letterSpacing="1.2" fill="#43504f" opacity="0.75">
              УЧЕБНАЯ РЕКОНСТРУКЦИЯ · NATURAL EARTH
            </text>
          </g>
        </svg>

        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-x-2 bottom-2 max-h-[72%] overflow-y-auto border border-gold/50 bg-cream/97 p-4 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.7)] backdrop-blur-sm sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[330px] sm:p-5"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute right-2 top-2 grid h-7 w-7 place-items-center text-muted hover:text-burgundy"
                aria-label="Закрыть описание"
              >
                <X size={15} />
              </button>
              <div className="flex items-center gap-2.5">
                <span
                  className="grid h-8 w-8 place-items-center border"
                  style={{ color: pointColor[selected.side ?? 'neutral'], borderColor: pointColor[selected.side ?? 'neutral'] }}
                >
                  <PointIcon type={selected.type} size={15} />
                </span>
                <div>
                  <p className="font-ui text-[8.5px] uppercase tracking-[0.16em] text-gold-dim">{selected.short}</p>
                  <h3 className="font-display text-[24px] font-semibold leading-none text-ink">{selected.name}</h3>
                </div>
              </div>
              {selected.date && (
                <p className="mt-3 border-y border-gold/25 py-1.5 font-ui text-[9px] uppercase tracking-[0.12em] text-burgundy">
                  {selected.date}
                </p>
              )}
              <p className="mt-3 font-body text-[13.5px] leading-relaxed text-graphite/85">{selected.detail}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pointer-events-none absolute left-2 top-2 border border-gold/40 bg-cream/85 px-2.5 py-1.5 font-ui text-[8px] uppercase tracking-[0.12em] text-ink/70 backdrop-blur-sm sm:left-3 sm:top-3">
          <span className="inline-flex items-center gap-1.5">
            <Crosshair size={10} /> Тяните · масштабируйте
          </span>
        </div>
      </div>

      <div
        className={`mt-2 flex flex-wrap items-center justify-between gap-2 px-0.5 font-ui text-[8.5px] uppercase tracking-[0.1em] ${
          dark ? 'text-cream/40' : 'text-muted'
        }`}
      >
        <span>Основа: Natural Earth 1:10m · маршрут и позиции — условная реконструкция</span>
        <span className="hidden sm:inline">Колесо мыши / кнопки + − · нажмите на точку</span>
      </div>
    </div>
  );
}


