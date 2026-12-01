export const config = {
  name: 'Zuleyka',
  creatorName: 'Ángel Gabriel Hernández Flores',
  creatorNickname: 'Ángel',
  creatorAge: 16,
  relationshipStart: '2026-06-25T00:00:00',
  greetingMessages: [
    'Qué bonito que estés aquí. Este rinconcito siempre es tuyo.',
    'Por si hoy lo necesitas: eres mi lugar favorito.',
    'Me encanta compartir este pequeño universo contigo.',
    'Ojalá este momento te saque una sonrisa. Te la mereces.',
  ],
  letters: [
    { title: 'Una pequeña bienvenida', date: 'Para abrir cuando quieras', icon: 'sparkles', body: 'Hola, mi amor. Quería hacerte un lugarcito al que pudieras volver y encontrar un poco de todo lo que siento por ti. No hace falta una ocasión especial para recordarte lo mucho que me alegra tenerte en mi vida. Gracias por estar aquí, por ser tú y por hacer que tantos días se sientan más bonitos.' },
    { title: 'Lo que significas para mí', date: 'Una verdad de todos los días', icon: 'heart', body: 'Significas calma, risa y esa sensación bonita de saber que hay alguien con quien quiero compartir mis días. Me gustan tus detalles, tu forma de mirar el mundo y todo lo que aparece cuando simplemente eres tú. No necesito grandes palabras para saberlo: mi vida es más linda contigo cerca.' },
    { title: 'Algo que quiero recordarte siempre', date: 'Guárdalo para un día difícil', icon: 'moon', body: 'Quiero que recuerdes que no tienes que ser perfecta ni tenerlo todo resuelto para ser increíble. Te quiero en los días luminosos y también en los días nublados. Estoy de tu lado, celebrando tus pasos, escuchándote y queriéndote tal como eres.' },
  ],
  questions: [
    { prompt: '¿Qué es lo que más me gusta de ti?', answers: ['Tu forma de ser', 'Cómo me haces reír', 'Todo lo anterior'], reply: '¡Exacto! Es imposible elegir solo una cosa.' },
    { prompt: '¿Cuál sería nuestra cita perfecta?', answers: ['Una tarde tranquila juntos', 'Una aventura inesperada', 'Un poquito de las dos'], reply: 'Con tu compañía, cualquiera se vuelve un plan perfecto.' },
    { prompt: '¿Qué prefieres para un día cualquiera?', answers: ['Un abrazo largo', 'Una charla sin prisa', 'Los dos, por favor'], reply: 'Yo también voto por los dos.' },
    { prompt: '¿Qué palabra describe mejor lo nuestro?', answers: ['Bonito', 'Nuestro', 'En construcción, cada día'], reply: 'Sí. Lo nuestro se construye con cariño, todos los días.' },
  ],
  gifts: [
    { title: 'Un mensaje para ti', description: 'Un recordatorio que puedes guardar.', content: 'Si alguna vez dudas de cuánto te quiero, vuelve por aquí. Este pequeño mundo existe porque tú haces que el mío sea más bonito.' },
    { title: 'Una dedicatoria secreta', description: 'Solo para quien llega hasta aquí.', content: 'Mi lugar favorito no siempre es un sitio. A veces es una conversación contigo, una risa compartida o el ratito en que el mundo se queda quieto y estamos juntos.' },
    { title: 'Nuestro siguiente capítulo', description: 'La aventura apenas comienza.', content: 'Quiero seguir llenando la vida de planes, recuerdos y momentos sencillos contigo. Este es el comienzo de muchos rinconcitos más.' },
  ],
} as const
