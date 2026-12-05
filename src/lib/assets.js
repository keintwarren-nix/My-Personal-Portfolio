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
import pawpaw1 from '../assets/projects/PawPaw.png';
import disneyClash1 from '../assets/projects/DisneyClash.png';
import saitamaCarnageClash from '../../Assets/Bento Grid/Saitama vs. Carnage Kabuto Clash.png';

import awsLogo from '../../Assets/company logos/aws logo.png';
import canvaLogo from '../../Assets/company logos/canva logo.png';
import githubLogo from '../../Assets/company logos/github logo.png';
import ibmLogo from '../../Assets/company logos/ibm logo.png';
import kaggleLogo from '../../Assets/company logos/kaggle logo.png';
import sololearnLogo from '../../Assets/company logos/sololearn logo.jpg';
import activeDirectoryLogo from '../../Assets/company logos/active directory.png';
import bootstrapLogo from '../../Assets/company logos/bootstrap.png';
import cLogo from '../../Assets/company logos/c.png';
import cloudflareLogo from '../../Assets/company logos/cloudflare.png';
import cssLogo from '../../Assets/company logos/CSS3_logo_and_wordmark.png';
import djangoLogo from '../../Assets/company logos/django.png';
import fastApiLogo from '../../Assets/company logos/fastapi.png';
import firebaseLogo from '../../Assets/company logos/firebase.png';
import figmaLogo from '../../Assets/company logos/figma.png';
import htmlLogo from '../../Assets/company logos/HTML5_logo_and_wordmark.png';
import intellijLogo from '../../Assets/company logos/intelliji.png';
import javaLogo from '../../Assets/company logos/java.png';
import javascriptLogo from '../../Assets/company logos/javascript.png';
import jsxLogo from '../../Assets/company logos/jsx.png';
import jwtLogo from '../../Assets/company logos/jtw.png';
import kaliLogo from '../../Assets/company logos/kali.png';
import kotlinLogo from '../../Assets/company logos/kotlin.jpg';
import metasploitLogo from '../../Assets/company logos/metasploit.png';
import mysqlLogo from '../../Assets/company logos/mysql.png';
import neonLogo from '../../Assets/company logos/neon.png';
import nodeLogo from '../../Assets/company logos/node.jpg';
import postgresqlLogo from '../../Assets/company logos/postgrelsql.png';
import postmanLogo from '../../Assets/company logos/postman.png';
import pythonLogo from '../../Assets/company logos/python.png';
import reactLogo from '../../Assets/company logos/react.png';
import renderLogo from '../../Assets/company logos/render.png';
import restApiLogo from '../../Assets/company logos/restapi.jpg';
import serviceNowLogo from '../../Assets/company logos/servicenow.png';
import springBootLogo from '../../Assets/company logos/springboot.png';
import springSecurityLogo from '../../Assets/company logos/springsecurity.png';
import sqlLogo from '../../Assets/company logos/sql.png';
import supabaseLogo from '../../Assets/company logos/supabase.png';
import tsxLogo from '../../Assets/company logos/tsx.png';
import vercelLogo from '../../Assets/company logos/vercel.jpg';
import viteLogo from '../../Assets/company logos/vite.png';
import vscodeLogo from '../../Assets/company logos/vscode.png';
import windowsLogo from '../../Assets/company logos/Windows.png';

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
    pawpaw: [
      {
        src: pawpaw1,
        alt: 'PawPaw 2D pixel-art RPG project artwork',
        caption: 'PawPaw RPG Preview',
      },
    ],
    disneyclash: [
      {
        src: disneyClash1,
        alt: 'DisneyClash 2D fighting game project artwork',
        caption: 'DisneyClash Fighting Game Preview',
      },
    ],
  },
  portfolio: {
    clash: saitamaCarnageClash,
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
  skillLogos: {
    C: cLogo,
    Java: javaLogo,
    Python: pythonLogo,
    JavaScript: javascriptLogo,
    Kotlin: kotlinLogo,
    SQL: sqlLogo,
    HTML: htmlLogo,
    CSS: cssLogo,
    JSX: jsxLogo,
    TSX: tsxLogo,
    'React.js': reactLogo,
    'Node.js': nodeLogo,
    Vite: viteLogo,
    Bootstrap: bootstrapLogo,
    'Java Spring Boot': springBootLogo,
    'Spring Security': springSecurityLogo,
    JWT: jwtLogo,
    Django: djangoLogo,
    FastAPI: fastApiLogo,
    'RESTful APIs': restApiLogo,
    PostgreSQL: postgresqlLogo,
    MySQL: mysqlLogo,
    Supabase: supabaseLogo,
    'Neon Database': neonLogo,
    Firebase: firebaseLogo,
    AWS: awsLogo,
    'AWS Lightsail': awsLogo,
    'Amazon EC2': awsLogo,
    'Cloudflare Workers': cloudflareLogo,
    Render: renderLogo,
    Vercel: vercelLogo,
    'Active Directory': activeDirectoryLogo,
    'Windows Server': windowsLogo,
    'Linux (Kali)': kaliLogo,
    Metasploit: metasploitLogo,
    'Git/GitHub': githubLogo,
    'VS Code': vscodeLogo,
    'IntelliJ IDEA': intellijLogo,
    Postman: postmanLogo,
    Figma: figmaLogo,
    Canva: canvaLogo,
    ServiceNow: serviceNowLogo,
    Kaggle: kaggleLogo,
  },
};
