// The four photos beside the questions, cut by scripts/optimize-consult.py
const files = import.meta.glob('../../../assets/consult/*.webp', { eager: true, import: 'default' })
const photo = (id, alt) => ({ id, alt, src: files[`../../../assets/consult/${id}.webp`] })
export const CONSULT_PHOTOS = [
  photo('couple', 'An astrologer explains a kundli to a couple'),
  photo('phone', 'An astrologer talks to a client on the phone'),
  photo('family', 'An astrologer talks with a mother and her son'),
  photo('desk', 'A client asks an astrologer about her work'),
]

// What people want to know before they book. These cover the service only,
// never someone's own problem: that belongs to the call.
// Demo content: confirm the promises about fees and privacy with the client.
export const FAQS = [
  {
    q: 'What if I do not know my birth time?',
    a: 'You can still talk to us. Ask your family or check your birth certificate first. A rough time also helps. Your expert will tell you what can be read without it.',
  },
  {
    q: 'How much does a call cost?',
    a: 'It depends on your topic and the expert. We tell you the full fee on WhatsApp before the call, so you can decide first.',
  },
  {
    q: 'What if my kundli shows something bad?',
    a: 'Every kundli has easy times and hard times. Your expert will explain both calmly and in simple words. We never use fear to sell you anything.',
  },
  {
    q: 'Will I have to buy a stone or do a puja?',
    a: 'No. If your expert suggests one, they will explain why. You can take your time, and you can always say no.',
  },
  {
    q: 'Will you keep my details private?',
    a: 'Yes. Your birth details and what you tell us stay between you and your expert.',
  },
  {
    q: 'Can astrology tell me exactly what will happen?',
    a: 'No one can promise that. Think of it as advice that helps you decide. For health, legal or money matters, please also ask a doctor, a lawyer or a money expert.',
  },
]
