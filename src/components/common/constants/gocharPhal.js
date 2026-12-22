// GOCHAR PHAL (transit results): what each planet is said to bring in each
// house, counted from the visitor's Moon sign. 9 planets x 12 houses = 108.
//
// The meanings come from two classical texts, retold in our own simple words:
//   BS = Brihat Samhita, chapter 104 (Varahamihira; N. C. Iyer translation, 1884)
//        https://www.wisdomlib.org/hinduism/book/brihat-samhita/d/doc229368.html
//   PD = Phaladeepika, chapter 26 (Mantreswara), verses 2-24
//        https://www.siva.sh/phaladeepika/26
// These are traditional beliefs, not statistics: never write "true for 90% of
// people" or "guaranteed" on the site.
//
// tone:    good    = both texts call it good
//          careful = both texts call it difficult
//          mixed   = the texts disagree, or good and bad come together
// meaning: what the texts say, in short (for us and for the astrologer)
// lines:   what the visitor reads. The Moon has three, because it stays about
//          2.25 days in a house; one is picked per day.
//
// House 1 is the first item of each list. To change the text, edit `lines`.
// Keep it gentle: no illness, death, violence or fear, only advice.

const phal = (tone, meaning, ...lines) => ({ tone, meaning, lines })

export const GOCHAR_PHAL = {
  // Daily. BS 8-10, PD 12
  chandra: [
    phal('good', 'Comfort, good food, a good start', 'Your mind feels light today. Keep some time for yourself.', 'A day for good food and rest. Take care of yourself.', 'You will feel like starting something new. Begin with a small step.'),
    phal('careful', 'Spending, less respect, obstacles', 'Think twice before you spend. Savings will help you today.', 'Speak kindly. Do not let a small matter grow big.', 'Check your money today. Avoid lending to others.'),
    phal('good', 'Success, wealth, new clothes', 'Courage is with you today. Make that call you have been putting off.', 'Your effort can pay off. Do the work you kept delaying.', 'A good day for shopping or a short trip.'),
    phal('careful', 'Unease, irritation', 'You may feel a little restless. Time at home will calm you.', 'Stay away from arguments. You will feel lighter by evening.', 'Leave big decisions for tomorrow. Do only what is needed today.'),
    phal('careful', 'Low mood, obstacles in work', 'Work may move slowly. Pick one task and finish it.', 'If your heart feels heavy, talk to someone close.', 'If something blocks your way, do not rush. Tomorrow will be easier.'),
    phal('good', 'Wealth, comfort, rivals go quiet', 'Stuck work can get done today. Start early.', 'What looked hard will feel easy today. Trust yourself.', 'A good day to settle an old account or disagreement.'),
    phal('good', 'Happiness, respect, good food, wealth', 'Relationships feel sweet today. Spend time with your partner.', 'People will respect your words today. Do not skip a meeting.', 'Good food and good talks with loved ones are likely.'),
    phal('careful', 'Unexpected events, worry', 'Go slow today. It is not a day for new risks.', 'Plans may change suddenly. Keep some extra time.', 'Do not take words to heart. It will look different tomorrow.'),
    phal('careful', 'Tiredness, a heavy mind', 'You may feel tired. Take short breaks through the day.', 'Advice from an elder will help today. Do ask once.', 'Visit a temple or get some fresh air. Your mind will feel lighter.'),
    phal('good', 'Success at work, your word is followed', 'Your hard work will show. A good day to speak to your senior.', 'People will agree with you today. Share your idea.', 'Finish the work you left halfway. You may be praised for it.'),
    phal('good', 'Joy, new friends, wealth', 'Good news may come. Stay close to your friends.', 'You may meet people who can help you later. Be open.', 'A chance to gain may appear. Read the terms carefully.'),
    phal('careful', 'Expenses', 'Watch your spending. Buy only what you need.', 'A quiet day will suit you. Sleep early tonight.', 'Drive calmly and be careful with online payments.'),
  ],

  // About a month. BS 5-7, PD 9-11
  surya: [
    phal('careful', 'Tiredness, spending, irritation, travel', 'A busy month with a lot of running around. Plan your rest too.'),
    phal('careful', 'Money loss, being deceived', 'Do not trust too quickly in money matters. Read papers before you sign.'),
    phal('good', 'New position, income, happiness', 'A new chance or role may come. Step forward and say yes.'),
    phal('careful', 'Less comfort at home', 'Be patient at home. Kind words will settle things faster.'),
    phal('careful', 'Restless mind, opposition', 'Your mind may wander. Finish one important task first each day.'),
    phal('good', 'Rivals lose, sorrow goes away', 'An old worry may end. Clear your stuck work this month.'),
    phal('careful', 'Tiring travel, less respect', 'Keep ego out of your relationship. Plan travel without a rush.'),
    phal('careful', 'Worry, quarrels, trouble with authority', 'Keep your papers in order. Staying out of arguments is wise.'),
    phal('careful', 'Opposition, distance from family, low mood', 'Results may come late. Keep going and stay in touch with family.'),
    phal('good', 'A big task succeeds', 'A month to complete something big. Start what you have been planning.'),
    phal('good', 'Position, honour, wealth', 'Respect and income can both grow. Let people see your work.'),
    phal('careful', 'Expenses, friction with friends; only honest ways work', 'Make a budget this month. The honest way is the one that works.'),
  ],

  // About six weeks. BS 11-18, PD 13-16
  mangal: [
    phal('careful', 'Trouble, hot temper', 'You may get angry quickly. Pause before you reply.'),
    phal('careful', 'Harsh words, quarrels, money loss', 'Keep your words soft. Keep your valuables safe.'),
    phal('good', 'Success in everything, wealth', 'Energy and courage are both with you. Take up the hard task now.'),
    phal('careful', 'Trouble through relatives, wrong company', 'Take property and home decisions slowly. Ask the right people.'),
    phal('careful', 'Worry about children, restlessness', 'Listen closely to your children. Avoid shortcuts.'),
    phal('good', 'Quarrels end, victory, wealth', 'You can stay ahead of the competition. A good time to settle old disputes.'),
    phal('careful', 'Arguments with spouse', 'Small things may turn into arguments at home. Listen first, then speak.'),
    phal('careful', 'Loss of money and respect', 'Drive and use tools with care. Avoid loans and risky moves.'),
    phal('careful', 'Weakness, less respect', 'Your pace may be slow, and that is fine. Save energy for what matters.'),
    phal('mixed', 'BS: much wealth. PD: efforts fail, tiredness', 'It takes more effort, but it can pay well. Keep one goal at a time.'),
    phal('good', 'Success, fame, gain of land', 'Gains and recognition are both possible. Property talks can move ahead.'),
    phal('careful', 'Many expenses, friction at home', 'Sudden expenses may come. Keep some money aside and stay calm.'),
  ],

  // About three to four weeks. BS 19-24, PD 17
  budh: [
    phal('careful', 'Money loss through bad advice', 'Not all advice is good. Check it yourself before you invest.'),
    phal('good', 'Money gain (BS: some disgrace too)', 'A good time to earn. Just choose your words with care.'),
    phal('mixed', 'BS: new friends, but fear too. PD: fear of rivals', 'You will make new friends, but do not share every secret.'),
    phal('good', 'Family grows, money comes in', 'There may be a reason to celebrate at home. Plan something with family.'),
    phal('careful', 'Friction with spouse and children', 'If there is a misunderstanding at home, talk about it the same day.'),
    phal('good', 'Success, fame, liked by all', 'People will praise your work. A good time for interviews or presentations.'),
    phal('careful', 'Misunderstandings, quarrels', 'A message can be misread. Discuss important things in person or on a call.'),
    phal('good', 'Success, wealth, happiness', 'Your mind is sharp and work gets done. Finish that pending plan.'),
    phal('careful', 'Obstacles in work', 'Small mistakes in papers or emails are possible. Check twice before sending.'),
    phal('good', 'Wealth, happiness, rivals go quiet', 'Happy days at work and at home. Start talks on a new deal.'),
    phal('good', 'Wealth, friends, good news', 'Good news and gains are likely. Your contacts will bring work.'),
    phal('careful', 'Fear of losing respect', 'Stay away from gossip. Share your plan only after it is done.'),
  ],

  // About three to four weeks. BS 32-38, PD 21-22
  shukra: [
    phal('good', 'Pleasure, fine clothes, comfort', 'A time to dress well and enjoy life. You will feel cheerful.'),
    phal('good', 'Wealth, a happy family', 'Happiness can come from both money and family.'),
    phal('good', 'Prosperity, respect, influence', 'Your influence grows. People will want to connect with you.'),
    phal('good', 'Happiness, more friends', 'Friends and guests will bring joy to your home.'),
    phal('good', 'Happiness, children, friends, wealth', 'A lovely time for love and family. Say what is in your heart.'),
    phal('careful', 'Less respect, an unwanted event', 'Avoid spending just to impress. Be clear in your relationships.'),
    phal('careful', 'Trouble for the spouse, strain in relationships', 'Your partner needs your time. Listen to them first.'),
    phal('good', 'Wealth, home, items of comfort', 'Something nice for your home or comfort may come.'),
    phal('good', 'Happiness, wealth, good deeds', 'Joy and luck are with you. Help someone, it will feel good.'),
    phal('careful', 'Quarrel, less respect', 'Keep personal matters out of work. Do not stretch an argument.'),
    phal('good', 'Gain through friends, safety', 'Friends can bring you gains. Call an old friend.'),
    phal('mixed', 'BS: little comes. PD: money gain', 'Money comes in and also goes on hobbies. Save first, then shop.'),
  ],

  // About a year. BS 25-31, PD 18-20
  guru: [
    phal('careful', 'Spending, change of place, friction', 'Changes and expenses may both come. Take advice before big decisions.'),
    phal('good', 'Wealth, happy home, your word carries weight', 'A good time for money and family. People will value what you say.'),
    phal('careful', 'Change of position, obstacles in work', 'Work may face delays. Build your skills, they will help you later.'),
    phal('careful', 'Trouble through relatives', 'Home matters need patience. Expect less from relatives and talk more.'),
    phal('good', 'Children, prosperity, good company', 'A good time for studies, children and new beginnings.'),
    phal('careful', 'Low mood, trouble from rivals or relatives', 'Share what is on your mind with someone close. Good daily habits will help.'),
    phal('good', 'Happy marriage, good journeys, wealth', 'A good time for marriage and partnerships. Take the talks forward.'),
    phal('careful', 'Tiring travel, money loss', 'Avoid new loans and big risks. This is a time to move with care.'),
    phal('good', 'Full prosperity, success at work', 'Luck can be on your side. Start working on your big dream.'),
    phal('careful', 'Position and money affected, change of place', 'Do not change jobs in a hurry. Confirm the new offer first.'),
    phal('good', 'New position, honour, wealth returns', 'Gains, respect and new chances are likely. Pending money may come.'),
    phal('careful', 'Sorrow, worry about property', 'Think twice about property and big expenses. Helping others will bring you peace.'),
  ],

  // About 2.5 years. BS 39-45, PD 22-23
  shani: [
    phal('careful', 'Loneliness, tiredness, less money', 'You may carry more responsibility. Keep a daily routine and stay close to family.'),
    phal('careful', 'Less comfort; money does not stay', 'Money will come, so learn to hold it. Build a saving habit now.'),
    phal('good', 'Job, position, wealth, influence', 'Your hard work can finally pay off, with growth in job and position.'),
    phal('careful', 'Distance from loved ones, suspicion', 'Give time to your home. If you have a doubt, ask directly.'),
    phal('careful', 'Worry about children, confusion, quarrels', 'Avoid big decisions when you are confused. Be patient with children.'),
    phal('good', 'Happiness all round, rivals go quiet', 'Old difficulties can stay behind you. Steady effort will win.'),
    phal('careful', 'Distance in relationships, travel', 'Relationships need time. Make space for your partner between work.'),
    phal('careful', 'Less money, fewer friends', 'A time to move with care. Keep your papers, savings and routine in order.'),
    phal('careful', 'Obstacles in good work, low mood', 'Trust effort more than luck. Take care of the elders at home.'),
    phal('careful', 'Work comes, but name and money suffer', 'Work will come, but praise may be late. Stay honest and your name stays safe.'),
    phal('good', 'Happiness, wealth, special honour', 'Strong chances of money and respect. The best time for long-term plans.'),
    phal('careful', 'Wasted effort, money loss, worry', 'Expenses and running around may grow. Drop the work that is not needed.'),
  ],

  // About 1.5 years. PD 24 (BS chapter 104 has no Rahu)
  rahu: [
    phal('careful', 'Health and mind affected', 'Many thoughts may keep you busy. Keep your sleep and routine steady.'),
    phal('careful', 'Money loss', 'Stay away from get-rich-quick schemes.'),
    phal('good', 'Happiness', 'Your courage grows. New methods and new people will help.'),
    phal('careful', 'Sorrow', 'Put peace at home first. Think well before moving house.'),
    phal('careful', 'Money loss', 'Avoid betting and guesswork in investments. Focus on learning.'),
    phal('good', 'Happiness', 'You can stay ahead in competition and difficult work.'),
    phal('careful', 'Loss', 'Put everything in writing in a partnership. Keep the trust in your relationship.'),
    phal('careful', 'Great danger (PD); we only write a caution', 'Sudden changes may come. Keep insurance and important papers ready.'),
    phal('careful', 'Loss', 'Do not trust every new guru or tip at once. Test it yourself.'),
    phal('good', 'Gain', 'A different path can bring gains in your career. Watch for new openings.'),
    phal('good', 'Happiness', 'New ways to earn may open. Your circle of friends will grow.'),
    phal('careful', 'Expenses', 'Keep an eye on spending and screen time. Give your mind some rest.'),
  ],

  // About 1.5 years. WEAKEST SOURCE: PD 2 only says Ketu acts like the Sun, so
  // the tones follow the Sun's houses. Ask the astrologer to check these first.
  ketu: [
    phal('careful', 'Like the Sun: tiredness', 'You may want to be alone. Meditation and yoga will feel good.'),
    phal('careful', 'Like the Sun: less money', 'Spend both money and words with care.'),
    phal('good', 'Like the Sun: happiness, progress', 'Courage comes from within. Work you start alone can still take off.'),
    phal('careful', 'Like the Sun: less comfort at home', 'You may feel away from home life. Keep some family time every day.'),
    phal('careful', 'Like the Sun: restlessness', 'Give a little more attention to children and studies.'),
    phal('good', 'Like the Sun: rivals go quiet', 'An old problem may sort itself out.'),
    phal('careful', 'Like the Sun: less respect', 'If you feel distant from your partner, take the first step.'),
    phal('careful', 'Like the Sun: worry', 'Avoid haste. Check everything one more time.'),
    phal('careful', 'Like the Sun: low mood', 'Prayer will feel good. Keep talking to your father and teachers.'),
    phal('good', 'Like the Sun: work succeeds', 'Work done quietly will bring results.'),
    phal('good', 'Like the Sun: honour, wealth', 'A sudden gain is possible. Put it into savings.'),
    phal('careful', 'Like the Sun: expenses', 'Watch your expenses. Service and meditation will bring peace.'),
  ],
}

// Saturn's special periods, by its house from the Moon sign.
export const SHANI_PERIODS = {
  12: { name: 'Sade Sati', phase: 1, line: 'Expenses and duties start to grow. Savings and patience make this time easier.' },
  1: { name: 'Sade Sati', phase: 2, line: 'The time that asks for the most effort. Those who stay honest and steady come out stronger.' },
  2: { name: 'Sade Sati', phase: 3, line: 'The load slowly gets lighter. Take care with money and with words.' },
  4: { name: 'Shani Dhaiya', line: 'Balance home and work. Avoid quick decisions.' },
  8: { name: 'Shani Dhaiya', line: 'Move with care. Your routine and savings will support you.' },
}
