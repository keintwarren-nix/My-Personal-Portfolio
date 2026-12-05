import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Facebook,
  Github,
  GraduationCap,
  Award,
  Instagram,
  Mail,
  Moon,
  Music2,
  Pause,
  Phone,
  Play,
  SkipBack,
  SkipForward,
  Shuffle,
  Sun,
  X,
} from 'lucide-react';
import cultureCodeMakeMeMove from '../../Assets/Music/Culture Code - Make Me Move (feat. Karra) Dance Pop NCS - Copyright Free Music.mp3';
import janjiHeroesTonight from '../../Assets/Music/Janji - Heroes Tonight (feat. Johnning) Progressive House NCS - Copyright Free Music.mp3';
import theFatRatFlyAway from '../../Assets/Music/TheFatRat - Fly Away feat. Anjulie.mp3';
import theFatRatMonody from '../../Assets/Music/TheFatRat - Monody (feat. Laura Brehm).mp3';
import theFatRatOblivion from '../../Assets/Music/TheFatRat - Oblivion (feat. Lola Blanc).mp3';
import unknownBrainWhyDoI from '../../Assets/Music/Unknown Brain - Why Do I (feat. Bri Tolani) Trap NCS - Copyright Free Music.mp3';
import editorialComputer from '../../Assets/editorial/editorial image.jpg';
import editorialObjects from '../../Assets/editorial/editorial image 2.jpg';
import editorialSky from '../../Assets/editorial/editorial image 3.jpg';
import editorialKiss from '../../Assets/editorial/kiss.png';
import editorialVeil from '../../Assets/editorial/veil.jpg';
import contactIllustration from '../../Assets/illustrative/frieren blackhole.gif';
import contactFrieren from '../../Assets/illustrative/frieren.png';
import bentoMascot from '../../Assets/Mascots/Bento Grid Mascot.png';
import illustrativeMascot from '../../Assets/Mascots/Illustrative Mascot.png';
import neoBrutalistMascot from '../../Assets/Mascots/Neo Brutalist Mascot.png';
import editorialMascot from '../../Assets/Mascots/Editorial Mascot.png';
import { usePortfolio } from '../core/PortfolioContext';
import { assets } from '../lib/assets';
import { fetchGithubRepos } from '../lib/github';
import './ZoomExperience.css';

const EDITORIAL_PHOTOS = [
  { src: editorialComputer, alt: 'Vintage computer and keyboard with tulips', caption: 'Tools for making' },
  { src: editorialObjects, alt: 'Green accessories and sneakers in a warm display', caption: 'Objects & ideas' },
  { src: editorialSky, alt: 'Clouds glowing in the evening sky', caption: 'A wider view' },
];

const AUDIO_TRACKS = [
  { title: 'Why Do I', artist: 'Unknown Brain · Bri Tolani', src: unknownBrainWhyDoI },
  { title: 'Oblivion', artist: 'TheFatRat · Lola Blanc', src: theFatRatOblivion },
  { title: 'Monody', artist: 'TheFatRat · Laura Brehm', src: theFatRatMonody },
  { title: 'Fly Away', artist: 'TheFatRat · Anjulie', src: theFatRatFlyAway },
  { title: 'Heroes Tonight', artist: 'Janji · Johnning', src: janjiHeroesTonight },
  { title: 'Make Me Move', artist: 'Culture Code · Karra', src: cultureCodeMakeMeMove },
];

const shuffleTracks = (tracks) => {
  const shuffled = [...tracks];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
};

const SKILL_LOGOS = assets.skillLogos;
const SKILLS_WITHOUT_PROJECT_MARKER = new Set([
  'JavaScript',
  'HTML',
  'Python',
  'React.js',
  'CSS',
  'Render',
  'Java Spring Boot',
  'Vite',
  'PostgreSQL',
  'Supabase',
]);

const PANELS = [
  { id: 'about', label: 'About me' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

const SECTION_MASCOTS = {
  about: {
    image: neoBrutalistMascot,
    label: 'About me',
    dialogues: [
      'Curious by nature. Building by doing.',
      'I’m Keint, an IT student from Cebu.',
      'I enjoy turning ideas into useful web experiences.',
      'Cloud, code, and security keep me curious.',
      'I like solving problems one step at a time.',
      'Always learning and ready to contribute.',
      'My next chapter starts with a good challenge.',
      'Thanks for stopping by—let’s explore my story.',
    ],
  },
  skills: {
    image: editorialMascot,
    label: 'Skills',
    dialogues: [
      'My toolkit grows with every project.',
      'React and JavaScript help me build for the web.',
      'I work with databases, APIs, and cloud tools.',
      'I like clean code and clear documentation.',
      'Security helps me build more carefully.',
      'Figma helps me shape ideas before I code.',
      'From Linux to deployment, I enjoy exploring systems.',
      'The best tool is the one that solves the problem.',
    ],
  },
  projects: {
    image: bentoMascot,
    label: 'Portfolio',
    dialogues: [
      'A bento of projects, ready to explore.',
      'CipherQuest makes encryption feel like a game.',
      'SmartTrav helps plan a trip around Mactan.',
      'AquaHaven brings an aquarium shop online.',
      'PhotoFlex is a home for visual moodboards.',
      'PawPaw is a cat-filled pixel RPG with puzzles and enemies.',
      'DisneyClash pairs princess picks with maps in a Java fighter.',
      'Open a project to see what went into it.',
      'My GitHub holds more experiments and code.',
      'Small details make a project feel complete.',
    ],
  },
  contact: {
    image: illustrativeMascot,
    label: 'Contact',
    dialogues: [
      'Have an idea? Let’s make it happen.',
      'Tell me about the project you’re dreaming up.',
      'I’m based in Tisa, Cebu City.',
      'Send a note and I’ll get back to you.',
      'For quick updates, find me on GitHub.',
      'A friendly hello is always welcome.',
      'Let’s turn a good question into a conversation.',
      'My email and phone are right here.',
    ],
  },
};

export function ZoomExperience() {
  const { data, theme, toggleTheme, reducedMotion } = usePortfolio();
  const { profile, skillCategories, coreCompetencies, projects, education, certifications } = data;
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(null);
  const [direction, setDirection] = useState('');
  const [photoIndex, setPhotoIndex] = useState(0);
  const [repositories, setRepositories] = useState([]);
  const [formStatus, setFormStatus] = useState('');
  const transitionTimer = useRef(null);
  const activePanel = PANELS[activeIndex];
  const activePhoto = profile.gallery[photoIndex] || null;

  useEffect(() => {
    let mounted = true;
    fetchGithubRepos().then(({ repos }) => {
      if (mounted) setRepositories(repos);
    });
    return () => {
      mounted = false;
      window.clearTimeout(transitionTimer.current);
    };
  }, []);

  const goToPanel = useCallback((nextIndex) => {
    if (nextIndex < 0 || nextIndex >= PANELS.length || nextIndex === activeIndex) return;
    window.clearTimeout(transitionTimer.current);
    setPreviousIndex(reducedMotion ? null : activeIndex);
    setDirection(nextIndex < activeIndex ? 'in' : 'out');
    setActiveIndex(nextIndex);
    if (!reducedMotion) {
      transitionTimer.current = window.setTimeout(() => {
        setPreviousIndex(null);
        setDirection('');
      }, 720);
    } else {
      setDirection('');
    }
  }, [activeIndex, reducedMotion]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || target.closest('input, textarea, select, [contenteditable]'))
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"], dialog[open]')) return;

      const key = event.key.toLowerCase();
      if (event.shiftKey && key.startsWith('arrow')) return;
      if (['arrowup', 'arrowleft', 'w', 'a'].includes(key)) {
        event.preventDefault();
        goToPanel(activeIndex - 1);
      } else if (['arrowdown', 'arrowright', 's', 'd'].includes(key)) {
        event.preventDefault();
        goToPanel(activeIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, goToPanel]);

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const sender = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const subject = `Portfolio enquiry from ${sender}`;
    const body = `Name: ${sender}\nEmail: ${email}\n\n${message}`;
    setFormStatus('Your email app should open with the message ready to send.');
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className={`zoom-experience on-panel-${activePanel.id}${reducedMotion ? ' reduced-motion' : ''}`}>
      <a href="#main-content" className="skip-link">
        Skip to active panel
      </a>

      <header className="experience-header">
        <a className="brand-mark" href="#main-content" aria-label={`${profile.shortName}, portfolio`}>
          <span className="brand-mark__name">KW</span>
          <span className="brand-mark__caption">{profile.shortName}</span>
        </a>
        <button
          type="button"
          className="theme-switch"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          aria-pressed={theme === 'dark'}
        >
          {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          <span>{theme === 'dark' ? 'Light' : 'Dark'} mode</span>
        </button>
      </header>

      <nav className="zoom-nav" aria-label="Portfolio zoom navigation">
        <button
          className="zoom-nav__step"
          type="button"
          onClick={() => goToPanel(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Zoom in to the closer panel"
          title="Zoom in"
        >
          <ArrowUp size={18} aria-hidden="true" />
          <span>In</span>
        </button>
        <ol className="zoom-nav__levels">
          {PANELS.map((panel, index) => (
            <li key={panel.id}>
              <button
                type="button"
                className={`zoom-nav__level${index === activeIndex ? ' is-active' : ''}`}
                onClick={() => goToPanel(index)}
                aria-current={index === activeIndex ? 'step' : undefined}
                aria-label={`Level ${index + 1}: ${panel.label}${index === activeIndex ? ', current panel' : ''}`}
                title={`${String(index + 1).padStart(2, '0')} · ${panel.label}`}
              >
                <span className="zoom-nav__number">{String(index + 1).padStart(2, '0')}</span>
                <span className="zoom-nav__label">{panel.label}</span>
              </button>
            </li>
          ))}
        </ol>
        <button
          className="zoom-nav__step"
          type="button"
          onClick={() => goToPanel(activeIndex + 1)}
          disabled={activeIndex === PANELS.length - 1}
          aria-label="Zoom out to the farther panel"
          title="Zoom out"
        >
          <ArrowDown size={18} aria-hidden="true" />
          <span>Out</span>
        </button>
      </nav>

      <main id="main-content" className="panel-stage" tabIndex={-1}>
        {PANELS.map((panel, index) => {
          const isActive = index === activeIndex;
          const isLeaving = index === previousIndex;
          return (
            <section
              key={panel.id}
              id={panel.id}
              className={`zoom-panel panel--${panel.id}${isActive ? ' is-active' : ''}${isLeaving ? ' is-leaving' : ''}${isActive && direction ? ' is-entering' : ''}`}
              data-panel={panel.id}
              data-direction={direction}
              aria-labelledby={`${panel.id}-title`}
              aria-hidden={!isActive && !isLeaving}
              inert={isActive ? undefined : ''}
              hidden={!isActive && !isLeaving}
            >
              {panel.id === 'about' && (
                <AboutPanel
                  profile={profile}
                  activePhoto={activePhoto}
                  photoIndex={photoIndex}
                  setPhotoIndex={setPhotoIndex}
                  onContactClick={() => goToPanel(3)}
                />
              )}
              {panel.id === 'skills' && (
                <SkillsPanel
                  categories={skillCategories}
                  competencies={coreCompetencies}
                  projects={projects}
                />
              )}
              {panel.id === 'projects' && (
                <PortfolioPanel
                  projects={projects}
                  education={education}
                  certifications={certifications}
                  repositories={repositories}
                  profile={profile}
                />
              )}
              {panel.id === 'contact' && (
                <ContactPanel
                  profile={profile}
                  formStatus={formStatus}
                  onSubmit={handleContactSubmit}
                />
              )}
            </section>
          );
        })}
      </main>

      <div className="panel-counter" aria-live="polite" aria-atomic="true">
        <span>{String(activeIndex + 1).padStart(2, '0')}</span>
        <span className="panel-counter__rule" />
        <span>{String(PANELS.length).padStart(2, '0')}</span>
        <span className="panel-counter__label">{activePanel.label}</span>
      </div>
      <div className="zoom-hint" aria-hidden="true">
        <ArrowDownRight size={15} />
        <span>Explore the layers</span>
      </div>
      <SectionMascot key={activePanel.id} section={activePanel.id} placement="dock" />
      <AudioPlayer section={activePanel.id} />
    </div>
  );
}

function AudioPlayer({ section }) {
  const audioRef = useRef(null);
  const shouldPlayOnTrackChange = useRef(true);
  const [playlist] = useState(() => shuffleTracks(AUDIO_TRACKS));
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackError, setPlaybackError] = useState('');
  const track = playlist[trackIndex];

  const startPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    shouldPlayOnTrackChange.current = true;
    setPlaybackError('');
    audio.play()
      .then(() => {
        shouldPlayOnTrackChange.current = false;
        setIsPlaying(true);
      })
      .catch((error) => {
        shouldPlayOnTrackChange.current = false;
        setIsPlaying(false);
        setPlaybackError(
          error?.name === 'NotAllowedError'
            ? 'Autoplay was blocked. Press play to start.'
            : 'This track could not be played.'
        );
      });
  }, []);

  useEffect(() => {
    if (shouldPlayOnTrackChange.current) startPlayback();
  }, [startPlayback, trackIndex]);

  const changeTrack = (offset) => {
    shouldPlayOnTrackChange.current = false;
    audioRef.current?.pause();
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setPlaybackError('');
    setTrackIndex((index) => (index + offset + playlist.length) % playlist.length);
  };

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      startPlayback();
    } else {
      shouldPlayOnTrackChange.current = false;
      audio.pause();
      setIsPlaying(false);
    }
  };

  const seekTo = (event) => {
    const nextTime = Number(event.currentTarget.value);
    if (!Number.isFinite(nextTime) || !audioRef.current) return;
    audioRef.current.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleLoadedMetadata = (event) => {
    const nextDuration = event.currentTarget.duration;
    setDuration(Number.isFinite(nextDuration) ? nextDuration : 0);
  };

  const formatTime = (time) => {
    if (!Number.isFinite(time) || time < 0) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = String(Math.floor(time % 60)).padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  return (
    <aside className={`audio-player audio-player--${section}`} aria-label="Shuffled portfolio audio player">
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={handleLoadedMetadata}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setCurrentTime(0);
          setDuration(0);
          shouldPlayOnTrackChange.current = true;
          setTrackIndex((index) => (index + 1) % playlist.length);
        }}
        onError={() => {
          shouldPlayOnTrackChange.current = false;
          setIsPlaying(false);
          setPlaybackError('This track could not be loaded.');
        }}
      />
      <div className="audio-player__heading">
        <Music2 size={13} aria-hidden="true" />
        <span>Soundtrack</span>
        <Shuffle size={12} aria-hidden="true" />
        <span className="audio-player__count">{String(trackIndex + 1).padStart(2, '0')} / {String(AUDIO_TRACKS.length).padStart(2, '0')}</span>
      </div>
      <div className="audio-player__track">
        <span className="audio-player__title">{track.title}</span>
        <span className="audio-player__artist">{track.artist}</span>
      </div>
      <input
        className="audio-player__progress"
        type="range"
        min="0"
        max={duration || 0}
        step="0.1"
        value={Math.min(currentTime, duration)}
        aria-label={`Seek ${track.title}`}
        disabled={!duration}
        onChange={seekTo}
      />
      <div className="audio-player__controls">
        <button type="button" aria-label="Previous track" title="Previous track" onClick={() => changeTrack(-1)}>
          <SkipBack size={14} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="audio-player__play"
          aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
          title={isPlaying ? 'Pause audio' : 'Play audio'}
          onClick={togglePlayback}
        >
          {isPlaying ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
        </button>
        <button type="button" aria-label="Next track" title="Next track" onClick={() => changeTrack(1)}>
          <SkipForward size={14} aria-hidden="true" />
        </button>
        <span className="audio-player__time">{formatTime(currentTime)} / {formatTime(duration)}</span>
      </div>
      {playbackError && <p className="audio-player__error" role="status">{playbackError}</p>}
    </aside>
  );
}

function SectionMascot({ section, placement = 'inline-mobile' }) {
  const mascot = SECTION_MASCOTS[section];
  const [dialogueOpen, setDialogueOpen] = useState(true);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const dialogueId = `mascot-dialogue-${section}`;

  return (
    <aside className={`section-mascot section-mascot--${section} section-mascot--${placement}`} aria-label={`${mascot.label} mascot`}>
      <div id={dialogueId} className="section-mascot__dialogue" role="status" aria-live="polite" hidden={!dialogueOpen}>
        <span>{mascot.dialogues[dialogueIndex]}</span>
        <button
          type="button"
          className="section-mascot__next"
          aria-label={`Next ${mascot.label} dialogue`}
          onClick={() => setDialogueIndex((index) => (index + 1) % mascot.dialogues.length)}
        >
          <ChevronRight size={15} aria-hidden="true" />
        </button>
      </div>
      <button
        type="button"
        className="section-mascot__trigger"
        aria-label={`${dialogueOpen ? 'Hide' : 'Show'} ${mascot.label} dialogue`}
        aria-expanded={dialogueOpen}
        aria-controls={dialogueId}
        onClick={() => setDialogueOpen((open) => !open)}
      >
        <img src={mascot.image} alt="" />
      </button>
    </aside>
  );
}

function AboutPanel({ profile, activePhoto, photoIndex, setPhotoIndex, onContactClick }) {
  return (
    <div className="panel-inner about-composition">
      <div className="about-topline">
        <span>Personal portfolio / 2026</span>
        <span>{profile.location}</span>
      </div>
      <div className="about-hero">
        <div className="about-copy">
          <p className="about-kicker">Curious by nature. Building by doing.</p>
          <h1 id="about-title">
            Keint
            <br />
            <span>
              Warren J.
              <br />
              Poliquit
            </span>
          </h1>
          <div className="about-info-card">
            <div className="about-info-mark" aria-hidden="true">✦</div>
            <div className="about-info-copy">
              <div className="about-identity">
                <p>{profile.title}<br />Full-stack development · Cloud · Security</p>
              </div>
              <p className="about-bio">{profile.bio}</p>
            </div>
          </div>
          <div className="about-actions">
            <a className="about-resume" href={profile.links.resume.url} download={profile.links.resume.filename}>
              Download resume <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <button type="button" className="about-contact-link" onClick={onContactClick}>
              Say hello <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="about-portrait-wrap">
          <div className="about-photo-window">
            <div className="about-windowbar">
              <span>About Me.jpg</span>
              <span className="about-window-controls" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className="about-portrait-frame">
              {activePhoto ? (
                <img src={activePhoto.src} alt={activePhoto.alt} className="about-portrait" />
              ) : (
                <img src={profile.avatar} alt={profile.avatarAlt} className="about-portrait" />
              )}
            </div>
            <div className="about-gallery-bar">
              <span>Gallery <span aria-hidden="true">⌄</span></span>
              <span>{photoIndex + 1} / {profile.gallery.length}</span>
              <div className="about-gallery-arrows" role="group" aria-label="Portrait gallery controls">
                <button
                  type="button"
                  aria-label="Previous portrait"
                  onClick={() => setPhotoIndex((photoIndex - 1 + profile.gallery.length) % profile.gallery.length)}
                >
                  <ChevronLeft size={17} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next portrait"
                  onClick={() => setPhotoIndex((photoIndex + 1) % profile.gallery.length)}
                >
                  <ChevronRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="about-photo-selector" role="group" aria-label="Choose a portrait">
              {profile.gallery.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  className={index === photoIndex ? 'is-selected' : ''}
                  onClick={() => setPhotoIndex(index)}
                  aria-label={`Show ${photo.label}`}
                  aria-pressed={index === photoIndex}
                >
                  <img src={photo.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
          <span className="about-deco-star" aria-hidden="true">✦</span>
        </div>
      </div>
      <div className="about-foot">
        <span>Interested in</span>
        <p>Web experiences <i>·</i> Cloud systems <i>·</i> Visual problem-solving</p>
        <span>Continue exploring</span>
      </div>
      <SectionMascot section="about" />
    </div>
  );
}

function SkillsPanel({ categories, competencies, projects }) {
  const projectTech = new Set(
    projects
      .filter((project) => project.status === 'Completed' || project.status === 'Finished')
      .flatMap((project) => project.tech.flatMap((item) => item.split(/\s*[/,]\s*/)))
      .map((item) => item.toLowerCase().replace(/[^a-z0-9]/g, ''))
  );
  const usedInProject = (item) => {
    const key = item.toLowerCase().replace(/[^a-z0-9]/g, '');
    return projectTech.has(key) || (key.startsWith('java') && projectTech.has(key.slice(4)));
  };

  return (
    <div className="panel-inner skills-composition">
      <div className="skills-masthead">
        <div className="skills-masthead__title">
          <figure className="skills-veil">
            <img src={editorialVeil} alt="" aria-hidden="true" />
          </figure>
          <div className="skills-masthead__copy">
            <p className="editorial-kicker">Field notes / Technical practice</p>
            <h2 id="skills-title">The tools<br /><em>I work with.</em></h2>
          </div>
        </div>
        <div className="skills-masthead__aside">
          <div className="skills-intro-row">
            <p className="skills-intro">
              Tools from coursework, prototypes and shipped projects.
              <span className="skills-legend">Red marks highlight select featured-project tools.</span>
            </p>
            <span className="skills-edition">Vol. 01<br />2026</span>
          </div>
          <div className="skills-collage" aria-label="Editorial reference imagery">
            {EDITORIAL_PHOTOS.map((photo, index) => (
              <figure className={`skills-photo skills-photo--${index + 1}`} key={photo.src}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
      <div className="skills-columns">
        {categories.map((category, index) => (
          <article className="skill-field" key={category.id}>
            <div className="skill-field__heading">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{category.title}</h3>
              <span>{String(category.items.length).padStart(2, '0')} tools</span>
            </div>
            <ul>
              {category.items.map((item) => (
                <li
                  key={item}
                  className={
                    usedInProject(item)
                      ? `is-used${SKILLS_WITHOUT_PROJECT_MARKER.has(item) ? ' is-unmarked' : ''}`
                      : ''
                  }
                  title={usedInProject(item) ? 'Used in a featured project' : undefined}
                >
                  {SKILL_LOGOS[item] && (
                    <img className="skill-field__logo" src={SKILL_LOGOS[item]} alt="" aria-hidden="true" loading="lazy" />
                  )}
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="skills-kiss" aria-hidden="true">
        <img src={editorialKiss} alt="" draggable="false" />
      </div>
      <div className="competency-strip">
        <div className="competency-strip__title">
          <span>Across disciplines</span>
          <h3>How I work</h3>
        </div>
        {competencies.map((competency, index) => (
          <article key={competency.id}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h4>{competency.title}</h4>
            <p>{competency.summary}</p>
          </article>
        ))}
      </div>
      <div className="skills-colophon" aria-hidden="true">
        <span>End of field notes</span>
        <span>Skills / 2026</span>
      </div>
      <SectionMascot section="skills" />
    </div>
  );
}

function PortfolioPanel({
  projects,
  education,
  certifications,
  repositories,
  profile,
}) {
  const projectDialogRefs = useRef(new Map());
  const githubDialogRef = useRef(null);
  const educationDialogRef = useRef(null);
  const certificationsDialogRef = useRef(null);

  return (
    <>
      <div className="panel-inner portfolio-composition">
        <div className="portfolio-clash-backdrop" aria-hidden="true">
          <img src={assets.portfolio.clash} alt="" draggable="false" />
        </div>
        <div className="portfolio-heading">
          <div>
            <p className="portfolio-kicker">Selected work / 2025—26</p>
            <h2 id="projects-title">Projects<span>.</span></h2>
          </div>
          <div className="portfolio-heading__aside">
            <p>A collection of web projects, capstones, and experiments built with purpose.</p>
          </div>
        </div>
        <div className="bento-grid">
          {projects.map((project) => (
            <article className={`project-tile project-tile--${project.id}`} key={project.id}>
              <button
                type="button"
                className="project-tile__image"
                onClick={() => openPortfolioDialog(projectDialogRefs.current.get(project.id))}
                aria-label={`Show details for ${project.title}`}
              >
                {project.images?.[0] && (
                  <img src={project.images[0].src} alt={project.images[0].alt} loading="lazy" />
                )}
                {!project.images?.[0] && (
                  <span
                    className={`project-tile__placeholder project-tile__placeholder--${project.id}`}
                    aria-hidden="true"
                  >
                    <span className="project-tile__placeholder-title">{project.title}</span>
                    <span className="project-tile__placeholder-tech">{project.tech.join(' · ')}</span>
                  </span>
                )}
              </button>
              <div className="project-tile__body">
                <div className="project-tile__meta">
                  <span title={project.category}>{project.category}</span>
                  {(project.liveUrl || project.repoUrl) && (
                    <a
                      className="project-tile__external"
                      href={project.liveUrl || project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} project link`}
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
                <h3>
                  <button
                    type="button"
                    className="project-tile__title"
                    onClick={() => openPortfolioDialog(projectDialogRefs.current.get(project.id))}
                  >
                    {project.title}
                  </button>
                </h3>
                <p>{project.tagline}</p>
                <ul className="project-tech" aria-label={`${project.title} technologies`}>
                  {project.tech.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}
                  {project.tech.length > 4 && (
                    <li className="project-tech__more" title={project.tech.slice(4).join(', ')}>
                      +{project.tech.length - 4}
                    </li>
                  )}
                </ul>
                <div className="project-tile__actions">
                  <button
                    type="button"
                    className="project-tile__link"
                    onClick={() => openPortfolioDialog(projectDialogRefs.current.get(project.id))}
                  >
                    View details <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
          <button
            type="button"
            className="portfolio-support portfolio-support--repos"
            onClick={() => openPortfolioDialog(githubDialogRef.current)}
          >
            <span className="portfolio-support__heading">
              <span className="portfolio-support__icon"><Github size={21} aria-hidden="true" /></span>
              <span>
                <span className="portfolio-support__eyebrow">From the workshop</span>
                <span className="portfolio-support__title">GitHub</span>
              </span>
              <ArrowUpRight className="portfolio-support__arrow" size={18} aria-hidden="true" />
            </span>
            <span className="portfolio-support__description">Explore code and contributions.</span>
            <span className="portfolio-support__action">View repositories</span>
          </button>
          <button
            type="button"
            className="portfolio-support portfolio-support--education"
            onClick={() => openPortfolioDialog(educationDialogRef.current)}
          >
            <span className="portfolio-support__heading">
              <span className="portfolio-support__icon"><GraduationCap size={24} aria-hidden="true" /></span>
              <span>
                <span className="portfolio-support__eyebrow">On the way</span>
                <span className="portfolio-support__title">Education</span>
              </span>
              <ArrowUpRight className="portfolio-support__arrow" size={18} aria-hidden="true" />
            </span>
            <span className="portfolio-support__description">Academic background and achievements.</span>
            <span className="portfolio-support__action">View education</span>
          </button>
          <button
            type="button"
            className="portfolio-support portfolio-support--certifications"
            onClick={() => openPortfolioDialog(certificationsDialogRef.current)}
          >
            <span className="portfolio-support__heading">
              <span className="portfolio-support__icon"><Award size={22} aria-hidden="true" /></span>
              <span>
                <span className="portfolio-support__eyebrow">Learning, always</span>
                <span className="portfolio-support__title">Certificates</span>
              </span>
              <ArrowUpRight className="portfolio-support__arrow" size={18} aria-hidden="true" />
            </span>
            <span className="portfolio-support__description">Professional credentials and courses.</span>
            <span className="portfolio-support__action">View certificates</span>
          </button>
        </div>
        <SectionMascot section="projects" />
      </div>
      {projects.map((project) => (
        <PortfolioDetailsDialog
          key={project.id}
          dialogRef={(dialog) => {
            if (dialog) projectDialogRefs.current.set(project.id, dialog);
            else projectDialogRefs.current.delete(project.id);
          }}
          detail={{ type: 'project', project }}
          education={education}
          certifications={certifications}
          repositories={repositories}
          profile={profile}
        />
      ))}
      <PortfolioDetailsDialog
        dialogRef={githubDialogRef}
        detail={{ type: 'github' }}
        education={education}
        certifications={certifications}
        repositories={repositories}
        profile={profile}
      />
      <PortfolioDetailsDialog
        dialogRef={educationDialogRef}
        detail={{ type: 'education' }}
        education={education}
        certifications={certifications}
        repositories={repositories}
        profile={profile}
      />
      <PortfolioDetailsDialog
        dialogRef={certificationsDialogRef}
        detail={{ type: 'certifications' }}
        education={education}
        certifications={certifications}
        repositories={repositories}
        profile={profile}
      />
    </>
  );
}

function openPortfolioDialog(dialog) {
  if (!dialog) throw new Error('Portfolio details dialog is unavailable.');
  if (!dialog.open) dialog.showModal();
}

function PortfolioDetailsDialog({
  detail,
  education,
  certifications,
  repositories,
  profile,
  dialogRef,
}) {
  const project = detail.type === 'project' ? detail.project : null;
  const titleId = `portfolio-dialog-title-${detail.type}-${project?.id || ''}`;
  const title = project?.title || {
    github: 'GitHub repositories',
    education: 'Education',
    certifications: 'Certificates',
  }[detail.type];

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-dialog"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onCancel={(event) => {
        event.preventDefault();
        event.currentTarget.close();
      }}
    >
      <div className="portfolio-dialog__header">
        <div>
          <span className="portfolio-dialog__eyebrow">Portfolio / details</span>
          <h2 id={titleId}>{title}</h2>
        </div>
        <button
          type="button"
          className="portfolio-dialog__close"
          aria-label="Close details"
          onClick={(event) => event.currentTarget.closest('dialog')?.close()}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="portfolio-dialog__content">
        {project && <ProjectDialogContent project={project} />}
        {detail.type === 'github' && (
          <div className="portfolio-dialog__repositories">
            {repositories.length > 0 ? repositories.map((repository) => (
              <a
                className="portfolio-dialog__repository"
                key={repository.id}
                href={repository.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <strong>{repository.name}</strong>
                  <small>{repository.language || 'Repository'} · {repository.repoSlug}</small>
                </span>
                <ExternalLink size={17} aria-hidden="true" />
              </a>
            )) : (
              <p className="portfolio-dialog__empty">No public repositories are available right now.</p>
            )}
            <a className="portfolio-dialog__primary-link" href={profile.links.github.url} target="_blank" rel="noopener noreferrer">
              Browse GitHub profile <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        )}
        {detail.type === 'education' && (
          <div className="portfolio-dialog__entries">
            {education.map((item) => (
              <article className="portfolio-dialog__entry" key={item.id}>
                <span className="portfolio-dialog__date">{item.period}</span>
                <div>
                  <h3>{item.program}</h3>
                  <p className="portfolio-dialog__subheading">
                    {item.institution}{item.honors ? ` · ${item.honors}` : ''}
                  </p>
                  <ul>
                    {item.details.map((line) => <li key={line}>{line}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        )}
        {detail.type === 'certifications' && (
          <div className="portfolio-dialog__entries portfolio-dialog__entries--certificates">
            {certifications.map((certificate) => (
              <article className="portfolio-dialog__entry portfolio-dialog__entry--certificate" key={certificate.id}>
                <span className="portfolio-dialog__date">{certificate.date}</span>
                {certificate.logo ? (
                  <img
                    className="portfolio-dialog__certificate-logo"
                    src={certificate.logo}
                    alt={certificate.logoAlt}
                    loading="lazy"
                  />
                ) : (
                  <span className="portfolio-dialog__certificate-logo-placeholder" aria-hidden="true" />
                )}
                <div>
                  <h3>{certificate.title}</h3>
                  <p className="portfolio-dialog__subheading">
                    {certificate.todo ? 'Issuer not listed' : certificate.issuer} · {certificate.category}
                  </p>
                  <p>{certificate.details}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}

function ProjectDialogContent({ project }) {
  const coverImage = project.images?.[0];

  return (
    <div className="portfolio-dialog__project">
      {coverImage && (
        <img className="portfolio-dialog__cover" src={coverImage.src} alt={coverImage.alt} loading="lazy" />
      )}
      <div className="portfolio-dialog__project-intro">
        <span className="portfolio-dialog__eyebrow">{project.category} · {project.status}</span>
        <p>{project.tagline}</p>
        <p>{project.description}</p>
        <p className="portfolio-dialog__subheading">{project.context}</p>
      </div>
      {project.highlights?.length > 0 && (
        <section className="portfolio-dialog__section">
          <h3>Highlights</h3>
          <ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
        </section>
      )}
      {project.goals?.length > 0 && (
        <section className="portfolio-dialog__section">
          <h3>Goals</h3>
          <ul>
            {project.goals.map((goal) => (
              <li key={goal.label}><strong>{goal.label}:</strong> {goal.detail}</li>
            ))}
          </ul>
        </section>
      )}
      <section className="portfolio-dialog__section">
        <h3>Technology</h3>
        <ul className="portfolio-dialog__tech">
          {project.tech.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </section>
      <div className="portfolio-dialog__links">
        {project.repoUrl && (
          <a className="portfolio-dialog__primary-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
            Source code <ExternalLink size={16} aria-hidden="true" />
          </a>
        )}
        {project.liveUrl && (
          <a className="portfolio-dialog__primary-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            Live project <ExternalLink size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

function ContactPanel({ profile, formStatus, onSubmit }) {
  return (
    <div className="panel-inner contact-composition">
      <div className="contact-backdrop" aria-hidden="true">
        <img src={contactIllustration} alt="" />
      </div>
      <div className="contact-frieren-stage" aria-hidden="true">
        <img className="contact-frieren" src={contactFrieren} alt="" />
      </div>
      <div className="contact-heading">
        <p className="contact-kicker">Get in touch</p>
        <h2 id="contact-title">Let’s<br /><span>Connect.</span></h2>
        <p className="contact-intro">
          Have a project in mind, a question, or just want to say hi? Feel free to reach out.
          I’m based in {profile.location}.
        </p>
        <div className="contact-socials" aria-label="Contact links">
          <a href={profile.links.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={20} aria-hidden="true" />
          </a>
          <a href={profile.links.facebook.url} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <Facebook size={20} aria-hidden="true" />
          </a>
          <a href={profile.links.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram size={20} aria-hidden="true" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}>
            <Mail size={20} aria-hidden="true" />
          </a>
          <a href={profile.phoneHref} aria-label={`Call ${profile.phone}`}>
            <Phone size={19} aria-hidden="true" />
          </a>
        </div>
        <div className="contact-direct">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <span aria-hidden="true">·</span>
          <a href={profile.phoneHref}>{profile.phone}</a>
        </div>
      </div>
      <div className="contact-details">
        <form className="contact-form" onSubmit={onSubmit}>
          <div className="contact-form__heading">
            <span className="contact-label">Send a message</span>
            <span>Opens in your email app</span>
          </div>
          <label>
            <span>Your name</span>
            <input name="name" autoComplete="name" placeholder="Name" minLength="2" required />
          </label>
          <label>
            <span>Your email</span>
            <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          </label>
          <label>
            <span>Your message</span>
            <textarea name="message" rows="4" placeholder="Tell me about your project..." minLength="8" required />
          </label>
          <button type="submit">Prepare email <ArrowRight size={18} aria-hidden="true" /></button>
          <p className="contact-form__status" role="status" aria-live="polite">{formStatus}</p>
        </form>
      </div>
      <footer className="contact-footer">
        <span>I usually reply within 1–2 business days.</span>
      </footer>
      <SectionMascot section="contact" />
    </div>
  );
}
