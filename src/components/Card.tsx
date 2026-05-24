import { MathJax } from 'better-react-mathjax'
import { motion } from 'framer-motion'
import type { CardData } from '../data/cards'
import styles from './Card.module.css'

interface Props {
  card: CardData
  isFlipped: boolean
  isMatched: boolean
  onClick: () => void
  disabled: boolean
}

const colorMap = {
  purple: { border: '#7c3aed', glow: 'rgba(124,58,237,0.5)', badge: '#7c3aed22' },
  cyan:   { border: '#06b6d4', glow: 'rgba(6,182,212,0.5)',   badge: '#06b6d422' },
  amber:  { border: '#f59e0b', glow: 'rgba(245,158,11,0.5)',  badge: '#f59e0b22' },
}

const typeLabel: Record<string, string> = {
  formula:      '∂ fórmula',
  definition:   '≡ definición',
  concept:      '✦ concepto',
  'graph-desc': '~ gráfica',
}

export default function Card({ card, isFlipped, isMatched, onClick, disabled }: Props) {
  const colors = colorMap[card.color]

  return (
    <div
      className={styles.scene}
      onClick={!disabled && !isMatched ? onClick : undefined}
      style={{ cursor: disabled || isMatched ? 'default' : 'pointer' }}
    >
      <motion.div
        className={styles.card}
        animate={{ rotateY: isFlipped || isMatched ? 0 : 180 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        style={{ '--border-color': colors.border, '--glow-color': colors.glow } as React.CSSProperties}
      >
        {/* FRENTE */}
        <div
          className={`${styles.face} ${styles.front} ${isMatched ? styles.matched : ''}`}
          style={{ borderColor: colors.border, boxShadow: isMatched ? `0 0 24px ${colors.glow}` : undefined }}
        >
          <span className={styles.badge} style={{ background: colors.badge, color: colors.border }}>
            {typeLabel[card.type]}
          </span>
          <div className={styles.content}>
            {card.isLatex
              ? <MathJax>{`\\(${card.content}\\)`}</MathJax>
              : <span>{card.content}</span>
            }
          </div>
          {isMatched && (
            <motion.div
              className={styles.matchBadge}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              ✓
            </motion.div>
          )}
        </div>

        {/* REVERSO */}
        <div className={`${styles.face} ${styles.back}`}>
          <div className={styles.backPattern}>
            <span className={styles.backSymbol}>∂</span>
          </div>
          <div className={styles.backLabel}>MEMORAMA<br />CÁLCULO</div>
        </div>
      </motion.div>
    </div>
  )
}
