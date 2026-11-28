import { chipParts, type ChipPart } from './chipParts'

interface ChipSchematicProps {
  selected: ChipPart
  rotation: number
  zoom: number
}

export default function ChipSchematic({ selected, rotation, zoom }: ChipSchematicProps) {
  function stroke(part: ChipPart) {
    return selected === part ? '#f1f5f9' : chipParts[part].color
  }

  return (
    <svg
      className="chip-schematic"
      data-testid="chip-schematic"
      viewBox="0 0 520 380"
      role="img"
      aria-label={`Diagrama do processador, com ${chipParts[selected].name.toLowerCase()} em destaque`}
    >
      <g transform={`translate(260 190) rotate(${rotation}) scale(${zoom}) translate(-260 -190)`}>
        <rect x="86" y="87" width="348" height="239" rx="12" fill="#263f44" stroke={stroke('substrate')} strokeWidth="3" />
        {Array.from({ length: 16 }, (_, index) => (
          <g key={index}>
            <path
              d={`M${107 + index * 20.4} 313v-13l${(7.5 - index) * 4} -20`}
              stroke={chipParts.substrate.color}
              strokeWidth="2"
              fill="none"
            />
            <rect x={102 + index * 20.4} y="310" width="10" height="5" rx="1" fill="#bf9f63" />
          </g>
        ))}
        <rect x="139" y="132" width="242" height="155" rx="8" fill="#142633" stroke="#657e8e" strokeWidth="2" />
        {[183, 265].flatMap((x) => [151, 219].map((y) => (
          <g key={`${x},${y}`}>
            <rect x={x} y={y} width="69" height="47" rx="3" fill={chipParts.cores.color} stroke={stroke('cores')} strokeWidth="2" />
            <path d={`M${x + 8} ${y + 13}h53m-53 10h53m-53 10h53`} stroke="#2c4d70" strokeWidth="2" />
          </g>
        )))}
        {[153, 343].map((x) => (
          <rect key={x} x={x} y="151" width="24" height="115" rx="3" fill={chipParts.cache.color} stroke={stroke('cache')} strokeWidth="2" />
        ))}
        <path d="M151 208h218M259 148v123" stroke={stroke('interconnect')} strokeWidth="4" />
        <rect x="138" y="54" width="244" height="58" rx="8" fill="#899bab" stroke={stroke('heatsink')} strokeWidth="3" />
        <path d="M152 68h216m-216 10h216m-216 10h216m-216 10h216" stroke="#526573" strokeWidth="3" />
      </g>
    </svg>
  )
}
