// The eight checks in their usual order: points, plain name, and what a low
// result means in gentle words.
export const GUNAS = [
  { id: 'varna', max: 1, name: 'Work', local: 'Varna', low: 'You may see work and duty in different ways.' },
  { id: 'vashya', max: 2, name: 'Pull', local: 'Vashya', low: 'It may take time to find your natural pull towards each other.' },
  { id: 'tara', max: 3, name: 'Luck', local: 'Tara', low: 'Your good times may come in different years.' },
  { id: 'yoni', max: 4, name: 'Closeness', local: 'Yoni', low: 'You may show love in different ways.' },
  { id: 'maitri', max: 5, name: 'Friendship', local: 'Graha Maitri', low: 'Your minds work differently, so talk often.' },
  { id: 'gana', max: 6, name: 'Nature', local: 'Gana', low: 'Your natures are different, so give each other space.' },
  { id: 'bhakoot', max: 7, name: 'Family', local: 'Bhakoot', low: 'Plan money and family matters together.' },
  { id: 'nadi', max: 8, name: 'Health', local: 'Nadi', low: 'This one has known exceptions, so ask an astrologer.' },
]

/** The usual reading of a total out of 36. */
export function verdict(total) {
  if (total > 32) return 'A very strong match'
  if (total >= 25) return 'A good match'
  if (total >= 18) return 'A fair match'
  return 'Needs a closer look'
}
