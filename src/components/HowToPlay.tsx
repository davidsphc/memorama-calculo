import { motion, AnimatePresence } from 'framer-motion'
import styles from './HowToPlay.module.css'

interface Props {
  open: boolean
  onClose: () => void
}

const rules = [
  {
    icon: '🃏',
    title: 'Voltea las cartas',
    desc: 'Haz clic en cualquier carta para voltearla y ver su contenido matemático.',
  },
  {
    icon: '🔍',
    title: 'Encuentra el par',
    desc: 'Cada carta tiene exactamente un par. Los pares pueden ser: fórmula ↔ derivada, concepto ↔ definición, o fórmula ↔ fórmula equivalente.',
  },
  {
    icon: '✓',
    title: 'Acierto',
    desc: 'Si las dos cartas forman un par correcto, se quedan descubiertas con una marca verde.',
  },
  {
    icon: '✗',
    title: 'Error',
    desc: 'Si no coinciden, se voltean de regreso. ¡Memoriza sus posiciones para el siguiente intento!',
  },
  {
    icon: '🏆',
    title: 'Calificación final',
    desc: 'Al completar todos los pares recibes una calificación S / A / B / C según tus intentos y tiempo.',
  },
]

const categories = [
  { color: '#06b6d4', label: 'Límites', desc: 'Definición, límite al infinito y límite trigonométrico fundamental.' },
  { color: '#7c3aed', label: 'Derivadas', desc: 'Definición formal, regla de la potencia, derivada de constante y continuidad.' },
  { color: '#f59e0b', label: 'Reglas básicas', desc: 'Derivadas de sin x, cos x, eˣ y ln x.' },
]

const grades = [
  { grade: 'S', color: '#f59e0b', cond: '≤ 14 intentos y < 60 s' },
  { grade: 'A', color: '#10b981', cond: '≤ 18 intentos y < 90 s' },
  { grade: 'B', color: '#06b6d4', cond: '≤ 24 intentos y < 150 s' },
  { grade: 'C', color: '#7c3aed', cond: 'Cualquier otro resultado' },
]

export default function HowToPlay({ open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.panel}
            initial={{ scale: 0.85, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className={styles.header}>
              <div className={styles.titleWrap}>
                <span className={styles.delta}>∂</span>
                <div>
                  <div className={styles.title}>¿Cómo jugar?</div>
                  <div className={styles.sub}>Memorama · Cálculo Diferencial</div>
                </div>
              </div>
              <button className={styles.closeBtn} onClick={onClose}>✕</button>
            </div>

            <div className={styles.body}>
              {/* Reglas */}
              <section className={styles.section}>
                <h3 className={styles.sectionTitle}>📋 Reglas del juego</h3>
                <div className={styles.rules}>
                  {rules.map(r => (
                    <div key={r.title} className={styles.rule}>
                      <span className={styles.ruleIcon}>{r.icon}</span>
                      <div>
                        <div className={styles.ruleTitle}>{r.title}</div>
                        <div className={styles.ruleDesc}>{r.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Categorías */}
              <section className={styles.section}>
                <h3 className={styles.sectionTitle}>🎨 Categorías de cartas</h3>
                <div className={styles.cats}>
                  {categories.map(c => (
                    <div key={c.label} className={styles.cat}>
                      <span className={styles.catDot} style={{ background: c.color, boxShadow: `0 0 8px ${c.color}` }} />
                      <div>
                        <div className={styles.catLabel} style={{ color: c.color }}>{c.label}</div>
                        <div className={styles.catDesc}>{c.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Calificaciones */}
              <section className={styles.section}>
                <h3 className={styles.sectionTitle}>🏅 Sistema de calificación</h3>
                <div className={styles.grades}>
                  {grades.map(g => (
                    <div key={g.grade} className={styles.gradeRow}>
                      <span className={styles.gradeLabel} style={{ color: g.color }}>{g.grade}</span>
                      <span className={styles.gradeCond}>{g.cond}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Tip */}
              <div className={styles.tip}>
                💡 <strong>Tip:</strong> Las cartas se mezclan aleatoriamente cada partida. ¡Usa el botón <em>Reiniciar</em> para una nueva disposición!
              </div>
            </div>

            <button className={styles.startBtn} onClick={onClose}>
              ¡Entendido, a jugar! →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
