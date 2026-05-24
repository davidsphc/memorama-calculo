import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { buildDeck } from './data/cards'
import type { CardData } from './data/cards'
import Card from './components/Card'
import HUD from './components/HUD'
import WinScreen from './components/WinScreen'
import HowToPlay from './components/HowToPlay'
import Footer from './components/Footer'
import styles from './App.module.css'

export default function App() {
  const [cards, setCards] = useState<CardData[]>([])
  const [flipped, setFlipped] = useState<string[]>([])
  const [matched, setMatched] = useState<Set<string>>(new Set())
  const [locked, setLocked] = useState(false)
  const [moves, setMoves] = useState(0)
  const [startTime, setStartTime] = useState<number | null>(null)
  const [endTime, setEndTime] = useState<number | null>(null)
  const [showHelp, setShowHelp] = useState(false)

  const totalPairs = cards.length / 2
  const matchCount = matched.size / 2
  const gameOver = matchCount === totalPairs && totalPairs > 0

  const init = useCallback(() => {
    setCards(buildDeck())
    setFlipped([])
    setMatched(new Set())
    setLocked(false)
    setMoves(0)
    setStartTime(null)
    setEndTime(null)
  }, [])

  useEffect(() => { init() }, [init])

  useEffect(() => {
    if (flipped.length !== 2) return
    setLocked(true)
    const [idA, idB] = flipped
    const cardA = cards.find(c => c.id === idA)!
    const cardB = cards.find(c => c.id === idB)!

    if (cardA.pairId === cardB.pairId) {
      setMatched(prev => {
        const next = new Set(prev)
        next.add(idA)
        next.add(idB)
        return next
      })
      setFlipped([])
      setLocked(false)
    } else {
      setTimeout(() => {
        setFlipped([])
        setLocked(false)
      }, 1100)
    }
  }, [flipped, cards])

  useEffect(() => {
    if (gameOver && !endTime && startTime) {
      setEndTime(Date.now())
    }
  }, [gameOver, endTime, startTime])

  const handleClick = (id: string) => {
    if (locked || matched.has(id) || flipped.includes(id)) return
    if (!startTime) setStartTime(Date.now())
    setFlipped(prev => {
      const next = [...prev, id]
      if (next.length === 2) setMoves(m => m + 1)
      return next
    })
  }

  const isFlipped = (id: string) => flipped.includes(id) || matched.has(id)

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.logoWrap}>
          <span className={styles.logoDelta}>∂</span>
          <div>
            <div className={styles.logoTitle}>MEMORAMA</div>
            <div className={styles.logoSub}>Cálculo Diferencial · Introducción</div>
          </div>
        </div>
        <div className={styles.headerBtns}>
          <button className={styles.helpBtn} onClick={() => setShowHelp(true)}>? ¿Cómo jugar?</button>
          <button className={styles.resetBtn} onClick={init}>↺ Reiniciar</button>
        </div>
      </header>

      <div className={styles.legend}>
        <span className={styles.legendItem} data-color="cyan">Límites</span>
        <span className={styles.legendItem} data-color="purple">Derivadas</span>
        <span className={styles.legendItem} data-color="amber">Reglas básicas</span>
      </div>

      <HUD
        moves={moves}
        matches={matchCount}
        total={totalPairs}
        startTime={startTime}
        gameOver={gameOver}
      />

      <motion.div
        className={styles.grid}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <AnimatePresence>
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03, duration: 0.35 }}
            >
              <Card
                card={card}
                isFlipped={isFlipped(card.id)}
                isMatched={matched.has(card.id)}
                onClick={() => handleClick(card.id)}
                disabled={locked}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {gameOver && (
          <WinScreen
            moves={moves}
            elapsedMs={(endTime ?? Date.now()) - (startTime ?? Date.now())}
            onRestart={init}
          />
        )}
      </AnimatePresence>

      <HowToPlay open={showHelp} onClose={() => setShowHelp(false)} />
      <Footer />
    </div>
  )
}
