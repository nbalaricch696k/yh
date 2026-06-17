import React, { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { motion, AnimatePresence } from 'framer-motion'

// Production-ready, single-file app implementing:
// 1) Passphrase landing page with confetti unlock
// 2) Romantic vertical timeline with framer-motion
// 3) "Tap When You Miss Me" interactive button showing random messages
// 4) "Choose Your Adventure" date picker that simulates a webhook and shows confirmation

export default function App() {
  // --- Passphrase / Lock Screen ---
  const PASS_PHRASE_QUESTION = "Where did we first meet?"
  const CORRECT_ANSWER = 'the beach' // placeholder; replace with your answer
  const [input, setInput] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [unlocking, setUnlocking] = useState(false)
  const [unlockError, setUnlockError] = useState('')

  // --- Timeline Data (personalized memories) ---
  const timeline = [
    {
      date: '2020-06-12',
      title: 'First Date',
      desc: "Do you still remember the last time we talked? I thought we’d have more time than that.",
      img: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=800&q=60',
    },
    {
      date: '2021-02-14',
      title: 'Valentine Surprise',
      desc: "Those quiet moments when my mind just drifts, and I find myself looking at old photos of you, wishing I could see you again already.",
      img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=60',
    },
    {
      date: '2022-09-03',
      title: 'Weekend Getaway',
      desc: "Hearing a song i used to play or seeing something funny on my phone and instantly reaching for it to text you, before remembering.",
      img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60',
    },
  ]

  // --- Love Messages for "Tap When You Miss Me" ---
  const loveMessages = [
    "I love how your laugh lights up the whole room.",
    "You make even ordinary days feel magical.",
    "Your kindness inspires me to be better.",
    "I love the way you hold my hand.",
    "You’re my favorite thought in the morning.",
    "Every moment with you is my new favorite.",
  ]
  const [message, setMessage] = useState('')

  // --- Choose Your Adventure options (personalized) ---
  const adventures = [
    { id: 'netflix', title: "Netflix & Chill", subtitle: "A classic, low-key 'Netflix and Chill' night with a massive blanket fort and our favorite takeout.", bg: 'bg-rose-50', accent: 'bg-rose-200' },
    { id: 'paint', title: 'Paint And Sip', subtitle: "An indoor paint-and-sip night: we look up a tutorial, grab two canvases, and try to paint a portrait of each other.", bg: 'bg-amber-50', accent: 'bg-amber-200' },
    { id: 'beach', title: 'Beach Drive', subtitle: "A late afternoon drive to the beach to catch the sunset, walking along the shore, and listening to the waves.", bg: 'bg-sky-50', accent: 'bg-sky-200' },
    { id: 'surprise', title: 'Surprise Trip', subtitle: "A surprise trip to your absolute favorite spot in town, just to spend the day doing exactly what makes you happiest.", bg: 'bg-lime-50', accent: 'bg-lime-200' },
  ]
  const [sending, setSending] = useState(false)
  const [confirmation, setConfirmation] = useState(null)

  // refs
  const inputRef = useRef(null)

  useEffect(() => {
    if (!unlocked) inputRef.current?.focus()
  }, [unlocked])

  // Confetti burst helper
  function doConfetti() {
    // multiple bursts for a fuller effect
    confetti({
      particleCount: 120,
      spread: 160,
      startVelocity: 30,
      origin: { x: 0.5, y: 0.2 },
    })
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { x: 0.2, y: 0.4 },
    })
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { x: 0.8, y: 0.4 },
    })
  }

  function handleUnlock(e) {
    e.preventDefault()
    setUnlockError('')
    const attempt = (input || '').toLowerCase().trim()
    if (!attempt) {
      setUnlockError('Please type an answer.')
      return
    }
    if (attempt === CORRECT_ANSWER.toLowerCase().trim()) {
      setUnlocking(true)
      doConfetti()
      setTimeout(() => {
        setUnlocked(true)
        setUnlocking(false)
      }, 700)
    } else {
      setUnlockError('Not quite — try again with a little hint of love 💌')
    }
  }

  function pickRandomMessage() {
    const idx = Math.floor(Math.random() * loveMessages.length)
    setMessage(loveMessages[idx])
  }

  async function sendAdventure(option) {
    setSending(true)
    setConfirmation(null)
    // simulate webhook call (replace with real endpoint)
    try {
      await new Promise((res) => setTimeout(res, 800))
      // Simulated fetch - you can replace with actual webhook URL
      // await fetch('https://your-webhook.example/send', { method: 'POST', body: JSON.stringify({ choice: option.id }) })
      setConfirmation({ text: `Choice received: ${option.title}`, option })
    } catch (err) {
      setConfirmation({ text: `Failed to send. Try again.`, option: null })
    } finally {
      setSending(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-rose-50 to-white text-gray-900 antialiased">
      <AnimatePresence>
        {!unlocked && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-gradient-to-b from-rose-100 to-white px-6"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.05 }}
              className="w-full max-w-md rounded-2xl bg-white/80 backdrop-blur-md p-6 shadow-lg border border-white/60"
            >
              <h1 className="text-center text-2xl font-semibold tracking-tight text-rose-700">
                Happy Birthday, love
              </h1>
              <p className="mt-3 text-center text-sm text-gray-600">{PASS_PHRASE_QUESTION}</p>
              <form onSubmit={handleUnlock} className="mt-6">
                <input
                  ref={inputRef}
                  aria-label="passphrase"
                  className={`w-full rounded-xl border px-4 py-3 text-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-200 ${unlockError ? 'border-rose-300' : 'border-transparent'}`}
                  placeholder="Type your answer..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                {unlockError && <p className="mt-2 text-sm text-rose-600">{unlockError}</p>}
                <div className="mt-4 flex justify-center">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-rose-600 px-6 py-2 text-white shadow hover:bg-rose-700 active:scale-95"
                  >
                    {unlocking ? 'Unlocking...' : 'Unlock'}
                  </button>
                </div>
              </form>
              <p className="mt-4 text-xs text-center text-gray-500">Hint: use all lower case for this demo answer.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 max-w-3xl mx-auto px-6 py-8">
        <header className="pt-8 pb-6 text-center">
          <h2 className="text-3xl font-extrabold">A Day for You</h2>
          <p className="mt-2 text-sm text-gray-600">Scroll to revisit our favorite moments and pick how we celebrate.</p>
        </header>

        {/* Timeline Section */}
        <section aria-labelledby="timeline" className="mt-6">
          <h3 id="timeline" className="text-xl font-semibold mb-3">Our Story</h3>
          <div className="space-y-6">
            {timeline.map((item, idx) => (
              <motion.article
                key={item.date + idx}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="rounded-2xl bg-white p-4 shadow-sm border"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-rose-100 flex items-center justify-center text-sm font-medium text-rose-700">{new Date(item.date).toLocaleDateString()}</div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">{item.title}</h4>
                    <p className="mt-1 text-sm text-gray-600">{item.desc}</p>
                    <div className="mt-3 rounded overflow-hidden">
                      <img src={item.img} alt={item.title} className="w-full rounded-md object-cover max-h-48" />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Tap When You Miss Me */}
        <section className="mt-8">
          <h3 className="text-xl font-semibold">Tap When You Miss Me</h3>
          <p className="text-sm text-gray-600 mt-1">Tap the heart — a little love note will appear.</p>
          <div className="mt-4 flex items-center gap-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={pickRandomMessage}
              className="rounded-full bg-rose-600 text-white px-5 py-3 shadow-md"
            >
              ❤️ Tap
            </motion.button>
            <div className="flex-1">
              <AnimatePresence>
                {message && (
                  <motion.div
                    key={message}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.35 }}
                    className="rounded-lg bg-white p-4 shadow-sm border text-gray-800"
                  >
                    {message}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Choose Your Adventure */}
        <section className="mt-8 pb-16">
          <h3 className="text-xl font-semibold">Choose Your Adventure</h3>
          <p className="text-sm text-gray-600 mt-1">Pick one and I’ll make it happen — I promise to keep the surprise.</p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {adventures.map((opt) => (
              <motion.div
                key={opt.id}
                whileTap={{ scale: 0.98 }}
                className={`rounded-2xl p-4 ${opt.bg} border cursor-pointer`}
                onClick={() => sendAdventure(opt)}
              >
                <div className={`inline-block rounded-full ${opt.accent} p-3 mb-3`}></div>
                <h4 className="font-semibold">{opt.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{opt.subtitle}</p>
                <div className="mt-4">
                  <button
                    disabled={sending}
                    className="text-sm text-rose-700 font-medium"
                  >
                    {sending ? 'Sending...' : 'Select'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Confirmation toast */}
          <div className="fixed left-1/2 transform -translate-x-1/2 bottom-6 z-50">
            <AnimatePresence>
              {confirmation && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-xl bg-white px-5 py-3 shadow-lg border text-center"
                >
                  <div className="text-sm font-semibold">{confirmation.text}</div>
                  <div className="text-xs text-gray-500 mt-1">I’ll bring the flowers 🌸</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>
    </div>
  )
}
