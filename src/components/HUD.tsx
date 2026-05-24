import { useEffect, useState } from 'react'
import styles from './HUD.module.css'

interface Props {
  moves: number
  matches: number
  total: number
  startTime: number | null
  gameOver: boolean
}

export default function HUD({ moves, matches, total, startTime, gameOver }: Props) {
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (!startTime || gameOver) return
    const id = setInterval(() => setElapsed(Date.now() - startTime), 500)
    return () => clearInterval(id)
  }, [startTime, gameOver])

  const secs = Math.floor(elapsed / 1000)
  const mm = String(Math.floor(secs / 60)).padStart(2, '0')
  const ss = String(secs % 60).padStart(2, '0')

  return (
    <div className={styles.hud}>
      <div className={styles.stat}>
        <span className={styles.label}>PARES</span>
        <span className={styles.value} style={{ color: 'var(--green)' }}>
          {matches}<span className={styles.dim}>/{total}</span>
        </span>
      </div>
      <div className={styles.divider} />
      <div className={styles.stat}>
        <span className={styles.label}>INTENTOS</span>
        <span className={styles.value} style={{ color: 'var(--accent2)' }}>{moves}</span>
      </div>
      <div className={styles.divider} />
      <div className={styles.stat}>
        <span className={styles.label}>TIEMPO</span>
        <span className={styles.value} style={{ color: 'var(--accent3)' }}>
          {startTime ? `${mm}:${ss}` : '--:--'}
        </span>
      </div>
    </div>
  )
}
