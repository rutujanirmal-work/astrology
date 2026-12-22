// One entry per Moon sign, Aries first: the nature classical texts give it, the
// planet that rules it and that planet's weekday.
export const SIGN_FACTS = [
  { nature: 'You act fast and speak from the heart. You like to go first, and your anger passes quickly.', lord: 'mangal', day: 'Tuesday' },
  { nature: 'You are steady and caring, and you love good food and beauty. Once you decide, you rarely change.', lord: 'shukra', day: 'Friday' },
  { nature: 'You are curious and good with words. You learn quickly and enjoy doing two things at once.', lord: 'budh', day: 'Wednesday' },
  { nature: 'You feel deeply and hold your family close. You remember small things that others forget.', lord: 'chandra', day: 'Monday' },
  { nature: 'You are warm, proud and born to lead. You give freely and like your work to be noticed.', lord: 'surya', day: 'Sunday' },
  { nature: 'You notice small things and like to do work well. You help quietly and think before you speak.', lord: 'budh', day: 'Wednesday' },
  { nature: 'You are fair, friendly and good at keeping peace. You see both sides before you decide.', lord: 'shukra', day: 'Friday' },
  { nature: 'You are private, strong and very loyal. You trust slowly, and you do not give up easily.', lord: 'mangal', day: 'Tuesday' },
  { nature: 'You are hopeful and always ready to learn. You speak openly and love to travel.', lord: 'guru', day: 'Thursday' },
  { nature: 'You are patient, and you finish what you start. You take duty seriously and grow with age.', lord: 'shani', day: 'Saturday' },
  { nature: 'You think in your own way and care about others. You need freedom and true friends.', lord: 'shani', day: 'Saturday' },
  { nature: 'You are kind, gentle and full of imagination. You sense what others feel before they say it.', lord: 'guru', day: 'Thursday' },
]

/** The Moon's look in words, from its angle to the Sun (0 new, 180 full). */
export function moonWords(phase) {
  if (phase < 12 || phase > 348) return 'New Moon'
  if (phase > 168 && phase < 192) return 'Full Moon'
  return phase < 180 ? 'Growing Moon' : 'Shrinking Moon'
}
