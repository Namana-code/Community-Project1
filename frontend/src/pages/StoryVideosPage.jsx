import React, { useEffect, useRef, useState } from 'react';
import { Maximize, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { useLanguage } from '../services/LanguageContext';

const SCENE_SECONDS = 7;

const STORY_CONTENT = {
  en: {
    badge: 'Animated Food Stories',
    title: 'Little Stories for Healthy Growing',
    subtitle: 'Watch together with your child. Each short story shows a family making everyday food choices.',
    videoLabel: 'NutriKids animated story',
    play: 'Play video',
    pause: 'Pause video',
    replay: 'Replay',
    narrationOn: 'Turn narration off',
    narrationOff: 'Turn narration on',
    captionsOn: 'Turn captions off',
    captionsOff: 'Turn captions on',
    fullscreen: 'Full screen',
    playlistTitle: 'More little stories',
    storyLabel: 'Story',
    channel: 'NutriKids Stories',
    ageLabel: 'For ages 3–6',
    moralTitle: 'The little lesson',
    everydayLabel: 'Everyday foods',
    sometimesLabel: 'Sometimes foods',
    stories: [
      {
        title: 'Mittu and Amma Make a Rainbow Plate',
        summary: 'Mittu, her brother and Amma make a colourful family lunch together.',
        moral: 'A mix of familiar foods makes a lovely everyday meal. Chips can be enjoyed sometimes, not instead of lunch.',
        everyday: 'Rice, dal, greens and fruit',
        sometimes: 'Chips and packaged snacks',
        scenes: [
          { emoji: '🍽️', cast: ['👩', '👧', '👦'], title: 'Lunch time with Amma', text: 'Mittu and her little brother are hungry. Amma smiles and says, “Let’s make our lunch colourful!”' },
          { emoji: '🍟', cast: ['👩', '👧', '👦'], title: 'A packet of chips', text: 'Mittu spots a packet of chips. Amma explains, “Chips are a sometimes snack. Let’s have our lunch first.”' },
          { emoji: '🥗', cast: ['👩', '👧', '👦'], title: 'Making a rainbow plate', text: 'Together they add rice, dal, greens and a piece of fruit to their plates.' },
          { emoji: '🌈', cast: ['👩', '👧', '👦'], title: 'A happy meal together', text: 'The family enjoys lunch together. Amma says, “Different foods help make our meals varied.”' }
        ]
      },
      {
        title: 'Appa, the Kids and the Fruit Picnic',
        summary: 'Appa and the children pack a simple snack before heading to the park.',
        moral: 'Choose water when you are thirsty. Fruit is a tasty everyday snack; fizzy drinks and sweets are for sometimes.',
        everyday: 'Fresh fruit and water',
        sometimes: 'Fizzy drinks and sweets',
        scenes: [
          { emoji: '🧺', cast: ['👨', '👧', '👦'], title: 'Getting ready for the park', text: 'Appa and the children are packing a picnic. “What shall we bring for our snack?” asks Appa.' },
          { emoji: '🥤', cast: ['👨', '👧', '👦'], title: 'A fizzy drink', text: 'The children see a fizzy drink. Appa says, “Sweet drinks are for sometimes. Water is a good everyday drink.”' },
          { emoji: '🍌', cast: ['👨', '👧', '👦'], title: 'Fruit for the picnic', text: 'They pack bananas, papaya and a bottle of water. Everyone helps get the picnic basket ready.' },
          { emoji: '🌳', cast: ['👨', '👧', '👦'], title: 'A lovely day outside', text: 'At the park, the family shares fruit and drinks water together. What a happy picnic!' }
        ]
      }
    ]
  },
  kn: {
    badge: 'ಅನಿಮೇಟೆಡ್ ಆಹಾರ ಕಥೆಗಳು',
    title: 'ಆರೋಗ್ಯದ ಪುಟ್ಟ ಕಥೆಗಳು',
    subtitle: 'ಮಗುವಿನ ಜೊತೆ ನೋಡಿ. ಪ್ರತಿಯೊಂದು ಚಿಕ್ಕ ಕಥೆಯಲ್ಲೂ ಕುಟುಂಬವು ದೈನಂದಿನ ಆಹಾರವನ್ನು ಆರಿಸುವುದನ್ನು ಕಾಣಬಹುದು.',
    videoLabel: 'ನ್ಯೂಟ್ರಿಕಿಡ್ಸ್ ಅನಿಮೇಟೆಡ್ ಕಥೆ',
    play: 'ವೀಡಿಯೊ ಚಲಾಯಿಸಿ',
    pause: 'ವೀಡಿಯೊ ವಿರಾಮ',
    replay: 'ಮತ್ತೆ ನೋಡಿ',
    narrationOn: 'ನಿರೂಪಣೆ ನಿಲ್ಲಿಸಿ',
    narrationOff: 'ನಿರೂಪಣೆ ಆರಂಭಿಸಿ',
    captionsOn: 'ಶೀರ್ಷಿಕೆ ನಿಲ್ಲಿಸಿ',
    captionsOff: 'ಶೀರ್ಷಿಕೆ ತೋರಿಸಿ',
    fullscreen: 'ಪೂರ್ಣ ಪರದೆ',
    playlistTitle: 'ಇನ್ನಷ್ಟು ಪುಟ್ಟ ಕಥೆಗಳು',
    storyLabel: 'ಕಥೆ',
    channel: 'ನ್ಯೂಟ್ರಿಕಿಡ್ಸ್ ಕಥೆಗಳು',
    ageLabel: '3–6 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ',
    moralTitle: 'ಕಥೆಯ ಪುಟ್ಟ ಪಾಠ',
    everydayLabel: 'ದೈನಂದಿನ ಆಹಾರ',
    sometimesLabel: 'ಅಪರೂಪಕ್ಕೆ ತಿನ್ನುವ ಆಹಾರ',
    stories: [
      {
        title: 'ಮಿಠು ಮತ್ತು ಅಮ್ಮನ ಮಳೆಬಿಲ್ಲು ತಟ್ಟೆ',
        summary: 'ಮಿಠು, ಅವಳ ತಮ್ಮ ಮತ್ತು ಅಮ್ಮ ಸೇರಿ ಬಣ್ಣದ ಊಟ ತಯಾರಿಸುತ್ತಾರೆ.',
        moral: 'ಪರಿಚಿತ ಆಹಾರಗಳ ಮಿಶ್ರಣ ಒಳ್ಳೆಯ ದೈನಂದಿನ ಊಟವಾಗುತ್ತದೆ. ಚಿಪ್ಸ್ ಅನ್ನು ಅಪರೂಪಕ್ಕೆ ತಿನ್ನಿ; ಊಟದ ಬದಲಾಗಿ ಅಲ್ಲ.',
        everyday: 'ಅನ್ನ, ಬೇಳೆ, ಸೊಪ್ಪು ಮತ್ತು ಹಣ್ಣು',
        sometimes: 'ಚಿಪ್ಸ್ ಮತ್ತು ಪ್ಯಾಕೆಟ್ ತಿಂಡಿಗಳು',
        scenes: [
          { emoji: '🍽️', cast: ['👩', '👧', '👦'], title: 'ಅಮ್ಮನ ಜೊತೆ ಊಟದ ಸಮಯ', text: 'ಮಿಠು ಮತ್ತು ತಮ್ಮನಿಗೆ ಹಸಿವಾಗಿದೆ. ಅಮ್ಮ ನಗುತ್ತಾ, “ಬಣ್ಣದ ಊಟ ಮಾಡೋಣ!” ಎನ್ನುತ್ತಾರೆ.' },
          { emoji: '🍟', cast: ['👩', '👧', '👦'], title: 'ಚಿಪ್ಸ್ ಪ್ಯಾಕೆಟ್', text: 'ಮಿಠು ಚಿಪ್ಸ್ ಪ್ಯಾಕೆಟ್ ನೋಡುತ್ತಾಳೆ. ಅಮ್ಮ, “ಚಿಪ್ಸ್ ಅಪರೂಪಕ್ಕೆ ತಿನ್ನುವ ತಿಂಡಿ. ಮೊದಲು ಊಟ ಮಾಡೋಣ,” ಎನ್ನುತ್ತಾರೆ.' },
          { emoji: '🥗', cast: ['👩', '👧', '👦'], title: 'ಮಳೆಬಿಲ್ಲು ತಟ್ಟೆ ತಯಾರಿ', text: 'ಎಲ್ಲರೂ ತಮ್ಮ ತಟ್ಟೆಗೆ ಅನ್ನ, ಬೇಳೆ, ಸೊಪ್ಪು ಮತ್ತು ಹಣ್ಣನ್ನು ಸೇರಿಸುತ್ತಾರೆ.' },
          { emoji: '🌈', cast: ['👩', '👧', '👦'], title: 'ಒಟ್ಟಿಗೆ ಸಂತೋಷದ ಊಟ', text: 'ಕುಟುಂಬದವರು ಒಟ್ಟಿಗೆ ಊಟವನ್ನು ಆನಂದಿಸುತ್ತಾರೆ. “ವಿವಿಧ ಆಹಾರಗಳು ಊಟಕ್ಕೆ ವೈವಿಧ್ಯ ನೀಡುತ್ತವೆ,” ಎನ್ನುತ್ತಾರೆ ಅಮ್ಮ.' }
        ]
      },
      {
        title: 'ಅಪ್ಪ, ಮಕ್ಕಳು ಮತ್ತು ಹಣ್ಣಿನ ವಿಹಾರ',
        summary: 'ಅಪ್ಪ ಮತ್ತು ಮಕ್ಕಳು ಉದ್ಯಾನವನಕ್ಕೆ ಹೋಗುವ ಮೊದಲು ತಿಂಡಿ ಸಿದ್ಧಪಡಿಸುತ್ತಾರೆ.',
        moral: 'ಬಾಯಾರಿಕೆಯಾದಾಗ ನೀರು ಕುಡಿಯಿರಿ. ಹಣ್ಣು ದೈನಂದಿನ ತಿಂಡಿ; ನೊರೆ ಪಾನೀಯ ಮತ್ತು ಸಿಹಿತಿಂಡಿ ಅಪರೂಪಕ್ಕೆ ಮಾತ್ರ.',
        everyday: 'ತಾಜಾ ಹಣ್ಣು ಮತ್ತು ನೀರು',
        sometimes: 'ನೊರೆ ಪಾನೀಯ ಮತ್ತು ಸಿಹಿತಿಂಡಿ',
        scenes: [
          { emoji: '🧺', cast: ['👨', '👧', '👦'], title: 'ಉದ್ಯಾನವನಕ್ಕೆ ಸಿದ್ಧತೆ', text: 'ಅಪ್ಪ ಮತ್ತು ಮಕ್ಕಳು ವಿಹಾರದ ಚೀಲ ಸಿದ್ಧಪಡಿಸುತ್ತಾರೆ. “ತಿಂಡಿಗೆ ಏನು ತೆಗೆದುಕೊಂಡು ಹೋಗೋಣ?” ಎಂದು ಅಪ್ಪ ಕೇಳುತ್ತಾರೆ.' },
          { emoji: '🥤', cast: ['👨', '👧', '👦'], title: 'ನೊರೆ ಪಾನೀಯ', text: 'ಮಕ್ಕಳು ನೊರೆ ಪಾನೀಯ ನೋಡುತ್ತಾರೆ. ಅಪ್ಪ, “ಸಿಹಿ ಪಾನೀಯ ಅಪರೂಪಕ್ಕೆ. ಪ್ರತಿದಿನ ಕುಡಿಯಲು ನೀರು ಒಳ್ಳೆಯದು,” ಎನ್ನುತ್ತಾರೆ.' },
          { emoji: '🍌', cast: ['👨', '👧', '👦'], title: 'ವಿಹಾರಕ್ಕೆ ಹಣ್ಣು', text: 'ಅವರು ಬಾಳೆಹಣ್ಣು, ಪಪ್ಪಾಯಿ ಮತ್ತು ನೀರಿನ ಬಾಟಲಿಯನ್ನು ಚೀಲಕ್ಕೆ ಇಡುತ್ತಾರೆ. ಎಲ್ಲರೂ ಸಿದ್ಧತೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತಾರೆ.' },
          { emoji: '🌳', cast: ['👨', '👧', '👦'], title: 'ಹೊರಗೆ ಸಂತೋಷದ ದಿನ', text: 'ಉದ್ಯಾನವನದಲ್ಲಿ ಕುಟುಂಬದವರು ಹಣ್ಣು ಹಂಚಿಕೊಂಡು ನೀರು ಕುಡಿಯುತ್ತಾರೆ. ಎಷ್ಟು ಸಂತೋಷದ ವಿಹಾರ!' }
        ]
      }
    ]
  }
};

function formatTime(seconds) {
  const wholeSeconds = Math.floor(seconds);
  return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, '0')}`;
}

function StoryPlayer({ story, copy, lang }) {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [narrationEnabled, setNarrationEnabled] = useState(true);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const frameRef = useRef(null);
  const duration = story.scenes.length * SCENE_SECONDS;
  const sceneIndex = Math.min(Math.floor(currentTime / SCENE_SECONDS), story.scenes.length - 1);
  const scene = story.scenes[sceneIndex];

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setCurrentTime((time) => {
        const nextTime = Math.min(time + 0.25, duration);
        if (nextTime >= duration) {
          window.setTimeout(() => setIsPlaying(false), 0);
        }
        return nextTime;
      });
    }, 250);
    return () => window.clearInterval(timer);
  }, [isPlaying, duration]);

  useEffect(() => {
    if (!isPlaying || !narrationEnabled || !('speechSynthesis' in window)) return undefined;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(`${scene.title}. ${scene.text}`);
    utterance.lang = lang === 'kn' ? 'kn-IN' : 'en-IN';
    utterance.rate = 0.82;
    utterance.pitch = 1.08;
    window.speechSynthesis.speak(utterance);
    return () => window.speechSynthesis.cancel();
  }, [sceneIndex, isPlaying, narrationEnabled, lang, scene.title, scene.text]);

  useEffect(() => () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  const togglePlayback = () => {
    if (currentTime >= duration) {
      setCurrentTime(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((playing) => !playing);
    }
  };

  const replay = () => {
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      frameRef.current?.requestFullscreen?.();
    }
  };

  return (
    <div className="story-player-frame" ref={frameRef} aria-label={copy.videoLabel}>
      <div className={`story-screen scene-${sceneIndex + 1}`}>
        <div className="story-sun" aria-hidden="true" />
        <div className="story-cloud story-cloud-one" aria-hidden="true" />
        <div className="story-cloud story-cloud-two" aria-hidden="true" />
        <div className="story-family" aria-hidden="true">
          {scene.cast.map((character, index) => (
            <span className={`story-family-character character-${index + 1}`} key={`${character}-${index}`}>
              {character}
            </span>
          ))}
        </div>
        <div className="story-prop" aria-hidden="true">{scene.emoji}</div>
        {captionsEnabled && (
          <div className="story-caption" aria-live="polite">
            <strong>{scene.title}</strong>
            <span>{scene.text}</span>
          </div>
        )}
        {!isPlaying && currentTime === 0 && (
          <button type="button" className="story-big-play" onClick={togglePlayback} aria-label={copy.play}>
            <Play size={34} fill="currentColor" />
          </button>
        )}
        <div className="story-player-controls">
          <input
            className="story-timeline"
            type="range"
            min="0"
            max={duration}
            step="0.1"
            value={currentTime}
            onChange={(event) => setCurrentTime(Number(event.target.value))}
            aria-label="Video progress"
            style={{ '--story-progress': `${(currentTime / duration) * 100}%` }}
          />
          <div className="story-control-row">
            <div className="story-control-group">
              <button type="button" onClick={togglePlayback} aria-label={isPlaying ? copy.pause : copy.play}>
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
              </button>
              <button type="button" onClick={replay} aria-label={copy.replay}>
                <RotateCcw size={18} />
              </button>
              <span className="story-timecode">{formatTime(currentTime)} / {formatTime(duration)}</span>
            </div>
            <div className="story-control-group">
              <button
                type="button"
                onClick={() => setNarrationEnabled((enabled) => !enabled)}
                aria-label={narrationEnabled ? copy.narrationOn : copy.narrationOff}
                title={narrationEnabled ? copy.narrationOn : copy.narrationOff}
              >
                {narrationEnabled ? <Volume2 size={19} /> : <VolumeX size={19} />}
              </button>
              <button
                type="button"
                className={captionsEnabled ? 'story-cc active' : 'story-cc'}
                onClick={() => setCaptionsEnabled((enabled) => !enabled)}
                aria-label={captionsEnabled ? copy.captionsOn : copy.captionsOff}
                title={captionsEnabled ? copy.captionsOn : copy.captionsOff}
              >
                CC
              </button>
              <button type="button" onClick={toggleFullscreen} aria-label={copy.fullscreen} title={copy.fullscreen}>
                <Maximize size={19} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StoryVideosPage() {
  const { lang } = useLanguage();
  const copy = STORY_CONTENT[lang];
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const story = copy.stories[activeStoryIndex];

  return (
    <div className="page-wrapper">
      <div className="container">
        <SectionHeader
          badge={copy.badge}
          badgeClass="badge-orange"
          title={copy.title}
          subtitle={copy.subtitle}
        />
        <div className="story-watch-layout">
          <section className="story-video-main">
            <StoryPlayer key={`${lang}-${activeStoryIndex}`} story={story} copy={copy} lang={lang} />
            <h2 className="story-video-title">{story.title}</h2>
            <div className="story-channel-line">
              <span className="story-channel-avatar" aria-hidden="true">🌱</span>
              <strong>{copy.channel}</strong>
              <span>•</span>
              <span>{copy.ageLabel}</span>
              <span>•</span>
              <span>English & ಕನ್ನಡ</span>
            </div>
            <p className="story-video-summary">{story.summary}</p>
            <section className="story-moral">
              <h3>{copy.moralTitle}</h3>
              <div className="story-moral-row everyday">
                <span aria-hidden="true">✅</span>
                <div><small>{copy.everydayLabel}</small><strong>{story.everyday}</strong></div>
              </div>
              <div className="story-moral-row sometimes">
                <span aria-hidden="true">🍟</span>
                <div><small>{copy.sometimesLabel}</small><strong>{story.sometimes}</strong></div>
              </div>
              <p>{story.moral}</p>
            </section>
          </section>

          <aside className="story-playlist" aria-label={copy.playlistTitle}>
            <h2>{copy.playlistTitle}</h2>
            {copy.stories.map((item, index) => (
              <button
                type="button"
                key={item.title}
                className={`story-playlist-item ${activeStoryIndex === index ? 'active' : ''}`}
                onClick={() => setActiveStoryIndex(index)}
                aria-current={activeStoryIndex === index ? 'true' : undefined}
              >
                <span className={`story-thumbnail story-thumb-${index + 1}`} aria-hidden="true">
                  <span>{index === 0 ? '👩‍👧‍👦' : '👨‍👧‍👦'}</span>
                  <span>{index === 0 ? '🥗' : '🍌'}</span>
                  <small>0:{String(item.scenes.length * SCENE_SECONDS).padStart(2, '0')}</small>
                </span>
                <span className="story-playlist-copy">
                  <strong>{item.title}</strong>
                  <span>{copy.channel}</span>
                  <small>{copy.storyLabel} {index + 1} • {copy.ageLabel}</small>
                </span>
              </button>
            ))}
          </aside>
        </div>
      </div>
    </div>
  );
}
