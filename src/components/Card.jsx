const SUIT_COLOR = { '♠': '#1e293b', '♣': '#15803d', '♥': '#dc2626', '♦': '#2563eb' }

export default function Card({ card, size = 'md', faceDown = false }) {
  if (faceDown) {
    return (
      <div style={{
        width: size === 'lg' ? 52 : 42,
        height: size === 'lg' ? 72 : 58,
        background: 'linear-gradient(135deg, #1e3a5f, #0f172a)',
        border: '1.5px solid #334155',
        borderRadius: 6,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size === 'lg' ? '1.4rem' : '1.1rem',
      }}>🂠</div>
    )
  }

  const rank = card.slice(0, -1)
  const suit = card.slice(-1)
  const color = SUIT_COLOR[suit] ?? '#e2e8f0'
  const w = size === 'lg' ? 52 : size === 'sm' ? 34 : 42
  const h = size === 'lg' ? 72 : size === 'sm' ? 48 : 58

  return (
    <div style={{
      width: w, height: h,
      background: '#f8fafc',
      border: '1.5px solid #cbd5e1',
      borderRadius: 6,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 1,
      boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
    }}>
      <span style={{ color, fontWeight: 800, fontSize: size === 'lg' ? '1.1rem' : size === 'sm' ? '0.8rem' : '0.95rem', lineHeight: 1 }}>{rank}</span>
      <span style={{ color, fontSize: size === 'lg' ? '1.3rem' : size === 'sm' ? '0.95rem' : '1.1rem', lineHeight: 1 }}>{suit}</span>
    </div>
  )
}
