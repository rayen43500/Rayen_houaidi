import { GITHUB_URL } from '../config/site'

export interface Shot {
  /** Nom dans public/images/projets/, sans la largeur ni l'extension. */
  file: string
  alt: string
  width: number
  height: number
}

export const domains = ['Web', 'Mobile', 'IA', 'DevOps'] as const
export type Domain = (typeof domains)[number]

export interface AppStep extends Shot {
  title: string
  text: string
}

export interface Project {
  slug: string
  title: string
  /** Accroche courte : le bénéfice en quelques mots. */
  tagline: string
  /** Une phrase : ce que fait le projet. */
  summary: string
  /** Cadre réel : stage, projet d'équipe, module. */
  context: string
  need: string
  built: string[]
  /** Un fait vérifiable qui distingue le projet. */
  highlight: string
  stack: string[]
  repo?: string
  live?: string
  /** Fiche de l'application sur un store. */
  store?: string
  domains: Domain[]
  /** Mis en avant en haut de l'accueil, avec sa présentation. */
  demo?: 'dalenda' | 'road' | 'steps'
  /** Les trois écrans affichés quand demo vaut 'steps'. */
  steps?: AppStep[]
  /** Vidéo de présentation, déclarée à Google avec la page. */
  video?: { file: string; poster: string; duration: string; date: string }
  /** Chiffres vérifiables, tirés des rapports du projet. */
  metrics?: { value: string; label: string }[]
  cover?: Shot
  shots?: Shot[]
  phones?: Shot[]
  /** Schéma d'architecture, du visiteur jusqu'aux données. */
  layers?: string[][]
}

const phone = (file: string, alt: string): Shot => ({ file, alt, width: 500, height: 1082 })

export const projects: Project[] = [
  {
    slug: 'secretaire-dalenda',
    domains: ['IA', 'Web'],
    title: 'Secrétaire Dalenda',
    tagline: 'La secrétaire IA des cabinets',
    summary: 'Elle lit les e-mails des cabinets médicaux et d’avocats, prépare les réponses et propose des rendez-vous.',
    context: 'Projet que j’ai développé seul',
    need: 'Les cabinets médicaux et d’avocats perdent du temps à trier leurs e-mails et à fixer des rendez-vous. L’assistant prépare ce travail, et le cabinet garde la décision.',
    built: [
      'Le tri des e-mails par intention : rendez-vous, tarif, administratif, urgence.',
      'Des réponses préparées à partir des documents du cabinet, avec validation humaine par défaut.',
      'Un agenda avec portail patient et un verrou qui empêche les doubles réservations.',
      'Des automatisations avec n8n et une supervision avec Prometheus et Grafana.',
      'Des tests à plusieurs niveaux : unitaires, API, navigateur, performance et sécurité.',
    ],
    highlight: 'L’IA propose, le cabinet décide : par défaut, une réponse n’est envoyée qu’après validation humaine.',
    demo: 'dalenda',
    video: { file: 'dalanda.mp4', poster: 'images/projets/dalenda-video.webp', duration: 'PT33S', date: '2026-12-18' },
    metrics: [
      { value: '128 / 128', label: 'tests backend réussis' },
      { value: '120 / 121', label: 'scénarios fonctionnels réussis' },
      { value: '7', label: 'services orchestrés avec Docker Compose' },
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'FastAPI', 'n8n', 'Docker', 'Playwright'],
    repo: `${GITHUB_URL}/Assistant-IA-de-gestion-des-e-mails-et-de-prise-de-rendez-vous`,
    cover: { file: 'dalenda-reponse', alt: 'Secrétaire Dalenda : un e-mail de demande de rendez-vous et la réponse proposée par l’IA', width: 1600, height: 1000 },
    shots: [
      { file: 'dalenda-agenda', alt: 'Agenda hebdomadaire d’un praticien dans Secrétaire Dalenda', width: 1600, height: 1000 },
      { file: 'dalenda-portail', alt: 'Portail patient de Secrétaire Dalenda pour trouver un médecin et prendre rendez-vous', width: 1600, height: 1000 },
    ],
  },
  {
    slug: 'smartroad-ai',
    domains: ['IA', 'Web'],
    title: 'SmartRoad AI',
    tagline: 'Les défauts de la route repérés par IA',
    summary: 'Une IA qui repère les fissures et les nids-de-poule dans une vidéo de route et les place sur une carte.',
    context: 'Prototype universitaire',
    need: 'L’inspection des routes à l’œil est lente, coûteuse et dépend de l’observateur. Ici, une vidéo filmée depuis une voiture suffit pour savoir où sont les défauts et lesquels réparer en premier.',
    built: [
      'Un modèle YOLOv8 entraîné sur le jeu de données international RDD2022 pour reconnaître quatre types de dégradations.',
      'La position GPS de chaque défaut, calculée à partir de l’instant de la vidéo.',
      'La fusion des détections en double et un niveau de priorité pour chaque défaut.',
      'Une carte interactive où l’inspecteur vérifie, corrige et valide les signalements.',
      'Des rapports d’inspection en PDF et en CSV.',
    ],
    highlight: 'L’application n’ajoute aucune détection artificielle : ce qui s’affiche vient du modèle, avec son niveau de confiance.',
    demo: 'road',
    metrics: [
      { value: '75,5 %', label: 'de précision moyenne (AP@50) sur les nids-de-poule' },
      { value: '61,7 %', label: 'de score global (mAP@50) sur 3 934 images de validation' },
      { value: '18 796', label: 'images utilisées pour l’apprentissage' },
    ],
    stack: ['YOLOv8', 'Python', 'OpenCV', 'FastAPI', 'React', 'TypeScript', 'Leaflet', 'MongoDB'],
    shots: [
      { file: 'smartroad-carte', alt: 'Carte interactive de SmartRoad AI avec les défauts localisés, sur des données de démonstration', width: 1440, height: 900 },
      { file: 'smartroad-tableau', alt: 'Tableau de bord de SmartRoad AI : inspections, gravité et carte des dégradations', width: 1440, height: 1010 },
    ],
  },
  {
    slug: 'solidaid',
    domains: ['Mobile'],
    title: 'Solid’Aid',
    tagline: 'L’entraide de proximité, sur mobile',
    summary: 'Une application qui relie citoyens, associations et commerces pour aider les personnes en difficulté.',
    context: 'Stage de développement chez l’association Solid’Uni, été 2026',
    need: 'Quand on croise une personne en détresse, on sait rarement qui prévenir. Solid’Aid transmet le signalement à une association proche et permet aux commerces de donner leurs invendus.',
    built: [
      'Des signalements géolocalisés, avec les besoins observés et le niveau d’urgence.',
      'L’orientation automatique vers l’association de la zone concernée.',
      'La déclaration des invendus alimentaires et leur attribution à une association.',
      'Un espace par rôle : citoyen, association, commerce, administrateur.',
      'La validation manuelle des associations et des commerces avant leur accès au service.',
    ],
    highlight: 'Les signalements ne sont jamais publics : chaque rôle ne voit que les données qui le concernent.',
    stack: ['React Native', 'Expo', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    repo: `${GITHUB_URL}/stage-`,
    live: 'https://solidaid.fr',
    store: 'https://play.google.com/store/apps/details?id=fr.solidaid.app',
    demo: 'steps',
    steps: [
      {
        file: 'solidaid-signaler',
        width: 700,
        height: 1244,
        title: 'Signaler',
        text: 'Un citoyen ouvre l’application et lance un signalement rapide.',
        alt: 'Accueil de l’application Solid’Aid avec le bouton « Signalement rapide »',
      },
      {
        file: 'solidaid-decrire',
        width: 772,
        height: 990,
        title: 'Décrire',
        text: 'Il précise les besoins observés et le niveau d’urgence.',
        alt: 'Formulaire de signalement : description, photo, besoins et urgence',
      },
      {
        file: 'solidaid-suivre',
        width: 457,
        height: 593,
        title: 'Suivre',
        text: 'L’association intervient, puis met à jour le statut.',
        alt: 'Suivi d’un signalement par une association, avec le statut « Résolu »',
      },
    ],
    metrics: [
      { value: 'Google Play', label: 'application publiée et installable' },
      { value: '4 espaces', label: 'citoyen, association, commerce, administrateur' },
      { value: '6 semaines', label: 'de stage, de juillet à août 2026' },
    ],
    cover: { file: 'solidaid-accueil', alt: 'Page d’accueil de Solid’Aid, l’application de solidarité locale', width: 1600, height: 1000 },
  },
  {
    slug: 'mydocare',
    domains: ['Mobile'],
    title: 'MyDocare',
    tagline: 'Les médicaments livrés à domicile',
    summary: 'Une application de livraison de médicaments qui relie patients, pharmaciens et livreurs.',
    context: 'Application développée chez Dynesis Tech et publiée sur Google Play',
    need: 'Recevoir ses médicaments chez soi sans affaiblir le contrôle du pharmacien : l’ordonnance est vérifiée, le colis est scellé et la remise est prouvée.',
    built: [
      'Quatre espaces dans une même application : patient, pharmacien, livreur, administrateur.',
      'Un parcours de commande où le pharmacien examine, prépare, puis autorise la livraison.',
      'Le suivi du livreur sur une carte et la remise confirmée par QR code.',
      'Un dossier santé réutilisable, à confirmer tous les quatre mois.',
      'Une messagerie liée à chaque commande et des notifications en temps réel.',
    ],
    highlight: 'Le livreur n’a jamais accès au code du colis : seuls le patient et le pharmacien peuvent le consulter.',
    demo: 'steps',
    store: 'https://play.google.com/store/apps/details?id=com.mydocare.app',
    metrics: [
      { value: 'Google Play', label: 'application publiée et installable' },
      { value: '4 espaces', label: 'patient, pharmacien, livreur, administrateur' },
      { value: 'QR code', label: 'pour prouver la remise du colis' },
    ],
    steps: [
      {
        file: 'mydocare-espace',
        width: 800,
        height: 1422,
        title: 'Demander',
        text: 'Le patient ouvre son espace et demande ses médicaments.',
        alt: 'Espace patient de MyDocare : nouvelle demande, dossier santé, ordonnances et commandes',
      },
      {
        file: 'mydocare-ordonnance',
        width: 800,
        height: 1422,
        title: 'Envoyer l’ordonnance',
        text: 'Il choisit une ordonnance enregistrée ou en ajoute une.',
        alt: 'Choix de l’ordonnance dans MyDocare, première étape sur quatre',
      },
      {
        file: 'mydocare-etapes',
        width: 800,
        height: 1422,
        title: 'Suivre la livraison',
        text: 'Il suit chaque étape, de la pharmacie à son domicile.',
        alt: 'Suivi de commande dans MyDocare avec la carte et les étapes de livraison',
      },
    ],
    stack: ['React Native', 'Expo', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    phones: [
      phone('mydocare-suivi', 'Suivi en direct du livreur sur une carte dans MyDocare'),
      phone('mydocare-accueil', 'Accueil du patient dans MyDocare : commande, ordonnances et dossier santé'),
      phone('mydocare-pharmacien', 'Tableau de bord du pharmacien dans MyDocare'),
      phone('mydocare-livreur', 'Espace livreur de MyDocare avec les courses disponibles'),
      phone('mydocare-dossier', 'Dossier santé du patient dans MyDocare'),
    ],
  },
  {
    slug: 'gamecam',
    domains: ['Web', 'IA'],
    title: 'GameCam',
    tagline: 'Votre téléphone devient une arène',
    summary: 'Un laser game en réalité augmentée, joué dans le navigateur avec un simple téléphone.',
    context: 'Conception et développement complets',
    need: 'Jouer à un laser game sans acheter de matériel. On vise de vrais adversaires à travers la caméra du téléphone ; les armes, les dégâts et les points de vie sont virtuels.',
    built: [
      'Deux modes de jeu : à deux dans le même lieu, ou de 2 à 4 joueurs à distance, en vidéo WebRTC.',
      'La détection de la silhouette et de la zone touchée avec MediaPipe, exécutée sur l’appareil.',
      'Des armes 3D modélisées par le code avec Three.js, et des sons synthétisés sans fichier audio.',
      'Un serveur temps réel avec Socket.IO, qui contrôle la cadence de tir et les munitions.',
      'Des tests automatisés pour les règles de combat et l’API.',
    ],
    highlight: 'Aucune image ne passe par le serveur : dans le mode sur place, la vidéo ne quitte pas le téléphone.',
    stack: ['React', 'TypeScript', 'Three.js', 'MediaPipe', 'WebRTC', 'Node.js', 'Socket.IO', 'MongoDB'],
    repo: `${GITHUB_URL}/CamGun`,
    cover: { file: 'gamecam-partie', alt: 'Partie de GameCam à distance : le viseur suit l’adversaire dans sa vidéo', width: 1600, height: 937 },
    phones: [
      phone('gamecam-lobby', 'Salon de GameCam : le viseur reconnaît la tête de l’adversaire'),
      phone('gamecam-tir', 'Tir en pleine tête dans GameCam sur téléphone'),
      phone('gamecam-victoire', 'Écran de victoire de GameCam avec la précision et les points gagnés'),
    ],
    shots: [
      { file: 'gamecam-arsenal', alt: 'Arsenal de GameCam : une arme en 3D et ses statistiques', width: 1600, height: 937 },
      { file: 'gamecam-accueil', alt: 'Page d’accueil de GameCam', width: 1600, height: 937 },
    ],
  },
  {
    slug: 'socialpulse',
    domains: ['IA', 'Web'],
    title: 'SocialPulse',
    tagline: 'Le succès d’un post estimé avant publication',
    summary: 'Un outil qui apprend de vos anciennes publications pour estimer le succès de la prochaine.',
    context: 'Application web avec modèle prédictif',
    need: 'Savoir avant de publier si un post a du potentiel, et quoi changer pour l’améliorer, à partir de son propre historique.',
    built: [
      'L’import d’un fichier CSV ou Excel, avec nettoyage et rapport sur la qualité des données.',
      'Un modèle entraîné sur l’historique de l’utilisateur, qui compare trois algorithmes par validation croisée.',
      'Des recommandations avant publication : longueur du texte, heure, format.',
      'Un tableau de bord et un rapport à télécharger.',
      'Une API testée avec pytest et déployable avec Docker.',
    ],
    highlight: 'Si le modèle ne fait pas mieux qu’une simple moyenne, il est marqué non fiable et l’application ne s’en sert pas.',
    stack: ['React', 'FastAPI', 'Python', 'scikit-learn', 'pandas', 'MongoDB', 'Docker'],
    repo: `${GITHUB_URL}/SocialPulse`,
    cover: { file: 'socialpulse-accueil', alt: 'Page d’accueil de SocialPulse avec l’analyse d’un brouillon de publication', width: 1600, height: 1000 },
  },
  {
    slug: 'khalesni-pay',
    domains: ['Web', 'DevOps'],
    title: 'Khalesni PAY',
    tagline: 'Envoyer de l’argent comme un message',
    summary: 'Une application de paiement en ligne en dinars tunisiens, déployée sur Kubernetes.',
    context: 'Projet final du module DevOps à TEK-UP. Application Django réalisée en équipe',
    need: 'Envoyer de l’argent aussi simplement qu’un message, avec une application qui se met à jour sans coupure. C’est une démonstration : l’argent et les cartes sont fictifs.',
    built: [
      'Une application Django pour envoyer de l’argent, demander un paiement et créer des cartes virtuelles, avec un code PIN à chaque virement.',
      'Une image Docker en plusieurs étapes, exécutée sans droits administrateur.',
      'Deux copies de l’application, des sondes de santé et une mise à jour progressive.',
      'Une charte Helm avec des réglages séparés pour le développement et la production.',
      'L’infrastructure décrite avec Terraform, en local et sur AWS.',
    ],
    highlight: 'Pendant une mise à jour, une copie de l’application reste toujours disponible.',
    stack: ['Django', 'Kubernetes', 'Helm', 'Terraform', 'Docker', 'AWS', 'PostgreSQL'],
    repo: `${GITHUB_URL}/projet-dev-wallet`,
    cover: { file: 'khalesni-accueil', alt: 'Page d’accueil de Khalesni PAY avec deux cartes de démonstration', width: 1600, height: 1000 },
    shots: [
      { file: 'khalesni-cartes', alt: 'Les quatre cartes virtuelles de Khalesni PAY, inspirées de la Tunisie', width: 1600, height: 663 },
    ],
    layers: [['Navigateur'], ['Ingress NGINX'], ['Service Django'], ['Pod Django', 'Pod Django'], ['PostgreSQL 16']],
  },
  {
    slug: 'trafic-urbain',
    domains: ['Web', 'DevOps'],
    title: 'Trafic urbain',
    tagline: 'Le trafic d’une ville en un tableau de bord',
    summary: 'Une plateforme en microservices pour suivre les véhicules, le trafic et les incidents d’une ville.',
    context: 'Projet d’équipe à trois. Ma partie : authentification et passerelle GraphQL',
    need: 'Réunir dans un seul tableau de bord des données gérées par des services indépendants : véhicules, zones de trafic, incidents et alertes.',
    built: [
      'Le service d’authentification : JWT, mots de passe hachés, rôles administrateur et opérateur.',
      'La passerelle GraphQL qui réunit les cinq services derrière une seule adresse.',
      'La documentation de l’API et de l’architecture, et le lancement avec Docker Compose.',
    ],
    highlight: 'Cinq services indépendants, une seule porte d’entrée pour l’interface.',
    stack: ['TypeScript', 'Node.js', 'GraphQL', 'Apollo', 'Prisma', 'React', 'Docker'],
    repo: `${GITHUB_URL}/Smart-Urban-Traffic-Management-Platform`,
    cover: { file: 'trafic-accueil', alt: 'Tableau de bord Smart Traffic : incidents, alertes, véhicules et carte du réseau, avec des données d’exemple', width: 1600, height: 1000 },
    shots: [
      { file: 'trafic-vehicules', alt: 'Suivi de la flotte de véhicules dans Smart Traffic, avec des données d’exemple', width: 1600, height: 1000 },
      { file: 'trafic-incidents', alt: 'Déclaration et suivi des incidents dans Smart Traffic, avec des données d’exemple', width: 1600, height: 1000 },
    ],
    layers: [['Tableau de bord React'], ['Passerelle GraphQL'], ['Auth', 'Véhicules', 'Trafic', 'Incidents', 'Alertes']],
  },
]

export const getProject = (slug: string | undefined) => projects.find((project) => project.slug === slug)
