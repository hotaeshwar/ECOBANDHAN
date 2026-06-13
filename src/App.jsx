import React, { useState, useEffect } from 'react'
import { 
  Leaf, 
  Mail, 
  CheckCircle, 
  ArrowRight, 
  Globe, 
  Users, 
  Shield
} from 'lucide-react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  
  // Set target date to August 1, 2026
  const [targetDate] = useState(() => new Date('2026-08-01T00:00:00'))

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +targetDate - +new Date()
      let timeLeftData = { days: 0, hours: 0, minutes: 0, seconds: 0 }

      if (difference > 0) {
        timeLeftData = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        }
      }
      setTimeLeft(timeLeftData)
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [targetDate])

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email) {
      setError('Please enter your email address.')
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')
    setSubmitted(true)
    setEmail('')
  }

  return (
    <div className="relative min-h-screen bg-[#020804] text-slate-100 flex flex-col justify-between overflow-hidden font-sans">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-900/20 rounded-full blur-[120px] animate-pulse-glow pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-green-950/30 rounded-full blur-[150px] animate-pulse-glow pointer-events-none"></div>
      <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-emerald-950/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Grid Overlay for Premium Tech Look */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.08),rgba(255,255,255,0))] pointer-events-none"></div>

      {/* Header */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 md:py-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-green-400 p-0.5 shadow-lg shadow-emerald-500/20">
            <div className="w-full h-full bg-[#03140a] rounded-[10px] flex items-center justify-center">
              <Leaf className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <span className="font-heading font-bold text-xl md:text-2xl tracking-tight bg-gradient-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text text-transparent">
            EcoBandhan
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-block text-xs uppercase tracking-widest text-emerald-400/70 font-semibold bg-emerald-950/40 border border-emerald-900/50 px-3 py-1.5 rounded-full backdrop-blur-sm">
            Launch Status: Pending
          </span>
          <span className="sm:hidden w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow w-full max-w-7xl mx-auto px-6 py-8 md:py-16 flex flex-col items-center justify-center">
        
        {/* Main Hero Container */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 text-xs md:text-sm font-medium mb-6 backdrop-blur-md shadow-inner shadow-emerald-950">
            <Leaf className="w-4 h-4 text-emerald-400 animate-bounce" />
            <span>Nurturing the Bonds of Nature</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-none">
            EcoBandhan Website is{' '}
            <span className="block mt-2 bg-gradient-to-r from-emerald-400 via-green-300 to-teal-400 bg-clip-text text-transparent drop-shadow-sm">
              Launching Soon
            </span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            We are crafting a state-of-the-art ecological network connecting eco-conscious individuals, sustainability innovators, and green organizations worldwide. Stay tuned for our grand launch.
          </p>

          {/* Countdown Clock */}
          <div className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-6 max-w-xl mx-auto mb-12">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.minutes },
              { label: 'Seconds', value: timeLeft.seconds }
            ].map((item, index) => (
              <div 
                key={index}
                className="relative group overflow-hidden bg-gradient-to-b from-emerald-950/40 to-green-950/10 border border-emerald-500/10 rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 backdrop-blur-md shadow-lg transition-all duration-300 hover:border-emerald-500/20"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/0 via-emerald-500/2 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <span className="block font-heading font-extrabold text-2xl sm:text-3xl md:text-5xl text-emerald-400 tracking-tight drop-shadow-[0_0_15px_rgba(52,211,153,0.2)]">
                  {String(item.value).padStart(2, '0')}
                </span>
                <span className="block text-[10px] sm:text-xs md:text-sm uppercase tracking-widest text-slate-500 font-semibold mt-1 sm:mt-2">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Email Subscription Box */}
          <div className="max-w-md mx-auto relative z-20">
            {!submitted ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full pl-12 pr-4 py-3.5 bg-emerald-950/20 border border-emerald-500/10 rounded-xl text-slate-200 placeholder-slate-500 outline-none focus:border-emerald-500/30 focus:ring-1 focus:ring-emerald-500/30 transition-all backdrop-blur-md"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-green-500 text-emerald-950 font-bold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                >
                  Notify Me
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-3 bg-emerald-950/40 border border-emerald-500/30 p-4 rounded-xl backdrop-blur-md animate-fade-in">
                <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0" />
                <div className="text-left">
                  <h4 className="font-bold text-emerald-300">You're on the list!</h4>
                  <p className="text-xs text-slate-400">We'll email you the moment we launch.</p>
                </div>
              </div>
            )}
            {error && <p className="text-red-400 text-sm text-left mt-2 pl-2">{error}</p>}
          </div>
        </div>

        {/* Feature Cards Grid (Responsiveness Showcase) */}
        <div className="w-full max-w-5xl mx-auto mt-8 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Globe,
              title: 'Eco Network',
              desc: 'Engage with a localized and global eco-registry connecting green tech leaders and community groups.'
            },
            {
              icon: Users,
              title: 'Collaborative Bonds',
              desc: 'Unite on environmental actions, verify micro-contributions, and build partnerships.'
            },
            {
              icon: Shield,
              title: 'Verified Impact',
              desc: 'Ensure transparency with secure, traceable tracking of carbon metrics and green initiatives.'
            }
          ].map((feat, index) => (
            <div 
              key={index}
              className="bg-gradient-to-b from-[#03180c] to-[#010904] border border-emerald-950/50 hover:border-emerald-500/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-950/50 border border-emerald-500/10 flex items-center justify-center mb-6">
                <feat.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="font-heading text-lg md:text-xl font-bold text-slate-200 mb-2">
                {feat.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-8 border-t border-emerald-950/40 flex flex-col md:flex-row gap-4 items-center justify-between">
        <p className="text-xs sm:text-sm text-slate-500 font-light">
          &copy; {new Date().getFullYear()} EcoBandhan. All rights reserved.
        </p>

        {/* Social Icons (Custom SVGs) */}
        <div className="flex items-center gap-4">
          {/* Twitter / X */}
          <a 
            href="#" 
            aria-label="Twitter X"
            className="w-8 h-8 rounded-lg bg-emerald-950/20 border border-emerald-950/60 hover:border-emerald-500/30 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:bg-emerald-950/50 transition-all"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          {/* Instagram */}
          <a 
            href="#" 
            aria-label="Instagram"
            className="w-8 h-8 rounded-lg bg-emerald-950/20 border border-emerald-950/60 hover:border-emerald-500/30 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:bg-emerald-950/50 transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a 
            href="#" 
            aria-label="LinkedIn"
            className="w-8 h-8 rounded-lg bg-emerald-950/20 border border-emerald-950/60 hover:border-emerald-500/30 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:bg-emerald-950/50 transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>

          {/* GitHub */}
          <a 
            href="#" 
            aria-label="GitHub"
            className="w-8 h-8 rounded-lg bg-emerald-950/20 border border-emerald-950/60 hover:border-emerald-500/30 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:bg-emerald-950/50 transition-all"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
