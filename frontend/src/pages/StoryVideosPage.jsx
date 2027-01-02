import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { useLanguage } from '../services/LanguageContext';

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
        videoSrc: 'video1.mp4',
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
        videoSrc: 'video2.mp4',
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
        videoSrc: 'video1.mp4',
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
        videoSrc: 'video2.mp4',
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

function StoryPlayer({ story, copy }) {
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, '');
  const videoUrl = `${baseUrl}/videos/${story.videoSrc}`;

  return (
    <div className="story-player-frame" aria-label={copy.videoLabel}>
      <video
        className="story-native-video"
        src={videoUrl}
        controls
        preload="metadata"
        playsInline
        aria-label={story.title}
      >
        {copy.videoLabel}
      </video>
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
            <StoryPlayer key={`${lang}-${activeStoryIndex}`} story={story} copy={copy} />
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
                  <small>{copy.storyLabel} {index + 1}</small>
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
