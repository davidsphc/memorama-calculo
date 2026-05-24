export type CardType = 'formula' | 'definition' | 'concept' | 'graph-desc'

export interface CardData {
  id: string
  pairId: string
  type: CardType
  content: string
  isLatex: boolean
  color: 'purple' | 'cyan' | 'amber'
}

const rawPairs: Array<[Omit<CardData, 'id'>, Omit<CardData, 'id'>]> = [
  [
    { pairId: 'L1', type: 'concept', content: 'Definición de Límite', isLatex: false, color: 'cyan' },
    { pairId: 'L1', type: 'formula', content: '\\lim_{x \\to a} f(x) = L', isLatex: true, color: 'cyan' },
  ],
  [
    { pairId: 'L2', type: 'concept', content: 'Límite al infinito', isLatex: false, color: 'cyan' },
    { pairId: 'L2', type: 'formula', content: '\\lim_{x \\to \\infty} \\frac{1}{x} = 0', isLatex: true, color: 'cyan' },
  ],
  [
    { pairId: 'L3', type: 'formula', content: '\\lim_{x \\to 0} \\frac{\\sin x}{x}', isLatex: true, color: 'cyan' },
    { pairId: 'L3', type: 'definition', content: 'Límite fundamental trigonométrico = 1', isLatex: false, color: 'cyan' },
  ],
  [
    { pairId: 'D1', type: 'concept', content: 'Definición de Derivada', isLatex: false, color: 'purple' },
    { pairId: 'D1', type: 'formula', content: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h)-f(x)}{h}", isLatex: true, color: 'purple' },
  ],
  [
    { pairId: 'D2', type: 'formula', content: '\\frac{d}{dx}[x^n]', isLatex: true, color: 'purple' },
    { pairId: 'D2', type: 'definition', content: 'Regla de la potencia: $n \\cdot x^{n-1}$', isLatex: true, color: 'purple' },
  ],
  [
    { pairId: 'D3', type: 'formula', content: '\\frac{d}{dx}[c] = \\ ?', isLatex: true, color: 'purple' },
    { pairId: 'D3', type: 'definition', content: 'La derivada de una constante es 0', isLatex: false, color: 'purple' },
  ],
  [
    { pairId: 'R1', type: 'formula', content: '\\frac{d}{dx}[\\sin x]', isLatex: true, color: 'amber' },
    { pairId: 'R1', type: 'formula', content: '\\cos x', isLatex: true, color: 'amber' },
  ],
  [
    { pairId: 'R2', type: 'formula', content: '\\frac{d}{dx}[\\cos x]', isLatex: true, color: 'amber' },
    { pairId: 'R2', type: 'formula', content: '-\\sin x', isLatex: true, color: 'amber' },
  ],
  [
    { pairId: 'R3', type: 'formula', content: '\\frac{d}{dx}[e^x]', isLatex: true, color: 'amber' },
    { pairId: 'R3', type: 'formula', content: 'e^x', isLatex: true, color: 'amber' },
  ],
  [
    { pairId: 'R4', type: 'formula', content: '\\frac{d}{dx}[\\ln x]', isLatex: true, color: 'amber' },
    { pairId: 'R4', type: 'formula', content: '\\dfrac{1}{x}', isLatex: true, color: 'amber' },
  ],
  [
    { pairId: 'G1', type: 'concept', content: "Interpretación geométrica de $f'(a)$", isLatex: true, color: 'cyan' },
    { pairId: 'G1', type: 'definition', content: 'Pendiente de la recta tangente en $x = a$', isLatex: true, color: 'cyan' },
  ],
  [
    { pairId: 'G2', type: 'concept', content: 'Continuidad en un punto', isLatex: false, color: 'purple' },
    { pairId: 'G2', type: 'definition', content: '$\\lim_{x \\to a} f(x) = f(a)$', isLatex: true, color: 'purple' },
  ],
]

export function buildDeck(): CardData[] {
  const cards: CardData[] = []
  rawPairs.forEach(([a, b], i) => {
    cards.push({ ...a, id: `card-${i}-A` })
    cards.push({ ...b, id: `card-${i}-B` })
  })
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cards[i], cards[j]] = [cards[j], cards[i]]
  }
  return cards
}
