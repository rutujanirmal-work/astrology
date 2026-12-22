import small from '../../../assets/experts/group-960.webp'
import large from '../../../assets/experts/group-1536.webp'

export const GROUP_PHOTO = { small, large }

// Where each expert's face is in the group photo, 0 (left) to 1 (right).
export const FACE_X = { kundli: 0.35, vastu: 0.53, numbers: 0.71, puja: 0.88 }

// What people come to talk about. Only questions here, never answers: those
// belong to the call. `expert` is an id from expertsContent.js.
export const PROBLEMS = [
  {
    topic: 'Career',
    expert: 'kundli',
    question: 'Should I change my job now, or wait?',
    more: ['When will I get a promotion?', 'Is a job or my own work better for me?'],
    call: 'He reads your birth chart, looks at the time you are in now, and talks through your choices with you.',
    ready: 'Birth date, time and place',
    button: 'Talk about my career',
    ask: 'my career',
  },
  {
    topic: 'Marriage',
    expert: 'kundli',
    question: 'Why is my marriage getting delayed?',
    more: ['Is this the right match for me?', 'Our kundlis do not match. What now?'],
    call: 'He reads your chart, or both kundlis if you have a match in mind, and explains what he sees in simple words.',
    ready: 'Birth details, of both people for a match',
    button: 'Talk about my marriage',
    ask: 'my marriage',
  },
  {
    topic: 'Business',
    expert: 'numbers',
    question: 'Why is my business not growing?',
    more: ['Does my business name suit me?', 'Which name should I start with?'],
    call: 'She studies your business name and birth date, listens to your plans, and suggests what suits you.',
    ready: 'Business name and your birth date',
    button: 'Talk about my business',
    ask: 'my business',
  },
  {
    topic: 'Home and family',
    expert: 'vastu',
    question: 'Why is there tension at home?',
    more: ['Is this the right house for us?', 'Can we fix Vastu without breaking walls?'],
    call: 'She goes through the rooms and directions of your home with you, and starts with small changes.',
    ready: 'House plan or a few photos',
    button: 'Talk about my home',
    ask: 'my home and family',
  },
  {
    topic: 'Children',
    expert: 'kundli',
    question: 'Which field is right for my child?',
    more: ['Why does my child not enjoy studies?', 'Will studying abroad suit my child?'],
    call: 'He reads your child’s birth chart and talks with you about their nature, strengths and studies.',
    ready: 'Your child’s birth date, time and place',
    button: 'Talk about my child',
    ask: 'my child',
  },
  {
    topic: 'Puja and muhurat',
    expert: 'puja',
    question: 'Which day is right for our big day?',
    more: ['When should we enter our new home?', 'Which puja do we need, and why?'],
    call: 'He asks about your family and your plans, checks your kundli, and helps you choose the day and the puja.',
    ready: 'Your name, gotra and the month you have in mind',
    button: 'Talk about my puja or date',
    ask: 'a puja or a good date',
  },
]
