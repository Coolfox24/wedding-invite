import littleMoments from '../assets/photos/prenup-little-moments.jpg';
import forestPortrait from '../assets/photos/prenup-forest-portrait.jpg';
import woodlandStones from '../assets/photos/prenup-woodland-stones.jpg';
import stoneBridge from '../assets/photos/prenup-stone-bridge.jpg';
import handInHand from '../assets/photos/prenup-hand-in-hand.jpg';

interface StoryPhoto {
  src: string;
  alt: string;
  caption: string;
  rotate?: boolean;
}

interface StoryChapter {
  date: string;
  title: string;
  paragraphs: string[];
  photo?: StoryPhoto;
}

export const loveStoryChapters: StoryChapter[] = [
  {
    date: '4 December',
    title: 'The first message',
    paragraphs: [
      'Sarah liked Matthew’s profile, and Matthew sent the first message. One dating-app match turned into conversations about music, movies, TV series and all the little things we had in common.',
      'Matthew says he fell for Sarah’s voice after hearing one of her song covers. Whatever the secret was, it worked: before long, he was travelling from Canberra to Sydney to meet her. Not bad for someone he’d only met online!',
    ],
    photo: {
      src: littleMoments,
      alt: 'A prenup collage of Matt and Sarah smiling across a picnic table, walking through the forest and holding hands beside a stone wall',
      caption: 'The little moments, together',
    },
  },
  {
    date: '21 December',
    title: 'Our first date',
    paragraphs: [
      'Our first date took us to the Nepean River in Penrith on a sunny, very humid morning. We were far too busy enjoying each other’s company to let the weather spoil it.',
      'From IT and board games to family, conversation came easily. By the time we said goodbye, we were already planning another date before Matthew headed back to Canberra.',
    ],
  },
  {
    date: 'Our second date',
    title: 'Hand in hand in Parramatta',
    paragraphs: [
      'A simple meal at a skewer shop, then a wander through JB Hi-Fi — our kind of day out. Somewhere between browsing gadgets and enjoying each other’s company, we started holding hands. It was becoming clear that this was something special.',
    ],
  },
  {
    date: '4 January',
    title: 'Officially us',
    paragraphs: [
      'We made it official! Canberra and Sydney still stood a few hours apart, but we kept making time for each other. A little distance wasn’t going to get in the way of what we were building.',
    ],
    photo: {
      src: forestPortrait,
      alt: 'Matt and Sarah standing on fern-lined stone steps during their prenup session',
      caption: 'Our next chapter, side by side',
    },
  },
  {
    date: '26 January',
    title: 'The Blue Mountains, and a very good pavlova',
    paragraphs: [
      'The beautiful Blue Mountains set the scene for our first date as a couple. There was time together, lovely scenery, and Sarah’s introduction to Matthew’s mum’s homemade pavlova. It was so good that it absolutely deserves its own mention.',
    ],
  },
  {
    date: '14 February',
    title: 'Our first Valentine’s Day',
    paragraphs: [
      'Our first Valentine’s Day together was another lovely reason to celebrate each other and the relationship we were building. Nothing complicated — just something simple, happy and ours.',
    ],
  },
  {
    date: '15 February',
    title: 'Meeting Sarah’s family',
    paragraphs: [
      'Matthew met Sarah’s family in Sydney, including her Ate MJ and her husband. There were lovely conversations, plenty of laughs and, happily, a very warm welcome. He passed the family introduction with flying colours!',
    ],
  },
  {
    date: '22 February',
    title: 'Meeting Matthew’s family',
    paragraphs: [
      'Then it was Sarah’s turn to meet Matthew’s parents. Their warmth and kindness made her feel at home straight away. More laughter, more lovely conversations, and another family introduction happily complete.',
    ],
  },
  {
    date: '2 May',
    title: 'Our first adventure together',
    paragraphs: [
      'Our first trip together took us to the Gold Coast, travelling with Matthew’s brother and Sarah’s friend. Matthew helped make one of Sarah’s dreams come true with some seriously thrilling rides — and she loved every adrenaline-filled minute.',
      'Birthday surprises and being spoiled by Matthew’s family made an already special week even sweeter. It was a trip full of adventures, surprises and memories to keep.',
    ],
    photo: {
      src: woodlandStones,
      alt: 'Matt and Sarah embracing on stone steps surrounded by a lush woodland canopy during their prenup session',
      caption: 'A little adventure among the trees',
      rotate: true,
    },
  },
  {
    date: '24 July',
    title: 'The big question',
    paragraphs: [
      'Matthew asked the question that changed everything, and Sarah said yes. Our next chapter had begun.',
      'We spent 25 July in the Blue Mountains, enjoying being newly engaged and getting used to “fiancé” and “fiancée.” Soon, our families were celebrating the wonderful news with us.',
    ],
    photo: {
      src: stoneBridge,
      alt: 'Matt holding Sarah’s hand as they pose beside a stone bridge in the forest during their prenup session',
      caption: 'Hand in hand, towards forever',
      rotate: true,
    },
  },
  {
    date: '31 October',
    title: 'A gentleman’s promise',
    paragraphs: [
      'As we prepared for marriage, Matthew met Sarah’s parents to ask for their blessing. He also wanted to spend time with her family and relatives, learn more about her culture and understand the people and experiences that shaped her.',
      'It was a thoughtful and meaningful gesture: a promise to build a future together, with both of our families part of the story.',
    ],
  },
  {
    date: '4 January',
    title: 'Our first anniversary',
    paragraphs: [
      'One year since we became “us,” and our last anniversary before becoming husband and wife. From that first message to preparing for our vows, what a journey it has been.',
    ],
  },
  {
    date: '2 February',
    title: 'Forever starts here',
    paragraphs: [
      'Before God and the people we love, we begin our life as husband and wife. From a simple message to shared playlists, board games, JB Hi-Fi visits and long-distance drives, every little moment has brought us here.',
      'And now, our next adventure begins. No more boyfriend and girlfriend — just husband and wife, and a lifetime ahead of us.',
    ],
    photo: {
      src: handInHand,
      alt: 'A prenup collage of Matt and Sarah walking together, a close-up of their joined hands and portraits among the ferns',
      caption: 'A lifetime of moments still to come',
    },
  },
];
