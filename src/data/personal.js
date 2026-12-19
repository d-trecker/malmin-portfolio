// Personal work: one card per category, in the order shown on the page.
// Each photo is [file name, alt text]; the first one is the card's cover.
// Files live in public/images/personal/<folder>/, with small copies in thumbs/.
const categories = [
  {
    folder: 'character-design',
    title: 'Character Design',
    size: 'feature',
    fit: 'contain',
    coverBg: '#efe6e4',
    photos: [
      ['gothtille', 'Character in a black and white gown shaped like a gothic mansion'],
      ['dainty-dove', 'Dainty Dove character design'],
      ['koi', 'Koi-inspired character design'],
      ['valentines', 'Valentine’s-themed character design'],
      ['wedding', 'Wedding-themed character design'],
      ['lucia-front', 'Lucia character design, front view'],
      ['lucia-back', 'Lucia character design, back view'],
      ['dtiys-reference', 'Reference sheet with two character designs'],
      ['eeveelutions', 'Nine characters inspired by Eevee and its evolutions'],
      ['eevee', 'Eevee-inspired character design'],
      ['jolteon', 'Jolteon-inspired character design'],
      ['flareon', 'Flareon-inspired character design'],
      ['espeon', 'Espeon-inspired character design'],
      ['umbreon', 'Umbreon-inspired character design'],
      ['leafeon', 'Leafeon-inspired character design'],
      ['glaceon', 'Glaceon-inspired character design'],
      ['sylveon', 'Sylveon-inspired character design'],
      ['gengar', 'Gengar-inspired character design'],
      ['milotic', 'Milotic-inspired character design'],
      ['polteageist', 'Polteageist-inspired character design'],
      ['rarity', 'Rarity-inspired character design'],
      ['mcdonalds', 'McDonald’s-inspired character design'],
      ['dennys', 'Denny’s-inspired character design'],
      ['taco-belle', 'Taco Belle character design'],
    ],
    videos: [
      ['rarity-timelapse', 'Rarity-inspired drawing timelapse'],
      ['peach-timelapse', 'Princess Peach-inspired drawing timelapse'],
      ['vaporeon-timelapse', 'Vaporeon-inspired drawing timelapse'],
    ],
  },
  {
    folder: 'coloso-class',
    title: 'Coloso Class',
    coverPosition: '50% 32%',
    photos: [
      ['final-illustration', 'Finished illustration from the Coloso class'],
      ['clothing-workshop', 'Clothing workshop character sheet in three stages'],
    ],
  },
  {
    folder: 'fan-art',
    title: 'Fan Art',
    coverPosition: '50% 30%',
    photos: [
      ['sailor-moon', 'Sailor Moon fan art'],
      ['maomao', 'Maomao fan art'],
    ],
  },
  {
    folder: 'books',
    title: 'Books',
    photos: [
      ['shadow-of-the-god-tree-cover', 'Shadow of the God Tree book cover'],
      ['shadow-of-the-god-tree-illustration', 'Shadow of the God Tree cover illustration'],
      ['shadow-of-the-god-tree-logos', 'Gold logo designs for Shadow of the God Tree'],
      ['fairy-tale-artbook', 'Fairy Tale artbook cover'],
    ],
  },
  {
    folder: 'makeup',
    title: 'Makeup',
    photos: [
      ['heartbreaker-cover', 'Heartbreaker eyeshadow palette artwork'],
      ['heartbreaker-colors', 'Heartbreaker eyeshadow palette colors'],
      ['alchemist-cover', 'Alchemist eyeshadow palette artwork'],
      ['alchemist-colors', 'Alchemist eyeshadow palette colors'],
    ],
  },
  {
    folder: 'enamel-pins',
    title: 'Enamel Pin Design',
    coverPosition: '50% 45%',
    photos: [
      ['finished-pin', 'Finished enamel pin'],
      ['pin-design', 'Enamel pin design'],
      ['pin-process', 'Enamel pin production breakdown'],
    ],
  },
  {
    folder: 'fashion-design',
    title: 'Fashion Design',
    coverPosition: '50% 8%',
    photos: [
      ['kimono-4-finished', 'Finished kimono and dress'],
      ['kimono-1-concept', 'Kimono concept sketch'],
      ['kimono-2-planning', 'Kimono pattern and design planning'],
      ['kimono-3-sampling', 'Kimono production and sampling'],
      ['beret', 'Embroidered beret hat'],
      ['messenger-bag-sample', 'Messenger bag sample'],
      ['messenger-bag-design', 'Messenger bag design'],
    ],
  },
  {
    folder: 'car-wraps',
    title: 'Car Wraps',
    fit: 'contain',
    coverBg: '#ffffff',
    photos: [
      ['car-wrap-2027', '2027 car wrap design'],
      ['car-wrap-2024', '2024 car wrap design'],
    ],
  },
  {
    folder: 'conventions',
    title: 'Convention Appearances',
    coverPosition: '50% 30%',
    photos: [
      ['doujima-singapore', 'Booth at Doujima in Singapore'],
      ['navia', 'Navia illustration'],
      ['navia-progress', 'Navia illustration in progress'],
      ['axl-menu-1', 'Convention menu: large foil prints'],
      ['axl-menu-2', 'Convention menu: cards and acrylic stands'],
      ['axl-menu-3', 'Convention menu: small foil prints, makeup and artbook'],
      ['axl-menu-4', 'Convention menu: stickers and cards'],
    ],
  },
]

export const personalWork = categories.map(({ folder, photos, videos = [], ...card }) => {
  const dir = `images/personal/${folder}`
  const image = ([file, alt]) => ({
    src: `${dir}/${file}.jpg`,
    thumb: `${dir}/thumbs/${file}.jpg`,
    alt,
  })
  const [cover, ...more] = [
    ...photos.map(image),
    ...videos.map(video => ({ ...image(video), video: `${dir}/${video[0]}.mp4` })),
  ]

  return {
    id: folder,
    ...card,
    cover: cover.src,
    coverAlt: cover.alt,
    coverThumb: cover.thumb,
    more,
    noun: 'pieces',
  }
})
