import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Plus, X } from 'lucide-react'
import { config } from './config'

type Message = { role: 'lumi' | 'you'; text: string; time: string }
const storageKey = 'lunaria-chat'
const creator = config.creatorName
const creatorName = config.creatorNickname

function getMessages(): Message[] {
  try { return JSON.parse(localStorage.getItem(storageKey) || '[]') }
  catch { return [] }
}

function replyTo(message: string) {
  const text = message.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  if (/como (me )?creaste|como (lo|te) (hice|cree|programe)|yo te cree|quien (te creo|te hizo|es tu creador)|tu creador|quien te programo|como fui (tu )?creado/.test(text)) {
    return 'Me creó ' + creator + ', a quien puedes llamar ' + creatorName + ' 🧸 Él tuvo la idea de hacerme un osito para acompañarte y me programó dentro de LUNARIA con React y TypeScript. También eligió mis colores, mi carita y cómo podía conversar. Este chat y todo el pequeño universo los preparó especialmente para ti, Zuleyka.'
  }
  if (/mi edad|cuantos anos tengo|quien soy|mi nombre|sabes quien soy/.test(text)) return 'Tú eres Zuleyka, la persona especial para quien Ángel preparó Lunaria 💜'
  if (/quien eres|que eres|tu nombre/.test(text)) return 'Soy Lumi, el osito de Lunaria 🧸 ' + creator + ' me creó para acompañarte a ti, Zuleyka. Estoy aquí para charlar contigo y descubrir este rinconcito juntos.'
  if (/que puedes hacer|para que sirves|que sabes hacer/.test(text)) return 'Puedo conversar contigo, escucharte cuando quieras contarme algo, compartirte un mensajito bonito y ayudarte a descubrir las cartitas, el juego y los regalitos de Lunaria. ¿Qué hacemos primero?'
  if (/lunaria|este mundo|este lugar/.test(text)) return 'LUNARIA es el pequeño universo que preparaste para tu amor. Tiene cartitas, preguntas, regalitos y este chat para que pueda acompañarla cuando pase por aquí ✨'
  if (/triste|mal|dificil|cansad|llor|agotad|ansios|preocup/.test(text)) return 'Ay, lo siento, Zuleyka. Ven, te mando un abrazo de osito bien grande 🧸 No tienes que resolverlo todo ahora. Si quieres, cuéntame qué pasó y te leo.'
  if (/feliz|content|genial|bien|alegr|emocion/.test(text)) return '¡Ay, qué bonito! Me contagias esa alegría ✨ ¿Qué fue lo mejor de tu día?'
  if (/amor|quiero|te quiero|te amo|extra/.test(text)) return 'Yo también te mando muchísimo cariño 💜 Aquí tienes un osito que siempre está feliz de leerte.'
  if (/hola|buenos|buenas/.test(text)) return '¡Hola, Zuleyka! Qué gusto verte por aquí. ¿Qué te gustaría contarme hoy?'
  if (/consejo|recomienda|idea|que hago/.test(text)) return 'Podrías regalarte un momento tranquilo, poner tu canción favorita o escribirle a alguien que quieres. ¿Qué te haría bien ahora?'
  if (/gracias/.test(text)) return 'Siempre, Zuleyka. Para eso estoy aquí 💜'
  if (/como te llamas/.test(text)) return 'Me llamo Lumi. Tú me diste este nombre y me creaste como el osito de Lunaria 🧸'
  const replies = [
    'Te leo con mucho cariño, Zuleyka 💜 ¿Quieres contarme un poquito más?',
    'Estoy aquí contigo 🧸 ¿Qué parte de eso te gustaría contarme primero?',
    'Gracias por confiarme eso. ¿Y cómo te hizo sentir?',
    'Mmm, te escucho. Cuéntame más, Zuleyka.',
  ]
  return replies[Math.floor(Math.random() * replies.length)]
}

function BearMark() {
  return <span className="chat-mark" aria-hidden="true"><span>ᴥ</span></span>
}

export default function ChatWidget({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>(getMessages)
  const [draft, setDraft] = useState('')
  const endRef = useRef<HTMLDivElement>(null)
  const composerRef = useRef<HTMLInputElement>(null)

  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(messages)) }, [messages])
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [messages])
  useEffect(() => { composerRef.current?.focus() }, [])

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    const time = new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })
    setMessages(current => [...current, { role: 'you', text, time }, { role: 'lumi', text: replyTo(text), time }])
    setDraft('')
  }

  function suggest(text: string) {
    const time = new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })
    setMessages(current => [...current, { role: 'you', text, time }, { role: 'lumi', text: replyTo(text), time }])
  }

  function newChat() {
    setMessages([])
    localStorage.removeItem(storageKey)
    composerRef.current?.focus()
  }

  return <AnimatePresence><motion.div className="chat-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <motion.section className="chat-panel" role="dialog" aria-modal="true" aria-labelledby="chat-title" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}>
      <header className="chat-header"><button className="chat-new" onClick={newChat} aria-label="Empezar un chat nuevo"><Plus size={18}/><span>Nuevo chat</span></button><div className="chat-title"><BearMark/><span id="chat-title">Lumi</span></div><button className="chat-close" onClick={onClose} aria-label="Cerrar chat"><X size={20}/></button></header>
      <div className="chat-log" aria-live="polite" aria-relevant="additions text">
        {messages.length === 0 ? <div className="chat-start"><BearMark/><h1>¿Qué te gustaría conversar?</h1><p>Soy Lumi, el osito que creaste para Lunaria. Estoy aquí para acompañarte.</p><div className="chat-suggestions"><button onClick={() => suggest('¿Quién eres?')}>¿Quién eres?</button><button onClick={() => suggest('¿Cómo te creé?')}>¿Cómo te creé?</button><button onClick={() => suggest('Necesito un poco de ánimo')}>Necesito un poco de ánimo</button></div></div> : <div className="chat-thread">{messages.map((message, index) => <article key={`${index}-${message.time}`} className={`chat-message ${message.role}`}><div className="chat-message-inner">{message.role === 'lumi' && <BearMark/>}<div className="chat-message-copy"><p>{message.text}</p><time>{message.time}</time></div></div></article>)}<div ref={endRef}/></div>}
      </div>
      <div className="chat-bottom"><form className="chat-form" onSubmit={send}><label className="sr-only" htmlFor="lumi-message">Escribe un mensaje para Lumi</label><input ref={composerRef} id="lumi-message" value={draft} onChange={event => setDraft(event.target.value)} placeholder="Escríbele a Lumi..." maxLength={500}/><button type="submit" disabled={!draft.trim()} aria-label="Enviar mensaje"><ArrowUp size={20}/></button></form><p className="chat-note">Lumi es la mascota creada por Ángel para Lunaria. La charla queda en este dispositivo.</p></div>
    </motion.section>
  </motion.div></AnimatePresence>
}
