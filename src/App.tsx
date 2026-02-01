import { useState } from 'react'

type PersonalityType = 
  | 'diamond-hands'
  | 'paper-hands'
  | 'degen-lord'
  | 'yield-farmer'
  | 'nft-maxi'
  | 'chain-hopper'

interface Question {
  id: number
  text: string
  options: {
    text: string
    scores: Record<PersonalityType, number>
  }[]
}

interface Result {
  type: PersonalityType
  title: string
  emoji: string
  description: string
  strengths: string[]
  weaknesses: string[]
  advice: string
}

const questions: Question[] = [
  {
    id: 1,
    text: "Your favorite coin just dropped 40% in a day. What do you do?",
    options: [
      { text: "Buy more. This is a gift.", scores: { 'diamond-hands': 3, 'paper-hands': 0, 'degen-lord': 2, 'yield-farmer': 1, 'nft-maxi': 1, 'chain-hopper': 0 } },
      { text: "Sell everything. Cut losses.", scores: { 'diamond-hands': 0, 'paper-hands': 3, 'degen-lord': 0, 'yield-farmer': 1, 'nft-maxi': 0, 'chain-hopper': 2 } },
      { text: "Stake it somewhere for yield while waiting.", scores: { 'diamond-hands': 1, 'paper-hands': 0, 'degen-lord': 1, 'yield-farmer': 3, 'nft-maxi': 0, 'chain-hopper': 1 } },
      { text: "Swap it for a different shitcoin.", scores: { 'diamond-hands': 0, 'paper-hands': 1, 'degen-lord': 3, 'yield-farmer': 0, 'nft-maxi': 0, 'chain-hopper': 2 } },
    ]
  },
  {
    id: 2,
    text: "What's your wallet mostly full of?",
    options: [
      { text: "ETH/BTC only. Blue chips.", scores: { 'diamond-hands': 3, 'paper-hands': 1, 'degen-lord': 0, 'yield-farmer': 1, 'nft-maxi': 0, 'chain-hopper': 0 } },
      { text: "Stablecoins waiting for the right moment.", scores: { 'diamond-hands': 0, 'paper-hands': 3, 'degen-lord': 0, 'yield-farmer': 2, 'nft-maxi': 0, 'chain-hopper': 1 } },
      { text: "A graveyard of memecoins.", scores: { 'diamond-hands': 1, 'paper-hands': 0, 'degen-lord': 3, 'yield-farmer': 0, 'nft-maxi': 1, 'chain-hopper': 1 } },
      { text: "LP tokens and receipt tokens.", scores: { 'diamond-hands': 1, 'paper-hands': 0, 'degen-lord': 1, 'yield-farmer': 3, 'nft-maxi': 0, 'chain-hopper': 1 } },
      { text: "PFP NFTs and digital art.", scores: { 'diamond-hands': 1, 'paper-hands': 0, 'degen-lord': 1, 'yield-farmer': 0, 'nft-maxi': 3, 'chain-hopper': 0 } },
    ]
  },
  {
    id: 3,
    text: "How many chains do you actively use?",
    options: [
      { text: "One. Ethereum mainnet, the OG.", scores: { 'diamond-hands': 2, 'paper-hands': 1, 'degen-lord': 0, 'yield-farmer': 0, 'nft-maxi': 2, 'chain-hopper': 0 } },
      { text: "Two or three trusted ones.", scores: { 'diamond-hands': 1, 'paper-hands': 1, 'degen-lord': 1, 'yield-farmer': 2, 'nft-maxi': 1, 'chain-hopper': 1 } },
      { text: "Whatever has the best yields right now.", scores: { 'diamond-hands': 0, 'paper-hands': 1, 'degen-lord': 2, 'yield-farmer': 3, 'nft-maxi': 0, 'chain-hopper': 2 } },
      { text: "I lost track. At least 10.", scores: { 'diamond-hands': 0, 'paper-hands': 0, 'degen-lord': 2, 'yield-farmer': 1, 'nft-maxi': 0, 'chain-hopper': 3 } },
    ]
  },
  {
    id: 4,
    text: "Someone shills you a new token. What's your first move?",
    options: [
      { text: "Ignore it. I don't chase pumps.", scores: { 'diamond-hands': 3, 'paper-hands': 1, 'degen-lord': 0, 'yield-farmer': 1, 'nft-maxi': 1, 'chain-hopper': 0 } },
      { text: "DYOR for 5 minutes, then ape in.", scores: { 'diamond-hands': 0, 'paper-hands': 0, 'degen-lord': 3, 'yield-farmer': 0, 'nft-maxi': 1, 'chain-hopper': 2 } },
      { text: "Check if it has any staking pools.", scores: { 'diamond-hands': 0, 'paper-hands': 0, 'degen-lord': 1, 'yield-farmer': 3, 'nft-maxi': 0, 'chain-hopper': 1 } },
      { text: "Wait for it to pump, then FOMO in at the top.", scores: { 'diamond-hands': 0, 'paper-hands': 3, 'degen-lord': 1, 'yield-farmer': 0, 'nft-maxi': 0, 'chain-hopper': 1 } },
    ]
  },
  {
    id: 5,
    text: "What's your take on NFTs?",
    options: [
      { text: "Art and culture. I collect what I love.", scores: { 'diamond-hands': 2, 'paper-hands': 0, 'degen-lord': 0, 'yield-farmer': 0, 'nft-maxi': 3, 'chain-hopper': 0 } },
      { text: "Flip them for profit. JPEGs are just another trade.", scores: { 'diamond-hands': 0, 'paper-hands': 2, 'degen-lord': 2, 'yield-farmer': 0, 'nft-maxi': 1, 'chain-hopper': 1 } },
      { text: "Only if they give me yield or utility.", scores: { 'diamond-hands': 0, 'paper-hands': 0, 'degen-lord': 1, 'yield-farmer': 3, 'nft-maxi': 0, 'chain-hopper': 0 } },
      { text: "I don't understand them tbh.", scores: { 'diamond-hands': 1, 'paper-hands': 2, 'degen-lord': 0, 'yield-farmer': 1, 'nft-maxi': 0, 'chain-hopper': 1 } },
    ]
  },
  {
    id: 6,
    text: "How often do you check your portfolio?",
    options: [
      { text: "Once a week or less. Set and forget.", scores: { 'diamond-hands': 3, 'paper-hands': 0, 'degen-lord': 0, 'yield-farmer': 1, 'nft-maxi': 1, 'chain-hopper': 0 } },
      { text: "A few times a day. Gotta stay informed.", scores: { 'diamond-hands': 1, 'paper-hands': 2, 'degen-lord': 2, 'yield-farmer': 1, 'nft-maxi': 1, 'chain-hopper': 2 } },
      { text: "Every hour. Sleep is for the weak.", scores: { 'diamond-hands': 0, 'paper-hands': 2, 'degen-lord': 3, 'yield-farmer': 2, 'nft-maxi': 0, 'chain-hopper': 1 } },
      { text: "I have multiple tabs open 24/7.", scores: { 'diamond-hands': 0, 'paper-hands': 1, 'degen-lord': 3, 'yield-farmer': 2, 'nft-maxi': 0, 'chain-hopper': 2 } },
    ]
  },
  {
    id: 7,
    text: "Your friend asks for crypto advice. What do you say?",
    options: [
      { text: "Just buy Bitcoin and hold for 10 years.", scores: { 'diamond-hands': 3, 'paper-hands': 0, 'degen-lord': 0, 'yield-farmer': 0, 'nft-maxi': 0, 'chain-hopper': 0 } },
      { text: "Here are 17 tokens you should buy right now.", scores: { 'diamond-hands': 0, 'paper-hands': 0, 'degen-lord': 3, 'yield-farmer': 0, 'nft-maxi': 1, 'chain-hopper': 2 } },
      { text: "Let me show you this APY farming strategy...", scores: { 'diamond-hands': 0, 'paper-hands': 0, 'degen-lord': 1, 'yield-farmer': 3, 'nft-maxi': 0, 'chain-hopper': 1 } },
      { text: "Stay away. This space is brutal.", scores: { 'diamond-hands': 1, 'paper-hands': 3, 'degen-lord': 0, 'yield-farmer': 0, 'nft-maxi': 0, 'chain-hopper': 0 } },
    ]
  },
]

const results: Record<PersonalityType, Result> = {
  'diamond-hands': {
    type: 'diamond-hands',
    title: 'Diamond Hands 💎',
    emoji: '💎',
    description: "You're the unshakeable force of crypto. When others panic sell, you're accumulating. Your conviction is legendary.",
    strengths: ['Unwavering conviction', 'Long-term thinking', 'Emotionally resilient', 'Actually makes money'],
    weaknesses: ['Sometimes holds bags too long', 'Might miss exit opportunities', 'Can be stubborn'],
    advice: "Your patience is your superpower. Just remember — even diamond hands need to take profits sometimes."
  },
  'paper-hands': {
    type: 'paper-hands',
    title: 'Paper Hands 🧻',
    emoji: '🧻',
    description: "You feel every market move in your soul. Volatility is your kryptonite, but at least you lock in gains (and losses) quickly.",
    strengths: ['Quick to cut losses', 'Preserves capital', 'Emotionally honest'],
    weaknesses: ['Sells bottoms', 'Buys tops', 'Watches coins 10x after selling'],
    advice: "Consider setting clear rules before entering positions. Stop looking at the charts every 5 minutes."
  },
  'degen-lord': {
    type: 'degen-lord',
    title: 'Degen Lord 🎰',
    emoji: '🎰',
    description: "High risk, high reward, no regrets. You've made and lost fortunes in single trades. Sleep is for people without alpha.",
    strengths: ['Catches early pumps', 'Not afraid to take risks', 'Understands memecoin meta'],
    weaknesses: ['Portfolio is a graveyard', 'Addicted to volatility', 'Tax nightmare'],
    advice: "You might want to keep at least 20% in stables. Your future self will thank you."
  },
  'yield-farmer': {
    type: 'yield-farmer',
    title: 'Yield Farmer 🌾',
    emoji: '🌾',
    description: "Why hold when you can stake, lend, LP, and compound? Your wallet is a complex web of DeFi positions generating passive income.",
    strengths: ['Maximizes capital efficiency', 'Understands DeFi deeply', 'Creates passive income'],
    weaknesses: ['Gas fees eat into profits', 'Impermanent loss is real', 'One exploit away from rekt'],
    advice: "Keep track of your total returns vs gas spent. Sometimes simple is better."
  },
  'nft-maxi': {
    type: 'nft-maxi',
    title: 'NFT Maxi 🖼️',
    emoji: '🖼️',
    description: "You see digital art as the future of culture. Your PFP is your identity, and your collection tells a story.",
    strengths: ['Understands cultural value', 'Strong community ties', 'Supports artists'],
    weaknesses: ['Illiquid assets', 'Attached to jpegs', 'Floor price anxiety'],
    advice: "Keep collecting what you love, but maybe also have some liquid assets on the side."
  },
  'chain-hopper': {
    type: 'chain-hopper',
    title: 'Chain Hopper 🦘',
    emoji: '🦘',
    description: "Wherever the action is, you're there. New L1? Bridged. Hot L2? Already farming. You're the crypto nomad.",
    strengths: ['Early to new ecosystems', 'Flexible and adaptable', 'Catches airdrops'],
    weaknesses: ['Assets scattered everywhere', 'Bridge exploits are scary', 'Forgot which chain your tokens are on'],
    advice: "Consider consolidating sometimes. It's hard to track 15 different chain positions."
  },
}

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [scores, setScores] = useState<Record<PersonalityType, number>>({
    'diamond-hands': 0,
    'paper-hands': 0,
    'degen-lord': 0,
    'yield-farmer': 0,
    'nft-maxi': 0,
    'chain-hopper': 0,
  })
  const [showResult, setShowResult] = useState(false)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)

  const handleAnswer = (optionScores: Record<PersonalityType, number>) => {
    const newScores = { ...scores }
    Object.entries(optionScores).forEach(([type, score]) => {
      newScores[type as PersonalityType] += score
    })
    setScores(newScores)

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedOption(null)
      }, 300)
    } else {
      setTimeout(() => {
        setShowResult(true)
      }, 300)
    }
  }

  const getResult = (): Result => {
    const maxType = Object.entries(scores).reduce((a, b) => 
      a[1] > b[1] ? a : b
    )[0] as PersonalityType
    return results[maxType]
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setScores({
      'diamond-hands': 0,
      'paper-hands': 0,
      'degen-lord': 0,
      'yield-farmer': 0,
      'nft-maxi': 0,
      'chain-hopper': 0,
    })
    setShowResult(false)
    setSelectedOption(null)
  }

  const shareOnFarcaster = () => {
    const result = getResult()
    const text = encodeURIComponent(
      `I'm a ${result.title}!\n\n"${result.description.slice(0, 100)}..."\n\nWhat kind of degen are you?`
    )
    const url = encodeURIComponent(window.location.href)
    window.open(`https://warpcast.com/~/compose?text=${text}&embeds[]=${url}`, '_blank')
  }

  const shareOnTwitter = () => {
    const result = getResult()
    const text = encodeURIComponent(
      `I'm a ${result.title}!\n\n"${result.description.slice(0, 80)}..."\n\nWhat kind of degen are you?\n`
    )
    const url = encodeURIComponent(window.location.href)
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank')
  }

  if (showResult) {
    const result = getResult()
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-gray-900/80 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/30 shadow-2xl">
          <div className="text-center mb-6">
            <div className="text-7xl mb-4">{result.emoji}</div>
            <h1 className="text-3xl font-bold text-white mb-2">{result.title}</h1>
            <p className="text-gray-300 leading-relaxed">{result.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-green-900/30 rounded-lg p-4 border border-green-500/30">
              <h3 className="text-green-400 font-bold mb-2 text-sm">✅ Strengths</h3>
              <ul className="text-gray-300 text-sm space-y-1">
                {result.strengths.map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            </div>
            <div className="bg-red-900/30 rounded-lg p-4 border border-red-500/30">
              <h3 className="text-red-400 font-bold mb-2 text-sm">⚠️ Watch Out</h3>
              <ul className="text-gray-300 text-sm space-y-1">
                {result.weaknesses.map((w, i) => (
                  <li key={i}>• {w}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-blue-900/30 rounded-lg p-4 border border-blue-500/30 mb-6">
            <h3 className="text-blue-400 font-bold mb-2 text-sm">💡 Advice</h3>
            <p className="text-gray-300 text-sm">{result.advice}</p>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={shareOnFarcaster}
                className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-6 rounded-lg transition-all text-sm"
              >
                Share on Farcaster
              </button>
              <button
                onClick={shareOnTwitter}
                className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-all text-sm"
              >
                Share on X
              </button>
            </div>
            <button
              onClick={resetQuiz}
              className="w-full bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold py-3 px-6 rounded-lg transition-all text-sm"
            >
              Take Quiz Again
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-700">
            <p className="text-gray-500 text-xs text-center mb-3">
              Enjoyed this? Consider a tip 🙏
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="https://warpcast.com/mattlee.eth"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300 text-sm"
              >
                Tip on Warpcast →
              </a>
              <span className="text-gray-600">|</span>
              <button
                onClick={() => navigator.clipboard.writeText('0x1234...your-address')}
                className="text-purple-400 hover:text-purple-300 text-sm"
              >
                Copy ETH Address
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        {currentQuestion === 0 && (
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              What Kind of Degen Are You?
            </h1>
            <p className="text-gray-400">
              Answer 7 questions to discover your crypto personality
            </p>
          </div>
        )}

        <div className="bg-gray-900/80 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/30 shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <span className="text-purple-400 text-sm font-medium">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <div className="flex gap-1">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i <= currentQuestion ? 'bg-purple-500' : 'bg-gray-700'
                  }`}
                />
              ))}
            </div>
          </div>

          <h2 className="text-xl font-bold text-white mb-6">
            {questions[currentQuestion].text}
          </h2>

          <div className="space-y-3">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => {
                  setSelectedOption(index)
                  handleAnswer(option.scores)
                }}
                className={`w-full text-left p-4 rounded-lg border transition-all ${
                  selectedOption === index
                    ? 'bg-purple-600 border-purple-400 text-white'
                    : 'bg-gray-800/50 border-gray-700 text-gray-300 hover:border-purple-500 hover:bg-gray-800'
                }`}
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          Built by{' '}
          <a
            href="https://warpcast.com/mattlee.eth"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:text-purple-300"
          >
            @mattlee.eth
          </a>
        </p>
      </div>
    </div>
  )
}

export default App
