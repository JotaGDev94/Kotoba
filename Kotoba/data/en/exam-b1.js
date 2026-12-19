// Banco del simulacro B1 de inglés, con las partes del B1 Preliminary de Cambridge. Todo es material original.
// En las preguntas de opciones la correcta es la 0 (se barajan al usarlas); los «match» guardan el índice.

// Reading Part 1: avisos y mensajes (5 de 11).
export const SIGNS_B1 = [
  { text: 'LIBRARY NOTICE\nBooks which have been reserved by another reader cannot be renewed.', options: ['You can’t keep a book longer if someone else is waiting for it.', 'You must reserve a book before you borrow it.', 'You can only renew books that you reserved.'] },
  { text: 'Hi Mia,\nI was supposed to pick up the cake at five, but I’m stuck in a meeting. Any chance you could go instead? It’s already been paid for.\nLeo', options: ['Leo is asking Mia to collect something for him.', 'Leo wants Mia to pay for the cake.', 'Leo will be late for a meeting with Mia.'] },
  { text: 'Unless you have a season ticket, please pay at the machine before returning to your car.', options: ['Drivers with a season ticket needn’t use the machine.', 'Everybody has to pay at the machine.', 'You can buy a season ticket at the machine.'] },
  { text: 'SWIMMING CLUB\nBeginners’ course full. Leave your details at reception in case anyone drops out.', options: ['You might get a place if somebody leaves the course.', 'There are still a few places for beginners.', 'The course has been cancelled.'] },
  { text: 'To: All staff\nThe kitchen on the second floor is being decorated this week. Please use the one downstairs until Monday.', options: ['Workers should use a different kitchen for a few days.', 'The kitchen downstairs needs decorating.', 'The second-floor kitchen opens again this week.'] },
  { text: 'Dan, I tried on the jacket you lent me and it’s too tight. I’d rather wear my old one to the wedding, but thanks anyway! Will', options: ['Will has decided not to wear Dan’s jacket.', 'Will wants to borrow a smaller jacket.', 'Will is going to buy a new jacket.'] },
  { text: 'Keep your receipt: without it, faulty goods can be exchanged but not refunded.', options: ['You need your receipt to get your money back.', 'You can’t return faulty goods.', 'You can’t exchange anything without a receipt.'] },
  { text: 'Feeding the ducks is allowed, but please don’t give them bread. Suitable food is on sale in the café.', options: ['The café sells food that you can give to the ducks.', 'Visitors mustn’t feed the ducks.', 'You can buy bread for the ducks in the café.'] },
  { text: 'Hi Sara, the concert’s been put off until the 14th because the singer’s ill. Our tickets are still valid, but let me know if you can’t make it. Ana', options: ['The concert will take place later than planned.', 'Sara and Ana need to buy new tickets.', 'The singer has been replaced.'] },
  { text: 'Due to the strong wind, the cable car is not running. Walkers should allow two hours to reach the top.', options: ['The only way to get to the top now is on foot.', 'It’s too dangerous to climb the mountain.', 'The cable car takes two hours today.'] },
  { text: 'Photography course: no previous experience required, but you must provide your own camera.', options: ['Beginners can join if they have a camera.', 'Cameras are provided for beginners.', 'You need some experience to join.'] },
];

// Reading Part 2: 5 personas y 8 textos (sobran 3). answers: índice del texto que corresponde a cada persona.
export const MATCH_B1 = [
  {
    id: 'bm1', title: 'Weekend courses', instr: 'Lee lo que busca cada persona y elige el curso que mejor le va.',
    people: [
      ['Harriet', 'Harriet has never cooked much and wants to learn simple meals for her family. She works on Saturdays and would like to take her ten-year-old son with her.'],
      ['Omar', 'Omar takes good photos and wants to improve his pictures of animals. He loves being outdoors and doesn’t mind getting up very early.'],
      ['Elsie', 'Elsie wants to make her own clothes. She hasn’t got a sewing machine, and she can only go to classes in the evening.'],
      ['Ravi', 'Ravi plays the guitar quite well, but he has always played alone. He’d like to meet other musicians and perform in front of people.'],
      ['Connie', 'Connie has just retired. She wants a relaxing activity that will help her to keep fit, and she has problems with one knee.'],
    ],
    texts: [
      ['Kitchen Stars', 'Professional chefs teach experienced cooks how to prepare a five-course dinner. Adults only. Saturdays and Sundays.'],
      ['Family Food', 'Learn easy recipes that everyone will enjoy. Children over eight are welcome with an adult. Every Sunday morning.'],
      ['Wild Lens', 'Meet our guide at 5 am in the forest and discover how to photograph birds and deer. You should already know how to use your camera.'],
      ['City Shots', 'A photography course for beginners. We explore the streets and buildings of the old town in the afternoon.'],
      ['Stitch by Night', 'Design and sew a skirt or shirt in six weeks. All equipment is provided. Tuesdays, 7 pm to 9 pm.'],
      ['Band Together', 'Do you already play an instrument? We’ll put you in a group, help you to rehearse and organise a concert at the end of the weekend.'],
      ['Guitar from Zero', 'Never touched a guitar? Our friendly teacher gives individual lessons in your own home.'],
      ['Water Moves', 'Gentle exercise in a warm swimming pool. Excellent for people recovering from injuries. Weekday mornings.'],
    ],
    answers: [1, 2, 4, 5, 7],
  },
  {
    id: 'bm2', title: 'Places to stay', instr: 'Lee lo que busca cada persona y elige el alojamiento que mejor le va.',
    people: [
      ['The Parks', 'The Parks are travelling with two small children and a dog. They want to cook their own meals and be near a beach.'],
      ['Yolanda', 'Yolanda is on her own and hasn’t got much money. She’d like to meet other travellers and be close to the nightlife in the city.'],
      ['Mr and Mrs Cole', 'The Coles are celebrating their wedding anniversary. They want somewhere luxurious with excellent food, where children aren’t allowed.'],
      ['Stefan', 'Stefan is going to a conference and needs a quiet place to work with fast internet. He has to be near the airport because his flight leaves at 6 am.'],
      ['Jin and Mei', 'Jin and Mei want to experience life in the country. They are keen to help with the animals and don’t want to see a computer all week!'],
    ],
    texts: [
      ['Harbour Hostel', 'Beds from £18 in shared rooms. Big kitchen, games room and free walking tour. Two minutes from the best clubs in town.'],
      ['Runway Rooms', 'Modern rooms with a desk and excellent Wi-Fi. Our free bus takes you to departures in five minutes, day and night.'],
      ['Sandy Cottage', 'Small house with two bedrooms and a full kitchen. The sea is at the end of the garden. Pets welcome.'],
      ['Hill Farm', 'Feed the sheep, collect the eggs and enjoy home-cooked meals at our table. No internet and no TV, just fresh air.'],
      ['The Old Palace', 'Five-star rooms, a spa and an award-winning restaurant. Adults only.'],
      ['Family Fun Park Hotel', 'Swimming pools, a children’s club and three restaurants. Sorry, no animals.'],
      ['Central Business Hotel', 'In the heart of the city, above the main shopping street. Meeting rooms and a lively bar with music until 2 am.'],
      ['Seaview Guest House', 'A quiet guest house on the coast. Breakfast included. No kitchen. Children and dogs not accepted.'],
    ],
    answers: [2, 0, 4, 1, 3],
  },
];

// Reading Part 3: texto largo con 5 preguntas de 4 opciones.
export const READING_LONG_B1 = [
  {
    id: 'bl1', title: 'The teacher who became a lorry driver',
    text: 'After fifteen years as a history teacher, Ruth Carver surprised everybody by swapping her classroom for a forty-tonne lorry. “People assumed I’d had some kind of crisis,” she laughs. “In fact, I still loved teaching. What I couldn’t stand any more was the paperwork. I was spending my Sundays filling in forms instead of preparing interesting lessons.”\n\nThe idea came from a pupil whose mother drove lorries across Europe. Ruth was fascinated by her stories and, half as a joke, asked how difficult it was to get a licence. Six months later she had one. Her family weren’t exactly enthusiastic. Her husband worried about her safety, and her father refused to discuss it. It was her teenage daughter who finally persuaded them, by pointing out that Ruth had started smiling again.\n\nThe first weeks were harder than she had expected. It wasn’t the driving, which she found almost relaxing, but the loneliness. “In a school you’re never alone, not even in the toilet! Suddenly I had eleven hours of silence a day.” She solved the problem by listening to history podcasts, and before long she was recording her own. She parks near a castle or an old battlefield, walks around it during her break, and tells the story into her phone.\n\nToday more than forty thousand people listen to “Ruth on the Road”. Several schools use it in class, which amuses her. “I left teaching, and now I’ve got more pupils than ever,” she says. She has been offered a job on the radio, but she has turned it down. “They wanted me in a studio in London. If I’d said yes, I’d have had a desk again. And paperwork!”',
    questions: [
      { q: 'Why did Ruth leave her job as a teacher?', options: ['She had too much administrative work.', 'She no longer enjoyed giving lessons.', 'She was going through a personal crisis.', 'She needed to earn more money.'] },
      { q: 'Who helped Ruth’s family to accept her decision?', options: ['her daughter', 'her husband', 'her father', 'one of her pupils'] },
      { q: 'What did Ruth find most difficult at first?', options: ['being on her own', 'driving such a large vehicle', 'working long hours', 'finding places to park'] },
      { q: 'What does Ruth do in her podcast?', options: ['She talks about historical places she visits.', 'She gives advice to lorry drivers.', 'She interviews people she meets on the road.', 'She describes her life as a teacher.'] },
      { q: 'What might Ruth say about the radio job?', options: ['“I’d rather be on the road than in an office.”', '“I wish I had accepted it when I had the chance.”', '“They didn’t think I was good enough.”', '“I’ll take it when my daughter is older.”'] },
    ],
  },
  {
    id: 'bl2', title: 'My year of saying yes',
    text: 'I’ve always been a careful person. I read reviews before buying a toothbrush, and I used to turn down most invitations with the same excuse: “I’ll see how I feel.” Then, on my thirtieth birthday, my best friend gave me a card with a single word on it: YES. The challenge was to accept every reasonable invitation for a year.\n\nThe first month was exhausting. I went to a salsa class, a chess club and the wedding of somebody I’d met twice. I’m not going to pretend it was all wonderful. The salsa teacher politely suggested that I might prefer swimming, and I spent most of the wedding talking to a six-year-old about dinosaurs. Mind you, that was one of the best conversations I had all year.\n\nWhat surprised me was how quickly things changed. Because I’d said yes to helping a neighbour move house, she introduced me to her brother, who was looking for someone to write for his travel magazine. I’d never have applied for a job like that; I’d have convinced myself that I wasn’t qualified. He simply asked, and I had to say yes. Those were the rules.\n\nOf course, there were limits. I refused to jump off a bridge on a rope, and I stand by that decision. I also learnt that saying yes to everyone can mean saying no to yourself. By November I was so tired that I accepted an invitation from my own sofa and stayed there for a whole weekend.\n\nThe year is over now, and I’ve gone back to saying no sometimes. But I’ve stopped saying “I’ll see how I feel”. If I don’t want to go, I say so. And if I’m just frightened, I go.',
    questions: [
      { q: 'What was the writer like before the challenge?', options: ['She avoided trying new things.', 'She accepted too many invitations.', 'She spent too much money.', 'She had very few friends.'] },
      { q: 'What does the writer say about the first month?', options: ['Some experiences were disappointing, but others were fun.', 'She discovered a talent for dancing.', 'She regretted accepting the challenge.', 'Everything was better than she had expected.'] },
      { q: 'How did the writer get her new job?', options: ['She met someone through a neighbour she had helped.', 'She saw an advertisement in a travel magazine.', 'Her best friend recommended her.', 'She had been looking for one for months.'] },
      { q: 'What did she learn in November?', options: ['She also needed time for herself.', 'She should have jumped off the bridge.', 'Her friends were tired of her.', 'She had to change the rules.'] },
      { q: 'What does the writer do differently now?', options: ['She is honest about her reasons for saying no.', 'She says yes to everything.', 'She waits until she knows how she feels.', 'She only goes to places that frighten her.'] },
    ],
  },
];

// Reading Part 4: texto con 5 huecos [n] y 8 frases (las 5 primeras son las correctas, en orden).
export const GAPPED_B1 = [
  {
    id: 'bg1', title: 'The island with no cars',
    text: 'The tiny island of Sark, between England and France, is a place where time seems to have stopped. There are no cars at all. [1] The doctor does her visits by bike, and even the ambulance is pulled by a tractor.\n\nFor visitors, the silence is the first surprise. [2] After a day or two, however, most people say they sleep better than they have for years.\n\nThe second surprise comes after sunset. There are no street lights on Sark, so a torch is essential. [3] In 2011 the island was given an award for its dark sky, and astronomers now travel from all over the world to see it.\n\nLiving here isn’t always easy. Everything has to arrive by boat, which makes shopping expensive. [4] When that happens, the shelves in the shops are soon empty.\n\nThere is only one small school, and teenagers have to leave the island to continue their studies. Many of them never return. [5] “I missed the stars,” says Lucy, who came home after ten years in London. “And I missed knowing everybody’s name.”',
    sentences: ['Instead, people get around on foot, by bicycle or by horse and cart.', 'Some of them even find it hard to fall asleep on the first night.', 'But if you switch it off and look up, you’ll see thousands of stars.', 'In winter, storms can prevent it from coming for several days.', 'Others, though, discover that they can’t live anywhere else.', 'That’s why most families own at least two cars.', 'The lights are turned off at midnight to save energy.', 'It was the biggest school in the region.'],
  },
  {
    id: 'bg2', title: 'Why we should all learn to juggle',
    text: 'When Tom Ashby’s doctor told him to find a hobby, he expected to take up yoga or painting. [1] Three years later, he teaches the skill to office workers all over Manchester.\n\nTom used to work in a bank, and he was always stressed. “I’d lie awake thinking about emails,” he remembers. One day he saw a street performer throwing oranges in the air and decided to try it at home. [2] He didn’t give up, and within a week he could keep three balls in the air.\n\nThe effect surprised him. [3] If your mind moves to something else, even for a second, you drop everything. For ten minutes a day, Tom’s brain had a rest from his problems.\n\nScientists are interested too. In one study, adults practised juggling for three months, and their brains were examined before and after. [4] The changes were greatest in the people who had practised most.\n\nTom’s classes are cheap, and you don’t need to be sporty. [5] “Everybody drops the balls,” he says. “That’s the point. You laugh, you pick them up, and you start again. I wish meetings were like that.”',
    sentences: ['Instead, he learned to juggle.', 'He broke two lamps and a window on the first evening.', 'It’s impossible to juggle and worry at the same time.', 'Parts of them had actually grown.', 'In fact, the only thing you need is a sense of humour.', 'As a result, he lost his job at the bank.', 'Nobody in the study enjoyed it.', 'However, he had always been good at painting.'],
  },
];

// Reading Part 5: texto con 6 huecos y 4 opciones (la correcta, la primera).
export const CLOZE_B1 = [
  {
    id: 'bc1', title: 'The story of chocolate',
    text: 'Chocolate has been popular for more than three thousand years, but for most of its history people didn’t eat it: they drank it. The Maya [1] cocoa with water and hot peppers to make a bitter drink. Cocoa beans were so valuable that they were also used [2] money. When the Spanish brought chocolate to Europe, they [3] sugar, and it soon became fashionable among the rich. Ordinary people couldn’t [4] it until the nineteenth century, when new machines made it cheaper to [5]. The first chocolate bar was sold in England in 1847. Since then, our love of chocolate has [6] growing.',
    gaps: [['mixed', 'joined', 'put', 'united'], ['as', 'like', 'for', 'by'], ['added', 'increased', 'raised', 'grew'], ['afford', 'spend', 'cost', 'charge'], ['produce', 'invent', 'discover', 'grow'], ['kept', 'stayed', 'carried', 'held']],
  },
  {
    id: 'bc2', title: 'Sleeping in space',
    text: 'Astronauts on the International Space Station see the sun rise sixteen times a day, so it isn’t easy for them to [1] asleep. There is no “up” or “down” in space, which [2] that they can sleep in any position, even on the ceiling. They have to tie their sleeping bags to the wall; [3], they would float around and hit the equipment. The station is also extremely [4], so many astronauts wear something to cover their ears. Although they are [5] to sleep for eight hours, most of them manage only six. However, several astronauts have said that they [6] forward to bedtime, because floating feels wonderful.',
    gaps: [['fall', 'go', 'become', 'drop'], ['means', 'says', 'explains', 'shows'], ['otherwise', 'although', 'therefore', 'unless'], ['noisy', 'loudly', 'peaceful', 'silent'], ['supposed', 'thought', 'believed', 'decided'], ['look', 'see', 'wait', 'expect']],
  },
  {
    id: 'bc3', title: 'A very long walk',
    text: 'In 1970, an American called Dave Kunst [1] off from his home in Minnesota to walk around the world. He [2] his brother John with him, and a mule to carry their equipment. The journey took more than four years, and Dave wore [3] twenty-one pairs of shoes. The brothers asked people for money for a children’s [4], but sadly John was killed by robbers on the way. After [5] from his own injuries, Dave returned to the same spot and continued. When he finally arrived home, he had walked more than twenty-two thousand kilometres. Asked why he had done it, he said he had been [6] of his job.',
    gaps: [['set', 'put', 'made', 'got'], ['took', 'held', 'fetched', 'caught'], ['out', 'off', 'away', 'down'], ['charity', 'society', 'community', 'company'], ['recovering', 'improving', 'repairing', 'curing'], ['tired', 'boring', 'annoyed', 'exhausting']],
  },
];

// Reading Part 6: texto con 6 huecos para escribir una palabra.
export const OPEN_B1 = [
  {
    id: 'bo1', title: 'My new hobby',
    text: 'I’ve been learning to play the drums [1] six months now. I’d always wanted to try, but my parents wouldn’t [2] me have drums at home because of the noise. Then a friend told me about a studio [3] you can practise for five pounds an hour. I go there twice [4] week. At first I was terrible, but I’m getting better [5] better. If I [6] more money, I’d buy my own drums. And a house without neighbours!',
    gaps: [['for'], ['let'], ['where'], ['a', 'each', 'every', 'per'], ['and'], ['had', 'earned', 'made']],
  },
  {
    id: 'bo2', title: 'Lost and found',
    text: 'Last month I lost my wallet on a train. I was sure that it [1] been stolen, so I cancelled all my cards. A week later, I received a parcel from a woman [2] name I didn’t recognise. My wallet was inside, with all the money! In her letter she explained that she had found it [3] the floor of the train. She said she was sorry [4] not sending it sooner. I sent her some flowers in [5] to thank her. It just shows that most people are honest, [6] they?',
    gaps: [['had'], ['whose'], ['on'], ['for'], ['order'], ['aren’t', 'are not']],
  },
  {
    id: 'bo3', title: 'Moving to the country',
    text: 'Two years ago we moved from London to a village in Wales. I thought I would never get used [1] living in such [2] quiet place! There’s only one shop, and it closes at five. [3] the weather is worse than in London, we spend much more time outdoors. The neighbours are so kind [4] we never feel lonely. The children love it too, although they wish the school [5] closer. Would we go back to the city? Not [6] someone paid us a fortune!',
    gaps: [['to'], ['a'], ['Although', 'Though', 'While'], ['that'], ['were', 'was'], ['unless']],
  },
];

// Writing Part 1 (correo con 4 notas) y Part 2 (artículo o historia). Unas 100 palabras cada una.
export const WRITING_MSG_B1 = [
  { task: 'Read this email from your English friend Jo and write your answer: “Hi! I’ve just heard that I can visit you in July! I’ve never been to your country. Would you rather spend the week in your town or travel around? What clothes should I bring? Is there anything you’d like me to bring from England? Jo”', points: ['react to Jo’s news', 'say which you would prefer and why', 'give advice about clothes', 'ask Jo to bring something'] },
  { task: 'Read this email from your English teacher, Mr Dean, and write your answer: “Dear class, we’d like to do something special at the end of the course. We could go to the theatre or have a meal together. Which would you prefer? What day would be best? Could you help me to organise it? Mr Dean”', points: ['thank Mr Dean for the idea', 'say which activity you prefer and why', 'suggest a day', 'offer to help with something'] },
  { task: 'Read this email from your friend Sam and write your answer: “Hi! I’m thinking of taking up a new sport, but I’m not very fit. You do a lot of exercise, don’t you? What would you recommend? Is it expensive? Would you come with me the first time? Sam”', points: ['say what exercise you do', 'recommend a sport and explain why', 'say how much it costs', 'say if you can go with Sam'] },
  { task: 'Read this email from your cousin Alex, who lives in Canada, and write your answer: “Hi! I’ve been offered a job in your city! I start in September. Which area should I live in? What’s the best way to meet people? And can I stay with you for the first few days? Alex”', points: ['congratulate Alex', 'recommend an area and say why', 'explain how to meet people', 'say if Alex can stay with you'] },
];
export const WRITING_LONG_B1 = [
  { task: 'ARTICLE. “A place I’ll never forget”. What is the place like? Why was it so special? Would you go back? Write an article answering these questions.', points: ['describe the place', 'explain why it was special', 'say if you would go back and why'] },
  { task: 'ARTICLE. “Could you live without the internet?” What do you use it for? What would be better without it? Write an article answering these questions.', points: ['say what you use the internet for', 'give advantages and disadvantages', 'say if you could live without it'] },
  { task: 'STORY. Your story must begin with this sentence: “When I opened the door, I couldn’t believe my eyes.”', points: ['begin with the sentence given', 'use different past tenses', 'give the story a clear ending'] },
  { task: 'STORY. Your story must begin with this sentence: “Laura realised that she had taken the wrong suitcase.”', points: ['begin with the sentence given', 'explain what had happened', 'give the story a clear ending'] },
];

// Listening Part 1: 7 diálogos cortos.
export const LISTENING_SHORT_B1 = [
  { context: 'Escucha a una pareja.', q: 'What are they going to eat tonight?', script: [['W', 'Shall we have that pizza in the freezer?'], ['M', 'We had pizza on Monday. I’d rather have fish.'], ['W', 'The fish needs to be eaten today, that’s true. But there are no potatoes.'], ['M', 'We can have it with rice.']], options: ['fish and rice', 'pizza', 'fish and potatoes'] },
  { context: 'Escucha un mensaje de voz.', q: 'What does Ben need to bring?', script: [['W', 'Hi Ben, it’s Alice. Don’t worry about the tent, my brother’s lending us his, and I’ve bought all the food. But could you bring a torch? Mine’s broken.']], options: ['a torch', 'a tent', 'some food'] },
  { context: 'Escucha a dos compañeros de trabajo.', q: 'When is the meeting now?', script: [['M', 'Is the meeting still on Tuesday at ten?'], ['W', 'It was going to be moved to Wednesday, but Karen can’t make it then. So it’s the same day, but at two.']], options: ['on Tuesday at two', 'on Wednesday at ten', 'on Tuesday at ten'] },
  { context: 'Escucha a una mujer hablando de sus vacaciones.', q: 'What went wrong?', script: [['W', 'The flight was fine, and the hotel was even nicer than in the photos. But my suitcase was sent to Athens! I had to wear my husband’s T-shirts for three days.']], options: ['Her luggage got lost.', 'The hotel was awful.', 'The flight was delayed.'] },
  { context: 'Escucha a un padre y su hija.', q: 'What is the girl not allowed to do?', script: [['W', 'Dad, can I go to Emma’s party on Saturday?'], ['M', 'Of course. And you can wear my old leather jacket if you like.'], ['W', 'Great! Can I stay the night there?'], ['M', 'No, you’ve got a match on Sunday morning. I’ll pick you up at eleven.']], options: ['sleep at her friend’s house', 'go to the party', 'wear her father’s jacket'] },
  { context: 'Escucha el pronóstico del tiempo.', q: 'What will the weather be like tomorrow afternoon?', script: [['M', 'We’ll start the day tomorrow with thick fog, especially near the coast. By lunchtime this will have disappeared and the sun will come out, but take an umbrella if you’re going out in the evening.']], options: ['sunny', 'foggy', 'rainy'] },
  { context: 'Escucha a dos amigos.', q: 'How did the man hurt himself?', script: [['W', 'What happened to your arm? Did you fall off your bike again?'], ['M', 'No! And it wasn’t football, either. I was painting the ceiling and I fell off the ladder.']], options: ['doing work at home', 'riding his bike', 'playing football'] },
  { context: 'Escucha a una dependienta y un cliente.', q: 'What does the man decide to buy?', script: [['M', 'I’m looking for a present for my wife. These earrings are lovely.'], ['W', 'They are. Or there’s this bracelet, which is on offer.'], ['M', 'She never wears bracelets. How much is that watch? Oh, no, I can’t afford it. I’ll go for my first choice, then.']], options: ['earrings', 'a bracelet', 'a watch'] },
  { context: 'Escucha a dos estudiantes.', q: 'Which subject does the woman find hardest?', script: [['M', 'How did your exams go?'], ['W', 'Chemistry was easier than I’d expected. I’m hopeless at history, normally, but I’d revised a lot. It’s physics I’m worried about: I never understand a word.']], options: ['physics', 'chemistry', 'history'] },
  { context: 'Escucha un anuncio en una estación.', q: 'What should passengers to Oxford do?', script: [['W', 'We’re sorry to announce that the 10.40 to Oxford has been cancelled due to a technical problem. Passengers should take the bus, which is leaving from outside the main entrance. Tickets don’t need to be changed.']], options: ['travel by bus', 'wait for the next train', 'change their tickets'] },
];

// Listening Part 2: 6 conversaciones cortas, idea general.
export const LISTENING_GIST_B1 = [
  { context: 'Escucha a dos amigos hablando de un restaurante.', q: 'What do they agree about?', script: [['W', 'The service was so slow!'], ['M', 'I didn’t mind waiting. But those prices! Thirty pounds for a tiny piece of fish.'], ['W', 'I know, it was ridiculous. It tasted good, though.'], ['M', 'Did it? Mine was cold.']], options: ['It was too expensive.', 'The food was good.', 'The service was slow.'] },
  { context: 'Escucha a una mujer hablando con un compañero.', q: 'How does the woman feel about her new boss?', script: [['M', 'So, what’s the new boss like?'], ['W', 'Everyone said she was really strict, so I was dreading it. But actually, she listens, and she’s already fixed two things that had been wrong for years.']], options: ['pleasantly surprised', 'disappointed', 'afraid of her'] },
  { context: 'Escucha a dos amigos hablando de mudarse.', q: 'Why is the man moving?', script: [['W', 'I thought you loved your flat!'], ['M', 'I do. The neighbours are great and it’s cheap. But my company’s moved to the other side of the city, and I spend three hours a day on the bus.']], options: ['to be nearer his work', 'to pay less rent', 'to get away from his neighbours'] },
  { context: 'Escucha a una profesora y un alumno.', q: 'What advice does the teacher give?', script: [['M', 'I keep forgetting new words. Should I write them down more?'], ['W', 'You already do that. Try using them! Put each one in a sentence about your own life. You remember things that matter to you.']], options: ['to use new words in personal sentences', 'to write longer lists of words', 'to learn fewer words'] },
  { context: 'Escucha a dos amigos hablando de una carrera.', q: 'What does the man say about the race?', script: [['W', 'Congratulations! I heard you finished the marathon.'], ['M', 'Thanks! I’d hoped to do it in four hours, and it took me nearly five. But I’d never run that far before, so I’m not complaining.']], options: ['He is satisfied although he was slow.', 'He is annoyed about his time.', 'He didn’t manage to finish.'] },
  { context: 'Escucha a una pareja hablando de su hijo.', q: 'What are they worried about?', script: [['W', 'Joe’s marks are excellent this term.'], ['M', 'Yes, but he never goes out. When did he last see a friend?'], ['W', 'You’re right. He’s always in his room. We should encourage him to join a club.']], options: ['He spends too much time alone.', 'He isn’t studying enough.', 'He goes out too often.'] },
  { context: 'Escucha a dos amigos en una tienda.', q: 'What does the woman think of the sofa?', script: [['M', 'This one’s perfect. It’s so comfortable!'], ['W', 'It is, and the colour’s lovely. But think about our living room. Where would we put the table?']], options: ['It’s too big.', 'It’s uncomfortable.', 'It’s the wrong colour.'] },
  { context: 'Escucha a un hombre hablando con su vecina.', q: 'Why has he come to see her?', script: [['M', 'Hi! Sorry to bother you. No, it’s not about the noise, I didn’t hear a thing. It’s just that the postman left this parcel with me, and it’s got your name on it.']], options: ['to give her something', 'to complain about a party', 'to borrow something'] },
];

// Listening Part 3: monólogo con 6 huecos.
export const LISTENING_NOTES_B1 = [
  {
    id: 'bn1', title: 'Volunteer at Greenwood Wildlife Park', context: 'Escucha a una mujer que informa sobre un voluntariado y completa las notas con una o dos palabras, un número, una fecha o una hora.',
    script: [['W', 'Good evening, and thank you for your interest in becoming a volunteer at Greenwood Wildlife Park. The park was opened in 1987 as a hospital for birds, but these days we look after all kinds of animals. At the moment we need people to help with the bats. I know, most people would rather work with the foxes, but bats are wonderful! You must be at least sixteen, and you should be able to give us four hours a week. You don’t need any qualifications, because we provide training, which takes place on the twelfth of May. We’ll give you gloves and a jacket, but you’ll have to bring your own boots, as it gets very muddy. If you’d like to apply, write to our manager. Her name’s Jane Pryce. That’s P, R, Y, C, E.']],
    notes: [['The park was first used as a hospital for:', ['birds']], ['Volunteers are needed to help with the:', ['bats']], ['Minimum age:', ['16', 'sixteen']], ['Date of training: May', ['12', '12th', 'twelfth', 'the twelfth', '12 may', '12th may']], ['Volunteers must bring their own:', ['boots']], ['Manager: Jane', ['Pryce']]],
  },
  {
    id: 'bn2', title: 'Radio competition: Young Writers', context: 'Escucha a un locutor que explica un concurso y completa las notas con una o dos palabras, un número, una fecha o una hora.',
    script: [['M', 'Now, do you enjoy writing? Then listen carefully, because our Young Writers competition is back! Last year the topic was friendship, and this year we want you to write a story about a journey. It can be real or imaginary, but it mustn’t be longer than five hundred words. The competition is open to anybody under twenty-one. Please don’t send your stories by post any more: you need to upload them to our website, and remember to include your phone number, so that we can call you if you win. The closing date is the thirtieth of November. And the prizes? The winner will receive a laptop, and the ten best stories will be published in a book. The judge this year is the novelist Martin Crewe. That’s C, R, E, W, E. Good luck!']],
    notes: [['This year’s topic: a', ['journey']], ['Maximum number of words:', ['500', 'five hundred']], ['Include your:', ['phone number', 'telephone number', 'your phone number']], ['Closing date: November', ['30', '30th', 'thirtieth', 'the thirtieth', '30 november', '30th november']], ['First prize: a', ['laptop', 'laptop computer']], ['Name of the judge: Martin', ['Crewe']]],
  },
];

// Listening Part 4: entrevista con 6 preguntas.
export const LISTENING_LONG_B1 = [
  {
    id: 'bi1', context: 'Escucha una entrevista con Nadia Frost, que trabaja como doble de acción en el cine.',
    script: [
      ['M', 'Today I’m talking to Nadia Frost, who falls off buildings for a living. Nadia, how did you become a stunt performer?'],
      ['W', 'By accident! I was a gymnast until I was eighteen, but I got too tall. I was working in a café when a customer, who was a film director, saw me jump over the counter to catch a falling tray. He offered me a job the same day.'],
      ['M', 'What did your parents say?'],
      ['W', 'My mum was terrified, of course. But my dad was delighted. He’d always wanted to be in films himself.'],
      ['M', 'What’s the most difficult part of the job? The danger?'],
      ['W', 'Everyone thinks so, but we prepare everything very carefully. What I find hardest is the waiting. Sometimes I sit in a cold car park for ten hours and then work for thirty seconds.'],
      ['M', 'Have you ever been seriously hurt?'],
      ['W', 'Only once, and it wasn’t at work! I broke my leg getting out of the shower. My colleagues still laugh about it.'],
      ['M', 'Would you like to be a real actress?'],
      ['W', 'No, thanks. I was given three lines in a film last year, and I was so nervous that I forgot them. I’d rather jump through a window!'],
      ['M', 'And what are your plans for the future?'],
      ['W', 'My body won’t do this for ever. I’ve been training younger performers at weekends, and one day I’d like to open my own school.'],
    ],
    questions: [
      { q: 'How did Nadia get her first job in films?', options: ['A director saw her do something by chance.', 'She answered an advertisement.', 'Her father introduced her to a director.'] },
      { q: 'How did her father react?', options: ['He was pleased.', 'He was frightened.', 'He was jealous.'] },
      { q: 'What does Nadia find most difficult?', options: ['waiting for a long time', 'the danger', 'learning new movements'] },
      { q: 'Where did Nadia have her worst accident?', options: ['at home', 'at work', 'in a gym'] },
      { q: 'Why doesn’t she want to be an actress?', options: ['Speaking in front of a camera made her nervous.', 'Actors have to work longer hours.', 'She was told she wasn’t good enough.'] },
      { q: 'What would Nadia like to do in the future?', options: ['teach other people', 'direct films', 'go back to gymnastics'] },
    ],
  },
  {
    id: 'bi2', context: 'Escucha una entrevista con Oliver Hunt, que vivió un año en una cabaña sin electricidad.',
    script: [
      ['W', 'Oliver, you spent a whole year in a cabin without electricity. Why?'],
      ['M', 'People imagine I was escaping from something, but I’d simply been given the cabin by my uncle, and I was curious. I wanted to know if I could do it.'],
      ['W', 'What was the first month like?'],
      ['M', 'Awful! I’d read lots of books about it, so I thought I was prepared. But I couldn’t even light a fire. If my neighbour hadn’t shown me how, I’d have gone home after a week.'],
      ['W', 'So you had a neighbour?'],
      ['M', 'Yes, an old farmer, about three kilometres away. I visited him every Sunday. I’d expected to enjoy being alone, but I really needed those conversations.'],
      ['W', 'What did you miss most? Television? Hot showers?'],
      ['M', 'I got used to cold water very quickly, actually. It was music that I missed. I ended up singing to the trees.'],
      ['W', 'And what did you do all day?'],
      ['M', 'I’d planned to write a novel, but there was never time! Finding wood, getting water, cooking: everything takes hours. I only wrote a few letters.'],
      ['W', 'Has the experience changed the way you live now?'],
      ['M', 'I’m back in the city, and I’ve got a phone and a washing machine, which I love! But I don’t buy things I don’t need any more. I’ve learned how little is enough.'],
    ],
    questions: [
      { q: 'Why did Oliver decide to live in the cabin?', options: ['He wanted to see if he was able to.', 'He was trying to escape from his problems.', 'He had nowhere else to live.'] },
      { q: 'What does he say about the first month?', options: ['He needed someone’s help to continue.', 'The books he had read were very useful.', 'He went home after a week.'] },
      { q: 'How did Oliver feel about being alone?', options: ['He needed company more than he had thought.', 'He enjoyed it even more than he had expected.', 'He was afraid at night.'] },
      { q: 'What did he miss most?', options: ['music', 'hot water', 'television'] },
      { q: 'Why didn’t he write his novel?', options: ['He was too busy with everyday tasks.', 'He didn’t have any ideas.', 'He preferred writing letters.'] },
      { q: 'How is his life different now?', options: ['He buys fewer things.', 'He doesn’t use a phone.', 'He has moved to the country.'] },
    ],
  },
];
