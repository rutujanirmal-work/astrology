// Sample team for the demo: replace the photos, names and details with the
// client's. `x` is where the person sits in the photo, 0 (left) to 1 (right).
// assets/experts/group-* (all four together) is used elsewhere.
const files = import.meta.glob(['../../../assets/experts/*.webp', '!**/group-*'], { eager: true, import: 'default' })
const photo = (id, size) => files[`../../../assets/experts/${id}-${size}.webp`]
const photos = (id) => ({ large: photo(id, 1536), small: photo(id, 960), face: photo(id, 'face') })

export const EXPERTS = [
  {
    id: 'kundli',
    x: 0.57,
    photo: photos('kundli'),
    name: 'Devdatt Joshi',
    skill: 'Kundli',
    title: 'Kundli and marriage expert',
    about: 'Reads your birth chart and explains it in plain words, so you know what to do next.',
    expertise: ['Birth chart reading', 'Kundli matching', 'Career and money', 'Dasha and Sade Sati'],
    ready: 'Birth date, time and place',
    meets: 'Call, video or in person',
    speaks: 'Marathi, Hindi, English',
    service: 'a kundli reading',
  },
  {
    id: 'vastu',
    x: 0.56,
    photo: photos('vastu'),
    name: 'Mrunal Kelkar',
    skill: 'Vastu',
    title: 'Vastu expert',
    about: 'Checks the directions of your home, shop or office and suggests small changes first.',
    expertise: ['Home Vastu', 'Shop and office Vastu', 'New house plans', 'Changes without breaking'],
    ready: 'House plan or a few photos',
    meets: 'Site visit or video call',
    speaks: 'Marathi, Hindi, English',
    service: 'a Vastu check',
  },
  {
    id: 'numbers',
    x: 0.58,
    photo: photos('numbers'),
    name: 'Rewa Sardesai',
    skill: 'Numerology',
    title: 'Numerology expert',
    about: 'Finds the numbers and spellings that suit you, and tells you why they fit.',
    expertise: ['Baby names', 'Business names', 'Name spelling', 'Lucky phone numbers'],
    ready: 'Full name and birth date',
    meets: 'Call or video',
    speaks: 'Hindi, English',
    service: 'numerology',
  },
  {
    id: 'puja',
    x: 0.6,
    photo: photos('puja'),
    name: 'Raghunath Shastri',
    skill: 'Puja',
    title: 'Puja and muhurat expert',
    about: 'Performs the puja at your home or online, and explains the meaning of each step.',
    expertise: ['Griha pravesh', 'Satyanarayan puja', 'Navagraha shanti', 'Wedding muhurat'],
    ready: 'Your name, gotra and a date',
    meets: 'At your home or online',
    speaks: 'Marathi, Hindi, Sanskrit',
    service: 'a puja',
  },
]
