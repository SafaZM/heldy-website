import { motion } from 'framer-motion'
import { Mail, Sparkles, Star, Zap } from 'lucide-react'
import heldyLogo from './assets/heldy-logo-white-clean.png'
import './App.css'

const BREVO_NEWSLETTER_URL =
  'https://568e6154.sibforms.com/serve/MUIFACDteGc6joInPFc1uW6wwRVWOAjwNdzlbh_tVRNvjm_LTVX_V9sYe7_AF0ve6MsTb4OP8P26YzxvfiwbkGfjgNMF2Z7YkmMnbELMFRn9xrmg3bzsEzgJZfwGVAWs_swVPBb_m1ujIwu4aLqzi70kq58EIRumi91-V6EYuvdKo-9R2oXSCpVMfLkRFN4bopkseprL1Od9waBqQQ=='

function App() {
  const particles = Array.from({ length: 14 }, (_, index) => ({
    id: index,
    left: `${5 + (index * 7) % 90}%`,
    size: 3 + (index % 4),
    duration: 10 + (index % 5) * 2,
    delay: (index % 6) * 0.6,
  }))

  return (
    <div className="page">
      <div className="bg-glow bg-glow-one" />
      <div className="bg-glow bg-glow-two" />
      <div className="bg-glow bg-glow-three" />
      <div className="bg-particles" aria-hidden>
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="particle"
            style={{
              left: particle.left,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
            initial={{ y: '105vh', opacity: 0 }}
            animate={{ y: '-10vh', opacity: [0, 0.75, 0] }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <header className="hero">
        <motion.div
          className="logo-pill"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <img src={heldyLogo} alt="Heldy Logo" className="brand-logo" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.6 }}
        >
          <span className="hero-kicker">HELDY</span>
          Clean Socks.
          <br />
          Strong Days.
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.6 }}
        >
          Socken für den Alltag – mit Stil und Komfort.
        </motion.p>

      </header>

      <section id="story" className="story">
        <motion.article
          className="feature-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <Sparkles size={18} />
          <h3>Design mit Haltung</h3>
          <p>Schlicht, stylisch und modern.</p>
        </motion.article>

        <motion.article
          className="feature-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <Zap size={18} />
          <h3>Komfort, der bleibt</h3>
          <p>Weich, bequem und alltagstauglich.</p>
        </motion.article>

        <motion.article
          className="feature-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.14 }}
        >
          <Star size={18} />
          <h3>Perfekt für jeden Tag</h3>
          <p>Deine neuen Lieblingssocken für Alltag und Freizeit.</p>
        </motion.article>
      </section>

      <motion.section
        id="newsletter"
        className="newsletter"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <div className="newsletter-header">
          <Mail size={18} />
          <span>Newsletter</span>
        </div>
        <h2>Sei beim Launch dabei</h2>
        <p>Melde dich an und sichere dir unseren Eröffnungsrabatt.</p>
        <a
          className="newsletter-link"
          href={BREVO_NEWSLETTER_URL}
          target="_blank"
          rel="noreferrer"
        >
          Jetzt anmelden
        </a>
      </motion.section>

      <footer className="footer">
        <div className="footer-brand">
          <img src={heldyLogo} alt="Heldy" />
          <span>Heldy - Für Helden wie dich.</span>
        </div>
        <nav className="footer-socials" aria-label="Social Media">
          <a href="https://www.instagram.com/heldy.de" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://www.youtube.com/@heldyde" target="_blank" rel="noreferrer">
            YouTube
          </a>
          <a href="https://www.tiktok.com/@heldy.de" target="_blank" rel="noreferrer">
            TikTok
          </a>
        </nav>
      </footer>
    </div>
  )
}

export default App
