import { motion } from 'framer-motion'
import styles from './WinScreen.module.css'

interface Props {
  moves: number
  elapsedMs: number
  onRestart: () => void
}

function getScore(moves: number, ms: number): { grade: string; msg: string; color: string } {
  const secs = ms / 1000
  if (moves <= 14 && secs < 60)  return { grade: 'S', msg: '¡Mente brillante!',  color: '#f59e0b' }
  if (moves <= 18 && secs < 90)  return { grade: 'A', msg: '¡Excelente dominio!', color: '#10b981' }
  if (moves <= 24 && secs < 150) return { grade: 'B', msg: '¡Buen trabajo!',       color: '#06b6d4' }
  return                                { grade: 'C', msg: '¡Sigue practicando!', color: '#7c3aed' }
}

export default function WinScreen({ moves, elapsedMs, onRestart }: Props) {
  const secs = Math.floor(elapsedMs / 1000)
  const mm = String(Math.floor(secs / 60)).padStart(2, '0')
  const ss = String(secs % 60).padStart(2, '0')
  const { grade, msg, color } = getScore(moves, elapsedMs)

  return (
    <motion.div
      className={styles.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className={styles.panel}
        initial={{ scale: 0.8, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24, delay: 0.1 }}
      >
        <div className={styles.gradeWrap}>
          <motion.span
            className={styles.grade}
            style={{ color }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.3 }}
          >
            {grade}
          </motion.span>
        </div>
        <h2 className={styles.title}>¡Memorama Completo!</h2>
        <p className={styles.msg}>{msg}</p>
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Intentos</span>
            <span className={styles.statVal} style={{ color: 'var(--accent2)' }}>{moves}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Tiempo</span>
            <span className={styles.statVal} style={{ color: 'var(--accent3)' }}>{mm}:{ss}</span>
          </div>
        </div>
        <button className={styles.btn} onClick={onRestart}>
          Jugar de nuevo →
        </button>
      </motion.div>
    </motion.div>
  )
}
