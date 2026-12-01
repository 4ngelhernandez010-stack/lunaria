import { memo, useEffect, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { BookHeart, Check, ChevronRight, Gift, Heart, Home, LockKeyhole, MessageCircle, Moon, Music2, Sparkles, Star, X } from 'lucide-react'
import { config } from './config'
import ChatWidget from './ChatWidget'

const trialResetKey = 'lunaria-clean-first-visit-v1'
try {
  if (localStorage.getItem(trialResetKey) !== 'done') {
    localStorage.removeItem('lunaria-progress')
    localStorage.removeItem('lunaria-chat')
    localStorage.setItem(trialResetKey, 'done')
  }
} catch {
  // The first visit still works when browser storage is unavailable.
}

type Page = 'home' | 'letters' | 'quiz' | 'gifts'
type Progress = { openedLetters: number[]; quizDone: boolean; giftsOpened: number[]; welcomed: boolean }
const initialProgress: Progress = { openedLetters: [], quizDone: false, giftsOpened: [], welcomed: false }
const readProgress = (): Progress => {
  try { return { ...initialProgress, ...JSON.parse(localStorage.getItem('lunaria-progress') || '{}') } }
  catch { return initialProgress }
}

const Creature = memo(function Creature({ mood = 'happy', small = false }: { mood?: string; small?: boolean }) {
  return <motion.div className={'creature ' + (small ? 'creature-small' : '') + ' mood-' + mood} animate={{ y: [0, -5, 0], rotate: [0, 1, 0], scale: small ? .58 : 1 }} transition={{ duration: mood === 'sleep' ? 4 : 2.5, repeat: Infinity, ease: 'easeInOut' }} role="img" aria-label="Lumi, el osito de Lunaria">
    <span className="bear-ear ear-left"/><span className="bear-ear ear-right"/>
    <div className="bear-body"><span className="bear-eye eye-left"/><span className="bear-eye eye-right"/><span className="bear-cheek cheek-left"/><span className="bear-cheek cheek-right"/><span className="bear-muzzle"><i className="bear-nose"/><i className="bear-mouth"/></span><span className="bear-star">✦</span></div>
    <span className="creature-shadow" />
  </motion.div>
})

const NightSky = memo(function NightSky() {
  return <div className="night-sky" aria-hidden="true"><span className="shooting-star star-one"/><span className="shooting-star star-two"/><span className="shooting-star star-three"/><span className="sky-orbit sky-orbit-one"/><span className="sky-orbit sky-orbit-two"/></div>
})

function RelationshipCounter({ relationshipStart }: { relationshipStart: string }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer) }, [])
  const seconds = Math.max(0, Math.floor((now - new Date(relationshipStart).getTime()) / 1000))
  const elapsed = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]

  return <section className="counter-card"><div className="counter-flower">✿</div><div className="counter-intro"><span>Y seguimos escribiendo nuestra historia</span><Heart size={15} fill="currentColor"/></div><div className="time-grid">{elapsed.map((number, index) => <div className="time-unit" key={index}><strong>{String(number).padStart(2, '0')}</strong><span>{['días', 'horas', 'minutos', 'segundos'][index]}</span></div>)}</div><span className="counter-note">cada momento contigo es mi favorito</span></section>
}

function App() {
  const [page, setPage] = useState<Page>('home')
  const [progress, setProgress] = useState<Progress>(readProgress)
  const [welcomed, setWelcomed] = useState(() => readProgress().welcomed)
  const [openLetter, setOpenLetter] = useState<number | null>(null)
  const [openGift, setOpenGift] = useState<number | null>(null)
  const [question, setQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [toast, setToast] = useState('')
  const [mood, setMood] = useState('happy')
  const [surprise, setSurprise] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)

  useEffect(() => { localStorage.setItem('lunaria-progress', JSON.stringify(progress)) }, [progress])
  useEffect(() => { if (!welcomed) return; const timer = window.setTimeout(() => setMood('sleep'), 22000); return () => clearTimeout(timer) }, [welcomed, mood])
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpenLetter(null); setOpenGift(null); setSurprise(false); setChatOpen(false) }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])
  const completed = progress.openedLetters.length + (progress.quizDone ? 1 : 0)
  const unlockedGifts = Math.min(config.gifts.length, completed)
  const totalActivities = config.letters.length + 1
  const allDone = progress.openedLetters.length === config.letters.length && progress.quizDone
  const [greeting] = useState(() => config.greetingMessages[Math.floor(Date.now() / 86400000) % config.greetingMessages.length])

  function updateProgress(change: Partial<Progress>) { setProgress(current => ({ ...current, ...change })) }
  function visit(pageName: Page) { setPage(pageName); setMood('happy') }
  function notify(message: string) { setToast(message); window.setTimeout(() => setToast(''), 2600) }
  function playChime() {
    const AudioContextClass = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    const context = new AudioContextClass()
    ;[659.25, 783.99].forEach((frequency, index) => {
      const oscillator = context.createOscillator()
      const volume = context.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.value = frequency
      volume.gain.setValueAtTime(0.0001, context.currentTime + index * 0.13)
      volume.gain.exponentialRampToValueAtTime(0.07, context.currentTime + index * 0.13 + 0.025)
      volume.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + index * 0.13 + 0.48)
      oscillator.connect(volume).connect(context.destination)
      oscillator.start(context.currentTime + index * 0.13)
      oscillator.stop(context.currentTime + index * 0.13 + 0.5)
    })
    window.setTimeout(() => void context.close(), 900)
  }
  function openLetterAt(index: number) {
    setOpenLetter(index); setMood('love')
    updateProgress({ openedLetters: [...new Set([...progress.openedLetters, index])] })
  }
  function chooseAnswer(index: number) {
    setMood('happy'); setAnswers(current => [...current, index])
    if (question === config.questions.length - 1) { updateProgress({ quizDone: true }); setQuestion(config.questions.length) }
    else setQuestion(question + 1)
  }
  function openGiftAt(index: number) {
    if (index >= unlockedGifts) return
    setOpenGift(index); setMood('excited')
    updateProgress({ giftsOpened: [...new Set([...progress.giftsOpened, index])] })
  }
  function startWorld() { setWelcomed(true); updateProgress({ welcomed: true }); setMood('excited') }
  function secret() { setSurprise(true); setMood('love'); notify('Encontraste el rinconcito secreto ✨') }
  const nav = [{ id: 'home' as const, label: 'Mi universo', icon: Home }, { id: 'letters' as const, label: 'Cartitas', icon: BookHeart }, { id: 'quiz' as const, label: 'Nuestro juego', icon: Star }, { id: 'gifts' as const, label: 'Regalitos', icon: Gift }]

  return <MotionConfig reducedMotion="user"><>
    <NightSky/>
    <AnimatePresence>
      {!welcomed && <motion.div className="welcome-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }}>
        <div className="welcome-orbit orbit-one"/><div className="welcome-orbit orbit-two"/>
        <div className="welcome-stars" aria-hidden="true">✦　　 ·　　　　 ✧　　　·<br/>　　·　　　 ✧　　　　　✦</div>
        <motion.div className="welcome-content" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .15 }}>
          <div className="welcome-mark"><Moon size={15} fill="currentColor"/> UN PEQUEÑO UNIVERSO</div>
          <Creature mood={mood}/>
          <p className="eyebrow">HECHO CON CARIÑO, SOLO PARA TI</p>
          <h1>Hola, {config.name}.</h1>
          <p className="welcome-copy">He preparado un pequeño universo para ti. Cada rincón tiene un poquito de lo que siento por ti.</p>
          <button className="button button-primary welcome-button" onClick={startWorld}>Abrir mi regalito <Heart size={17} fill="currentColor"/></button>
          <span className="welcome-foot">una invitación a nuestro pequeño mundo</span>
        </motion.div>
      </motion.div>}
    </AnimatePresence>

    {welcomed && <motion.div className="app-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <header className="topbar"><button className="brand" onClick={() => visit('home')} aria-label="Ir al inicio"><span className="brand-icon"><Moon size={18} fill="currentColor"/></span><span>LUNARIA<small>A LITTLE WORLD MADE FOR YOU</small></span></button><div className="topbar-right"><span className="today-label"><Sparkles size={14}/> Un lugarcito solo tuyo</span><button className="avatar-button" onClick={secret} aria-label="Descubrir un secreto">M</button></div></header>
      <div className="app-layout">
        <aside className="sidebar"><div className="side-note"><span className="tiny-sparkle">✦</span><span>Tu universo<br/><b>está floreciendo</b></span></div><nav aria-label="Navegación principal">{nav.map(item => <button key={item.id} className={`nav-item ${page === item.id ? 'active' : ''}`} onClick={() => visit(item.id)}><item.icon size={18}/>{item.label}{page === item.id && <ChevronRight size={15} className="nav-arrow"/>}</button>)}</nav><div className="sidebar-bottom"><button type="button" className="side-creature" aria-label="Saludar a Lumi" onClick={() => {setMood('happy'); notify('¡Lumi te manda un abrazo!')}}><Creature mood={mood} small/></button><div className="progress-mini"><div><span>Tu recorrido</span><b>{completed}/{totalActivities}</b></div><div className="progress-track"><i style={{width:`${Math.min(100,completed/totalActivities*100)}%`}}/></div></div><button className="sound-toggle" onClick={() => {playChime(); notify('Una melodía para ti')}}><Music2 size={15}/>Escuchar sonidito</button></div></aside>
        <main className="main-area"><AnimatePresence mode="wait"><motion.div key={page} className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}>
          {page === 'home' && <>
            <section className="hero-panel"><div className="hero-copy"><div className="eyebrow"><span className="live-dot"/> TU PEQUEÑO REFUGIO</div><h1>Qué alegría tenerte<br/><em>por aquí, {config.name}.</em></h1><p>{greeting}</p><button className="text-button" onClick={() => visit('letters')}>Descubrir lo que te dejé <ChevronRight size={16}/></button></div><div className="hero-art"><div className="hero-sun"/><div className="hero-cloud cloud-a"/><div className="hero-cloud cloud-b"/><span className="hero-star star-a">✦</span><span className="hero-star star-b">✧</span><Creature mood={mood}/><div className="hero-ground"/></div><span className="hero-caption">un mundo que se parece un poquito a ti</span></section>
            <div className="section-heading"><div><span className="eyebrow">NUESTRO TIEMPO JUNTOS</span><h2>Cada segundo cuenta</h2></div><span className="date-chip"><Heart size={13} fill="currentColor"/> desde el 25 de junio</span></div>
            <RelationshipCounter relationshipStart={config.relationshipStart}/>
            <div className="section-heading explore-heading"><div><span className="eyebrow">PEQUEÑOS DESCUBRIMIENTOS</span><h2>¿Qué te gustaría hacer?</h2></div><span className="tiny-label">elige tu aventura ♡</span></div>
            <section className="experience-grid"><button className="experience-card letters-card" onClick={() => visit('letters')}><span className="experience-icon"><BookHeart size={22}/></span><span className="card-count">{progress.openedLetters.length}/{config.letters.length} abiertas</span><h3>Cartitas para ti</h3><p>Palabras que quería dejarte por aquí.</p><span className="card-link">Ir a las cartas <ChevronRight size={14}/></span><span className="card-decoration">♡</span></button><button className="experience-card quiz-card" onClick={() => visit('quiz')}><span className="experience-icon"><Star size={22}/></span><span className="card-count">{progress.quizDone ? 'completado ♡' : 'un ratito de juego'}</span><h3>¿Cuánto nos conocemos?</h3><p>Unas preguntitas hechas con cariño.</p><span className="card-link">Jugar juntos <ChevronRight size={14}/></span><span className="card-decoration">✦</span></button><button className="experience-card gift-card" onClick={() => visit('gifts')}><span className="experience-icon"><Gift size={22}/></span><span className="card-count">{unlockedGifts} de {config.gifts.length} disponibles</span><h3>Regalitos sorpresa</h3><p>Pequeños detalles por descubrir.</p><span className="card-link">Ver regalitos <ChevronRight size={14}/></span><span className="card-decoration">✧</span></button></section>
            {allDone && <button className="complete-banner" onClick={() => setSurprise(true)}><Sparkles size={19}/> Completaste todos los rinconcitos. Hay algo especial para ti. <ChevronRight size={17}/></button>}
            <div className="quote-strip"><span>“</span><p>Mi parte favorita de cualquier día es compartir un pedacito contigo.</p><Heart size={15} fill="currentColor"/></div>
          </>}
          {page === 'letters' && <section className="subpage"><div className="page-heading"><span className="eyebrow">PALABRAS QUE GUARDÉ PARA TI</span><h1>Cartitas <em>de corazón</em></h1><p>Sin prisa. Puedes abrir la que te llame hoy.</p></div><div className="letter-grid">{config.letters.map((letter,i)=><button className="letter-card" key={letter.title} onClick={() => openLetterAt(i)}><div className="envelope"><div className="envelope-flap"/><span>{i === 1 ? <Heart size={20} fill="currentColor"/> : i === 2 ? <Moon size={20}/> : <Sparkles size={20}/>}</span></div><span className="letter-date">{letter.date}</span><h3>{letter.title}</h3><span className="card-link">Abrir cartita <ChevronRight size={14}/></span>{progress.openedLetters.includes(i) && <span className="read-badge"><Check size={12}/> leída</span>}</button>)}</div><p className="soft-note"><Sparkles size={15}/> Cada carta es tuya. Vuelve a leerlas cuando quieras.</p></section>}
          {page === 'quiz' && <section className="subpage quiz-page"><div className="page-heading"><span className="eyebrow">UN JUEGUITO DE DOS</span><h1>¿Cuánto <em>nos conocemos?</em></h1><p>Responde con el corazón. Aquí todas las respuestas son bonitas.</p></div>{question < config.questions.length ? <div className="quiz-box"><div className="quiz-top"><span>Pregunta {question+1} de {config.questions.length}</span><div className="quiz-track"><i style={{width:`${question/config.questions.length*100}%`}}/></div></div><span className="quiz-ornament">✿</span><h2>{config.questions[question].prompt}</h2><div className="answer-list">{config.questions[question].answers.map((answer,i)=><button key={answer} onClick={() => chooseAnswer(i)}><span className="answer-letter">{String.fromCharCode(65+i)}</span>{answer}<ChevronRight size={17}/></button>)}</div><div className="quiz-foot"><Creature mood={mood} small/><span>Lumi cree que lo sabes todo ♡</span></div></div> : <motion.div className="quiz-result" initial={{scale:.9,opacity:0}} animate={{scale:1,opacity:1}}><div className="result-sparkle">✦</div><div className="result-hearts">♡　✧　♡</div><h2>¡Qué bonito es conocernos!</h2><p>Las respuestas perfectas son las que compartimos. Gracias por jugar conmigo, mi amor.</p><div className="answer-score">{answers.length} momentos compartidos <Heart size={15} fill="currentColor"/></div><button className="button button-primary" onClick={() => {setQuestion(0);setAnswers([])}}>Jugar otra vez <Sparkles size={16}/></button>{progress.quizDone && <button className="replay-link" onClick={() => visit('gifts')}>Ver mis regalitos desbloqueados <ChevronRight size={15}/></button>}</motion.div>}</section>}
          {page === 'gifts' && <section className="subpage"><div className="page-heading"><span className="eyebrow">DETALLES HECHOS CON AMOR</span><h1>Unos regalitos <em>para ti</em></h1><p>Cada pequeña aventura abre un nuevo pedacito de cariño.</p></div><div className="gift-progress"><div><Sparkles size={18}/><span>Tu caminito de sorpresas</span></div><strong>{unlockedGifts} / {config.gifts.length}</strong><div className="progress-track"><i style={{width:`${unlockedGifts/config.gifts.length*100}%`}}/></div><small>Abre cartas y completa nuestro juego para descubrirlos.</small></div><div className="gift-list">{config.gifts.map((gift,i)=>{const open=i<unlockedGifts;return <button key={gift.title} className={`gift-tile ${open?'':'locked'}`} onClick={() => openGiftAt(i)}><span className="gift-illustration">{open?<Gift size={23}/>:<LockKeyhole size={20}/>}</span><span className="gift-info"><b>{gift.title}</b><small>{open?gift.description:'Sigue descubriendo nuestro universo'}</small></span><span className="gift-status">{progress.giftsOpened.includes(i)?<Check size={17}/>:open?<ChevronRight size={18}/>:<span>pronto</span>}</span></button>})}</div>{allDone && <button className="final-gift" onClick={() => setSurprise(true)}><Star size={18} fill="currentColor"/> Tu sorpresa final está aquí <ChevronRight size={17}/></button>}</section>}
        </motion.div></AnimatePresence><footer className="page-footer"><span>hecho con un poquito de magia</span><span>✦</span><button onClick={secret}>y muchísimo cariño</button></footer></main></div>
      <nav className="mobile-nav" aria-label="Navegación móvil">{nav.map(item=><button key={item.id} className={page===item.id?'active':''} onClick={()=>visit(item.id)}><item.icon size={19}/><span>{item.label}</span></button>)}</nav>
      <AnimatePresence>{(openLetter!==null||openGift!==null||surprise)&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget){setOpenLetter(null);setOpenGift(null);setSurprise(false)}}}><motion.div className="love-modal" role="dialog" aria-modal="true" initial={{y:25,scale:.96}} animate={{y:0,scale:1}} exit={{y:15,scale:.98}}><button className="modal-close" onClick={()=>{setOpenLetter(null);setOpenGift(null);setSurprise(false)}} aria-label="Cerrar"><X size={19}/></button><span className="modal-ornament">{openLetter!==null?'✧':openGift!==null?'♡':'✦'}</span><span className="eyebrow">{openLetter!==null?'UNA CARTITA PARA TI':openGift!==null?'UN DETALLE SECRETO':'TU UNIVERSO, COMPLETO'}</span><h2>{openLetter!==null?config.letters[openLetter].title:openGift!==null?config.gifts[openGift].title:'Gracias por estar aquí'}</h2><p>{openLetter!==null?config.letters[openLetter].body:openGift!==null?config.gifts[openGift].content:'Has recorrido cada rinconcito de Lunaria. Y mi regalito más bonito siempre será poder compartir la vida contigo. Te quiero, mi amor.'}</p><div className="modal-signoff">Con todo mi cariño <Heart size={14} fill="currentColor"/></div><Creature mood="love" small/><button className="button button-primary modal-done" onClick={()=>{setOpenLetter(null);setOpenGift(null);setSurprise(false)}}>Guardar en mi corazón <Heart size={15} fill="currentColor"/></button></motion.div></motion.div>}</AnimatePresence>
      <AnimatePresence>{toast&&<motion.div className="toast" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}}><Sparkles size={16}/>{toast}</motion.div>}</AnimatePresence>
      {chatOpen && <ChatWidget onClose={() => setChatOpen(false)}/>}<button className="chat-launcher" onClick={() => setChatOpen(true)} aria-label="Escribirle a Lumi"><MessageCircle size={21}/><span>Hablar con Lumi</span></button>
    </motion.div>}
  </></MotionConfig>
}

export default App
