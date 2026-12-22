// Ashtakoota Gun Milan: eight checks between two birth Moons, 36 points.
// Tables follow vedicmarga.com/guna-milan-explained; the animal grid was
// compared on nrihearts.com/yoni-matching and a second published copy, which
// differ only on horse and deer (1 here). Almanacs vary by a point or two.

// Per sign, Aries first
const VARNA = [3, 2, 1, 4, 3, 2, 1, 4, 3, 2, 1, 4]
const LORDS = ['mangal', 'shukra', 'budh', 'chandra', 'surya', 'budh', 'shukra', 'mangal', 'guru', 'shani', 'shani', 'guru']
// Per nakshatra, Ashwini first
const ANIMAL = [0, 1, 2, 3, 3, 4, 5, 2, 5, 6, 6, 7, 8, 9, 8, 9, 10, 10, 4, 11, 12, 11, 13, 0, 13, 7, 1]
const GANA = [0, 1, 2, 1, 0, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0, 2, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0]
const NADI = [0, 1, 2, 2, 1, 0]

// Rows are the bride, columns the groom
// four-footed, human, water, wild (Leo), insect (Scorpio)
const VASHYA_POINTS = [
  [2, 1, 1, 0.5, 1],
  [1, 2, 0.5, 0, 1],
  [1, 0.5, 2, 1, 1],
  [0, 0, 0, 2, 0],
  [1, 1, 1, 0, 2],
]
// gentle (Deva), human (Manushya), strong-willed (Rakshasa)
const GANA_POINTS = [[6, 5, 1], [6, 6, 0], [0, 0, 6]]
// horse, elephant, sheep, serpent, dog, cat, rat, cow, buffalo, tiger, deer, monkey, mongoose, lion
export const ANIMAL_POINTS = [
  '42232221011321', '24332222312320', '23421213312031', '33242111122202', '22124212210211', '22212402213321', '22111042222212',
  '12312224303221', '03312223412221', '11121120141121', '12220323214221', '33022322212432', '22301212222342', '10121121111224',
].map((row) => [...row].map(Number))

// How each planet regards the others; any not listed is neutral
const FRIENDS = {
  surya: ['chandra', 'mangal', 'guru'], chandra: ['surya', 'budh'], mangal: ['surya', 'chandra', 'guru'], budh: ['surya', 'shukra'],
  guru: ['surya', 'chandra', 'mangal'], shukra: ['budh', 'shani'], shani: ['budh', 'shukra'],
}
const RIVALS = {
  surya: ['shukra', 'shani'], chandra: [], mangal: ['budh'], budh: ['chandra'],
  guru: ['budh', 'shukra'], shukra: ['surya', 'chandra'], shani: ['surya', 'chandra', 'mangal'],
}
const regard = (a, b) => (a === b || FRIENDS[a].includes(b) ? 2 : RIVALS[a].includes(b) ? 0 : 1)
const FRIENDSHIP_POINTS = [0, 0.5, 1, 3, 4, 5] // rival + rival ... friend + friend

function vashya({ sign, longitude }) {
  const firstHalf = longitude % 30 < 15
  if (sign === 8) return firstHalf ? 1 : 0
  if (sign === 9) return firstHalf ? 0 : 2
  return [0, 0, 1, 2, 3, 1, 1, 4, null, null, 1, 2][sign]
}

function friendship(a, b) {
  const [low, high] = [regard(a, b), regard(b, a)].sort()
  if (low === 0) return FRIENDSHIP_POINTS[high]
  return FRIENDSHIP_POINTS[low + high + 1]
}

// Counting from one star to the other, the 3rd, 5th and 7th of every nine are weak
const tara = (from, to) => ([3, 5, 7].includes((((to - from + 27) % 27) + 1) % 9) ? 0 : 1.5)

/** Points for a bride and a groom, each a result of birthMoon(). */
export function gunMilan(bride, groom) {
  const apart = (groom.sign - bride.sign + 12) % 12
  const points = {
    varna: VARNA[groom.sign] >= VARNA[bride.sign] ? 1 : 0,
    vashya: VASHYA_POINTS[vashya(bride)][vashya(groom)],
    tara: tara(bride.star, groom.star) + tara(groom.star, bride.star),
    yoni: ANIMAL_POINTS[ANIMAL[bride.star]][ANIMAL[groom.star]],
    maitri: friendship(LORDS[bride.sign], LORDS[groom.sign]),
    gana: GANA_POINTS[GANA[bride.star]][GANA[groom.star]],
    bhakoot: [1, 4, 5, 7, 8, 11].includes(apart) ? 0 : 7, // 2/12, 5/9 and 6/8 apart
    nadi: NADI[bride.star % 6] === NADI[groom.star % 6] ? 0 : 8,
  }
  return { points, total: Object.values(points).reduce((a, b) => a + b) }
}
