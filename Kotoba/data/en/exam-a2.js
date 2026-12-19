// Banco del simulacro A2 de inglés, con las partes del A2 Key de Cambridge. Todo es material original.
// En las preguntas de opciones la correcta es la 0 (se barajan al usarlas), salvo en los «match», que guardan la letra.

// Reading Part 1: avisos y mensajes cortos (6 de 14).
export const SIGNS_A2 = [
  { text: 'Staff only beyond this point', options: ['Customers can’t go past here.', 'All the staff are busy now.', 'You must wait here for a member of staff.'] },
  { text: 'Hi Jess, my flight’s been cancelled, so I won’t be home until tomorrow. Could you feed the cat? Nora', options: ['Nora wants Jess to look after her pet.', 'Nora is arriving home later today.', 'Nora is going to miss her flight.'] },
  { text: 'SWIMMING POOL\nChildren’s lessons moved to Thursday this week. Pool closed Wednesday for repairs.', options: ['There are no lessons on Wednesday this week.', 'The pool is closed all week.', 'Lessons will always be on Thursdays from now on.'] },
  { text: 'You don’t have to book, but the restaurant is often full on Fridays.', options: ['It’s a good idea to book on Fridays.', 'You can’t eat here on Fridays.', 'You must always book a table.'] },
  { text: 'FOR SALE: girl’s bike, hardly used. £40 or nearest offer. Call after 6 pm.', options: ['The bike is almost new.', 'The price can’t change.', 'You can phone at any time.'] },
  { text: 'Tom — I’ve borrowed your charger because mine’s broken. I’ll give it back tonight. Ellie', options: ['Ellie will return something to Tom today.', 'Ellie has broken Tom’s charger.', 'Ellie wants to borrow something from Tom.'] },
  { text: 'Keep this medicine in the fridge. Do not use after 30 June.', options: ['You must keep this medicine cold.', 'You should finish this medicine in July.', 'You must take this medicine with cold water.'] },
  { text: 'Students who need a new library card should bring a photo to reception.', options: ['You need a photo to get a new card.', 'Reception will take your photo.', 'All students must get a new card.'] },
  { text: 'Museum café: 10% off for visitors with a ticket', options: ['Visitors with a ticket pay less in the café.', 'You need a ticket to enter the café.', 'Museum tickets are cheaper this week.'] },
  { text: 'Dear parents, the school trip costs £12. Please don’t send cash: pay on the website by Friday.', options: ['Parents must pay online.', 'The trip is on Friday.', 'Children should bring £12 to school.'] },
  { text: 'Passengers with large suitcases: please use the lift, not the escalator.', options: ['Take the lift if you have big luggage.', 'You can’t travel with a large suitcase.', 'The escalator isn’t working.'] },
  { text: 'Sam, are you still coming running tomorrow? If it rains, we could go to the gym instead. Let me know! Ali', options: ['Ali has another plan if the weather is bad.', 'Ali can’t go running tomorrow.', 'Ali prefers the gym to running.'] },
  { text: 'Buy two T-shirts and get the cheaper one half price!', options: ['You save money if you buy two T-shirts.', 'All T-shirts are half price.', 'You get a free T-shirt.'] },
  { text: 'This door is alarmed. Use only in an emergency.', options: ['You mustn’t normally open this door.', 'This door is broken.', 'This door is always open.'] },
];

// Reading Part 2: tres personas (A, B, C) y siete preguntas. [pregunta, letra correcta 0-2].
export const MATCH_A2 = [
  {
    id: 'm1', title: 'Three young chefs', names: ['Priya', 'Callum', 'Zoe'],
    texts: [
      'I started cooking when I was nine because my parents worked late. My grandmother taught me on video calls from India! Last year I won a national competition with a vegetable curry. I’m studying science at school now, and I don’t want to be a chef. I’d like to be a doctor, but I’ll always cook for my friends.',
      'I didn’t use to like cooking at all. Then I got a Saturday job washing plates in a restaurant and I loved the kitchen. The chef let me make desserts, and now that’s my speciality. I’ve never entered a competition because I get too nervous. Next year I’m leaving school to work there full-time.',
      'I learned everything from videos online. Now I make my own, and more than a thousand people watch them every week! I had a terrible accident once: I burnt my hand badly, so I always talk about safety. One day I hope to write a book with recipes that cost less than two pounds.',
    ],
    questions: [['Who learned to cook from a member of the family?', 0], ['Who has hurt themselves in the kitchen?', 2], ['Who didn’t enjoy cooking in the past?', 1], ['Who is interested in cheap meals?', 2], ['Who has won a prize?', 0], ['Who already has a job in a restaurant?', 1], ['Who wants to do a different job in the future?', 0]],
  },
  {
    id: 'm2', title: 'My unusual home', names: ['Lewis', 'Amira', 'Beth'],
    texts: [
      'I live on a boat on a canal in London. I bought it because flats in the city are too expensive. It’s small, so I’ve had to throw away half of my things. In winter it can be very cold, but I love waking up with ducks outside the window. I have to move the boat every two weeks, so my address is always changing!',
      'My family lives in an old school in Wales. My parents bought it ten years ago, and they’re still repairing it! My bedroom used to be the science classroom. It’s huge, and there’s a playground where we play basketball. The only problem is that it’s a long way from any shops.',
      'I live in a lighthouse on the coast with my husband. He designed all the furniture because nothing normal fits in round rooms. There are 120 stairs and no lift, so we’re very fit! Every summer we rent one room to tourists, and I make them breakfast.',
    ],
    questions: [['Whose home has got special furniture?', 2], ['Whose home is far from places to buy food?', 1], ['Who doesn’t stay in the same place for long?', 0], ['Who sometimes has guests that pay?', 2], ['Who has got lots of space to do sport?', 1], ['Who chose their home because it was cheaper?', 0], ['Whose home still needs some work?', 1]],
  },
];

// Reading Part 3: texto largo con 5 preguntas de 3 opciones.
export const READING_LONG_A2 = [
  {
    id: 'l1', title: 'The girl who swam to France',
    text: 'Maya Collins was afraid of water until she was eleven. “My friends used to laugh at me at the swimming pool,” she says. “I sat on the side and read a book.” Everything changed when her aunt, who is a swimming teacher, took her to a quiet lake near her home. There was no noise and nobody was watching. After a month, Maya could swim.\n\nAt sixteen, she decided to swim from England to France. Her parents were worried, but they agreed when they saw how hard she trained. She got up at five every morning and swam before school, even in January.\n\nThe swim took her thirteen hours. “The cold wasn’t the worst thing,” she remembers. “It was the jellyfish! I also got bored, so I sang songs in my head.” When she arrived, it was dark and the beach was empty. A man who was walking his dog gave her his coat.\n\nMaya raised £8,000 for a children’s hospital. Now she teaches children who are afraid of water. “I never tell them not to be scared,” she says. “I tell them that I was scared too.”',
    questions: [
      { q: 'When Maya was a child, at the swimming pool she', options: ['didn’t go into the water.', 'had swimming lessons.', 'laughed at her friends.'] },
      { q: 'Why did Maya learn to swim at the lake?', options: ['It was peaceful.', 'It was warmer than the pool.', 'Her friends were there.'] },
      { q: 'Maya’s parents agreed to her plan because', options: ['she worked hard to prepare.', 'she was sixteen.', 'her aunt spoke to them.'] },
      { q: 'What was the biggest problem during the swim?', options: ['some sea animals', 'the cold water', 'the dark'] },
      { q: 'What does Maya do with the children she teaches?', options: ['She talks about her own experience.', 'She tells them not to be afraid.', 'She takes them to France.'] },
    ],
  },
  {
    id: 'l2', title: 'A café with a difference',
    text: 'When Jorge Díaz moved from Seville to Glasgow, he missed two things: the sun and talking to people. “In my town you go out to buy bread and come back an hour later, because you’ve spoken to everybody,” he says. “In Glasgow people were friendly, but they were always in a hurry.”\n\nSo he opened a café with one very long table. There are no small tables, so customers have to sit next to someone they don’t know. There’s no Wi-Fi either. “Some people left when they saw the table,” Jorge laughs. “But most of them came back.”\n\nThe café isn’t cheap, but it’s always busy. On Tuesdays, older people teach visitors to knit. On Thursdays there’s a language evening, and two people who met there got married last spring. Jorge made the cake.\n\nA big company has offered him money to open ten more cafés. He’s thinking about it, but he isn’t sure. “I know the name of every customer,” he says. “With ten cafés, I couldn’t do that.”',
    questions: [
      { q: 'What did Jorge think about people in Glasgow?', options: ['They didn’t have much time.', 'They weren’t very nice.', 'They talked too much.'] },
      { q: 'What is unusual about the café?', options: ['Everyone sits together.', 'The food is very cheap.', 'You can’t stay for long.'] },
      { q: 'What did customers do when the café opened?', options: ['Some didn’t stay the first time.', 'They all loved it immediately.', 'They asked for better Wi-Fi.'] },
      { q: 'What happened because of the language evening?', options: ['A couple met and got married.', 'Jorge learned to make cakes.', 'Older people learned to knit.'] },
      { q: 'Why isn’t Jorge sure about opening more cafés?', options: ['He wants to know his customers.', 'He hasn’t got enough money.', 'He wants to go back to Seville.'] },
    ],
  },
  {
    id: 'l3', title: 'A week without my phone',
    text: 'My teacher asked our class to live without our phones for a week. Only four of us said yes. I thought it would be easy, because I don’t use social media very much. I was wrong!\n\nOn Monday I was late for school. I always use my phone to wake up, and I haven’t got a clock. On Tuesday I got lost on the way to the dentist, so I had to ask a police officer for directions. It was a bit embarrassing, but she was very kind and drew me a map.\n\nBy Wednesday, things were better. I finished a novel that I started last summer, and I played cards with my little brother. He said it was the best evening of the year, which made me feel bad.\n\nOn Sunday night I switched my phone on again. I had 312 messages, but only two of them were important. I haven’t stopped using it, of course. But now I leave it in the kitchen when I go to bed, and I’ve bought a clock.',
    questions: [
      { q: 'Before the week started, the writer', options: ['expected to have no problems.', 'didn’t want to do it.', 'used social media a lot.'] },
      { q: 'Why was the writer late on Monday?', options: ['He had nothing to wake him up.', 'He was looking for his phone.', 'He got lost.'] },
      { q: 'What happened on Tuesday?', options: ['Someone helped him to find a place.', 'He missed the dentist.', 'He bought a map.'] },
      { q: 'How did the writer feel after playing with his brother?', options: ['sorry he doesn’t do it more often', 'bored with the game', 'angry with his brother'] },
      { q: 'What is different now?', options: ['He doesn’t sleep with his phone near him.', 'He never uses his phone at home.', 'He answers all his messages.'] },
    ],
  },
];

// Reading Part 4: texto con 6 huecos y 3 opciones. [n] marca el hueco.
export const CLOZE_A2 = [
  {
    id: 'c1', title: 'The history of the umbrella',
    text: 'Umbrellas were first used in hot countries more than 3,000 years [1]. People didn’t use them for the rain: they [2] them to protect themselves from the sun. In England, umbrellas were only for women until a man [3] Jonas Hanway started to carry one in London. People [4] at him in the street, and taxi drivers were angry, because they earned more money when it was [5]. But Hanway didn’t stop, and slowly other men did the [6].',
    gaps: [['ago', 'before', 'since'], ['carried', 'wore', 'brought'], ['called', 'said', 'told'], ['laughed', 'smiled', 'enjoyed'], ['wet', 'dry', 'sunny'], ['same', 'similar', 'equal']],
  },
  {
    id: 'c2', title: 'Penguins',
    text: 'Penguins are birds, but they can’t [1]. They are, however, excellent swimmers. Some can [2] under water for twenty minutes. Most penguins live in the south of the world, and not all of them live in very cold [3]. When the mother has an egg, the father [4] after it and keeps it warm on his feet. He doesn’t eat anything for two months, so he [5] a lot of weight. When the mother comes back, she finds her family by [6] to their voices.',
    gaps: [['fly', 'run', 'ride'], ['stay', 'spend', 'keep'], ['places', 'parts', 'positions'], ['looks', 'takes', 'sees'], ['loses', 'misses', 'drops'], ['listening', 'hearing', 'talking']],
  },
  {
    id: 'c3', title: 'Running in the dark',
    text: 'Every year, hundreds of people [1] part in the Midnight Run in the north of Norway. It starts at twelve o’clock at night, but nobody needs a torch because in June the sun never goes [2] there. Runners can [3] between a short race and a full marathon. The race isn’t easy, but everyone [4] that the views are amazing. After the race, hot soup is [5] to all the runners. If you want to go, you should [6] a hotel early, because the town is small.',
    gaps: [['take', 'make', 'have'], ['down', 'off', 'out'], ['choose', 'decide', 'prefer'], ['agrees', 'tells', 'speaks'], ['given', 'paid', 'put'], ['book', 'keep', 'order']],
  },
  {
    id: 'c4', title: 'The first computer game',
    text: 'One of the first computer games was made in 1958 by a scientist, William Higinbotham. He worked in a laboratory which people could [1] once a year. The visits were quite [2], so he decided to make something more interesting. His game was a [3] of tennis, with two players and a very small screen. People [4] in a queue for hours to play it! Higinbotham didn’t [5] any money from his idea. He never [6] that computer games would become so popular.',
    gaps: [['visit', 'go', 'travel'], ['boring', 'bored', 'tired'], ['kind', 'way', 'part'], ['waited', 'hoped', 'attended'], ['earn', 'win', 'spend'], ['thought', 'told', 'wanted']],
  },
];

// Reading Part 5: mensaje con 6 huecos para escribir una palabra. Cada hueco: lista de respuestas válidas.
export const OPEN_A2 = [
  {
    id: 'o1', title: 'An email from Kate',
    text: 'Hi Laura,\n\nHow are you? I’m writing [1] tell you about my new job. I’ve worked here [2] two weeks and I love it! The office is bigger [3] my old one, and my colleagues are really friendly. There [4] a café downstairs where we have lunch together.\n\n[5] you free on Saturday? We could go to the cinema. If you [6] like films, we can go for a walk.\n\nLove,\nKate',
    gaps: [['to'], ['for'], ['than'], ['is', '’s'], ['are'], ['don’t', 'do not']],
  },
  {
    id: 'o2', title: 'A message about a party',
    text: 'Hi Ben,\n\nThanks [1] inviting me to your party! I’d love [2] come. Can I bring my cousin? He’s staying with [3] this week because his parents [4] on holiday.\n\nI haven’t bought you a present [5]. What would you like? Tell me soon, because the shops close [6] six o’clock today!\n\nSee you,\nMark',
    gaps: [['for'], ['to'], ['me', 'us'], ['are', 'went', '’re'], ['yet'], ['at', 'before', 'by']],
  },
  {
    id: 'o3', title: 'A holiday postcard',
    text: 'Dear Gran,\n\nWe’re having a great time in Cornwall! We arrived [1] Monday and the weather [2] been sunny every day. Yesterday we [3] to a beautiful beach by bus. It was the [4] beautiful beach I’ve ever seen!\n\nDad fell while he [5] surfing, but he’s fine. Tomorrow we’re going [6] visit a castle.\n\nLots of love,\nEmily',
    gaps: [['on', 'last'], ['has', '’s'], ['went', 'travelled', 'drove', 'got'], ['most'], ['was'], ['to']],
  },
  {
    id: 'o4', title: 'Looking for a flatmate',
    text: 'Hi everyone,\n\nMy flatmate is moving to Dublin, [1] I’m looking for a new one. The room is quite big and it [2] got a nice view of the park. The flat is ten minutes [3] the university on foot.\n\nYou don’t [4] to pay for the internet: it’s included in the rent. I’m a quiet person [5] loves cooking. If you [6] interested, please send me a message!\n\nJoe',
    gaps: [['so', 'and'], ['has', '’s'], ['from'], ['have', 'need'], ['who', 'that'], ['are', '’re']],
  },
];

// Writing Part 6 (mensaje de 25 palabras o más) y Part 7 (historia de 35 palabras o más a partir de tres escenas).
export const WRITING_MSG_A2 = [
  { task: 'You are going to the cinema with your English friend Jo tomorrow. Write an email to Jo.', points: ['say which film you want to see', 'explain why you want to see it', 'suggest where to meet'] },
  { task: 'You left your jacket at your friend Alex’s house yesterday. Write an email to Alex.', points: ['describe the jacket', 'say where you think you left it', 'say when you can collect it'] },
  { task: 'Your friend Robin wants to start a new sport. Write an email to Robin.', points: ['recommend a sport', 'say why it is good', 'offer to go with Robin the first time'] },
  { task: 'You have just moved to a new neighbourhood. Write an email to your English friend Chris.', points: ['say what the neighbourhood is like', 'say how long you have lived there', 'invite Chris to visit you'] },
  { task: 'You can’t go to your friend Max’s birthday party. Write an email to Max.', points: ['say you are sorry', 'explain why you can’t go', 'suggest another day to celebrate'] },
];
export const WRITING_STORY_A2 = [
  { scenes: ['🌧️ 🚌 A woman is waiting at a bus stop in the rain. She is reading.', '🚌 💼 She gets on the bus, but her bag is still at the bus stop.', '🏃 👜 A boy runs after the bus with the bag.'] },
  { scenes: ['🏖️ 🐕 A family is having a picnic on the beach with their dog.', '🥪 🌊 They are swimming. The dog is eating all the sandwiches.', '🍟 😂 The family is eating fish and chips. The dog is sleeping.'] },
  { scenes: ['🎂 👩‍🍳 Two friends are making a birthday cake in the kitchen.', '🔥 💨 They are watching TV. There is smoke coming from the oven.', '🛍️ 🎉 They arrive at the party with a cake from a shop.'] },
  { scenes: ['⛺ 🌙 Three friends are camping in a forest. It is dark.', '😱 🔦 They hear a strange noise outside the tent. They are scared.', '🐑 😄 They look outside with a torch and see a sheep.'] },
];

// Listening Part 1: diálogos cortos (5). Igual que LISTENING_A1.
export const LISTENING_SHORT_A2 = [
  { context: 'Escucha a dos amigos.', q: 'How will they travel to the concert?', script: [['W', 'Shall we go to the concert by car?'], ['M', 'Parking is too expensive there. And the last train leaves before the end.'], ['W', 'The coach, then. It stops right outside the stadium.'], ['M', 'Good idea.']], options: ['by coach', 'by car', 'by train'] },
  { context: 'Escucha a una madre y su hijo.', q: 'What has the boy forgotten?', script: [['W', 'Have you got everything for the trip? Your lunch?'], ['M', 'Yes, and my water bottle. Oh no, my jacket’s still on the chair!'], ['W', 'Run and get it. It’s going to be cold.']], options: ['his jacket', 'his lunch', 'his water bottle'] },
  { context: 'Escucha a un hombre en una estación.', q: 'What time will the train leave?', script: [['M', 'Excuse me, has the 9.15 to Bath left yet?'], ['W', 'No, it’s delayed by twenty minutes today.'], ['M', 'So I’ve got time for a coffee!']], options: ['9.35', '9.15', '9.20'] },
  { context: 'Escucha a dos compañeras.', q: 'What did the woman buy?', script: [['W', 'Did you get those boots in the sales?'], ['W2', 'They didn’t have my size. I nearly bought a dress, but in the end I got this belt.']], options: ['a belt', 'some boots', 'a dress'] },
  { context: 'Escucha un mensaje de voz.', q: 'Where should Paul go?', script: [['W', 'Hi Paul, it’s Sue. The restaurant was full, so don’t go there. We’re at the pub next to the library. See you soon!']], options: ['to the pub', 'to the restaurant', 'to the library'] },
  { context: 'Escucha a dos amigos.', q: 'What does the man’s sister look like?', script: [['W', 'Is that your sister, with the curly hair?'], ['M', 'No, that’s my cousin. My sister’s the tall one with short straight hair.']], options: ['tall with straight hair', 'tall with curly hair', 'short with long hair'] },
  { context: 'Escucha a una pareja en casa.', q: 'What do they need to buy?', script: [['M', 'I’m making a cake. Have we got enough flour?'], ['W', 'Plenty. And there are six eggs. But I’ve just used the last butter.'], ['M', 'OK, I’ll go to the shop.']], options: ['butter', 'eggs', 'flour'] },
  { context: 'Escucha a dos amigos.', q: 'What is the weather like now?', script: [['W', 'Is it still snowing?'], ['M', 'No, it stopped an hour ago, but there’s thick fog. I can’t see the end of the street.'], ['W', 'They say it’ll be sunny later.']], options: ['foggy', 'snowy', 'sunny'] },
];

// Listening Part 2: monólogo con 5 huecos para rellenar una ficha. [texto antes, respuestas válidas, texto después]
export const LISTENING_NOTES_A2 = [
  {
    id: 'n1', title: 'City Walking Tour', context: 'Escucha a una guía y completa las notas. Escribe una palabra, un número, una fecha o una hora.',
    script: [['W', 'Good morning, everyone, and welcome to the city walking tour. My name’s Helen. The tour takes two and a half hours, so I hope you’re wearing comfortable shoes! We’ll start at the castle, and then we’ll walk along the river to the old market. We’ll stop there at eleven thirty for a drink. The tour normally finishes at the museum, but today it’s closed, so we’ll finish at the cathedral. If you enjoy the tour, you can buy my book. It costs twelve pounds. And if you get lost, call me on 0161 496 0358.']],
    notes: [['The tour starts at the:', ['castle']], ['Time of the break:', ['11.30', '11:30', 'half past eleven', '1130', 'eleven thirty']], ['Today’s tour finishes at the:', ['cathedral']], ['Price of the book: £', ['12', 'twelve', '£12', '12 pounds', 'twelve pounds']], ['Guide’s name:', ['Helen']]],
  },
  {
    id: 'n2', title: 'Summer Job: Riverside Campsite', context: 'Escucha a un encargado y completa las notas. Escribe una palabra, un número, una fecha o una hora.',
    script: [['M', 'Hi, thanks for calling about the summer job at Riverside Campsite. We need someone to work in the shop, not at reception. The job starts on the fourth of July and finishes at the end of August. You’ll work five days a week, and your free days will be Monday and Tuesday. We pay eleven pounds an hour. You don’t need any experience, but you must speak French, because we get a lot of visitors from France. If you’re interested, send an email to Mr Walsh. That’s W, A, L, S, H.']],
    notes: [['Place of work:', ['shop', 'the shop', 'in the shop']], ['First day: July', ['4', '4th', 'fourth', 'the fourth', '4 july', '4th july']], ['Free days: Monday and', ['Tuesday']], ['Money per hour: £', ['11', 'eleven', '£11', '11 pounds', 'eleven pounds']], ['Language needed:', ['French']]],
  },
  {
    id: 'n3', title: 'Cookery Class', context: 'Escucha un anuncio y completa las notas. Escribe una palabra, un número, una fecha o una hora.',
    script: [['W', 'Do you want to learn to cook? Come to our new cookery class! It’s every Wednesday evening from seven to nine. This month we’re making food from Mexico. There are only ten places in each class, so book early. You don’t have to bring any ingredients, but please bring an apron. The classes are in the old library on Station Road, behind the supermarket. The first class is free!']],
    notes: [['Day:', ['Wednesday', 'Wednesdays', 'every Wednesday']], ['Food this month is from:', ['Mexico']], ['Number of people in each class:', ['10', 'ten']], ['Bring an:', ['apron', 'an apron']], ['Place: the old', ['library']]],
  },
];

// Listening Part 3: conversación larga con 5 preguntas.
export const LISTENING_LONG_A2 = [
  {
    id: 'g1', context: 'Escucha a Nina y Robert hablando de un fin de semana en Gales.',
    script: [['M', 'Hi Nina! How was your weekend in Wales?'], ['W', 'Great, thanks! I went with my sister. My boyfriend wanted to come, but he had to work.'], ['M', 'Did you stay in a hotel?'], ['W', 'We were going to camp, but it was raining too much, so we found a little guest house. It was lovely.'], ['M', 'And what did you do?'], ['W', 'On Saturday we climbed a mountain. We couldn’t see anything from the top because of the clouds! So on Sunday we visited a castle.'], ['M', 'What did you like best?'], ['W', 'The food, actually! We had amazing fish in a small restaurant near the sea.'], ['M', 'I’d love to go. Is it expensive to get there?'], ['W', 'Not if you book the train early. We paid twenty pounds each. But the tickets on the day cost fifty!']],
    questions: [
      { q: 'Who did Nina go to Wales with?', options: ['her sister', 'her boyfriend', 'Robert'] },
      { q: 'Where did they sleep?', options: ['in a guest house', 'in a tent', 'in a big hotel'] },
      { q: 'What was the problem on Saturday?', options: ['They had no view.', 'The mountain was closed.', 'They got lost.'] },
      { q: 'What did Nina enjoy most?', options: ['the fish', 'the castle', 'the mountain'] },
      { q: 'How much was Nina’s train ticket?', options: ['£20', '£50', '£15'] },
    ],
  },
  {
    id: 'g2', context: 'Escucha a Peter hablando con Anna de su nuevo trabajo.',
    script: [['W', 'Peter! I hear you’ve left the bank.'], ['M', 'Yes! I’ve been a gardener since April.'], ['W', 'A gardener! Why did you leave? Was the salary bad?'], ['M', 'No, the money was good. But I was inside all day, and I hated that.'], ['W', 'And did you study to be a gardener?'], ['M', 'No, my neighbour taught me. He’s done it for thirty years.'], ['W', 'What’s the hardest thing about the job?'], ['M', 'Everyone thinks it’s the weather, but I don’t mind the rain. It’s getting up at half past five!'], ['W', 'Ugh! And what are you going to do in winter?'], ['M', 'There’s less work, so I’m going to write a blog about plants.'], ['W', 'Well, could you help me with my garden? Everything’s dying!'], ['M', 'Of course. I’ll come on Thursday. I’m busy until then.']],
    questions: [
      { q: 'Why did Peter leave the bank?', options: ['He didn’t like working indoors.', 'He wanted more money.', 'He had a problem with his boss.'] },
      { q: 'How did Peter learn to be a gardener?', options: ['from a neighbour', 'on a course', 'from a book'] },
      { q: 'What does Peter find difficult?', options: ['getting up early', 'working in the rain', 'carrying heavy things'] },
      { q: 'What is Peter going to do in winter?', options: ['write about plants', 'go back to the bank', 'travel'] },
      { q: 'When will Peter help Anna?', options: ['on Thursday', 'tomorrow', 'at the weekend'] },
    ],
  },
];

// Listening Part 4: cinco situaciones cortas; se pregunta la idea general.
export const LISTENING_GIST_A2 = [
  { context: 'Escucha a una mujer hablando de una película.', q: 'What did she think of the film?', script: [['W', 'The actors were fantastic and the music was beautiful. But three hours! I nearly fell asleep.']], options: ['It was too long.', 'The acting was bad.', 'The music was too loud.'] },
  { context: 'Escucha a un hombre en un hotel.', q: 'Why is he complaining?', script: [['M', 'Hello, I’m in room 12. The room’s very nice, but there’s a party next door and I have to get up at six. Could you do something, please?']], options: ['He can’t sleep because of the noise.', 'His room is dirty.', 'Nobody woke him up.'] },
  { context: 'Escucha a dos amigos.', q: 'What are they talking about?', script: [['W', 'It’s a bit tight here, and I’m not sure about the colour.'], ['M', 'I think it suits you. But they’ve got it in blue too.'], ['W', 'OK, I’ll try that one on.']], options: ['clothes', 'a car', 'a sofa'] },
  { context: 'Escucha a una profesora.', q: 'What does she want the students to do?', script: [['W', 'You’ve all done very well this term. But before you go, remember: I need your projects by Monday, not Wednesday. Have a nice weekend!']], options: ['give her their work earlier', 'stay after class', 'revise for an exam'] },
  { context: 'Escucha a un hombre al teléfono.', q: 'Why is he calling?', script: [['M', 'Hi, it’s David Price. I’ve got an appointment with the doctor tomorrow at ten, but I have to work. Is there anything available on Friday?']], options: ['to change an appointment', 'to cancel a meeting at work', 'to ask for medicine'] },
  { context: 'Escucha a dos compañeros de piso.', q: 'How does the woman feel?', script: [['M', 'Did you get the job?'], ['W', 'No. They said I was good, but someone else had more experience. I really wanted it.'], ['M', 'Oh, I’m sorry. Something better will come.']], options: ['disappointed', 'surprised', 'nervous'] },
  { context: 'Escucha un anuncio en un supermercado.', q: 'What is cheaper today?', script: [['W', 'Attention, customers. The shop closes in fifteen minutes. All bread and cakes are now half price. Please take your shopping to the tills. Thank you.']], options: ['things from the baker’s', 'all the food', 'fruit and vegetables'] },
];

// Listening Part 5: relacionar 5 personas con 8 opciones (sobran 3). answers: índice de la opción correcta.
export const LISTENING_MATCH_A2 = [
  {
    id: 'x1', context: 'Escucha a Lily contándole a su padre qué va a regalar a cada persona. ¿Qué regalo es para cada uno?',
    script: [['M', 'Have you bought all your presents, Lily?'], ['W', 'Nearly! I got Mum a scarf. I wanted to buy her a necklace, but it was too expensive.'], ['M', 'Lovely. And your brother?'], ['W', 'Jack wants a video game, but he’s got too many. I found him a book about space.'], ['M', 'Good idea. What about Grandad?'], ['W', 'He’s always cold, so I bought him some gloves.'], ['M', 'And Gran? She loves chocolate.'], ['W', 'Yes, but the doctor says she can’t eat it. I got her a plant for the kitchen.'], ['M', 'And Aunt Rose?'], ['W', 'She’s always losing her umbrella, so I’ve got her a new one!']],
    people: ['Mum', 'Jack', 'Grandad', 'Gran', 'Aunt Rose'], options: ['a book', 'chocolate', 'gloves', 'a necklace', 'a plant', 'a scarf', 'an umbrella', 'a video game'], answers: [5, 0, 2, 4, 6],
  },
  {
    id: 'x2', context: 'Escucha a Matt organizando una fiesta con Lisa. ¿Qué va a hacer cada persona?',
    script: [['W', 'So, Matt, who’s doing what for the party?'], ['M', 'Well, Tim’s got a car, so he’s going to bring the chairs.'], ['W', 'I thought he was bringing the music.'], ['M', 'No, Carla’s doing that. She’s got a great speaker.'], ['W', 'And the food?'], ['M', 'Ravi’s cooking. He makes amazing curries.'], ['W', 'Yum! What about drinks?'], ['M', 'Emma works at the supermarket, so she’ll get those.'], ['W', 'And Sophie? She’s good at baking.'], ['M', 'Yes, but she’s already made the invitations. Aren’t they beautiful? We’ll buy a cake.'], ['W', 'And who’s going to clean the house after the party?'], ['M', 'Er… you and me, I think!']],
    people: ['Tim', 'Carla', 'Ravi', 'Emma', 'Sophie'], options: ['bring chairs', 'bring music', 'buy drinks', 'clean the house', 'cook', 'make a cake', 'make invitations', 'take photos'], answers: [0, 1, 4, 2, 6],
  },
];
