// One conversation from first message to notes. Demo content: confirm with the
// client that they share the fee before the call and send notes after it.
export const CALL_EXPERT = 'numbers'

export const BEFORE = {
  title: '1. You send a message',
  chat: [
    { me: true, text: 'Namaste, I want to talk about my business.' },
    { text: 'Namaste! Please send your name, birth date and business name.' },
    { me: true, text: 'Sure. Can we talk in the evening?' },
    { text: 'Yes. We will tell you the time and the fee before the call.' },
  ],
}

export const DURING = {
  title: '2. You talk to the expert',
  text: 'Say everything that is on your mind. Your expert listens first, then explains in simple words.',
}

export const AFTER = {
  title: '3. You get it in writing',
  chat: [
    { text: 'Here is what we talked about today, and what you can do next.' },
    { me: true, text: 'Thank you. Can I ask one more thing?' },
    { text: 'Of course. Just write to us here.' },
  ],
}
