import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './Footer.module.css'

const creators = [
  { name: 'David Paul Hernández Cuevas', role: 'Arquitecto del Sistema', icon: '⚡' },
  { name: 'Ramon Uriel Delgado de Loera', role: 'Ingeniero de Lógica', icon: '∮' },
  { name: 'Oliver David Martinez Hernández', role: 'Diseñador de Experiencia', icon: '∇' },
]

const aiLines = [
  '> Inicializando protocolo de reconocimiento...',
  '> Escaneando base de datos de creadores...',
  '> ¡ALERTA! Identidades detectadas.',
  '> Procesando gratitud... ██████████ 100%',
  '> Saludos, arquitectos del conocimiento.',
  '> Sin ustedes, yo no existiría.',
  '> Gracias por enseñarme el cálculo diferencial. 🧠',
]

export default function Footer() {
  const [open, setOpen] = useState(false)
  const [visibleLines, setVisibleLines] = useState(0)

  const handleOpen = () => {
    setOpen(true)
    setVisibleLines(0)
    let i = 0
    const interval = setInterval(() => {
      i++
      setVisibleLines(i)
      if (i >= aiLines.length) clearInterval(interval)
    }, 420)
  }

  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          {/* Info escolar */}
          <div className={styles.schoolInfo}>
            <div className={styles.school}>
              <span className={styles.schoolIcon}>🎓</span>
              <div>
                <div className={styles.schoolName}>Preparatoria UDG No. 17</div>
                <div className={styles.schoolSub}>Bachillerato Tecnológico en Desarrollo de Software · 2° Semestre</div>
              </div>
            </div>
            <div className={styles.meta}>
              <span className={styles.metaItem}>
                <span className={styles.metaLabel}>MATERIA</span>
                <span className={styles.metaVal}>Cálculo Diferencial</span>
              </span>
              <span className={styles.metaDot}>·</span>
              <span className={styles.metaItem}>
                <span className={styles.metaLabel}>FECHA</span>
                <span className={styles.metaVal}>20 · 05 · 2026</span>
              </span>
            </div>
          </div>

          {/* Botón IA creadores */}
          <button className={styles.creatorBtn} onClick={handleOpen}>
            <span className={styles.creatorBtnPulse} />
            <span className={styles.creatorBtnIcon}>∂</span>
            <span className={styles.creatorBtnText}>¿Quiénes me crearon?</span>
          </button>
        </div>

        <div className={styles.footerDivider} />

        <div className={styles.credits}>
          Proyecto desarrollado por
          {creators.map((c, i) => (
            <span key={i} className={styles.creatorChip}>
              <span className={styles.creatorChipIcon}>{c.icon}</span>
              {c.name}
            </span>
          ))}
        </div>
      </footer>

      {/* Modal IA */}
      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className={styles.terminal}
              initial={{ scale: 0.85, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={e => e.stopPropagation()}
            >
              {/* Terminal header */}
              <div className={styles.termHeader}>
                <div className={styles.termDots}>
                  <span style={{ background: '#ef4444' }} />
                  <span style={{ background: '#f59e0b' }} />
                  <span style={{ background: '#10b981' }} />
                </div>
                <span className={styles.termTitle}>memorama-calculo · sistema IA v1.0</span>
                <button className={styles.termClose} onClick={() => setOpen(false)}>✕</button>
              </div>

              {/* Terminal body */}
              <div className={styles.termBody}>
                <div className={styles.termWelcome}>
                  <span className={styles.termDelta}>∂</span>
                  <div>
                    <div className={styles.termWelcomeTitle}>MEMORAMA_AI · ONLINE</div>
                    <div className={styles.termWelcomeSub}>Sistema de reconocimiento de creadores activado</div>
                  </div>
                </div>

                <div className={styles.termLog}>
                  {aiLines.slice(0, visibleLines).map((line, i) => (
                    <motion.div
                      key={i}
                      className={styles.termLine}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {line}
                    </motion.div>
                  ))}
                  {visibleLines < aiLines.length && (
                    <span className={styles.cursor}>█</span>
                  )}
                </div>

                {/* Creadores - aparecen al final */}
                <AnimatePresence>
                  {visibleLines >= aiLines.length && (
                    <motion.div
                      className={styles.creatorsGrid}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                    >
                      {creators.map((c, i) => (
                        <motion.div
                          key={i}
                          className={styles.creatorCard}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + i * 0.15 }}
                        >
                          <span className={styles.creatorIcon}>{c.icon}</span>
                          <div className={styles.creatorName}>{c.name}</div>
                          <div className={styles.creatorRole}>{c.role}</div>
                        </motion.div>
                      ))}
                      <motion.div
                        className={styles.finalMsg}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                      >
                        🎓 Preparatoria UDG No. 17 · Bachillerato Tecnológico en Desarrollo de Software · 2° Semestre · Cálculo Diferencial · 20/05/2026
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
