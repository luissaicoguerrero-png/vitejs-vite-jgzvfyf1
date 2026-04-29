import { useState } from 'react';

const Button = ({
  children,
  variant = 'primary',
  className = '',
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60';
  const styles =
    variant === 'outline'
      ? 'border border-slate-200 bg-white/70 text-slate-900 hover:bg-white shadow-sm'
      : 'bg-gradient-to-r from-[#c8bd93] to-[#8f7f52] text-white shadow-lg shadow-[#8f7f52]/20 hover:opacity-95';

  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
};

const LANGUAGES = {
  es: {
    label: 'Español',
    speechCode: 'es-ES',
    chat: {
      welcome:
        'Hola, soy PreParado. Puedo orientarte sobre PrEP, exámenes, citas y recordatorios. ¿Qué te gustaría saber?',
      placeholder: 'Escribe tu pregunta sobre PrEP...',
      send: 'Enviar',
      listening: 'Escuchando... habla ahora',
      voiceNotSupported:
        'Tu navegador no soporta reconocimiento de voz. Puedes escribir tu pregunta.',
      speechNotSupported: 'Tu navegador no soporta lectura en voz alta.',
      writing: 'PreParado está escribiendo...',
      anonymous: 'Anónimo',
      freePlan: 'Plan gratuito',
      premiumPlan: 'Premium activo',
      guidance: 'Información orientativa',
      voice: 'Voz',
      readAloud: 'Leer respuestas',
      fallback:
        'Todavía falta conectar la IA real. Mientras tanto, esta es una respuesta de prueba: para iniciar PrEP normalmente se conversa con personal de salud y suelen pedirse pruebas como VIH, función renal, hepatitis B e ITS. Esta información no reemplaza una consulta médica.',
    },
    page: {
      languageLabel: 'Idioma',
      badge: 'Orientación PrEP confidencial con IA',
      heroTitleA: 'Acceder a la PrEP debería ser',
      heroTitleB: ' claro, seguro y sin juicio',
      heroDesc:
        'PreParado te acompaña paso a paso con información sencilla sobre PrEP, consultas, exámenes, mapas de centros y recordatorios. Por texto o voz, en varios idiomas y sin registro obligatorio.',
      startFree: 'Empezar a chatear gratis',
      premiumCta: 'Probar Premium · US$1.99',
      trust: [
        '🔒 Sin registro obligatorio',
        '🕒 Disponible 24/7',
        '🫀 No reemplaza atención médica',
      ],
      previewLabel: 'Vista previa',
      previewTitle: 'Chat con PreParado',
      previewUser1: 'Quiero empezar PrEP, pero no sé qué exámenes pedir.',
      previewAssistant1:
        'Te puedo orientar. Normalmente se conversa sobre prueba de VIH, función renal, hepatitis B y otras ITS. También puedo ayudarte a preparar preguntas para tu cita.',
      previewUser2: '¿Puedes recordarme agendar una cita?',
      previewAssistant2:
        'Sí. Puedo ayudarte a crear un recordatorio para tu calendario.',
      previewNote:
        'PreParado entrega información orientativa y no reemplaza la evaluación de un profesional de salud.',
      essentialsKicker: 'Lo esencial, sin vueltas',
      essentialsTitle: 'Una guía práctica para dar el siguiente paso',
      essentialsDesc:
        'Diseñado para personas que quieren información clara antes de buscar atención, iniciar PrEP o mantenerse adherentes.',
      features: [
        [
          '🛡️',
          '100% confidencial',
          'Sin registro, sin datos personales. Lo que preguntes queda entre tú y PreParado.',
        ],
        [
          '🎙️',
          'Texto y voz',
          'Habla con PreParado o escríbele. Lectura en voz alta opcional para mayor accesibilidad.',
        ],
        [
          '🌎',
          'Varios idiomas',
          'Español, inglés, portugués, francés y quechua. Cambia el idioma cuando quieras.',
        ],
        [
          '📍',
          'Mapa de centros',
          'Encuentra dónde acceder a la PrEP en Perú o en tu país, con rutas hacia centros cercanos.',
        ],
        [
          '📅',
          'Recordatorios validados',
          'Crea recordatorios con nombre, hora y frecuencia. Premium sincroniza con Google, Outlook y Apple.',
        ],
        [
          '💬',
          'Sin ruido de Google',
          'Una sola fuente clara. Adiós a 50 links contradictorios y foros confusos.',
        ],
      ],
      centersKicker: 'Centros de salud y orientación',
      centersTitle: 'Ubica centros MINSA y Vía Libre',
      centersDesc:
        'Busca centros de salud y organizaciones de orientación para PrEP, VIH, ITS y salud sexual. Los datos son editables y deben validarse antes de publicar.',
      country: 'País',
      cityDistrict: 'Ciudad o distrito',
      cityPlaceholder: 'Ej. Lima, Miraflores, Arequipa',
      centerType: 'Tipo de centro',
      all: 'Todos',
      mapKicker: 'Mapa integrado',
      mapDesc:
        'Usa esta zona para revisar el centro seleccionado y abrir indicaciones. En producción puedes conectar Google Maps API con una clave restringida.',
      mapWarning:
        'No pegues una API key directamente en el frontend sin restricciones. Usa variable de entorno y limita la clave por dominio y API.',
      externalMapTitle: 'Mapa externo disponible',
      externalMapDesc:
        'Para evitar permisos repetidos en la vista previa, el mapa se abrirá en Google Maps en una pestaña nueva.',
      openMaps: 'Abrir en Google Maps',
      directions: '📍 Cómo llegar',
      viewMap: 'Ver en mapa',
      noCentersTitle: 'No encontramos centros con esos filtros',
      noCentersDesc: 'Prueba con otra ciudad, distrito o tipo de centro.',
      centersNote:
        'Nota: reemplaza los datos referenciales por direcciones, horarios y teléfonos verificados antes de publicar la app.',
      howKicker: 'Cómo funciona',
      howTitle: 'De la duda al plan de acción',
      howDesc:
        'PreParado convierte preguntas sensibles en pasos concretos para que llegues mejor informado a una consulta, encuentres rutas de acceso y organices recordatorios.',
      steps: [
        [
          'Cuenta qué necesitas',
          'Pregunta sobre PrEP, exámenes, efectos secundarios, costos, citas o cómo hablar con un profesional de salud.',
        ],
        [
          'Recibe una guía clara',
          'PreParado organiza la información en pasos simples, sin obligarte a navegar decenas de links contradictorios.',
        ],
        [
          'Lleva un plan a tu consulta',
          'Sal con preguntas, recordatorios y próximos pasos para tomar decisiones informadas junto a personal médico.',
        ],
      ],
      pricingKicker: 'Planes simples',
      pricingTitle: 'Elige tu plan',
      pricingDesc:
        'Empieza gratis. Sube cuando quieras más acompañamiento, mejores voces y sincronización avanzada.',
      freeName: 'Gratuito',
      freeDesc: 'Para empezar a informarte',
      freeButton: 'Empezar gratis',
      freeBenefits: [
        '10 consultas por día',
        'Texto y voz con voces del navegador',
        'Idiomas: ES, EN, PT, FR, QU',
        'Recordatorios .ics',
        'Mapa de centros en Perú y el mundo',
        'Anonimato total',
      ],
      premiumName: 'Premium',
      premiumBadge: 'Estudiantes',
      premiumDesc: 'Acompañamiento completo',
      premiumButton: '👑 Probar Premium',
      premiumBenefits: [
        'Consultas ilimitadas',
        'Voces realistas con IA, ElevenLabs',
        'Sincronización Google, Outlook y Apple Calendar',
        'Recordatorios diarios y semanales',
        'Mapa de centros priorizado',
        'Sin publicidad',
      ],
      finalTitle: 'Haz tu primera pregunta de forma anónima',
      finalDesc:
        'Puedes empezar con algo simple como “¿qué es la PrEP?”, “¿qué exámenes necesito?” o “¿cómo preparo mi primera consulta?”.',
      finalButton: '💬 Chatear ahora',
      footer:
        'Información orientativa. No reemplaza una consulta médica, diagnóstico ni tratamiento. Para decisiones sobre PrEP, habla con personal de salud calificado. Basado en guías y materiales de salud pública reconocidos.',
      backHome: '← Volver al inicio',
      anonymousFooter: '🛡️ Conversación anónima · Información orientativa',
    },
  },

  en: {
    label: 'English',
    speechCode: 'en-US',
    chat: {
      welcome:
        'Hi, I’m PreParado. I can guide you about PrEP, tests, appointments, and reminders. What would you like to know?',
      placeholder: 'Type your PrEP question...',
      send: 'Send',
      listening: 'Listening... speak now',
      voiceNotSupported:
        'Your browser does not support voice recognition. You can type your question.',
      speechNotSupported: 'Your browser does not support text-to-speech.',
      writing: 'PreParado is typing...',
      anonymous: 'Anonymous',
      freePlan: 'Free plan',
      premiumPlan: 'Premium active',
      guidance: 'Informational guidance',
      voice: 'Voice',
      readAloud: 'Read replies',
      fallback:
        'The real AI connection is not active yet. For now, this is a test response: starting PrEP usually involves talking with a healthcare professional and discussing tests such as HIV, kidney function, hepatitis B, and STIs. This information does not replace medical care.',
    },
    page: {
      languageLabel: 'Language',
      badge: 'Confidential PrEP guidance with AI',
      heroTitleA: 'Accessing PrEP should be',
      heroTitleB: ' clear, safe, and judgment-free',
      heroDesc:
        'PreParado guides you step by step with simple information about PrEP, appointments, tests, health center maps, and reminders. By text or voice, in multiple languages, with no required registration.',
      startFree: 'Start chatting for free',
      premiumCta: 'Try Premium · US$1.99',
      trust: [
        '🔒 No required registration',
        '🕒 Available 24/7',
        '🫀 Does not replace medical care',
      ],
      previewLabel: 'Preview',
      previewTitle: 'Chat with PreParado',
      previewUser1:
        'I want to start PrEP, but I don’t know what tests to ask for.',
      previewAssistant1:
        'I can guide you. Usually, people discuss HIV testing, kidney function, hepatitis B, and other STIs. I can also help you prepare questions for your appointment.',
      previewUser2: 'Can you remind me to schedule an appointment?',
      previewAssistant2: 'Yes. I can help you create a calendar reminder.',
      previewNote:
        'PreParado provides informational guidance and does not replace evaluation by a healthcare professional.',
      essentialsKicker: 'The essentials, without noise',
      essentialsTitle: 'A practical guide for your next step',
      essentialsDesc:
        'Designed for people who want clear information before seeking care, starting PrEP, or staying adherent.',
      features: [
        [
          '🛡️',
          '100% confidential',
          'No sign-up, no personal data. What you ask stays between you and PreParado.',
        ],
        [
          '🎙️',
          'Text and voice',
          'Speak to PreParado or type. Optional read-aloud makes the experience more accessible.',
        ],
        [
          '🌎',
          'Multiple languages',
          'Spanish, English, Portuguese, French, and Quechua. Change languages whenever you want.',
        ],
        [
          '📍',
          'Center map',
          'Find where to access PrEP in Peru or your country, with routes to nearby centers.',
        ],
        [
          '📅',
          'Validated reminders',
          'Create reminders with name, time, and frequency. Premium syncs with Google, Outlook, and Apple.',
        ],
        [
          '💬',
          'No Google noise',
          'One clear source instead of 50 contradictory links and confusing forums.',
        ],
      ],
      centersKicker: 'Health centers and guidance',
      centersTitle: 'Find MINSA and Vía Libre centers',
      centersDesc:
        'Search health centers and guidance organizations for PrEP, HIV, STIs, and sexual health. Data is editable and should be verified before publishing.',
      country: 'Country',
      cityDistrict: 'City or district',
      cityPlaceholder: 'E.g., Lima, Miraflores, Arequipa',
      centerType: 'Center type',
      all: 'All',
      mapKicker: 'Integrated map',
      mapDesc:
        'Use this area to review the selected center and open directions. In production, you can connect Google Maps API with a restricted key.',
      mapWarning:
        'Do not paste an unrestricted API key directly into the frontend. Use an environment variable and restrict the key by domain and API.',
      externalMapTitle: 'External map available',
      externalMapDesc:
        'To avoid repeated permissions in the preview, the map will open in Google Maps in a new tab.',
      openMaps: 'Open in Google Maps',
      directions: '📍 Directions',
      viewMap: 'View on map',
      noCentersTitle: 'No centers match those filters',
      noCentersDesc: 'Try another city, district, or center type.',
      centersNote:
        'Note: replace reference data with verified addresses, hours, and phone numbers before publishing the app.',
      howKicker: 'How it works',
      howTitle: 'From question to action plan',
      howDesc:
        'PreParado turns sensitive questions into concrete steps so you can arrive better informed, find access routes, and organize reminders.',
      steps: [
        [
          'Tell us what you need',
          'Ask about PrEP, tests, side effects, costs, appointments, or how to talk with a healthcare professional.',
        ],
        [
          'Receive clear guidance',
          'PreParado organizes information into simple steps without making you navigate contradictory links.',
        ],
        [
          'Bring a plan to your visit',
          'Leave with questions, reminders, and next steps to make informed decisions with medical staff.',
        ],
      ],
      pricingKicker: 'Simple plans',
      pricingTitle: 'Choose your plan',
      pricingDesc:
        'Start free. Upgrade whenever you want more support, better voices, and advanced syncing.',
      freeName: 'Free',
      freeDesc: 'To start getting informed',
      freeButton: 'Start free',
      freeBenefits: [
        '10 questions per day',
        'Text and voice with browser voices',
        'Languages: ES, EN, PT, FR, QU',
        '.ics reminders',
        'Center map in Peru and worldwide',
        'Total anonymity',
      ],
      premiumName: 'Premium',
      premiumBadge: 'Students',
      premiumDesc: 'Full support',
      premiumButton: '👑 Try Premium',
      premiumBenefits: [
        'Unlimited questions',
        'Realistic AI voices, ElevenLabs',
        'Google, Outlook, and Apple Calendar sync',
        'Daily and weekly reminders',
        'Prioritized center map',
        'No ads',
      ],
      finalTitle: 'Ask your first question anonymously',
      finalDesc:
        'You can start with something simple like “what is PrEP?”, “what tests do I need?”, or “how do I prepare for my first appointment?”.',
      finalButton: '💬 Chat now',
      footer:
        'Informational guidance only. This does not replace medical consultation, diagnosis, or treatment. For PrEP decisions, talk to qualified healthcare staff. Based on recognized public-health guidance and materials.',
      backHome: '← Back home',
      anonymousFooter: '🛡️ Anonymous conversation · Informational guidance',
    },
  },

  pt: {
    label: 'Português',
    speechCode: 'pt-BR',
    chat: {
      welcome:
        'Olá, sou o PreParado. Posso orientar você sobre PrEP, exames, consultas e lembretes. O que você gostaria de saber?',
      placeholder: 'Escreva sua pergunta sobre PrEP...',
      send: 'Enviar',
      listening: 'Ouvindo... fale agora',
      voiceNotSupported:
        'Seu navegador não suporta reconhecimento de voz. Você pode escrever sua pergunta.',
      speechNotSupported: 'Seu navegador não suporta leitura em voz alta.',
      writing: 'PreParado está escrevendo...',
      anonymous: 'Anônimo',
      freePlan: 'Plano gratuito',
      premiumPlan: 'Premium ativo',
      guidance: 'Informação orientativa',
      voice: 'Voz',
      readAloud: 'Ler respostas',
      fallback:
        'A conexão real de IA ainda não está ativa. Por enquanto, esta é uma resposta de teste: para iniciar PrEP normalmente se conversa com um profissional de saúde e podem ser discutidos exames como HIV, função renal, hepatite B e ISTs. Esta informação não substitui uma consulta médica.',
    },
  },

  fr: {
    label: 'Français',
    speechCode: 'fr-FR',
    chat: {
      welcome:
        'Bonjour, je suis PreParado. Je peux vous orienter sur la PrEP, les examens, les rendez-vous et les rappels. Que souhaitez-vous savoir ?',
      placeholder: 'Écrivez votre question sur la PrEP...',
      send: 'Envoyer',
      listening: 'Écoute en cours... parlez maintenant',
      voiceNotSupported:
        'Votre navigateur ne prend pas en charge la reconnaissance vocale. Vous pouvez écrire votre question.',
      speechNotSupported:
        'Votre navigateur ne prend pas en charge la lecture vocale.',
      writing: 'PreParado écrit...',
      anonymous: 'Anonyme',
      freePlan: 'Plan gratuit',
      premiumPlan: 'Premium actif',
      guidance: 'Information indicative',
      voice: 'Voix',
      readAloud: 'Lire les réponses',
      fallback:
        'La connexion IA réelle n’est pas encore active. Pour l’instant, ceci est une réponse de test : commencer la PrEP implique généralement de parler avec un professionnel de santé et de discuter de tests comme le VIH, la fonction rénale, l’hépatite B et les IST. Cette information ne remplace pas une consultation médicale.',
    },
  },

  qu: {
    label: 'Quechua / Runasimi',
    speechCode: 'es-PE',
    chat: {
      welcome:
        'Rimaykullayki, ñuqaqa PreParado kani. PrEP, hampiqwan rimanakuy, qhawachikuykuna, cita hinallataq yuyarichikuykunamanta yanapaykiman. Imatataq yachayta munanki?',
      placeholder: 'PrEP-manta tapukuyniykita qillqay...',
      send: 'Kachay',
      listening: 'Uyariykichkan... kunan rimay',
      voiceNotSupported:
        'Kay maskaq mana rimay uyariyta atichkanchu. Tapukuyniykita qillqayta atinki.',
      speechNotSupported: 'Kay maskaq mana kunkawan ñawinchayta atichkanchu.',
      writing: 'PreParado qillqachkan...',
      anonymous: 'Mana sutiyuq',
      freePlan: 'Qullqisapa mana',
      premiumPlan: 'Premium llamkachkan',
      guidance: 'Yachachikuylla',
      voice: 'Rimay',
      readAloud: 'Kutichiykunata uyarichiy',
      fallback:
        'Chiqaq IA manaraq tinkisqachu. Kunanqa kayqa prueba kutichiymi: PrEP qallarinapaqqa hampiqwan rimanakuy allinmi. Kay yachachikuyqa mana hampiqpa rimanakuyta rantinchu.',
    },
  },
};

LANGUAGES.pt.page = {
  ...LANGUAGES.es.page,
  languageLabel: 'Idioma',
  badge: 'Orientação confidencial sobre PrEP com IA',
  heroTitleA: 'Acessar a PrEP deveria ser',
  heroTitleB: ' claro, seguro e sem julgamento',
  heroDesc:
    'PreParado acompanha você passo a passo com informações simples sobre PrEP, consultas, exames, mapas de centros e lembretes. Por texto ou voz, em vários idiomas e sem cadastro obrigatório.',
  startFree: 'Começar chat grátis',
  premiumCta: 'Testar Premium · US$1.99',
  trust: [
    '🔒 Sem cadastro obrigatório',
    '🕒 Disponível 24/7',
    '🫀 Não substitui atendimento médico',
  ],
  previewLabel: 'Prévia',
  previewTitle: 'Chat com PreParado',
  essentialsKicker: 'O essencial, sem ruído',
  essentialsTitle: 'Um guia prático para o próximo passo',
  centersTitle: 'Encontre centros MINSA e Vía Libre',
  country: 'País',
  cityDistrict: 'Cidade ou distrito',
  centerType: 'Tipo de centro',
  all: 'Todos',
  directions: '📍 Como chegar',
  viewMap: 'Ver no mapa',
  howKicker: 'Como funciona',
  pricingTitle: 'Escolha seu plano',
  freeName: 'Gratuito',
  freeButton: 'Começar grátis',
  premiumButton: '👑 Testar Premium',
  finalButton: '💬 Conversar agora',
  backHome: '← Voltar ao início',
};

LANGUAGES.fr.page = {
  ...LANGUAGES.es.page,
  languageLabel: 'Langue',
  badge: 'Orientation PrEP confidentielle avec IA',
  heroTitleA: 'Accéder à la PrEP devrait être',
  heroTitleB: ' clair, sûr et sans jugement',
  heroDesc:
    'PreParado vous accompagne étape par étape avec des informations simples sur la PrEP, les rendez-vous, les examens, les cartes de centres et les rappels. Par texte ou voix, en plusieurs langues et sans inscription obligatoire.',
  startFree: 'Commencer le chat gratuitement',
  premiumCta: 'Essayer Premium · US$1.99',
  trust: [
    '🔒 Pas d’inscription obligatoire',
    '🕒 Disponible 24/7',
    '🫀 Ne remplace pas les soins médicaux',
  ],
  previewLabel: 'Aperçu',
  previewTitle: 'Chat avec PreParado',
  essentialsKicker: 'L’essentiel, sans confusion',
  essentialsTitle: 'Un guide pratique pour passer à l’étape suivante',
  centersTitle: 'Trouvez des centres MINSA et Vía Libre',
  country: 'Pays',
  cityDistrict: 'Ville ou district',
  centerType: 'Type de centre',
  all: 'Tous',
  directions: '📍 Itinéraire',
  viewMap: 'Voir sur la carte',
  howKicker: 'Comment ça marche',
  pricingTitle: 'Choisissez votre plan',
  freeName: 'Gratuit',
  freeButton: 'Commencer gratuitement',
  premiumButton: '👑 Essayer Premium',
  finalButton: '💬 Discuter maintenant',
  backHome: '← Retour à l’accueil',
};

LANGUAGES.qu.page = {
  ...LANGUAGES.es.page,
  languageLabel: 'Simi',
  badge: 'PrEP-manta pakasqa yachachikuy IA-wan',
  heroTitleA: 'PrEP chaskiyqa kananmi',
  heroTitleB: " sut'i, allin, mana pinqachiywan",
  heroDesc:
    'PreParadoqa PrEP, cita, qhawachikuykuna, hampina wasikuna, yuyarichikuykunamanta pisimanta pisimanta yanapasunki. Qillqaspa utaq rimaywan, achka simikunapi, mana qillqachikuspalla.',
  startFree: 'Mana qullqiyuq rimanakuyta qallariy',
  premiumCta: 'Premium pruebay · US$1.99',
  trust: [
    '🔒 Mana qillqachikuy munasqachu',
    '🕒 24/7 kachkan',
    '🫀 Mana hampiqpa yanapayninta rantinchu',
  ],
  previewLabel: 'Qhawaylla',
  previewTitle: 'PreParado-wan rimanakuy',
  essentialsKicker: 'Aswan chanin, mana ch’aqwaywan',
  essentialsTitle: 'Qatiq ruwaypaq yanapakuq ñan',
  centersTitle: 'MINSA hinallataq Vía Libre wasikunata tariy',
  country: 'Suyu',
  cityDistrict: 'Llaqta utaq distrito',
  centerType: 'Wasi laya',
  all: 'Llapan',
  directions: '📍 Imayna chayay',
  viewMap: 'Mapapi qhaway',
  howKicker: 'Imayna llamkan',
  pricingTitle: 'Planniykita akllay',
  freeName: 'Mana qullqiyuq',
  freeButton: 'Mana qullqiyuq qallariy',
  premiumButton: '👑 Premium pruebay',
  finalButton: '💬 Kunan rimanakuy',
  backHome: '← Qallariyman kutiy',
};

const healthCenters = [
  {
    id: 1,
    name: 'Centro de salud MINSA - Lima Centro',
    type: 'MINSA',
    country: 'Perú',
    city: 'Lima',
    district: 'Cercado de Lima',
    address: 'Dirección referencial pendiente de validación',
    hours: 'Lun. a vie. 8:00 a. m. - 5:00 p. m.',
    phone: 'Consultar en el establecimiento',
    services: ['Orientación', 'Pruebas', 'Derivación PrEP'],
    mapsQuery: 'Centro de salud MINSA Cercado de Lima PrEP',
  },
  {
    id: 2,
    name: 'Centro de salud MINSA - Miraflores',
    type: 'MINSA',
    country: 'Perú',
    city: 'Lima',
    district: 'Miraflores',
    address: 'Dirección referencial pendiente de validación',
    hours: 'Lun. a vie. 8:00 a. m. - 5:00 p. m.',
    phone: 'Consultar en el establecimiento',
    services: ['Orientación', 'ITS', 'Salud sexual'],
    mapsQuery: 'Centro de salud MINSA Miraflores PrEP',
  },
  {
    id: 3,
    name: 'Vía Libre - Lima',
    type: 'Vía Libre',
    country: 'Perú',
    city: 'Lima',
    district: 'Lima',
    address: 'Dirección referencial pendiente de validación',
    hours: 'Consultar horarios actualizados',
    phone: 'Consultar canales oficiales',
    services: ['Orientación comunitaria', 'VIH', 'PrEP'],
    mapsQuery: 'Vía Libre Lima PrEP',
  },
  {
    id: 4,
    name: 'Centro de salud MINSA - Arequipa',
    type: 'MINSA',
    country: 'Perú',
    city: 'Arequipa',
    district: 'Arequipa',
    address: 'Dirección referencial pendiente de validación',
    hours: 'Lun. a vie. 8:00 a. m. - 5:00 p. m.',
    phone: 'Consultar en el establecimiento',
    services: ['Orientación', 'Pruebas', 'Derivación'],
    mapsQuery: 'Centro de salud MINSA Arequipa PrEP',
  },
];

const ChatWindow = ({ isPro, language, setLanguage }) => {
  const t = LANGUAGES[language].chat;

  const [messages, setMessages] = useState([
    { role: 'assistant', text: t.welcome },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [readReplies, setReadReplies] = useState(true);
  const [notice, setNotice] = useState('');

  const speak = (text) => {
    if (!readReplies) return;

    if (!('speechSynthesis' in window)) {
      setNotice(t.speechNotSupported);
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANGUAGES[language].speechCode;
    utterance.rate = 0.96;

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const changeLanguage = (nextLanguage) => {
    setLanguage(nextLanguage);
    stopSpeaking();
    setNotice('');
    setMessages((prev) => [
      ...prev,
      { role: 'assistant', text: LANGUAGES[nextLanguage].chat.welcome },
    ]);
  };

  const startVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setNotice(t.voiceNotSupported);
      return;
    }

    stopSpeaking();
    setNotice(t.listening);
    setIsListening(true);

    const recognition = new SpeechRecognition();
    recognition.lang = LANGUAGES[language].speechCode;
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onresult = (event) => {
      setInput(event.results?.[0]?.[0]?.transcript || '');
      setNotice('');
      setIsListening(false);
    };

    recognition.onerror = () => {
      setNotice(t.voiceNotSupported);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  const getLocalResponse = (message) => {
    const text = message.toLowerCase();

    if (
      text.includes('qué es') ||
      text.includes('que es') ||
      text.includes('prep')
    ) {
      return t.fallback;
    }

    if (
      text.includes('examen') ||
      text.includes('prueba') ||
      text.includes('vih') ||
      text.includes('riñón') ||
      text.includes('rinon')
    ) {
      return t.fallback;
    }

    if (
      text.includes('centro') ||
      text.includes('mapa') ||
      text.includes('dónde') ||
      text.includes('donde')
    ) {
      return t.fallback;
    }

    if (
      text.includes('cita') ||
      text.includes('recordatorio') ||
      text.includes('calendario')
    ) {
      return t.fallback;
    }

    return t.fallback;
  };

  const sendMessage = async () => {
    const userMessage = input.trim();
    if (!userMessage || isLoading) return;

    setInput('');
    setNotice('');
    setIsLoading(true);

    setMessages((prev) => [...prev, { role: 'user', text: userMessage }]);

    setTimeout(() => {
      const reply = getLocalResponse(userMessage);
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
      speak(reply);
      setIsLoading(false);
    }, 700);
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-3xl flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl">
      <div className="flex flex-col gap-4 border-b border-slate-100 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-bold text-slate-950">PreParado Chat</h2>
          <p className="text-xs text-slate-500">
            {isPro ? t.premiumPlan : t.freePlan} · {t.guidance}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={language}
            onChange={(e) => changeLanguage(e.target.value)}
            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-[#c8bd93]"
          >
            {Object.entries(LANGUAGES).map(([key, value]) => (
              <option key={key} value={key}>
                {value.label}
              </option>
            ))}
          </select>

          <button
            onClick={() => setReadReplies((value) => !value)}
            className={`rounded-full px-3 py-2 text-xs font-medium ${
              readReplies
                ? 'bg-[#8f7f52] text-white'
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            🔊 {t.readAloud}
          </button>

          <div className="rounded-full bg-[#efe6c8] px-3 py-2 text-xs font-medium text-[#6f623f]">
            {t.anonymous}
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-white to-slate-50 p-5">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              message.role === 'user'
                ? 'ml-auto rounded-tr-sm bg-[#8f7f52] text-white'
                : 'rounded-tl-sm bg-slate-100 text-slate-800'
            }`}
          >
            {message.text}
          </div>
        ))}

        {isLoading && (
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-3 text-sm text-slate-500">
            {t.writing}
          </div>
        )}
      </div>

      {notice && (
        <div className="border-t border-slate-100 bg-[#f8f3e2] px-5 py-2 text-xs text-[#6f623f]">
          {notice}
        </div>
      )}

      <div className="flex flex-col gap-2 border-t border-slate-100 bg-white p-4 sm:flex-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder={t.placeholder}
          className="min-w-0 flex-1 rounded-full border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#c8bd93]"
        />

        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={startVoiceInput}
            disabled={isLoading || isListening}
            className="px-4"
          >
            {isListening ? '🎙️ ...' : `🎙️ ${t.voice}`}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={stopSpeaking}
            className="px-4"
          >
            🔇
          </Button>

          <Button onClick={sendMessage} disabled={isLoading} className="px-5">
            {isLoading ? '...' : t.send}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [started, setStarted] = useState(false);
  const [isPro, setIsPro] = useState(false);
  const [appLanguage, setAppLanguage] = useState('es');
  const [centerCountry, setCenterCountry] = useState('Perú');
  const [centerCity, setCenterCity] = useState('Lima');
  const [centerType, setCenterType] = useState('Todos');
  const [selectedCenterId, setSelectedCenterId] = useState(1);

  const page = LANGUAGES[appLanguage].page;

  const filteredHealthCenters = healthCenters.filter((center) => {
    const searchText =
      `${center.city} ${center.district} ${center.name}`.toLowerCase();
    const matchesCountry = center.country === centerCountry;
    const matchesCity = centerCity.trim()
      ? searchText.includes(centerCity.trim().toLowerCase())
      : true;
    const matchesType =
      centerType === 'Todos' ? true : center.type === centerType;

    return matchesCountry && matchesCity && matchesType;
  });

  const selectedCenter =
    healthCenters.find((center) => center.id === selectedCenterId) ||
    filteredHealthCenters[0] ||
    healthCenters[0];

  const openDirections = (center) => {
    const query = encodeURIComponent(
      center.mapsQuery || `${center.name} ${center.city}`
    );
    window.open(`https://www.google.com/maps/search/${query}`, '_blank');
  };

  const startChat = (pro = false) => {
    setIsPro(pro);
    setStarted(true);
  };

  if (started) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f8f3e2] via-white to-[#eee4c4] p-4 font-sans text-slate-950">
        <ChatWindow
          isPro={isPro}
          language={appLanguage}
          setLanguage={setAppLanguage}
        />

        <div className="mx-auto mt-3 flex max-w-3xl flex-col gap-2 px-2 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={() => setStarted(false)}
            className="w-fit hover:text-[#8f7f52]"
          >
            {page.backHome}
          </button>

          <span>{page.anonymousFooter}</span>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f8f3e2] via-white to-[#eee4c4] font-sans text-slate-950">
      <section className="mx-auto max-w-6xl px-6 pb-10 pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="text-center lg:text-left">
            <div className="mb-5 flex justify-center lg:justify-start">
              <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-[#e8dfc1] bg-white/80 px-4 py-3 shadow-sm">
                <span className="text-sm font-medium text-slate-700">
                  {page.languageLabel}
                </span>

                <select
                  value={appLanguage}
                  onChange={(e) => setAppLanguage(e.target.value)}
                  className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none focus:border-[#c8bd93]"
                >
                  {Object.entries(LANGUAGES).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e8dfc1] bg-white/80 px-4 py-2 shadow-sm">
              <span>✨</span>
              <span className="text-sm text-slate-700">
                {LANGUAGES[appLanguage].label} · {page.badge}
              </span>
            </div>

            <h1 className="mb-5 text-4xl font-black leading-tight tracking-tight md:text-6xl">
              {page.heroTitleA}
              <span className="bg-gradient-to-r from-[#8f7f52] to-[#c8bd93] bg-clip-text text-transparent">
                {page.heroTitleB}
              </span>
            </h1>

            <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-slate-600 lg:mx-0">
              {page.heroDesc}
            </p>

            <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Button onClick={() => startChat(false)}>
                💬 <span className="ml-2">{page.startFree}</span>
              </Button>

              <Button variant="outline" onClick={() => startChat(true)}>
                {page.premiumCta} <span className="ml-2">→</span>
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              {page.trust.map((item) => (
                <div
                  key={item}
                  className="rounded-full border border-slate-200 bg-white/80 px-3 py-2 text-sm text-slate-600 shadow-sm"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-[#c8bd93]/30 blur-3xl" />

            <div className="relative rounded-[2rem] border border-slate-200 bg-white p-5 shadow-2xl md:p-7">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{page.previewLabel}</p>
                  <h2 className="font-semibold">{page.previewTitle}</h2>
                </div>

                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-r from-[#c8bd93] to-[#8f7f52] text-white">
                  🛡️
                </div>
              </div>

              <div className="space-y-3">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-3 text-sm">
                  {page.previewUser1}
                </div>

                <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-[#8f7f52] px-4 py-3 text-sm text-white shadow-sm">
                  {page.previewAssistant1}
                </div>

                <div className="max-w-[78%] rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-3 text-sm">
                  {page.previewUser2}
                </div>

                <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#8f7f52] px-4 py-3 text-sm text-white shadow-sm">
                  {page.previewAssistant2}
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-500">
                {page.previewNote}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-2 text-sm font-medium text-[#8f7f52]">
            {page.essentialsKicker}
          </p>

          <h2 className="mb-3 text-3xl font-bold md:text-4xl">
            {page.essentialsTitle}
          </h2>

          <p className="text-slate-600">{page.essentialsDesc}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {page.features.map(([icon, title, desc]) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-r from-[#c8bd93] to-[#8f7f52] text-xl text-white">
                {icon}
              </div>

              <h3 className="mb-1.5 font-semibold">{title}</h3>

              <p className="text-sm leading-relaxed text-slate-600">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#e8dfc1] bg-white/80 px-4 py-2 shadow-sm">
            <span>📍</span>
            <span className="text-sm text-slate-700">{page.centersKicker}</span>
          </div>

          <h2 className="mb-3 text-3xl font-bold md:text-4xl">
            {page.centersTitle}
          </h2>

          <p className="mx-auto max-w-2xl text-slate-600">{page.centersDesc}</p>
        </div>

        <div className="mb-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                {page.country}
              </label>

              <select
                value={centerCountry}
                onChange={(e) => setCenterCountry(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#c8bd93]"
              >
                <option>Perú</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                {page.cityDistrict}
              </label>

              <input
                value={centerCity}
                onChange={(e) => setCenterCity(e.target.value)}
                placeholder={page.cityPlaceholder}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#c8bd93]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                {page.centerType}
              </label>

              <select
                value={centerType}
                onChange={(e) => setCenterType(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#c8bd93]"
              >
                <option value="Todos">{page.all}</option>
                <option>MINSA</option>
                <option>Vía Libre</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mb-6 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-6 md:p-8">
              <p className="mb-2 text-sm font-medium text-[#8f7f52]">
                {page.mapKicker}
              </p>

              <h3 className="mb-2 text-2xl font-bold text-slate-950">
                {selectedCenter?.name}
              </h3>

              <p className="mb-2 text-sm text-slate-600">
                📍 {selectedCenter?.district}, {selectedCenter?.city},{' '}
                {selectedCenter?.country}
              </p>

              <p className="mb-4 text-sm text-slate-600">{page.mapDesc}</p>

              <div className="rounded-2xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-800">
                {page.mapWarning}
              </div>
            </div>

            <div className="flex min-h-80 flex-col items-center justify-center bg-gradient-to-br from-[#f8f3e2] to-[#e8dfc1] p-8 text-center lg:min-h-full">
              <div className="mb-4 grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-r from-[#c8bd93] to-[#8f7f52] text-3xl text-white shadow-lg">
                📍
              </div>

              <h4 className="mb-2 text-xl font-bold text-slate-950">
                {page.externalMapTitle}
              </h4>

              <p className="mb-5 max-w-sm text-sm leading-relaxed text-slate-600">
                {page.externalMapDesc}
              </p>

              <Button onClick={() => openDirections(selectedCenter)}>
                {page.openMaps}
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {filteredHealthCenters.length > 0 ? (
            filteredHealthCenters.map((center) => (
              <article
                key={center.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-r from-[#c8bd93] to-[#8f7f52] text-xl text-white">
                    {center.type === 'MINSA' ? '🏥' : '🤝'}
                  </div>

                  <span className="rounded-full bg-[#f8f3e2] px-3 py-1 text-xs font-medium text-[#6f623f]">
                    {center.type}
                  </span>
                </div>

                <h3 className="mb-2 text-lg font-bold text-slate-950">
                  {center.name}
                </h3>

                <p className="mb-1 text-sm text-slate-600">
                  📍 {center.district}, {center.city}
                </p>

                <p className="mb-1 text-sm text-slate-600">
                  🏠 {center.address}
                </p>

                <p className="mb-1 text-sm text-slate-600">🕒 {center.hours}</p>

                <p className="mb-4 text-sm text-slate-600">☎️ {center.phone}</p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {center.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button
                    onClick={() => openDirections(center)}
                    className="flex-1"
                  >
                    {page.directions}
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => setSelectedCenterId(center.id)}
                    className="flex-1"
                  >
                    {page.viewMap}
                  </Button>
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-8 text-center md:col-span-2">
              <h3 className="mb-2 font-semibold text-slate-900">
                {page.noCentersTitle}
              </h3>

              <p className="text-sm text-slate-600">{page.noCentersDesc}</p>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          {page.centersNote}
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-9">
          <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-2 text-sm font-medium text-[#8f7f52]">
                {page.howKicker}
              </p>

              <h2 className="mb-3 text-3xl font-bold">{page.howTitle}</h2>

              <p className="leading-relaxed text-slate-600">{page.howDesc}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {page.steps.map(([title, desc], index) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="mb-4 grid h-8 w-8 place-items-center rounded-full bg-[#8f7f52] text-sm font-semibold text-white">
                    {index + 1}
                  </div>

                  <h3 className="mb-2 font-semibold">{title}</h3>

                  <p className="text-sm leading-relaxed text-slate-600">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-medium text-[#8f7f52]">
            {page.pricingKicker}
          </p>

          <h2 className="mb-2 text-3xl font-bold md:text-4xl">
            {page.pricingTitle}
          </h2>

          <p className="text-slate-600">{page.pricingDesc}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h3 className="text-lg font-semibold">{page.freeName}</h3>

            <p className="mt-2 text-4xl font-bold">US$0</p>

            <p className="mb-6 text-sm text-slate-500">{page.freeDesc}</p>

            <ul className="mb-7 flex-1 space-y-3 text-sm">
              {page.freeBenefits.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-[#8f7f52]">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <Button
              onClick={() => startChat(false)}
              variant="outline"
              className="w-full"
            >
              {page.freeButton}
            </Button>
          </div>

          <div className="relative flex flex-col overflow-hidden rounded-2xl bg-gradient-to-r from-[#c8bd93] to-[#8f7f52] p-7 text-white shadow-2xl shadow-[#8f7f52]/20">
            <div className="absolute right-3 top-3 rounded-full bg-white/20 px-2 py-1 text-xs">
              {page.premiumBadge}
            </div>

            <h3 className="text-lg font-semibold">{page.premiumName}</h3>

            <p className="mt-2 text-4xl font-bold">
              US$1.99
              <span className="text-base font-normal opacity-80">/mes</span>
            </p>

            <p className="mb-6 text-sm opacity-90">{page.premiumDesc}</p>

            <ul className="mb-7 flex-1 space-y-3 text-sm">
              {page.premiumBenefits.map((b) => (
                <li key={b} className="flex gap-2">
                  <span>✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <Button
              onClick={() => startChat(true)}
              className="w-full bg-white text-[#8f7f52] hover:bg-white/90"
            >
              {page.premiumButton}
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12 text-center">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm md:p-10">
          <h2 className="mb-3 text-3xl font-bold">{page.finalTitle}</h2>

          <p className="mx-auto mb-6 max-w-2xl text-slate-600">
            {page.finalDesc}
          </p>

          <Button onClick={() => startChat(false)}>{page.finalButton}</Button>
        </div>
      </section>

      <footer className="mx-auto max-w-4xl px-6 py-8 text-center text-xs leading-relaxed text-slate-500">
        {page.footer}
      </footer>
    </main>
  );
}
