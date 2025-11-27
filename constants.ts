import { Song, Photo } from './types';

// NOTE: In a real deployment, these would be local assets or hosted files.
// Using reliable placeholders for demonstration.
export const BACKGROUND_MUSIC_URL = "https://cdn.pixabay.com/download/audio/2022/11/22/audio_febc508520.mp3?filename=christmas-background-music-126442.mp3"; 

export const PLAYLIST: Song[] = [
  {
    id: '1',
    title: "Jingle Bell Rock",
    note: "The classic vibe!",
    url: "https://cdn.pixabay.com/download/audio/2022/12/19/audio_44783151b7.mp3?filename=jingle-bells-jazzy-style-129699.mp3"
  },
  {
    id: '2',
    title: "Happy Birthday (Jazz)",
    note: "Smooth jazz for a smooth friend.",
    url: "https://cdn.pixabay.com/download/audio/2023/10/24/audio_9855364817.mp3?filename=happy-birthday-jazz-171895.mp3"
  },
  {
    id: '3',
    title: "Winter Wonderland",
    note: "Walking through our memories.",
    url: "https://cdn.pixabay.com/download/audio/2022/01/18/audio_d14f484439.mp3?filename=winter-magic-18867.mp3"
  },
  {
    id: '4',
    title: "Birthday Celebration",
    note: "Let's party!",
    url: "https://cdn.pixabay.com/download/audio/2024/02/16/audio_f551717805.mp3?filename=happy-birthday-2-192667.mp3"
  }
];

export const PHOTOS: Photo[] = [
  { id: '1', url: 'https://picsum.photos/400/400?random=1', caption: 'Holiday Vibes 🎄' },
  { id: '2', url: 'https://picsum.photos/400/400?random=2', caption: 'Birthday Cake 🎂' },
  { id: '3', url: 'https://picsum.photos/400/400?random=3', caption: 'Snow Day ❄️' },
  { id: '4', url: 'https://picsum.photos/400/400?random=4', caption: 'Best Memories ❤️' },
  { id: '5', url: 'https://picsum.photos/400/400?random=5', caption: 'Party Time 🎉' },
  { id: '6', url: 'https://picsum.photos/400/400?random=6', caption: 'Friendship 🌟' },
];

export const SPECIAL_MESSAGE = `
Merry Christmas and Happy Birthday! You're truly special to have a birthday on such a magical day.

While the world celebrates Christmas, I'm celebrating you - your kindness, your laughter, and the joy you bring to everyone around you.

May this doubly special day bring you twice the happiness, twice the love, and twice the wonderful memories.

Thank you for being such an amazing friend through all seasons. Here's to many more Christmas birthdays together!

With warmest wishes for both occasions,
[Your Name]
`;

export const EASTER_EGG_MESSAGE = "You found the secret star! 🌟 You shine brighter than any star on the tree. You are awesome!";