const KITS = [
  { ground: '#c8102e', shirt: '#ffffff', sleeve: '#0b1020', ink: '#0b1020' },
  { ground: '#0b1020', shirt: '#c8102e', sleeve: '#ffffff', ink: '#ffffff' },
  { ground: '#dcdee5', shirt: '#0b1020', sleeve: '#c8102e', ink: '#ffffff' },
  { ground: '#7d0a1d', shirt: '#0b1020', sleeve: '#ffffff', ink: '#ffffff' },
]

export default function Jersey({ number, kit, label }) {
  const k = KITS[kit % KITS.length]
  return (
    <svg viewBox="0 0 240 220" role="img" aria-label={label} width="100%">
      <path d="M0 0h240v220H0z" fill={k.ground} />
      <path d="M82 26c12 12 64 12 76 0l42 20 26 52-34 17-12-20v125H60V95l-12 20-34-17 26-52z" fill={k.shirt} />
      <path d="M40 46L14 98l34 17 12-20zM200 46l26 52-34 17-12-20z" fill={k.sleeve} />
      <path d="M82 26c12 12 64 12 76 0" fill="none" stroke={k.sleeve} strokeWidth="7" />
      <text x="120" y="172" textAnchor="middle" fontFamily="Saira Extra Condensed, Impact, sans-serif" fontWeight="800" fontSize="112" fill={k.ink}>{number}</text>
    </svg>
  )
}
