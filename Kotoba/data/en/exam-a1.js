// Banco del simulacro A1 de inglés (formato inspirado en el A2 Key de Cambridge, adaptado al temario A1).
// Todo es material original. En cada pregunta la respuesta correcta es la opción 0 (se barajan al usarlas).

// Reading Part 1: carteles, avisos y mensajes cortos. ¿Qué dice?
export const SIGNS_A1 = [
  { text: 'CLOSED ON SUNDAYS\nOpen Monday – Saturday, 9 am – 6 pm', options: ['You can’t go to this shop on Sunday.', 'The shop opens at 6 pm.', 'The shop is open every day.'] },
  { text: 'Please do not feed the animals', options: ['Don’t give food to the animals.', 'The animals are hungry.', 'You can buy food for the animals here.'] },
  { text: 'Hi Tom, I’m at the doctor’s. Can you get Lucy from school at 3.30? Thanks! Mum', options: ['Tom’s mum wants him to collect Lucy.', 'Lucy is at the doctor’s.', 'Tom must go to the doctor at 3.30.'] },
  { text: 'SALE! All jumpers £15\nThis week only', options: ['Jumpers are cheaper for a few days.', 'Every jumper costs £15 all year.', 'The shop only sells jumpers.'] },
  { text: 'Lift out of order. Please use the stairs.', options: ['You can’t use the lift now.', 'The stairs are closed.', 'The lift is on the left.'] },
  { text: 'Swimming pool: children under 8 must be with an adult', options: ['Young children can’t swim alone.', 'Adults can’t use the pool.', 'The pool is only for children.'] },
  { text: 'Anna — the film starts at 8, not 7.30. Meet you outside the cinema at 7.45? Jo', options: ['Jo has changed the time they meet.', 'Jo can’t go to the cinema.', 'The film starts at 7.30.'] },
  { text: 'Platform 2: the 10.15 train to York is 20 minutes late', options: ['The train will leave at about 10.35.', 'The train to York is cancelled.', 'The train leaves from platform 10.'] },
  { text: 'Library books must be returned within 3 weeks', options: ['You can keep a library book for three weeks.', 'The library is closed for three weeks.', 'You can borrow three books.'] },
  { text: 'PARK CAFÉ\nHot and cold drinks • Sandwiches • Free Wi-Fi', options: ['You can use the internet here without paying.', 'The café only sells hot drinks.', 'The café is in the car park.'] },
  { text: 'Dear guests, breakfast is served from 7 to 10 in the restaurant on the ground floor.', options: ['Guests can have breakfast downstairs.', 'Breakfast finishes at 7.', 'The restaurant is on the top floor.'] },
  { text: 'Dad, I’ve got a headache so I’m not going to football practice today. Sam', options: ['Sam isn’t feeling well.', 'Sam’s dad has got a headache.', 'Football practice is cancelled.'] },
];

// Reading Part 3/4: textos cortos con preguntas de opción múltiple.
export const READING_A1 = [
  {
    id: 'r1', title: 'My new flat',
    text: 'Hi Marta,\n\nI’m writing from my new flat in Bristol! It’s small, but I love it. There’s a living room, a little kitchen and one bedroom. The best thing is the balcony — I can see the river from there.\n\nMy flat is near the city centre, so I walk to work every day. It takes about fifteen minutes. There’s a supermarket on the corner and a lovely café opposite my building.\n\nAre you free next month? Come and visit! You can sleep on the sofa.\n\nLove,\nKate',
    questions: [
      { q: 'What does Kate like most about her flat?', options: ['the balcony', 'the kitchen', 'the bedroom'] },
      { q: 'How does Kate go to work?', options: ['on foot', 'by bus', 'by bike'] },
      { q: 'Where is the café?', options: ['opposite Kate’s building', 'on the corner', 'next to the river'] },
      { q: 'Kate wants Marta to…', options: ['come and stay with her.', 'help her find a flat.', 'buy a sofa.'] },
    ],
  },
  {
    id: 'r2', title: 'A busy family',
    text: 'The Wilsons live in a village near Manchester. Mr Wilson is a nurse and he works at night, so he sleeps in the morning. Mrs Wilson is a teacher at the village school.\n\nThey have two children, Ben and Lily. Ben is twelve and he plays the drums — very loudly! Lily is nine. She can’t play an instrument, but she loves drawing and painting.\n\nAt the weekend the family usually goes for a walk in the hills. On Sunday evening they always have pizza and watch a film together.',
    questions: [
      { q: 'When does Mr Wilson sleep?', options: ['in the morning', 'at night', 'in the evening'] },
      { q: 'What does Mrs Wilson do?', options: ['She’s a teacher.', 'She’s a nurse.', 'She’s a painter.'] },
      { q: 'What can Lily do well?', options: ['draw', 'play the drums', 'play the piano'] },
      { q: 'What do the Wilsons do every Sunday evening?', options: ['They eat pizza and watch a film.', 'They walk in the hills.', 'They visit the village.'] },
    ],
  },
  {
    id: 'r3', title: 'My weekend in London',
    text: 'Last weekend I went to London with my friend Paula. We took the train on Friday evening and arrived at our hotel at ten o’clock.\n\nOn Saturday morning it was sunny, so we walked along the river and saw the London Eye. In the afternoon we visited the British Museum. It was free! In the evening we had dinner in a Spanish restaurant, but the food wasn’t very good.\n\nOn Sunday it rained all day. We went shopping and I bought a red umbrella. We came home on Sunday night, very tired but happy.',
    questions: [
      { q: 'When did they travel to London?', options: ['on Friday evening', 'on Saturday morning', 'on Sunday night'] },
      { q: 'How much did the museum cost?', options: ['nothing', 'ten pounds', 'a lot of money'] },
      { q: 'What was the problem with the restaurant?', options: ['The food wasn’t good.', 'It was closed.', 'It was very expensive.'] },
      { q: 'What did the writer buy?', options: ['an umbrella', 'a red coat', 'a train ticket'] },
    ],
  },
  {
    id: 'r4', title: 'Notice: Summer Sports Club',
    text: 'GREENFIELD SUMMER SPORTS CLUB\n\nFor children aged 7–14\nMonday to Friday, 1 – 26 August\n9.30 am – 3 pm\n\nTennis, football, swimming and climbing!\nBring a packed lunch and a bottle of water.\nPrice: £20 a day or £80 a week\n\nTo book, call Mr Evans on 0161 496 0723 or visit the sports centre reception.',
    questions: [
      { q: 'Who is the club for?', options: ['children from 7 to 14', 'adults', 'children under 7'] },
      { q: 'What must children take?', options: ['food and a drink', 'a tennis racket', '£20 for lunch'] },
      { q: 'How much does one week cost?', options: ['£80', '£20', '£100'] },
      { q: 'The club is open…', options: ['on weekdays only.', 'every day of the week.', 'only at the weekend.'] },
    ],
  },
  {
    id: 'r5', title: 'An email from Leo',
    text: 'Hi Sara,\n\nThanks for your message. I’m sorry I didn’t answer yesterday — I was very busy at work.\n\nYes, I’d love to come to your birthday party on Saturday! What time does it start? Can I bring anything? I can make a chocolate cake if you want.\n\nBy the way, my brother is staying with me this week. Can he come too? He’s really nice, I promise!\n\nSee you soon,\nLeo',
    questions: [
      { q: 'Why didn’t Leo answer yesterday?', options: ['He had a lot of work.', 'He was ill.', 'He didn’t see the message.'] },
      { q: 'What does Leo offer to do?', options: ['make a cake', 'buy drinks', 'help with the music'] },
      { q: 'What does Leo ask Sara?', options: ['if his brother can go to the party', 'where she lives', 'what she wants for her birthday'] },
    ],
  },
];

// Writing (como el Part 6 del A2 Key): mensaje corto de 25 palabras o más que responda a los tres puntos.
export const WRITING_A1 = [
  { task: 'You want to meet your English friend Sam this weekend. Write an email to Sam.', points: ['say when you are free', 'say what you want to do', 'say where you can meet'] },
  { task: 'You are on holiday. Write a message to your friend Alex.', points: ['say where you are', 'say what the weather is like', 'say what you did yesterday'] },
  { task: 'You can’t go to your English class tomorrow. Write a note to your teacher, Mrs Brown.', points: ['say sorry', 'explain why you can’t go', 'ask what homework there is'] },
  { task: 'Your friend Jo wants to visit your town. Write an email to Jo.', points: ['say what there is in your town', 'say what you can do together', 'say when is a good time to come'] },
  { task: 'You have got a new flat. Write a message to your friend Kim.', points: ['describe the flat', 'say what you like about it', 'invite Kim to visit'] },
  { task: 'It is your birthday next Saturday. Write an invitation to your friend Pat.', points: ['say what you are going to do', 'say what time and where', 'ask Pat to bring something'] },
];

// Listening: diálogos cortos con una pregunta y 3 opciones (como el Part 1 del A2 Key, pero con texto).
export const LISTENING_A1 = [
  { context: 'Escucha a dos amigos.', q: 'What time does the film start?', script: [['W', 'Is the film at seven?'], ['M', 'No, it’s at quarter past eight. Let’s meet at eight.'], ['W', 'OK, see you then.']], options: ['8.15', '7.00', '8.00'] },
  { context: 'Escucha a una mujer en una tienda.', q: 'How much does the woman pay?', script: [['M', 'That’s twelve pounds for the T-shirt and five for the socks.'], ['W', 'So seventeen pounds. Can I pay by card?'], ['M', 'Of course.']], options: ['£17', '£12', '£5'] },
  { context: 'Escucha a un chico hablando de su familia.', q: 'How many brothers has Tom got?', script: [['W', 'Have you got any brothers or sisters, Tom?'], ['M', 'Yes, I’ve got two sisters and one brother. My brother is a doctor.']], options: ['one', 'two', 'three'] },
  { context: 'Escucha a una mujer preguntando el camino.', q: 'Where is the post office?', script: [['W', 'Excuse me, is there a post office near here?'], ['M', 'Yes, go straight on and it’s on the left, next to the bank.'], ['W', 'Thanks!']], options: ['next to the bank', 'opposite the bank', 'on the right'] },
  { context: 'Escucha a dos compañeros de trabajo.', q: 'What did the man do at the weekend?', script: [['W', 'Did you have a good weekend?'], ['M', 'Yes, I played tennis on Saturday and on Sunday I stayed at home and cooked.'], ['W', 'Nice!']], options: ['He played tennis and cooked.', 'He went to the cinema.', 'He visited his parents.']},
  { context: 'Escucha la previsión del tiempo.', q: 'What will the weather be like tomorrow?', script: [['M', 'Today it’s cold and cloudy, but tomorrow it’s going to be sunny and warm, so go to the beach!']], options: ['sunny', 'cloudy', 'rainy'] },
  { context: 'Escucha a un camarero y una clienta.', q: 'What does the woman order?', script: [['M', 'What would you like?'], ['W', 'Can I have a cup of tea and a cheese sandwich, please?'], ['M', 'Sorry, we haven’t got any cheese sandwiches.'], ['W', 'OK, just the tea, then.']], options: ['a cup of tea', 'a cheese sandwich', 'tea and a sandwich'] },
  { context: 'Escucha a dos amigas.', q: 'When is Emma’s birthday?', script: [['W', 'When’s your birthday, Emma? Is it in June?'], ['W2', 'No, it’s on the third of July.']], options: ['3rd July', '3rd June', '23rd July'] },
  { context: 'Escucha a un hombre en la farmacia.', q: 'What’s the matter with the man?', script: [['W', 'Hello, how can I help?'], ['M', 'I’ve got a sore throat. I haven’t got a temperature, but my throat really hurts.']], options: ['His throat hurts.', 'He’s got a temperature.', 'He’s got a headache.'] },
  { context: 'Escucha a una chica hablando de lo que sabe hacer.', q: 'What can’t the girl do?', script: [['M', 'Can you swim, Lucy?'], ['W', 'Yes, I can, and I can ride a horse too. But I can’t ski. I want to learn!']], options: ['ski', 'swim', 'ride a horse'] },
  { context: 'Escucha a dos amigos.', q: 'Where is Dan now?', script: [['W', 'Hi Dan, where are you? Are you at home?'], ['M', 'No, I’m at the station. I’m waiting for the train to Leeds.']], options: ['at the station', 'at home', 'in Leeds'] },
  { context: 'Escucha a una mujer hablando de sus planes.', q: 'What is the woman going to do next year?', script: [['M', 'What are your plans for next year?'], ['W', 'I’m going to move to Dublin. I’ve got a new job there.']], options: ['live in Dublin', 'start university', 'visit Dublin on holiday'] },
  { context: 'Escucha a un chico hablando de su día.', q: 'What time does the boy get up?', script: [['W', 'What time do you get up?'], ['M', 'On weekdays I get up at half past six. At the weekend I get up at ten!']], options: ['6.30', '6.00', '10.30'] },
  { context: 'Escucha a una dependienta y un cliente.', q: 'What’s the problem with the jacket?', script: [['W', 'How’s the jacket?'], ['M', 'I like the colour, but it’s too small. Have you got it in a large?'], ['W', 'Let me check.']], options: ['It’s too small.', 'He doesn’t like the colour.', 'It’s too expensive.'] },
];
