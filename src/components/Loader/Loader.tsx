import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Loader.css'

const bootLines = [
  'Initializing Security Systems...',
  'Connecting to Linux Server...',
  'Scanning network interfaces...',
  'Loading encryption modules...',
  'Scanning for vulnerabilities...',
  'Loading Wobbuffet #202...',
  'Portfolio Ready.',
]

interface LoaderProps {
  onComplete: () => void
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0)
  const [lineIndex, setLineIndex] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((p) => Math.min(p + 1.8, 100))
    }, 50)

    const lineTimer = setInterval(() => {
      setLineIndex((i) => Math.min(i + 1, bootLines.length - 1))
    }, 600)

    const completeTimer = setTimeout(() => {
      setDone(true)
      setTimeout(onComplete, 800)
    }, 3800)

    return () => {
      clearInterval(progressTimer)
      clearInterval(lineTimer)
      clearTimeout(completeTimer)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6 }}
        >
          <div className="loader-grid" />

          <div className="loader-content">
            {/* Animated Pokeball */}
            <div className="loader-pokeball">
              <div className="pokeball">
                <div className="pokeball-top" />
                <div className="pokeball-line" />
                <div className="pokeball-center">
                  <div className="pokeball-inner" />
                </div>
                <div className="pokeball-bottom" />
              </div>
              <div className="loader-pokeball-glow" />
            </div>

            <div className="loader-terminal">
              <div className="loader-terminal-bar">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
                <span className="loader-terminal-title">faizan@security-node ~ boot</span>
              </div>
              <div className="loader-terminal-body">
                {bootLines.slice(0, lineIndex + 1).map((line, i) => (
                  <motion.div
                    key={line}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="loader-line"
                  >
                    <span className="loader-prompt">$</span>
                    {line}
                    {i === lineIndex && <span className="loader-cursor">▊</span>}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="loader-progress-wrap">
              <div className="loader-progress-bar">
                <motion.div
                  className="loader-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="loader-progress-text">{Math.round(progress)}%</span>
            </div>

            <p className="loader-dex">#202 Wobbuffet Protocol</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
