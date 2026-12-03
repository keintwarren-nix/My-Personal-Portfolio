// Central list of images. Swap files here without touching any components.

import homeHeroSatin from '../assets/me/home-hero-satin.png';
import aboutBg from '../assets/about/about-bg.png';
import profileImg from '../assets/me/profile.jpg';
import profileAltImg from '../assets/me/profile-alt.jpg';
import gallery1 from '../assets/me/gallery-1.jpg';
import gallery2 from '../assets/me/gallery-2.jpg';
import gallery3 from '../assets/me/gallery-3.jpg';
import gallery4 from '../assets/me/gallery-4.jpg';
import gallery5 from '../assets/me/gallery-5.jpg';
import gallery6 from '../assets/me/gallery-6.jpg';
import gallery7 from '../assets/me/gallery-7.jpg';

import cipherquest1 from '../assets/projects/cipherquest-1.png';
import cipherquest2 from '../assets/projects/cipherquest-2.png';
import cipherquest3 from '../assets/projects/cipherquest-3.png';
import cipherquest4 from '../assets/projects/cipherquest-4.png';
import smarttrav1 from '../assets/projects/smarttrav-1.png';
import aquahaven1 from '../assets/projects/aquahaven-1.jpg';
import photoflex1 from '../assets/projects/photoflex-1.png';

import awsLogo from '../assets/logos/aws.png';
import canvaLogo from '../assets/logos/canva.png';
import githubLogo from '../assets/logos/github.png';
import ibmLogo from '../assets/logos/ibm.png';
import kaggleLogo from '../assets/logos/kaggle.png';
import sololearnLogo from '../assets/logos/sololearn.jpg';

export const assets = {
  about: {
    background: aboutBg,
  },
  profile: {
    heroCutout: homeHeroSatin,
    main: profileImg,
    alt: profileAltImg,
    gallery: [
      {
        id: 'photo-2',
        src: gallery2,
        alt: 'Keint Warren J. Poliquit wearing a CIT-U lanyard',
        label: 'Campus Portrait',
      },
      {
        id: 'photo-1',
        src: gallery1,
        alt: 'Keint Warren J. Poliquit smiling in a red polo shirt',
        label: 'Smiling Portrait',
      },
      {
        id: 'photo-3',
        src: gallery3,
        alt: 'Keint Warren J. Poliquit giving a thumbs up in a CIT-U orange jersey at a campus event',
        label: 'Campus Event',
      },
      {
        id: 'photo-4',
        src: gallery4,
        alt: 'Keint Warren J. Poliquit outdoors with mountain hills behind him',
        label: 'Outdoors',
      },
      {
        id: 'photo-5',
        src: gallery5,
        alt: 'Keint Warren J. Poliquit in a navy CIT-U polo',
        label: 'CIT-U Polo',
      },
      {
        id: 'photo-6',
        src: gallery6,
        alt: 'Keint Warren J. Poliquit in a white polo at a school assembly',
        label: 'School Assembly',
      },
      {
        id: 'photo-7',
        src: gallery7,
        alt: 'Keint Warren J. Poliquit wearing a cowboy hat and blue bandana at a campus gathering',
        label: 'Campus Gathering',
      },
    ],
  },
  projects: {
    cipherquest: [
      {
        src: cipherquest1,
        alt: 'CipherQuest Lobby showing Caesar Shift, Vigenère Matrix, and Playfair Matrix challenges',
        caption: 'Quest Lobby & Progress Tracker',
      },
      {
        src: cipherquest2,
        alt: 'CipherQuest Caesar Pac-Man mini-game with active shift decryption arithmetic panel',
        caption: 'Caesar Pac-Man Mini-Game',
      },
      {
        src: cipherquest3,
        alt: 'CipherQuest Vigenère Fishing mini-game with Tabula Recta decryption panel',
        caption: 'Vigenère Fishing Mini-Game',
      },
      {
        src: cipherquest4,
        alt: 'CipherQuest Playfair Sprint Relay with 5x5 matrix digraph rules',
        caption: 'Playfair Sprint Mini-Game',
      },
    ],
    smarttrav: [
      {
        src: smarttrav1,
        alt: 'Smart Trav Plan beach escape banner for Mactan, Lapu-Lapu City travel planning',
        caption: 'SmartTrav Beach Escape Preview',
      },
    ],
    aquahaven: [
      {
        src: aquahaven1,
        alt: 'AquaHaven freshwater aquascape with neon tetras and aquatic plants',
        caption: 'AquaHaven Aquatic Storefront Preview',
      },
    ],
    photoflex: [
      {
        src: photoflex1,
        alt: 'PhotoFlex red scrapbook moodboard cover showing Discover, Explore, Share',
        caption: 'PhotoFlex Moodboard Preview',
      },
    ],
  },
  logos: {
    aws: awsLogo,
    canva: canvaLogo,
    github: githubLogo,
    ibm: ibmLogo,
    kaggle: kaggleLogo,
    sololearn: sololearnLogo,
    // TODO: Add CIT-U and Mata logos if needed later
    cit: null,
    mata: null,
  },
};
