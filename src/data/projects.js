import captureBibliotheque from '../assets/capture-bibliotheque.webp'
import captureBurger from '../assets/capture-burger.webp'
import captureDeclaration from '../assets/capture-declaration.webp'
import captureOffensive from '../assets/capture-offensive.webp'
import capturePortfolio from '../assets/capture-portfolio.webp'
import captureShot from '../assets/capture-shot.webp'
import coverPortfolio from '../assets/cover-portfolio.jpg'
import coverShot from '../assets/cover-shot.jpg'
import {
  BibleIllustration,
  BooksIllustration,
  BurgerIllustration,
  EnvelopeIllustration,
} from '../components/Illustrations.jsx'

const PAGES = 'samuelakombo0-bit.github.io'

// Chaque projet a une couverture : un composant dessiné (Illustration) ou une image (cover).
export const projects = [
  {
    id: 'offensive',
    name: 'Offensive de jeûne et prière',
    type: 'ÉVÉNEMENT',
    description:
      'Le site d’une grande rencontre d’église : compte à rebours, recherche d’assemblées, témoignages et suivi des 21 jours.',
    url: `https://${PAGES}/Offensive/`,
    address: `${PAGES}/Offensive`,
    capture: captureOffensive,
    Illustration: BibleIllustration,
  },
  {
    id: 'declaration',
    name: 'Déclaration',
    type: 'APPLICATION REACT',
    description:
      'Une application pour créer une invitation amoureuse personnalisée, l’envoyer sur WhatsApp et organiser un premier rendez-vous.',
    url: `https://${PAGES}/Declaration/`,
    address: `${PAGES}/Declaration`,
    capture: captureDeclaration,
    Illustration: EnvelopeIllustration,
  },
  {
    id: 'bibliotheque',
    name: 'Gestion de bibliothèque',
    type: 'APPLICATION DE GESTION',
    description:
      'Un tableau de bord pour suivre livres, auteurs, adhérents et emprunts, relié à une API Node.js et une base PostgreSQL.',
    url: `https://${PAGES}/Gestion-de-biblioth-que/`,
    address: `${PAGES}/Gestion-de-biblioth-que`,
    capture: captureBibliotheque,
    Illustration: BooksIllustration,
  },
  {
    id: 'burger',
    name: 'Burger King',
    type: 'RESTAURATION',
    description: 'Une page de restauration avec menu et galerie pour présenter l’offre et ses visuels.',
    url: `https://${PAGES}/Burger-King/`,
    address: `${PAGES}/Burger-King`,
    capture: captureBurger,
    Illustration: BurgerIllustration,
  },
  {
    id: 'shot',
    name: 'Shot Studio',
    type: 'SITE VITRINE',
    description: 'Un site vitrine pour un studio photo, pensé autour de l’image et de la découverte.',
    url: `https://${PAGES}/ShotStudiot/`,
    address: `${PAGES}/ShotStudiot`,
    capture: captureShot,
    cover: coverShot,
  },
  {
    id: 'portfolio',
    name: 'Portfolio perso',
    type: 'IDENTITÉ WEB',
    description: 'Mon espace personnel pour raconter mon parcours et présenter mon travail.',
    url: 'https://github.com/samuelakombo0-bit/Portofolio',
    address: `${PAGES}/Portofolio`,
    capture: capturePortfolio,
    cover: coverPortfolio,
    isCode: true,
  },
]
