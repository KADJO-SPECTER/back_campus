const express = require('express');
const path = require('path');
const os = require('os');

const app = express();
const PORT = 3000;

/**
 * 🔹 Fonction pour obtenir l'adresse IP locale
 */
function getLocalIpAddress() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // Ignorer les adresses internes et IPv6
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

const LOCAL_IP = getLocalIpAddress();
const BASE_URL = `http://${LOCAL_IP}:${PORT}`;

/**
 * 🔹 Middleware pour parser le JSON
 */
app.use(express.json());

/**
 * 🔹 Servir les images statiques depuis le dossier /public/images
 */
app.use('/images', express.static(path.join(__dirname, 'public', 'images')));

/**
 * 🔹 Données factices d'actualités avec images locales
 */
const newsData = [
  {
    id: 1,
    title: "Annonce de la rentrée 2025",
    summary: "La rentrée universitaire aura lieu le 15 octobre.",
    image: `${BASE_URL}/images/annonce.jpg`,
    created_at: "2025-09-30T12:00:00Z",
    content: "Nous avons le plaisir de vous annoncer que la rentrée universitaire 2025 se déroulera le 15 octobre prochain. Les inscriptions sont ouvertes dès maintenant sur le portail étudiant. N'oubliez pas de préparer vos documents administratifs."
  },
  {
    id: 2,
    title: "Nouveau laboratoire de recherche inauguré",
    summary: "Un laboratoire dédié à l'intelligence artificielle ouvre ses portes.",
    image: `${BASE_URL}/images/labo.jpg`,
    created_at: "2025-09-28T09:30:00Z",
    content: "L'université inaugure son nouveau laboratoire de recherche en intelligence artificielle. Équipé des dernières technologies, ce centre permettra aux étudiants et chercheurs de mener des projets innovants dans le domaine du machine learning et de la robotique."
  },
  {
    id: 3,
    title: "Journée portes ouvertes",
    summary: "Venez découvrir notre campus le 5 octobre.",
    image: `${BASE_URL}/images/day.jpg`,
    created_at: "2025-09-25T14:15:00Z",
    content: "Rejoignez-nous pour notre journée portes ouvertes le 5 octobre de 9h à 17h. Au programme : visites guidées du campus, rencontres avec les professeurs, démonstrations en laboratoire et présentation des différentes filières disponibles."
  },
  {
    id: 4,
    title: "Partenariat avec des entreprises tech",
    summary: "Nouvelles opportunités de stages pour les étudiants.",
    image: `${BASE_URL}/images/partner.jpg`,
    created_at: "2025-09-20T11:00:00Z",
    content: "L'université signe des conventions avec plusieurs entreprises technologiques de premier plan. Ces partenariats offriront de nombreuses opportunités de stages et d'alternance pour nos étudiants, facilitant ainsi leur insertion professionnelle."
  },
  {
    id: 5,
    title: "Semaine culturelle internationale",
    summary: "Une semaine dédiée aux échanges interculturels.",
    image: `${BASE_URL}/images/culture.jpg`,
    created_at: "2025-09-18T16:45:00Z",
    content: "Du 10 au 17 octobre, participez à notre semaine culturelle internationale. Découvrez les traditions, cuisines et arts de différents pays à travers des ateliers, conférences et spectacles animés par nos étudiants internationaux."
  }
];

/**
 * 🔹 Route GET /news
 */
app.get('/news', (req, res) => {
  res.json(newsData);
});

/**
 * 🔹 Route GET /news/:id pour obtenir une actualité spécifique
 */
app.get('/news/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const news = newsData.find(n => n.id === id);
  if (news) {
    res.json(news);
  } else {
    res.status(404).json({ error: 'Actualité non trouvée' });
  }
});

/**
 * 🔹 Route racine
 */
app.get('/', (req, res) => {
  res.json({
    message: "Bienvenue sur l'API d'actualités",
    endpoints: {
      news: '/news',
      newsById: '/news/:id',
      images: '/images/:filename'
    }
  });
});

/**
 * 🔹 Démarrage du serveur
 */
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🚀 Serveur démarré !`);
  console.log(`📍 Adresse locale : http://localhost:${PORT}`);
  console.log(`🌐 Adresse réseau : ${BASE_URL}`);
  console.log(`\n📰 Endpoints disponibles :`);
  console.log(` - ${BASE_URL}/news`);
  console.log(` - ${BASE_URL}/news/:id`);
  console.log(` - ${BASE_URL}/images/:filename`);
  console.log(`\n💡 Utilisez l'adresse réseau (${LOCAL_IP}) dans votre app React Native\n`);
});
