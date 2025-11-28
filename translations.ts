import { Difficulty, Topic, Language } from './types';

type TranslationDictionary = {
  [key in Language]: {
    appTitle: string;
    appSubtitle: string;
    selectTopic: string;
    difficulty: string;
    questions: string;
    start: string;
    loading: string;
    question: string;
    of: string;
    score: string;
    askHelp: string;
    seeking: string;
    hintTitle: string;
    showExplanation: string;
    hideExplanation: string;
    explanation: string;
    prev: string;
    next: string;
    finish: string;
    perfectTitle: string;
    perfectSub: string;
    excellentTitle: string;
    excellentSub: string;
    goodTitle: string;
    goodSub: string;
    studyTitle: string;
    studySub: string;
    finalScore: string;
    playAgain: string;
    menu: string;
    readBible: string;
    errorTitle: string;
    errorBack: string;
    errorGen: string;
    hintFallback: string;
    addToFavorites: string;
    removeFromFavorites: string;
    progressBarLabel: string;
    optionLabel: string;
    megaQuizBtn: string;
    megaQuizSub: string;
    share: string;
    shareQuestion: string;
    shareResult: string;
    copied: string;
    shareTitle: string;
    userStats: string;
    totalQuizzes: string;
    totalQuestions: string;
    averageScore: string;
    yourFavorites: string;
    noFavorites: string;
    delete: string;
    topics: Record<Topic, string>;
    difficulties: Record<Difficulty, string>;
    encouragements: {
      correct: string[];
      wrong: string[];
    };
  }
};

export const translations: TranslationDictionary = {
  it: {
    appTitle: "Quiz Biblico",
    appSubtitle: "Metti alla prova la tua conoscenza delle Scritture con quiz generati dall'IA.",
    selectTopic: "Seleziona Argomento",
    difficulty: "Difficoltà",
    questions: "Domande",
    start: "Inizia il Viaggio",
    loading: "Scrivendo sulle Tavole...",
    question: "Domanda",
    of: "di",
    score: "Punteggio",
    askHelp: "Chiedi Aiuto",
    seeking: "Cerco...",
    hintTitle: "Indizio Divino",
    showExplanation: "Mostra Spiegazione",
    hideExplanation: "Nascondi Spiegazione",
    explanation: "Spiegazione",
    prev: "Precedente",
    next: "Prossima",
    finish: "Concludi Quiz",
    perfectTitle: "Perfetto! Una Prestazione Divina!",
    perfectSub: "La tua conoscenza della Parola è davvero ispiratrice.",
    excellentTitle: "Eccellente!",
    excellentSub: "Hai custodito la Parola nel tuo cuore efficacemente.",
    goodTitle: "Buon Sforzo!",
    goodSub: "Continua a studiare per presentarti approvato.",
    studyTitle: "Continua a Studiare!",
    studySub: "Un viaggio di mille miglia inizia con un singolo passo.",
    finalScore: "Punteggio Finale",
    playAgain: "Gioca Ancora",
    menu: "Torna al Menu",
    readBible: "Leggi la Bibbia",
    errorTitle: "Errore",
    errorBack: "Torna Indietro",
    errorGen: "Impossibile generare il quiz. Riprova.",
    hintFallback: "Non disponibile al momento.",
    addToFavorites: "Aggiungi ai preferiti",
    removeFromFavorites: "Rimuovi dai preferiti",
    progressBarLabel: "Progresso del quiz",
    optionLabel: "Opzione",
    megaQuizBtn: "Mega Quiz (100 Domande)",
    megaQuizSub: "La sfida definitiva: tutta la Bibbia.",
    share: "Condividi",
    shareQuestion: "Riesci a rispondere a questa domanda biblica?",
    shareResult: "Ho ottenuto un punteggio di",
    copied: "Copiato negli appunti!",
    shareTitle: "Quiz Biblico AI",
    userStats: "Statistiche Utente",
    totalQuizzes: "Quiz Completati",
    totalQuestions: "Domande Totali",
    averageScore: "Media Risposte",
    yourFavorites: "I Tuoi Preferiti",
    noFavorites: "Non hai ancora salvato nessuna domanda preferita.",
    delete: "Elimina",
    topics: {
      [Topic.General]: "Conoscenza Generale",
      [Topic.OldTestament]: "Antico Testamento",
      [Topic.NewTestament]: "Nuovo Testamento",
      [Topic.JesusLife]: "Vita di Gesù",
      [Topic.Prophets]: "Profeti e Re",
      [Topic.Miracles]: "Miracoli",
      [Topic.Proverbs]: "Saggezza e Proverbi"
    },
    difficulties: {
      [Difficulty.Easy]: "Facile",
      [Difficulty.Medium]: "Medio",
      [Difficulty.Hard]: "Difficile"
    },
    encouragements: {
      correct: [
        "Amen!", "Esatto!", "Benedizioni!", "Ben fatto!", "Grande sapienza!",
        "La saggezza risplende!", "Gloria a Dio!", "Risposta illuminata!", "Hai studiato bene!",
        "Una lampada ai tuoi passi!", "Conoscenza solida!", "Fede e Studio!", "Bravissimo!",
        "Lo Spirito ti guida!", "Risposta profetica!", "Eccellente memoria!"
      ],
      wrong: [
        "Non ti arrendere!", "Riprova ancora!", "Dio ama chi impara.", "Continua a studiare.", "Grazia su grazia.",
        "La perseveranza porta frutto.", "Ogni errore insegna.", "Cerca e troverai.", "La Scrittura è vasta.",
        "Non temere, solo credi.", "La via è stretta, riprova.", "Cresci nella grazia.", "Domanda difficile, coraggio!",
        "Sbagliando si impara.", "Il Signore è paziente."
      ]
    }
  },
  en: {
    appTitle: "Bible Quiz",
    appSubtitle: "Test your knowledge of the Scriptures with AI-generated quizzes.",
    selectTopic: "Select Topic",
    difficulty: "Difficulty",
    questions: "Questions",
    start: "Start Journey",
    loading: "Writing on Tablets...",
    question: "Question",
    of: "of",
    score: "Score",
    askHelp: "Ask Help",
    seeking: "Seeking...",
    hintTitle: "Divine Hint",
    showExplanation: "Show Explanation",
    hideExplanation: "Hide Explanation",
    explanation: "Explanation",
    prev: "Previous",
    next: "Next",
    finish: "Finish Quiz",
    perfectTitle: "Perfect! Divine Performance!",
    perfectSub: "Your knowledge of the Word is truly inspiring.",
    excellentTitle: "Excellent!",
    excellentSub: "You have kept the Word in your heart effectively.",
    goodTitle: "Good Effort!",
    goodSub: "Continue studying to show yourself approved.",
    studyTitle: "Keep Studying!",
    studySub: "A journey of a thousand miles begins with a single step.",
    finalScore: "Final Score",
    playAgain: "Play Again",
    menu: "Back to Menu",
    readBible: "Read the Bible",
    errorTitle: "Error",
    errorBack: "Go Back",
    errorGen: "Unable to generate quiz. Please try again.",
    hintFallback: "Not available at the moment.",
    addToFavorites: "Add to favorites",
    removeFromFavorites: "Remove from favorites",
    progressBarLabel: "Quiz progress",
    optionLabel: "Option",
    megaQuizBtn: "Mega Quiz (100 Questions)",
    megaQuizSub: "The ultimate challenge: The entire Bible.",
    share: "Share",
    shareQuestion: "Can you answer this Bible question?",
    shareResult: "I scored",
    copied: "Copied to clipboard!",
    shareTitle: "Bible Quiz AI",
    userStats: "User Stats",
    totalQuizzes: "Quizzes Completed",
    totalQuestions: "Total Questions",
    averageScore: "Average Score",
    yourFavorites: "Your Favorites",
    noFavorites: "You haven't saved any favorite questions yet.",
    delete: "Delete",
    topics: {
      [Topic.General]: "General Knowledge",
      [Topic.OldTestament]: "Old Testament",
      [Topic.NewTestament]: "New Testament",
      [Topic.JesusLife]: "Life of Jesus",
      [Topic.Prophets]: "Prophets and Kings",
      [Topic.Miracles]: "Miracles",
      [Topic.Proverbs]: "Wisdom and Proverbs"
    },
    difficulties: {
      [Difficulty.Easy]: "Easy",
      [Difficulty.Medium]: "Medium",
      [Difficulty.Hard]: "Hard"
    },
    encouragements: {
      correct: [
        "Amen!", "Correct!", "Blessings!", "Well done!", "Great wisdom!",
        "Wisdom shines!", "Glory to God!", "Enlightened answer!", "You studied well!",
        "Glory in the highest!", "A lamp unto your feet!", "Solid knowledge!", "Faith and Study!", "Outstanding!",
        "Spirit led!", "Prophetic answer!", "Scripture strong!"
      ],
      wrong: [
        "Don't give up!", "Try again!", "God loves a learner.", "Keep studying.", "Grace upon grace.",
        "Perseverance brings fruit.", "Every mistake teaches.", "Seek and you shall find.", "Scripture is vast.",
        "Fear not, just believe.", "The path is narrow, try again.", "Grow in grace.", "Tough question, take heart!",
        "Mistakes help us learn.", "The Lord is patient."
      ]
    }
  },
  es: {
    appTitle: "Quiz Bíblico",
    appSubtitle: "Pon a prueba tu conocimiento de las Escrituras con cuestionarios generados por IA.",
    selectTopic: "Seleccionar Tema",
    difficulty: "Dificultad",
    questions: "Preguntas",
    start: "Iniciar Viaje",
    loading: "Escribiendo en Tablas...",
    question: "Pregunta",
    of: "de",
    score: "Puntuación",
    askHelp: "Pedir Ayuda",
    seeking: "Buscando...",
    hintTitle: "Pista Divina",
    showExplanation: "Ver Explicación",
    hideExplanation: "Ocultar Explicación",
    explanation: "Explicación",
    prev: "Anterior",
    next: "Siguiente",
    finish: "Finalizar Quiz",
    perfectTitle: "¡Perfecto! ¡Actuación Divina!",
    perfectSub: "Tu conocimiento de la Palabra es verdaderamente inspirador.",
    excellentTitle: "¡Excelente!",
    excellentSub: "Has guardado la Palabra en tu corazón eficazmente.",
    goodTitle: "¡Buen Esfuerzo!",
    goodSub: "Continúa estudiando para presentarte aprobado.",
    studyTitle: "¡Sigue Estudiando!",
    studySub: "Un viaje de mil millas comienza con un solo paso.",
    finalScore: "Puntuación Final",
    playAgain: "Jugar de Nuevo",
    menu: "Volver al Menú",
    readBible: "Leer la Biblia",
    errorTitle: "Error",
    errorBack: "Volver",
    errorGen: "No se pudo generar el cuestionario. Inténtalo de nuevo.",
    hintFallback: "No disponible en este momento.",
    addToFavorites: "Añadir a favoritos",
    removeFromFavorites: "Eliminar de favoritos",
    progressBarLabel: "Progreso del cuestionario",
    optionLabel: "Opción",
    megaQuizBtn: "Mega Quiz (100 Preguntas)",
    megaQuizSub: "El desafío definitivo: Toda la Biblia.",
    share: "Compartir",
    shareQuestion: "¿Puedes responder esta pregunta bíblica?",
    shareResult: "Obtuve una puntuación de",
    copied: "¡Copiado al portapapeles!",
    shareTitle: "Quiz Bíblico AI",
    userStats: "Estadísticas",
    totalQuizzes: "Quizzes Completados",
    totalQuestions: "Preguntas Totales",
    averageScore: "Puntuación Media",
    yourFavorites: "Tus Favoritos",
    noFavorites: "Aún no has guardado ninguna pregunta favorita.",
    delete: "Borrar",
    topics: {
      [Topic.General]: "Conocimiento General",
      [Topic.OldTestament]: "Antiguo Testamento",
      [Topic.NewTestament]: "Nuevo Testamento",
      [Topic.JesusLife]: "Vida de Jesús",
      [Topic.Prophets]: "Profetas y Reyes",
      [Topic.Miracles]: "Milagros",
      [Topic.Proverbs]: "Sabiduría y Proverbios"
    },
    difficulties: {
      [Difficulty.Easy]: "Fácil",
      [Difficulty.Medium]: "Medio",
      [Difficulty.Hard]: "Difícil"
    },
    encouragements: {
      correct: [
        "¡Amén!", "¡Correcto!", "¡Bendiciones!", "¡Bien hecho!", "¡Gran sabiduría!",
        "¡La sabiduría brilla!", "¡Gloria a Dios!", "¡Respuesta iluminada!", "¡Estudiaste bien!",
        "¡Gloria en las alturas!", "¡Lámpara a tus pies!", "¡Conocimiento sólido!", "¡Fe y Estudio!", "¡Sobresaliente!",
        "¡Guiado por el Espíritu!", "¡Qué memoria!", "¡Escritura firme!"
      ],
      wrong: [
        "¡No te rindas!", "¡Inténtalo de nuevo!", "Dios ama al que aprende.", "Sigue estudiando.", "Gracia sobre gracia.",
        "La perseverancia da fruto.", "Cada error enseña.", "Busca y encontrarás.", "La Escritura es vasta.",
        "No temas, solo cree.", "El camino es estrecho, intenta de nuevo.", "Crece en gracia.", "Pregunta difícil, ¡ánimo!",
        "Los errores nos enseñan.", "El Señor es paciente."
      ]
    }
  },
  fr: {
    appTitle: "Quiz Biblique",
    appSubtitle: "Testez vos connaissances des Écritures avec des quiz générés par l'IA.",
    selectTopic: "Choisir un Sujet",
    difficulty: "Difficulté",
    questions: "Questions",
    start: "Commencer le Voyage",
    loading: "Écriture sur les Tablettes...",
    question: "Question",
    of: "sur",
    score: "Score",
    askHelp: "Demander de l'Aide",
    seeking: "Recherche...",
    hintTitle: "Indice Divin",
    showExplanation: "Voir l'Explication",
    hideExplanation: "Cacher l'Explication",
    explanation: "Explication",
    prev: "Précédent",
    next: "Suivant",
    finish: "Terminer le Quiz",
    perfectTitle: "Parfait ! Performance Divine !",
    perfectSub: "Votre connaissance de la Parole est vraiment inspirante.",
    excellentTitle: "Excellent !",
    excellentSub: "Vous avez gardé la Parole dans votre cœur efficacement.",
    goodTitle: "Bon Effort !",
    goodSub: "Continuez à étudier pour vous présenter approuvé.",
    studyTitle: "Continuez à Étudier !",
    studySub: "Un voyage de mille lieues commence par un seul pas.",
    finalScore: "Score Final",
    playAgain: "Rejouer",
    menu: "Retour au Menu",
    readBible: "Lire la Bible",
    errorTitle: "Erreur",
    errorBack: "Retour",
    errorGen: "Impossible de générer le quiz. Veuillez réessayer.",
    hintFallback: "Non disponible pour le moment.",
    addToFavorites: "Ajouter aux favoris",
    removeFromFavorites: "Retirer des favoris",
    progressBarLabel: "Progression du quiz",
    optionLabel: "Option",
    megaQuizBtn: "Mega Quiz (100 Questions)",
    megaQuizSub: "Le défi ultime : toute la Bible.",
    share: "Partager",
    shareQuestion: "Pouvez-vous répondre à cette question biblique ?",
    shareResult: "J'ai obtenu un score de",
    copied: "Copié dans le presse-papiers !",
    shareTitle: "Quiz Biblique AI",
    userStats: "Statistiques",
    totalQuizzes: "Quiz Terminés",
    totalQuestions: "Questions Totales",
    averageScore: "Score Moyen",
    yourFavorites: "Vos Favoris",
    noFavorites: "Vous n'avez pas encore enregistré de questions favorites.",
    delete: "Supprimer",
    topics: {
      [Topic.General]: "Connaissances Générales",
      [Topic.OldTestament]: "Ancien Testament",
      [Topic.NewTestament]: "Nouveau Testament",
      [Topic.JesusLife]: "Vie de Jésus",
      [Topic.Prophets]: "Prophètes et Rois",
      [Topic.Miracles]: "Miracles",
      [Topic.Proverbs]: "Sagesse et Proverbes"
    },
    difficulties: {
      [Difficulty.Easy]: "Facile",
      [Difficulty.Medium]: "Moyen",
      [Difficulty.Hard]: "Difficile"
    },
    encouragements: {
      correct: [
        "Amen !", "Correct !", "Bénédictions !", "Bien joué !", "Grande sagesse !",
        "La sagesse brille !", "Gloire à Dieu !", "Réponse éclairée !", "Vous avez bien étudié !",
        "Gloire au plus haut !", "Une lampe sur tes pas !", "Connaissances solides !", "Foi et Étude !", "Exceptionnel !",
        "Guidé par l'Esprit !", "Quelle mémoire !", "Écriture solide !"
      ],
      wrong: [
        "N'abandonnez pas !", "Essayez encore !", "Dieu aime celui qui apprend.", "Continuez d'étudier.", "Grâce sur grâce.",
        "La persévérance porte ses fruits.", "Chaque erreur enseigne.", "Cherchez et vous trouverez.", "L'Écriture est vaste.",
        "Ne crains pas, crois seulement.", "Le chemin est étroit, réessaie.", "Grandis dans la grâce.", "Question difficile, courage !",
        "Les erreurs nous enseignent.", "Le Seigneur est patient."
      ]
    }
  },
  pt: {
    appTitle: "Quiz Bíblico",
    appSubtitle: "Teste seu conhecimento das Escrituras com questionários gerados por IA.",
    selectTopic: "Selecionar Tópico",
    difficulty: "Dificuldade",
    questions: "Perguntas",
    start: "Iniciar Jornada",
    loading: "Escrevendo nas Tábuas...",
    question: "Pergunta",
    of: "de",
    score: "Pontuação",
    askHelp: "Pedir Ajuda",
    seeking: "Buscando...",
    hintTitle: "Dica Divina",
    showExplanation: "Ver Explicação",
    hideExplanation: "Ocultar Explicação",
    explanation: "Explicação",
    prev: "Anterior",
    next: "Próxima",
    finish: "Finalizar Quiz",
    perfectTitle: "Perfeito! Performance Divina!",
    perfectSub: "Seu conhecimento da Palavra é verdadeiramente inspirador.",
    excellentTitle: "Excelente!",
    excellentSub: "Você guardou a Palavra em seu coração eficazmente.",
    goodTitle: "Bom Esforço!",
    goodSub: "Continue estudando para se apresentar aprovado.",
    studyTitle: "Continue Estudando!",
    studySub: "Uma jornada de mil milhas começa com um único passo.",
    finalScore: "Pontuação Final",
    playAgain: "Jogar Novamente",
    menu: "Voltar ao Menu",
    readBible: "Ler a Bíblia",
    errorTitle: "Erro",
    errorBack: "Voltar",
    errorGen: "Não foi possível gerar o quiz. Tente novamente.",
    hintFallback: "Não disponível no momento.",
    addToFavorites: "Adicionar aos favoritos",
    removeFromFavorites: "Remover dos favoritos",
    progressBarLabel: "Progresso do quiz",
    optionLabel: "Opção",
    megaQuizBtn: "Mega Quiz (100 Perguntas)",
    megaQuizSub: "O desafio final: Toda a Bíblia.",
    share: "Compartilhar",
    shareQuestion: "Você consegue responder a esta pergunta bíblica?",
    shareResult: "Eu marquei",
    copied: "Copiado para a área de transferência!",
    shareTitle: "Quiz Bíblico AI",
    userStats: "Estatísticas",
    totalQuizzes: "Quizzes Completados",
    totalQuestions: "Perguntas Totais",
    averageScore: "Pontuação Média",
    yourFavorites: "Seus Favoritos",
    noFavorites: "Você ainda não salvou nenhuma pergunta favorita.",
    delete: "Excluir",
    topics: {
      [Topic.General]: "Conhecimento Geral",
      [Topic.OldTestament]: "Antigo Testamento",
      [Topic.NewTestament]: "Novo Testamento",
      [Topic.JesusLife]: "Vida de Jesus",
      [Topic.Prophets]: "Profetas e Reis",
      [Topic.Miracles]: "Milagres",
      [Topic.Proverbs]: "Sabedoria e Provérbios"
    },
    difficulties: {
      [Difficulty.Easy]: "Fácil",
      [Difficulty.Medium]: "Médio",
      [Difficulty.Hard]: "Difícil"
    },
    encouragements: {
      correct: [
        "Amém!", "Correto!", "Bênçãos!", "Bem feito!", "Grande sabedoria!",
        "A sabedoria brilha!", "Glória a Deus!", "Resposta iluminada!", "Você estudou bem!",
        "Glória nas alturas!", "Lâmpada para os teus pés!", "Conhecimento sólido!", "Fé e Estudo!", "Excepcional!",
        "Guiado pelo Espírito!", "Que memória!", "Escritura firme!"
      ],
      wrong: [
        "Não desista!", "Tente novamente!", "Deus ama quem aprende.", "Continue estudando.", "Graça sobre graça.",
        "A perseverança traz frutos.", "Todo erro ensina.", "Busque e achará.", "A Escritura é vasta.",
        "Não temas, crê somente.", "O caminho é estreito, tente novamente.", "Cresça na graça.", "Pergunta difícil, ânimo!",
        "Erros nos ensinam.", "O Senhor é paciente."
      ]
    }
  }
};