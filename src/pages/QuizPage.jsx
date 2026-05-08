import { useState, useMemo } from 'react'
import Card from '../components/Card'
import { scenarios } from '../data/scenarios'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function scoreLabel(chosen, gto) {
  const freq = gto.frequencies[chosen] ?? 0
  const maxFreq = Math.max(...Object.values(gto.frequencies))
  if (chosen === gto.primary) return { text: '완벽해요! GTO Primary', color: '#4ade80', icon: '🎯' }
  if (freq >= 20) return { text: '괜찮아요! GTO 범위 내', color: '#facc15', icon: '✅' }
  return { text: '아쉬워요. GTO에서 벗어남', color: '#f87171', icon: '❌' }
}

const POS_LABEL = { 'BTN': 'Button', 'BB': 'Big Blind', 'CO': 'Cutoff', 'SB': 'Small Blind', 'UTG': 'UTG' }

export default function QuizPage() {
  const [shuffled] = useState(() => shuffle(scenarios))
  const [idx, setIdx] = useState(0)
  const [chosen, setChosen] = useState(null)
  const [score, setScore] = useState({ perfect: 0, good: 0, miss: 0 })
  const [finished, setFinished] = useState(false)
  const [answers, setAnswers] = useState([])

  const scenario = shuffled[idx]
  const revealed = chosen !== null

  const handleChoose = (opt) => {
    if (revealed) return
    setChosen(opt)
    const s = scoreLabel(opt, scenario.gto)
    setScore(prev => ({
      ...prev,
      perfect: prev.perfect + (s.icon === '🎯' ? 1 : 0),
      good: prev.good + (s.icon === '✅' ? 1 : 0),
      miss: prev.miss + (s.icon === '❌' ? 1 : 0),
    }))
    setAnswers(prev => [...prev, { scenario, chosen: opt, score: s }])
  }

  const handleNext = () => {
    if (idx + 1 >= shuffled.length) {
      setFinished(true)
    } else {
      setIdx(i => i + 1)
      setChosen(null)
    }
  }

  const handleRestart = () => {
    window.location.reload()
  }

  if (finished) {
    const total = shuffled.length
    const pts = score.perfect * 2 + score.good * 1
    const maxPts = total * 2
    const pct = Math.round(pts / maxPts * 100)
    return (
      <div className="page">
        <div className="page-title">📊 결과</div>
        <div className="result-card">
          <div className="result-score">{pts} / {maxPts}점</div>
          <div className="result-pct" style={{ color: pct >= 70 ? '#4ade80' : pct >= 40 ? '#facc15' : '#f87171' }}>
            {pct >= 70 ? '🏆 GTO Master!' : pct >= 40 ? '📈 Good Progress!' : '💪 Keep Studying!'}
          </div>
          <div className="result-breakdown">
            <div className="rbd-item"><span className="rbd-icon">🎯</span><span>GTO Primary</span><span className="rbd-count perfect">{score.perfect}개</span></div>
            <div className="rbd-item"><span className="rbd-icon">✅</span><span>GTO 범위 내</span><span className="rbd-count good">{score.good}개</span></div>
            <div className="rbd-item"><span className="rbd-icon">❌</span><span>벗어남</span><span className="rbd-count miss">{score.miss}개</span></div>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem' }}>
          <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.75rem', fontWeight: 600 }}>틀린 문제 복습</div>
          {answers.filter(a => a.score.icon === '❌').map((a, i) => (
            <div key={i} className="review-card">
              <div className="review-title">{a.scenario.title}</div>
              <div style={{ fontSize: '0.78rem', color: '#f87171', marginTop: '0.25rem' }}>내 선택: {a.chosen}</div>
              <div style={{ fontSize: '0.78rem', color: '#4ade80' }}>GTO 정답: {a.scenario.gto.primary}</div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.35rem' }}>{a.scenario.gto.keyPoint}</div>
            </div>
          ))}
        </div>

        <button className="btn-primary-full" onClick={handleRestart} style={{ marginTop: '1.5rem' }}>
          🔄 다시 풀기
        </button>
      </div>
    )
  }

  const freqEntries = Object.entries(scenario.gto.frequencies).sort((a, b) => b[1] - a[1])
  const chosenScore = chosen ? scoreLabel(chosen, scenario.gto) : null

  return (
    <div className="page">
      {/* 헤더 */}
      <div className="quiz-header">
        <div className="quiz-progress-label">
          문제 {idx + 1} / {shuffled.length}
        </div>
        <div className="quiz-score-chips">
          <span className="chip perfect">🎯 {score.perfect}</span>
          <span className="chip good">✅ {score.good}</span>
          <span className="chip miss">❌ {score.miss}</span>
        </div>
      </div>

      {/* 프로그레스 바 */}
      <div className="progress-track" style={{ marginBottom: '1rem' }}>
        <div className="progress-pos" style={{ width: `${(idx / shuffled.length) * 100}%`, background: '#3b82f6' }} />
      </div>

      {/* 태그 + 타이틀 */}
      <div style={{ marginBottom: '0.75rem' }}>
        <span className="scenario-tag">{scenario.tag}</span>
        <div className="scenario-title">{scenario.title}</div>
      </div>

      {/* 포지션 & 정보 */}
      <div className="info-row">
        <div className="info-chip">
          <span className="info-label">Hero</span>
          <span className="info-val hero">{scenario.heroPos}</span>
        </div>
        <div className="info-chip">
          <span className="info-label">Villain</span>
          <span className="info-val">{scenario.villainPos}</span>
        </div>
        <div className="info-chip">
          <span className="info-label">Pot Type</span>
          <span className="info-val">{scenario.potType}</span>
        </div>
        <div className="info-chip">
          <span className="info-label">Pot</span>
          <span className="info-val">{scenario.pot}BB</span>
        </div>
        <div className="info-chip">
          <span className="info-label">Stack</span>
          <span className="info-val">{scenario.heroStack}BB</span>
        </div>
      </div>

      {/* 카드 영역 */}
      <div className="cards-area">
        {/* 내 카드 */}
        <div className="cards-section">
          <div className="cards-label">내 카드 ({scenario.heroPos})</div>
          <div className="cards-row">
            {scenario.heroCards.map((c, i) => <Card key={i} card={c} size="lg" />)}
          </div>
        </div>

        {/* 보드 */}
        {scenario.board.length > 0 && (
          <div className="cards-section">
            <div className="cards-label">보드 ({scenario.street})</div>
            <div className="cards-row">
              {scenario.board.map((c, i) => <Card key={i} card={c} size="lg" />)}
              {scenario.street === 'Turn' && scenario.board.length === 4 && null}
            </div>
          </div>
        )}
      </div>

      {/* 상황 설명 */}
      <div className="situation-box">
        {scenario.situation}
      </div>

      {/* 액션 버튼 */}
      {!revealed && (
        <div className="action-grid">
          {scenario.options.map(opt => (
            <button key={opt} className="action-btn" onClick={() => handleChoose(opt)}>
              {opt}
            </button>
          ))}
        </div>
      )}

      {/* 결과 패널 */}
      {revealed && (
        <div className="result-panel">
          {/* 내 선택 */}
          <div className="my-choice" style={{ borderColor: chosenScore.color }}>
            <span style={{ fontSize: '1.2rem' }}>{chosenScore.icon}</span>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>내 선택</div>
              <div style={{ color: chosenScore.color, fontWeight: 700, fontSize: '0.9rem' }}>{chosen}</div>
              <div style={{ fontSize: '0.75rem', color: chosenScore.color }}>{chosenScore.text}</div>
            </div>
          </div>

          {/* GTO 빈도 */}
          <div className="freq-section">
            <div className="freq-title">GTO 빈도</div>
            {freqEntries.map(([opt, freq]) => (
              <div key={opt} className="freq-row">
                <div className="freq-label" style={{ color: opt === scenario.gto.primary ? '#4ade80' : opt === chosen ? '#facc15' : '#94a3b8' }}>
                  {opt === scenario.gto.primary && '★ '}{opt}
                </div>
                <div className="freq-bar-wrap">
                  <div className="freq-bar" style={{
                    width: `${freq}%`,
                    background: opt === scenario.gto.primary ? '#22c55e' : opt === chosen ? '#eab308' : '#334155',
                  }} />
                </div>
                <div className="freq-pct">{freq}%</div>
              </div>
            ))}
          </div>

          {/* 해설 */}
          <div className="explanation-box">
            <div className="explanation-title">💡 해설</div>
            <div className="explanation-text">{scenario.gto.explanation}</div>
          </div>
          <div className="key-point">{scenario.gto.keyPoint}</div>

          <button className="btn-primary-full" onClick={handleNext}>
            {idx + 1 >= shuffled.length ? '결과 보기 →' : '다음 문제 →'}
          </button>
        </div>
      )}
    </div>
  )
}
