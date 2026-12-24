interface MoonPhaseIconProps {
  /** Fração do ciclo lunar [0..1): 0 = Nova, 0.25 = Quarto Crescente, 0.5 = Cheia, 0.75 = Quarto Minguante */
  phaseAngle: number;
  size?: number;
  title?: string;
  className?: string;
}

/**
 * Ícone vetorial editorial que renderiza a fase lunar exata na paleta do Luach Chabad.
 */
export function MoonPhaseIcon({
  phaseAngle,
  size = 18,
  title,
  className,
}: MoonPhaseIconProps) {
  const p = ((phaseAngle % 1) + 1) % 1;
  const r = 10;
  const cx = 12;
  const cy = 12;

  // Para Lua Nova (< 2% ou > 98%) desenhamos apenas o disco sombreado com aro sutil
  const isNew = p < 0.02 || p > 0.98;
  // Para Lua Cheia (48%..52%) desenhamos o disco totalmente iluminado
  const isFull = p >= 0.48 && p <= 0.52;

  // Cálculo da elipse do terminador lunar (cos(2*pi*p) vai de +1 em Nova -> 0 em Quarto -> -1 em Cheia)
  const cosPhase = Math.cos(2 * Math.PI * p);
  const rx = Math.max(0.01, Math.abs(cosPhase) * r);
  const isWaxing = p < 0.5;

  // Caminho SVG da porção iluminada (convenção astronômica padrão: direita cresce, esquerda mingua)
  let litPath = '';
  if (!isNew && !isFull) {
    if (isWaxing) {
      // Arco externo direito (de topo a base pelo lado direito: sweep=1)
      // Terminador de base a topo: crescente fina (cosPhase > 0) curva para direita (sweep=0); gibosa (cosPhase < 0) curva para esquerda (sweep=1)
      const innerSweep = cosPhase > 0 ? 0 : 1;
      litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx} ${r} 0 0 ${innerSweep} ${cx} ${cy - r} Z`;
    } else {
      // Arco externo esquerdo (de topo a base pelo lado esquerdo: sweep=0)
      // Terminador de base a topo: gibosa (cosPhase < 0) curva para direita (sweep=0); minguante fina (cosPhase > 0) curva para esquerda (sweep=1)
      const innerSweep = cosPhase < 0 ? 0 : 1;
      litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx} ${r} 0 0 ${innerSweep} ${cx} ${cy - r} Z`;
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      role="img"
      aria-label={title ?? 'Fase da lua'}
    >
      {title && <title>{title}</title>}
      {/* Disco base (face sombreada) */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="var(--color-primary-soft)"
        stroke="var(--color-primary)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Porção iluminada */}
      {isFull && <circle cx={cx} cy={cy} r={r - 0.5} fill="var(--color-accent)" />}
      {!isNew && !isFull && <path d={litPath} fill="var(--color-accent)" />}
      {/* Aro externo sutil para nitidez em tema claro e escuro */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="var(--color-primary)"
        strokeOpacity="0.55"
        strokeWidth="1.1"
      />
    </svg>
  );
}
