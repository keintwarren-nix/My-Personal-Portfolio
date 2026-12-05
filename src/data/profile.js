import { assets } from '../lib/assets';

export const profile = {
  name: 'Keint Warren J. Poliquit',
  shortName: 'Keint Warren',
  monogram: 'KW',
  title: 'Information Technology Student',
  location: 'Tisa, Cebu City, Philippines',
  email: 'kwpoliquit@gmail.com',
  // Phone is displayed ONLY in the Contact section as a tap-to-call link.
  phone: '0992 570 6579',
  phoneHref: 'tel:+639925706579',
  bio: 'Information Technology student looking for an opportunity to start my career, learn new skills, and gain experience while helping the company grow. Willing to learn, hardworking, and eager to improve.',
  roles: [
    'IT Student',
    'Full-Stack Developer',
    'Cloud & Security Enthusiast',
    'UI/UX Designer',
  ],
  avatar: assets.profile.heroCutout,
  avatarFallback: assets.profile.main,
  avatarAlt: 'Portrait of Keint Warren J. Poliquit',
  secondaryAvatar: assets.profile.alt,
  gallery: assets.profile.gallery,
  githubUsername: 'keintwarren-nix',
  links: {
    github: {
      label: 'GitHub',
      url: 'https://github.com/keintwarren-nix',
      todo: null,
    },
    facebook: {
      label: 'Facebook',
      url: 'https://www.facebook.com/KeintNautilius/',
    },
    instagram: {
      label: 'Instagram',
      url: 'https://www.instagram.com/keintwarden/',
    },
    resume: {
      label: 'Resume PDF',
      url: '/Poliquit_Resume.pdf',
      filename: 'Poliquit_Resume.pdf',
    },
  },
  aboutFacts: [
    {
      label: 'Location',
      value: 'Tisa, Cebu City, Philippines',
    },
    {
      label: 'Degree',
      value: 'B.S. Information Technology (2023 – Present)',
    },
    {
      label: 'Focus Areas',
      value: 'Full-Stack Web, Cloud Foundations & Cybersecurity',
    },
    {
      label: 'Seeking',
      value: 'Web Development Intern Opportunity (Mata Technologies Challenge)',
    },
  ],
};
