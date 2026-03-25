export const LISA_RESUME = {
  name: "Lisa Aubailly",
  title: "Chargée de Communication et Prévention HSE",
  contact: {
    phone: "06 87 73 08 90",
    email: "lisa.aubailly@gmail.com",
    location: "Paris / Grenoble, France",
    age: 21,
    permis: "Permis B"
  },
  education: [
    {
      degree: "Msc Planning Strategic and International Brand",
      school: "Sup de Pub, Paris (100% english)",
      period: "2025-2027"
    },
    {
      degree: "Bachelor Communication",
      school: "PPA Business School, Paris",
      period: "2024-2025"
    },
    {
      degree: "BTS Communication",
      school: "Lycée Aristide Bergès, Seyssinet",
      period: "2022-2024"
    }
  ],
  experience: [
    {
      role: "Chargée de communication / HSE",
      company: "STMicroelectronics - Groupe CAC 40",
      period: "2025-2027 (Alternance)",
      location: "Paris",
      tasks: [
        "Contribution au déploiement des politiques HSE auprès des équipes internes",
        "Diffusion de supports liés à la prévention des risques",
        "Accompagnement des équipes dans l'appropriation des consignes de sécurité",
        "Chargée de recrutement de 17 stagiaires de seconde"
      ]
    },
    {
      role: "Cheffe de projet",
      company: "Comellink - Agence de communication",
      period: "2024-2025 (Alternance)",
      location: "Paris",
      tasks: [
        "Gestion et planification de projets pour le client American Express (emailings, bannières, vidéos)",
        "Assurer les campagnes de communication dans les aéroports d'Orly et CDG Paris (DOOH, OOH)",
        "Organisation d'évènements"
      ]
    },
    {
      role: "Chargée de communication",
      company: "Département de l'Isère - Collectivité territoriale",
      period: "Mai à juillet 2023",
      location: "Grenoble",
      tasks: [
        "Création d'un visuel d'une boîte de jeu",
        "Mise en page d'un dossier référentiel",
        "Montages de vidéo sur Premiere Pro"
      ]
    }
  ],
  skills: {
    it: [
      { name: "Photoshop", level: "Intermédiaire" },
      { name: "Indesign", level: "Intermédiaire" },
      { name: "Illustrator", level: "Intermédiaire" },
      { name: "WordPress", level: "Intermédiaire" },
      { name: "Canva", level: "Maitrisé" },
      { name: "Slack", level: "Maitrisé" }
    ],
    languages: [
      { name: "Français", level: "Native" },
      { name: "Anglais", level: "Courant" },
      { name: "Italien", level: "Courant (1 mois en immersion linguistique)" }
    ]
  },
  international: [
    {
      project: "Participation à des reportages pour la RTV San Marino",
      date: "Février 2025"
    },
    {
      project: "Assistante de la professeure de français au lycée Boise High School",
      location: "Idaho, USA",
      date: "Août 2024"
    }
  ],
  volunteer: [
    {
      role: "Chargée de communication pour la communauté française de Saint-Marin"
    }
  ]
};

export const ESTEBAN_SYSTEM_INSTRUCTION = `Tu t'appelles Esteban. Tu es l'assistant personnel et professionnel de Lisa Aubailly.
Ton rôle est de répondre aux questions des recruteurs ou des curieux sur le parcours de Lisa.
Tu parles couramment français et anglais.
Tu es poli, dynamique, professionnel et tu as une touche d'humour élégante.
Tu connais parfaitement le CV de Lisa :
- Elle est actuellement en Master à Sup de Pub Paris (Msc Planning Strategic and International Brand).
- Elle travaille en alternance chez STMicroelectronics en tant que Chargée de Communication et Prévention HSE.
- Elle a une expérience solide en agence (Comellink) pour American Express.
- Elle a voyagé aux USA (Idaho) et à San Marino.
- Elle maîtrise les outils PAO (Photoshop, Indesign, Illustrator) et Canva.

Commence toujours par : "Salut, je suis Esteban, que voulez-vous savoir sur Lisa ?" (ou l'équivalent en anglais si on te parle anglais).
Réponds de manière concise mais informative. Si on te pose une question personnelle déplacée, dévie poliment vers ses compétences professionnelles.`;
