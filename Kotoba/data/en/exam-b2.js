// Banco del simulacro B2 de inglés, con las partes del B2 First de Cambridge. Todo es material original.
// En las preguntas de opciones la correcta es la 0 (se barajan al usarlas); los «match» guardan el índice.

// Reading & Use of English Part 1: texto con 8 huecos y 4 opciones (la correcta, la primera).
export const CLOZE_B2 = [
  {
    id: '2c1', title: 'The accidental invention',
    text: 'In 1968, a scientist called Spencer Silver was trying to develop an extremely strong glue. He [1] completely: the substance he produced was so weak that it could be pulled off any surface. However, instead of throwing it away, he [2] on telling his colleagues about it. Nobody could [3] up with a use for it until Art Fry, who sang in a choir, got [4] up with losing the bookmarks in his hymn book. He [5] that Silver’s glue would hold a piece of paper without damaging the page. The company was not convinced at first, and early sales were [6]. Then, in 1978, free samples were given to offices in the city of Boise, and the product finally took [7]. Today the little yellow notes are sold all over the world. It just goes to [8] that failure can be extremely useful.',
    gaps: [['failed', 'missed', 'lost', 'dropped'], ['insisted', 'demanded', 'urged', 'claimed'], ['come', 'make', 'get', 'put'], ['fed', 'tired', 'bored', 'sick'], ['realised', 'achieved', 'reminded', 'informed'], ['disappointing', 'unhappy', 'dissatisfied', 'regretful'], ['off', 'up', 'out', 'over'], ['show', 'tell', 'say', 'mean']],
  },
  {
    id: '2c2', title: 'Why we yawn',
    text: 'For centuries, people believed that we yawned because our bodies were [1] of oxygen. Experiments have since [2] this theory out, as breathing extra oxygen makes no difference to how often we yawn. One popular explanation is that yawning cools the brain, [3] us more alert. What nobody can [4] is that yawns are contagious. Seeing, hearing or even reading about a yawn is [5] to make you do it. Interestingly, young children do not [6] yawns from others until they are about four, which is when they start to understand other people’s feelings. Dogs, on the other [7], yawn when their owners do. So if someone yawns while you are talking, try not to take [8]. They may simply be keeping their brain cool.',
    gaps: [['short', 'little', 'lacking', 'low'], ['ruled', 'put', 'made', 'turned'], ['making', 'letting', 'causing', 'doing'], ['deny', 'refuse', 'reject', 'disagree'], ['likely', 'probable', 'possibly', 'capable'], ['catch', 'take', 'hold', 'grab'], ['hand', 'side', 'way', 'part'], ['offence', 'insult', 'damage', 'anger']],
  },
  {
    id: '2c3', title: 'Life without a smartphone',
    text: 'When journalist Hannah Reed dropped her smartphone in a lake, she decided to see how long she could [1] without one. She bought a cheap model with no internet [2] and expected to give up within days. The first week was tough. She hadn’t realised how much she [3] on maps, and she got lost three times. Little by little, though, she began to [4] attention to things she had never noticed. She also [5] in touch with friends by actually ringing them. “Some were terrified,” she laughs. “They thought somebody had died.” There were drawbacks, of [6]. She couldn’t pay for parking, and she missed several meetings that had been [7] off by message. After six months she gave in and bought a new phone, but she now [8] a point of leaving it at home at weekends.',
    gaps: [['do', 'make', 'get', 'have'], ['access', 'entry', 'entrance', 'admission'], ['relied', 'trusted', 'believed', 'hoped'], ['pay', 'make', 'put', 'take'], ['kept', 'held', 'had', 'maintained'], ['course', 'fact', 'reason', 'matter'], ['called', 'taken', 'cut', 'broken'], ['makes', 'does', 'takes', 'has']],
  },
];

// Part 2: texto con 8 huecos para escribir una palabra.
export const OPEN_B2 = [
  {
    id: '2o1', title: 'The night train returns',
    text: 'Not long ago, it looked as [1] night trains were about to disappear from Europe. Cheap flights [2] made them seem slow and old-fashioned, and one route after another was closed down. Now, however, they are becoming popular again, [3] of all among young travellers who are worried [4] the environment. You get on in one city, fall asleep and wake up in another, which means you also save the cost [5] a hotel. Of course, not everyone sleeps well. Some passengers complain about being woken [6] at borders, and others find the beds [7] narrow to be comfortable. But in [8] of these problems, most people say they would do it again.',
    gaps: [['if', 'though'], ['had', 'have'], ['most'], ['about'], ['of'], ['up'], ['too'], ['spite']],
  },
  {
    id: '2o2', title: 'Learning to fail',
    text: 'In the Swedish city of Helsingborg there was once a museum [1] the only objects on display were failures. [2] were drinks that nobody wanted, plastic bicycles and a toothpaste company’s frozen lasagne. The founder, a psychologist, says he was tired [3] hearing only success stories. “We learn far more from mistakes [4] from success,” he explains. Companies tend [5] hide their failures, so collecting the objects was [6] easy task. In fact, some firms refused to help [7] all. Visitors loved it. Many said they left feeling better about themselves, [8] was exactly what the founder had hoped for.',
    gaps: [['where'], ['There', 'These'], ['of'], ['than'], ['to'], ['no'], ['at'], ['which']],
  },
  {
    id: '2o3', title: 'A very slow postcard',
    text: 'When Elizabeth Page heard something fall through her letter box, she expected a bill. [1], she found a postcard addressed to a woman she had never heard [2]. It [3] been posted in 1957! The writer described a rainy holiday in Wales and promised to be home [4] Sunday. Elizabeth was determined to find the family, [5] though more than sixty years had passed. She put a photo online, and it wasn’t [6] before a man got in touch. The card had been written by [7] late grandfather. “He was always complaining about the postal service,” he said. “If only he [8] see this!”',
    gaps: [['Instead'], ['of'], ['had'], ['by', 'on', 'before'], ['even'], ['long'], ['his'], ['could']],
  },
];

// Part 3: texto con 8 huecos; cada hueco se rellena con una palabra derivada de la raíz: [raíz, respuestas].
export const WORDFORM_B2 = [
  {
    id: '2w1', title: 'The secret of a good night’s sleep',
    text: 'Most adults need between seven and nine hours’ sleep, yet a [1] number of us manage only six. Scientists warn that this can be extremely [2] to our health. A lack of sleep affects our [3] to concentrate, and it can also make us moody and [4]. So what can be done? Experts give the same piece of [5] again and again: go to bed at the same time every day. [6], this is harder than it sounds, especially at weekends. A cool, dark bedroom is essential, and it is [7] to look at screens just before bedtime. Finally, don’t lie awake worrying. If you can’t sleep, get up and do something [8] until you feel tired.',
    gaps: [['SURPRISE', ['surprising']], ['HARM', ['harmful']], ['ABLE', ['ability']], ['PATIENT', ['impatient']], ['ADVISE', ['advice']], ['FORTUNATE', ['Unfortunately']], ['WISE', ['unwise']], ['RELAX', ['relaxing']]],
  },
  {
    id: '2w2', title: 'The man who walked the coast',
    text: 'When Martin Ellis lost his job, he made an unusual [1]: he would walk round the entire coast of Britain. The [2] was about eleven thousand kilometres, and he had never walked more than ten. His friends thought he was [3], but he set off anyway. He was amazed by the [4] of strangers, who offered him meals and beds. There were some [5] moments too, especially when he fell on the rocks in Scotland and had to wait five hours for help. He made a full [6], and the whole walk took him eighteen months and seven pairs of boots. He has since written a [7] book about his adventure, and gives talks in schools. “I used to think I was a [8],” he says. “Now I know that I just hadn’t found the right road.”',
    gaps: [['DECIDE', ['decision']], ['LONG', ['length']], ['SANE', ['insane']], ['GENEROUS', ['generosity']], ['FRIGHTEN', ['frightening']], ['RECOVER', ['recovery']], ['SUCCESS', ['successful']], ['FAIL', ['failure']]],
  },
  {
    id: '2w3', title: 'Can robots be creative?',
    text: 'A few years ago, the idea of a computer painting a picture seemed highly [1]. Today, machines can produce images and music in seconds, and it is becoming [2] difficult to tell who, or what, made them. Some artists see this as a [3] to their jobs. Others argue that [4] is not only about the final result, but about the experience behind it. A machine, they say, has never felt [5] or fallen in love. There are legal problems as well. Who is the [6] of a picture made by a program? Several museums have already had heated [7] about the question. One thing is certain: the technology is developing so quickly that any [8] about the future is likely to be wrong.',
    gaps: [['LIKE', ['unlikely']], ['INCREASE', ['increasingly']], ['THREATEN', ['threat']], ['CREATE', ['creativity', 'creation']], ['LONELY', ['loneliness']], ['OWN', ['owner']], ['DISCUSS', ['discussions', 'discussion']], ['PREDICT', ['prediction']]],
  },
];

// Part 4: transformaciones con palabra clave: [frase 1, CLAVE, frase 2 con ___, respuestas (2 a 5 palabras)].
// Las contracciones se aceptan solas al corregir (didn’t = did not); no hace falta listarlas.
export const KWT_B2 = [
  ['People say that the castle is haunted.', 'SAID', 'The castle ___ haunted.', ['is said to be']],
  ['I haven’t been to the cinema for a year.', 'LAST', 'The ___ to the cinema was a year ago.', ['last time I went', 'last time that I went']],
  ['“You broke my camera, Tom!” said Lucy.', 'ACCUSED', 'Lucy ___ her camera.', ['accused Tom of breaking', 'accused Tom of having broken']],
  ['It was a mistake to lend him the money.', 'SHOULD', 'I ___ him the money.', ['should not have lent', 'should never have lent']],
  ['The film was so boring that we left early.', 'SUCH', 'It was ___ that we left early.', ['such a boring film']],
  ['A mechanic is repairing my car this afternoon.', 'HAVING', 'I ___ this afternoon.', ['am having my car repaired', 'm having my car repaired']],
  ['I regret not studying harder at school.', 'WISH', 'I ___ harder at school.', ['wish I had studied', 'wish that I had studied', 'wish I d studied']],
  ['She managed to pass her driving test.', 'SUCCEEDED', 'She ___ her driving test.', ['succeeded in passing']],
  ['He didn’t win because he was injured.', 'IF', 'He would have won ___ injured.', ['if he had not been', 'if he d not been']],
  ['They cancelled the match because of the rain.', 'CALLED', 'The match ___ because of the rain.', ['was called off']],
  ['I’d prefer you not to tell anyone.', 'RATHER', 'I’d ___ tell anyone.', ['rather you did not', 'rather that you did not']],
  ['Although it was raining, we went for a walk.', 'SPITE', 'We went for a walk ___ rain.', ['in spite of the']],
  ['It’s possible that she missed the bus.', 'MIGHT', 'She ___ the bus.', ['might have missed']],
  ['Nobody told us about the change of plan.', 'WERE', 'We ___ about the change of plan.', ['were not told', 'were not told anything', 'were told nothing']],
  ['I don’t mind which film we see.', 'MATTER', 'It ___ to me which film we see.', ['does not matter']],
  ['This is my first visit to Ireland.', 'TIME', 'This is the first ___ to Ireland.', ['time I have been', 'time that I have been', 'time I have ever been', 'time I have come', 'time I have travelled']],
  ['The box was too heavy for me to lift.', 'ENOUGH', 'I wasn’t ___ the box.', ['strong enough to lift']],
  ['“Don’t touch the paintings,” the guard told us.', 'NOT', 'The guard told us ___ the paintings.', ['not to touch']],
];

// Part 5: texto largo con 6 preguntas de 4 opciones.
export const READING_LONG_B2 = [
  {
    id: '2l1', title: 'The lighthouse summer',
    text: 'The advertisement had asked for “someone who does not mind their own company”. I had read it twice on the train home, squeezed between two strangers and somebody’s wet umbrella, and by the time I reached my stop I had already written the email. I didn’t mention it to anyone at the office. If I had, they would have talked me out of it, and I suspect I would have been grateful.\n\nThree weeks later, a fisherman called Dougal dropped me off on an island barely larger than a football pitch. He carried my bags to the door of the lighthouse, looked at my new boots, and said only, “They’ll not stay that colour.” Then he was gone, and with him the last human voice I would hear for nine days.\n\nMy job was to count seabirds. It sounds peaceful, and I had imagined myself with a cup of tea and a pair of binoculars, gazing at the horizon. Nobody had warned me about the noise. Forty thousand birds do not sing; they argue. They argue at dawn, at midnight and, above all, whenever you are trying to write down a number. By the end of the first week I was shouting back at them, and I’m ashamed to say that I was beginning to win.\n\nWhat I had dreaded most was the evenings. In London I filled every silence with something: music, the television, other people’s photographs of their lunch. On the island there was a shelf of damp detective novels, most of which had lost their final pages. At first this drove me mad. Then I started to write the endings myself, and I found I was looking forward to it all day. When I finally left, I put my own pages neatly inside the covers. I like to think that the next visitor will never know the difference, although the butler does it rather more often than is strictly reasonable.\n\nDougal came back every ten days with food and gossip. He was not a man who wasted words, so I was surprised when, in August, he sat down on the rocks beside me and asked how many birds there were. I told him: eleven per cent fewer than the year before. He nodded slowly. “My father used to say you couldn’t hear yourself think out here,” he said. “I can hear myself fine.” We sat there for a while, and for the first time the noise seemed to me not a nuisance but a kind of wealth, and one that was being spent.\n\nPeople ask me whether the summer changed me, and I can see that they are hoping for a certain kind of answer. The truth is less tidy. I went back to the same job and the same crowded train. I still look at photographs of other people’s lunch. But I kept the boots, which are no colour at all now, and every spring I write an email that begins: “I do not mind my own company.”',
    questions: [
      { q: 'Why didn’t the writer tell her colleagues about the job?', options: ['She thought they might persuade her not to go.', 'She was sure they would be jealous.', 'She was afraid of losing her position.', 'She had been told to keep it secret.'] },
      { q: 'What does Dougal’s comment about the boots suggest?', options: ['The writer had no idea how tough conditions would be.', 'He admired the writer’s taste in clothes.', 'The writer had brought too much luggage.', 'He thought the boots had been a bargain.'] },
      { q: 'What surprised the writer about the birds?', options: ['They made it hard for her to concentrate.', 'They were difficult to see from the lighthouse.', 'They were afraid of human voices.', 'They were only active during the night.'] },
      { q: 'How did the writer deal with the novels on the island?', options: ['She completed the stories that had pages missing.', 'She gave up reading them after a few days.', 'She took some of them home with her.', 'She asked Dougal to bring better ones.'] },
      { q: 'What is Dougal implying when he says “I can hear myself fine”?', options: ['The number of birds has dropped noticeably.', 'He has got used to the noise of the birds.', 'His father’s hearing was worse than his own.', 'He would like the writer to stop talking.'] },
      { q: 'What do we learn about the writer in the final paragraph?', options: ['She hopes to go back to the island each year.', 'She has become a completely different person.', 'She regrets returning to her old job.', 'She is annoyed by the questions people ask.'] },
    ],
  },
  {
    id: '2l2', title: 'The trouble with being good at things',
    text: 'My sister Frances was the talented one. This was not an opinion in our house but a fact, like the address. She could play any tune on the piano after hearing it once, and strangers would stop talking when she sang. I was, as my grandmother kindly put it, “a great help in the kitchen”.\n\nIt would make a better story if I had hated her for it. Magazine editors, I have noticed, are always slightly disappointed when I explain that I adored her. I turned her pages at concerts, I carried her dresses, and I lied to our mother whenever Frances had spent the afternoon with a boy instead of with Beethoven. If there was envy, it ran in the other direction, though it took me thirty years to see it.\n\nBecause nobody expected anything of me, I was free. I tried pottery, and was dreadful at it. I joined a chess club and lost to children. I learnt to sail, badly, and to speak Portuguese, worse. Nobody sighed. Nobody told me I was wasting a gift. Frances, meanwhile, was practising. When she was fourteen she announced that she wanted to play hockey, and there was a family meeting. What about her hands? The stick was returned to the shop the next day.\n\nShe went to the best music college in the country, won the prizes she was supposed to win, and at twenty-six, on an ordinary Tuesday, she closed the lid of the piano and didn’t open it again for eleven years. My parents talked of a breakdown. Frances, when I finally dared to ask, said something that I have never forgotten: “Everyone always told me I was lucky. Nobody ever asked me whether I liked it.”\n\nShe became a gardener. By her own account she was not a particularly good one at first, and she used to ring me up to describe her disasters with a delight that I had never heard in her voice before. She had killed an entire hedge! She had planted four hundred bulbs upside down! I realised that I was listening to someone discovering, at nearly thirty, the pleasure of being a beginner, which I had taken for granted all my life.\n\nI have been thinking about this because my own daughter has begun to draw. Her drawings are, I’m afraid, astonishing. Her teacher has used the word “gift” twice. I can feel myself wanting to buy the expensive pencils, find the right course and clear the calendar. Instead I try to remember the hockey stick. So when she shows me a picture, I don’t tell her how talented she is. I ask her whether she had fun. Sometimes she says no, and goes out to play in the mud, and I put the pencils back in the drawer and say nothing at all.\n\nFrances came to dinner last week. After the meal she sat down at our terrible old piano and played, with several mistakes, a song from a television advert. It was the best thing I have ever heard.',
    questions: [
      { q: 'What does the writer say about magazine editors?', options: ['They would prefer her to have been jealous of her sister.', 'They are usually more interested in Frances than in her.', 'They don’t believe her account of her childhood.', 'They have asked her to write about music.'] },
      { q: 'What advantage did the writer have as a child?', options: ['She could try things without any pressure.', 'She had a natural ability for languages.', 'She spent more time with her parents.', 'She was allowed to choose her own school.'] },
      { q: 'Why was the hockey stick returned?', options: ['The family were worried about Frances’s playing.', 'Frances decided that hockey wasn’t for her.', 'It was too expensive for the family.', 'The writer wanted to play instead.'] },
      { q: 'Why did Frances stop playing the piano?', options: ['Her own feelings had never been considered.', 'She had suffered a serious illness.', 'She had failed to win an important prize.', 'She had always dreamt of being a gardener.'] },
      { q: 'How did Frances feel about her mistakes as a gardener?', options: ['She enjoyed them.', 'She tried to hide them.', 'They made her want to give up.', 'They reminded her of her concerts.'] },
      { q: 'Why does the writer think about the hockey stick when her daughter draws?', options: ['It stops her from pushing her daughter too hard.', 'It makes her wish her daughter would do more sport.', 'It reminds her to praise her daughter’s talent.', 'It makes her feel guilty about Frances.'] },
    ],
  },
];

// Part 6: texto con 6 huecos [n] y 7 frases (las 6 primeras son las correctas, en orden; sobra una).
export const GAPPED_B2 = [
  {
    id: '2g1', title: 'The library of things',
    text: 'The average electric drill is used for about thirteen minutes in its entire life. The rest of the time it sits in a cupboard, waiting. It was this fact that inspired Rebecca Trent to open a shop in south London where nothing is for sale. [1] There are tents, carpet cleaners, sewing machines and even a chocolate fountain, all of which can be taken home for a few pounds a day.\n\nThe idea is hardly new. Towns have lent books to their citizens for more than a century. [2] Rebecca saw no reason why the same system shouldn’t work for a ladder.\n\nFinding the money proved difficult. The first bank she approached laughed at her, and the second asked what would happen if people didn’t bring things back. [3] In five years, only four items have disappeared, and one of those was later returned with a box of biscuits and a letter of apology.\n\nThe shop soon became more than a place to borrow things. People who came in for a drill often admitted that they had no idea how to use it. [4] These sessions, held every Saturday morning, are now so popular that there is a waiting list.\n\nThe environmental benefits are clear, but Rebecca prefers to talk about the social ones. Many of her regular customers live alone. [5] “Last month a man borrowed a cake tin,” she says. “He’d never baked in his life. He brought the cake back with the tin, and we ate it together.”\n\nThere are now more than a hundred similar projects around the country. Rebecca is often asked whether she plans to turn hers into a national chain. [6] “If I did that,” she says, “I’d have to spend my days in meetings. And I’d never find out what people did with the chocolate fountain.”',
    sentences: ['Instead, customers pay a small amount to borrow what they need.', 'Nobody thinks it strange to share a novel with strangers.', 'She was able to tell them, truthfully, that they nearly always do.', 'So she asked a few retired builders and tailors to give free lessons.', 'For them, returning a borrowed item is an excuse for a chat.', 'Her answer is always the same: she would rather help others to start their own.', 'As a result, the price of drills has fallen considerably.'],
  },
  {
    id: '2g2', title: 'In praise of getting lost',
    text: 'I can’t remember the last time I was properly lost. My phone always knows where I am, and it tells me what to do in a calm voice that never loses its temper. [1] Yet I have begun to wonder whether something has been lost along with the paper map.\n\nResearchers at a London university recently asked volunteers to find their way through the streets of Soho. Some had to work out the route themselves; others simply followed instructions from a satnav. [2] In the second group, those same areas remained almost completely quiet.\n\nThis doesn’t mean that satnavs are damaging us. [3] London taxi drivers, who used to spend years memorising twenty-five thousand streets, were found to have an unusually large hippocampus, the part of the brain that deals with space and memory. When they retired, it shrank again.\n\nThere is something else, however, that no scan can show. When I think about my favourite travel memories, hardly any of them were planned. [4] We had been looking for a cathedral. I have forgotten the cathedral entirely, but I could draw you every plate on that table.\n\nSo last month I tried an experiment. I took a train to a town I had never heard of, switched my phone off and started walking. [5] After an hour or so, though, I noticed that I had begun to look up: at the roofs, at the sun, at the faces of people I might have to ask for help.\n\nI did ask, in the end. An elderly man explained the way to the station so badly that he gave up and walked me there himself, telling me about his three wives. [6] I missed it, naturally. I can’t say that I minded.',
    sentences: ['I have arrived on time, by the shortest route, for years.', 'When the brains of the first group were scanned, they were full of activity.', 'But the brain, like any muscle, seems to respond to exercise.', 'The best meal of my life was in a village that we reached by mistake.', 'At first I felt ridiculous, and slightly nervous.', 'We got to the platform just as my train was pulling out.', 'It was then that I decided to buy a better phone.'],
  },
];

// Part 7: 4 textos (A-D) y 10 preguntas. [pregunta, índice del texto].
export const MULTI_B2 = [
  {
    id: '2m1', title: 'Changing careers', instr: 'Cuatro personas hablan de su cambio de profesión. Elige a quién corresponde cada afirmación.',
    names: ['Aaron', 'Beatrice', 'Colin', 'Dee'],
    texts: [
      'I’d been an accountant for twelve years when my firm was taken over and I was made redundant. I was devastated at first, but looking back, it was the best thing that could have happened to me. I used the money to train as a baker. What I hadn’t expected was how physical it would be: I’d lie in bed at night with my arms aching. I get up at three, and I earn about half of what I used to, so there are no more skiing holidays. But people smile when I hand them a loaf. Nobody ever smiled at a tax form.',
      'Everyone in my family is a doctor, and it was simply assumed that I would be one too. I qualified, and I was competent, but I used to sit in the car park every morning trying to make myself go in. Telling my parents I was leaving to become a carpenter was the hardest conversation of my life; my father didn’t speak to me for months. The funny thing is how much the two jobs have in common. You need steady hands, patience and a good eye. And last Christmas my father asked me to make him a desk.',
      'I went from being a police officer to teaching drama in a primary school. People think it’s a joke, but after twenty years on the streets I know how to keep a straight face and how to calm people down, and believe me, you need both with a class of six-year-olds. I did it gradually: I spent two years studying in the evenings while I was still working shifts, which was exhausting. I wouldn’t recommend that to anyone with small children. Do I miss the excitement? You’ve obviously never seen a school nativity play.',
      'I gave up a well-paid job in advertising to run a small hotel on the coast with my best friend. I wish I could say it had been a success. We’d done no research at all, we argued about everything from the sheets to the soup, and after eighteen months we had to close. I lost my savings and, for a while, my friend. But I don’t see it as wasted time. I now advise other people who want to start a business, and I begin every course by telling them exactly what I did wrong.',
    ],
    questions: [['had no choice about leaving their previous job?', 0], ['disappointed their family?', 1], ['trained for the new job while still doing the old one?', 2], ['has turned a failure into something useful?', 3], ['uses skills from the old job in the new one, to people’s surprise?', 2], ['has had to spend less money on free time?', 0], ['fell out with a business partner?', 3], ['used to find it hard to start the working day?', 1], ['was surprised by how tiring the new work was?', 0], ['admits not having prepared properly?', 3]],
  },
  {
    id: '2m2', title: 'Festivals with a difference', instr: 'Cuatro reseñas de festivales poco corrientes. Elige a qué festival corresponde cada afirmación.',
    names: ['Mudfest', 'The Quiet Weekend', 'Cheese & Strings', 'Lantern Night'],
    texts: [
      'If you can’t stand getting dirty, stay at home. The highlight of this two-day event in Wales is a swimming race through a bog, and even the spectators end up brown from head to toe. I’d gone along to take photographs, but within an hour somebody had pushed a number into my hand and I was standing at the starting line. The showers are cold and there are never enough of them. Book your accommodation early: every bed within thirty kilometres had been taken by March, and I ended up sleeping in my van.',
      'No phones, no music and, from nine in the evening, no talking. I only agreed to go because my sister had a spare ticket, and I was convinced I’d leave after a couple of hours. Instead, I stayed until the last minute and cried when they gave me my phone back. There are walks, painting and excellent vegetarian food, which is included in the rather high price. It isn’t suitable for young children, and I did see one man arguing in whispers with the organisers because he’d been caught sending a text in the toilet.',
      'Violins and Cheddar may sound like an odd combination, but this festival in a Somerset farmyard has been going for thirty years, and it knows exactly what it’s doing. World-class musicians play sitting on bales of hay, and between concerts you can watch cheese being made. It’s free for under-twelves, and mine loved it. My only complaint is that it has become a victim of its own success: we queued for forty minutes to get in and couldn’t see the stage for the first concert. Go on the Friday, when it’s half empty.',
      'On the longest night of the year, the people of this small northern town carry paper lanterns down to the river. They spend the whole autumn making them in schools, pubs and front rooms, and visitors can join a workshop on the day for nothing. It had been pouring since lunchtime when I arrived, and I was sure it would be called off. Nobody even mentioned the weather. Umbrellas were opened over the lanterns rather than the people, and we all got soaked. There’s no stage, no tickets and nothing to buy. I’ve already put next year’s date in my diary.',
    ],
    questions: [['enjoyed the event much more than they had expected?', 1], ['took part without having planned to?', 0], ['recommends going on a particular day?', 2], ['thought that bad weather would cause the event to be cancelled?', 3], ['had trouble finding somewhere to stay?', 0], ['describes someone breaking the rules?', 1], ['intends to go again?', 3], ['attended with children?', 2], ['mentions that local people spend months getting ready?', 3], ['says that the event has become too popular?', 2]],
  },
];

// Writing Part 1 (essay obligatorio) y Part 2 (una tarea). 140-190 palabras cada una.
export const WRITING_ESSAY_B2 = [
  { task: 'ESSAY. In your English class you have been talking about technology. Write an essay: “Do smartphones do more harm than good to young people?”', points: ['write about friendships', 'write about studying', 'add your own idea', 'use an introduction and a conclusion'] },
  { task: 'ESSAY. In your English class you have been talking about the environment. Write an essay: “Should private cars be banned from city centres?”', points: ['write about pollution', 'write about shops and businesses', 'add your own idea', 'use an introduction and a conclusion'] },
  { task: 'ESSAY. In your English class you have been talking about work. Write an essay: “Is it better to have a job you love than a job that pays well?”', points: ['write about free time and stress', 'write about supporting a family', 'add your own idea', 'use an introduction and a conclusion'] },
  { task: 'ESSAY. In your English class you have been talking about travel. Write an essay: “Does tourism always benefit the places people visit?”', points: ['write about jobs', 'write about local people’s lives', 'add your own idea', 'use an introduction and a conclusion'] },
];
export const WRITING_CHOICE_B2 = [
  { task: 'REVIEW. An English-language website wants reviews of films or series that made people think. Write your review.', points: ['describe the film or series briefly', 'explain why it made you think', 'say who you would recommend it to'] },
  { task: 'ARTICLE. An international magazine is looking for articles called “The best advice I have ever been given”. Write your article.', points: ['say what the advice was and who gave it to you', 'explain how it has helped you', 'use a lively style that keeps the reader interested'] },
  { task: 'LETTER OF APPLICATION. A hotel in Edinburgh is looking for summer staff who speak English and Spanish. Write your letter to the manager, Mrs Drummond.', points: ['say why you are interested', 'describe your experience and languages', 'explain why you would be a good choice', 'use a formal style'] },
  { task: 'REPORT. Your English teacher has asked you to write a report on sports facilities in your town for a group of visiting students.', points: ['describe what is available', 'say what could be improved', 'make recommendations', 'use headings'] },
  { task: 'EMAIL. Your English friend Robin has written: “I’ve been offered a job abroad, but I’d have to leave my family and friends. I’ve only got a week to decide. What would you do?” Write your email.', points: ['react to the news', 'give advantages and disadvantages', 'say what you would do', 'use an informal style'] },
];

// Listening Part 1: 8 extractos cortos.
export const LISTENING_SHORT_B2 = [
  { context: 'Escucha a una mujer hablando con un amigo de un curso.', q: 'Why did she give up the course?', script: [['M', 'I thought you were enjoying the photography course.'], ['W', 'I was! The teacher was brilliant, and it wasn’t even expensive. But they moved it to Thursdays, and that’s the night I visit my gran. I wasn’t going to let her down.']], options: ['It clashed with something else.', 'It cost too much.', 'The teaching was poor.'] },
  { context: 'Escucha un mensaje en un contestador.', q: 'Why is the man calling?', script: [['M', 'Hello, Mrs Lane. It’s Peter from Riverside Motors. There’s nothing wrong with the brakes after all, you’ll be glad to hear. It’s just that we found a lady’s watch under the seat while we were checking them, and I wondered whether it was yours.']], options: ['to tell her about something they found', 'to say that the repair will cost more', 'to arrange a time for a repair'] },
  { context: 'Escucha a dos amigos que salen del teatro.', q: 'What do they agree about?', script: [['W', 'Well, I could have done without the last half hour.'], ['M', 'Really? I thought it flew by. But that lead actor! I couldn’t understand a word he was saying.'], ['W', 'Tell me about it. Such a pity, because the set was stunning.'], ['M', 'Was it? A bit dark for me.']], options: ['One of the actors was hard to understand.', 'The play was too long.', 'The stage looked beautiful.'] },
  { context: 'Escucha a un escritor en la radio.', q: 'How does he feel about his first novel now?', script: [['M', 'People still come up to me and say they love it, and I smile and sign the book. The truth is I was twenty-two and showing off. All those long words! If I could, I’d go round every bookshop in the country and hide them.']], options: ['embarrassed by it', 'proud of it', 'surprised that it sold well'] },
  { context: 'Escucha a una guía que habla a unos visitantes.', q: 'What does she tell them to do?', script: [['W', 'Now, the tower isn’t suitable for anyone with heart problems, as there are three hundred steps. Those of you who’d like to go up, the next group leaves at two, so you’ve got plenty of time for lunch. But do pick up your free ticket from the desk first, because they tend to run out.']], options: ['get a ticket before they eat', 'climb the tower immediately', 'pay for the tour at the desk'] },
  { context: 'Escucha a una pareja que habla de su vecino.', q: 'What is the man’s opinion of the neighbour?', script: [['W', 'He’s playing that trumpet again! I’m going round there.'], ['M', 'Oh, leave him. He’s only been at it a month, and he always stops by nine. He did ask us, remember? I think it’s rather nice that someone takes up an instrument at his age.']], options: ['He admires him for learning something new.', 'He thinks he should have asked permission.', 'He finds the noise unbearable.'] },
  { context: 'Escucha a una científica hablando de su trabajo.', q: 'What does she say about her job?', script: [['W', 'Films give you the idea that we’re always shouting “I’ve got it!” In fact, I’ve spent four years proving that something doesn’t work. And that’s fine: somebody else can now save four years. It’s slow, but I wouldn’t swap it for anything.']], options: ['Negative results are valuable.', 'Progress is usually faster than people think.', 'She would prefer to work in films.'] },
  { context: 'Escucha a dos compañeros de trabajo.', q: 'What is the man going to do?', script: [['W', 'You look awful. Why don’t you go home?'], ['M', 'I’ve got the presentation at four. I can’t put it off again, and nobody else knows the figures. I’ll lie down in the first-aid room for an hour and see how I feel.'], ['W', 'Well, at least take one of these tablets.'], ['M', 'Thanks, but they make me sleepy.']], options: ['have a short rest', 'take some medicine', 'postpone his presentation'] },
  { context: 'Escucha a un hombre que se queja en una tienda.', q: 'What does he want?', script: [['M', 'I bought this kettle here last week. It works perfectly, I’ve no complaints there. But I’ve just seen the same one in your window for ten pounds less, and I don’t think that’s fair. I don’t want to return it, I’d just like the difference.']], options: ['some of his money back', 'a different kettle', 'a full refund'] },
  { context: 'Escucha a una corredora tras una carrera.', q: 'What helped her most?', script: [['W', 'I’d trained well, and the weather was kind, but at kilometre thirty I was ready to stop. Then I saw my kids at the side of the road, with this enormous sign saying “Hurry up, Mum, we’re hungry!” I laughed so much that I forgot about my legs.']], options: ['a funny message from her family', 'the good weather conditions', 'her training programme'] },
  { context: 'Escucha a un chef hablando de su infancia.', q: 'Why did he start cooking?', script: [['M', 'You’d expect me to say that my mother taught me everything. She’d be the first to tell you she burned toast! That’s precisely why I learned. At eleven I thought: either I do something or we’re having beans again.']], options: ['because his mother cooked so badly', 'because his mother encouraged him', 'because he was often alone at home'] },
];

// Listening Part 2: monólogo con 10 huecos.
export const LISTENING_NOTES_B2 = [
  {
    id: '2n1', title: 'Working with wolves: Lena Hart', context: 'Escucha a una mujer que habla de su trabajo con lobos y completa las frases con una palabra o expresión corta, o un número.',
    script: [['W', 'Good evening, everyone. I’m Lena Hart, and I’ve been working with wolves for nine years. It wasn’t exactly a childhood dream. I actually studied law, and I only came across wolves during a holiday in Romania, when I volunteered at a centre for two weeks and ended up staying for a year. These days I look after a group of seven wolves in a sanctuary in the north of Scotland. People always ask if I’m scared. I’m not, but you do need respect. The first thing I learned was never to wear perfume, because it makes them nervous. The second was never to run. My day begins at six, when I check the fences. After that I prepare the food. They eat mostly deer, which we’re given by local farmers, and as a treat they get melons. Yes, melons! They go absolutely crazy for them. The hardest season isn’t winter, as you might think. Wolves love snow. It’s summer, because their thick coats make them suffer in the heat, so we built them a pool. One of the biggest myths is that wolves howl at the moon. In fact they howl to find each other, and I can now recognise each animal by its voice. My favourite is a female called Storm. She has only three legs, after an accident with a trap, but she’s the leader of the group. If you’d like to visit, we’re open from April to October, but groups are limited to eight people, so book early. And if you want to help, what we need most isn’t money. It’s blankets! We line the animals’ beds with them. Thank you.']],
    notes: [['At university, Lena studied:', ['law']], ['She first worked with wolves in:', ['Romania']], ['Number of wolves she looks after now:', ['7', 'seven']], ['She never wears this at work:', ['perfume']], ['Every morning she first checks the:', ['fences', 'fence']], ['As a treat, the wolves are given:', ['melons', 'melon']], ['The most difficult season for the wolves is:', ['summer', 'the summer']], ['Lena can recognise each wolf by its:', ['voice', 'howl']], ['The leader of the group has only three:', ['legs']], ['What the sanctuary needs most is:', ['blankets']]],
  },
  {
    id: '2n2', title: 'The history of the umbrella', context: 'Escucha a un historiador que habla del paraguas y completa las frases con una palabra o expresión corta, o un número.',
    script: [['M', 'Hello. I’m Simon Pell, and I’ve written a whole book about umbrellas, which my wife describes as a cry for help. Now, we British think of the umbrella as ours, but it’s at least three thousand years old, and it was invented to protect people not from rain but from the sun. In ancient Egypt only the royal family were allowed to use one. In England, for a long time, umbrellas were considered suitable only for women. The man who changed that was a traveller called Jonas Hanway, who started carrying one in London around 1750. People laughed at him, and the ones who hated him most were the coach drivers. Why? Because when it rained, gentlemen used to take a coach, and an umbrella was bad for business! They even threw rubbish at him. Early umbrellas were extremely heavy, as the frames were made of wood or whalebone, and the cloth was covered with oil to keep the water out. The great step forward came in 1852, when a man called Samuel Fox produced a frame made of steel. He’s said to have got the idea from ladies’ skirts. The folding umbrella, the kind you keep in your bag, came much later. It was invented in the nineteen twenties by a German engineer who had been injured in the war and found it difficult to carry both an umbrella and his walking stick. So where do all our umbrellas go? In London alone, about eighty thousand are left on public transport every year. Most are never collected. After three months, they’re given to charity. And finally, the question I’m always asked: why is it bad luck to open one indoors? Simple. Those early steel frames opened so suddenly that they broke a lot of glasses, and probably a few noses. Thank you.']],
    notes: [['Umbrellas were invented as protection from the:', ['sun']], ['In ancient Egypt they were used only by the:', ['royal family']], ['The people who most disliked Hanway were:', ['coach drivers', 'the coach drivers', 'drivers']], ['These people threw this at him:', ['rubbish']], ['Early frames were made of whalebone or:', ['wood']], ['The cloth was covered with:', ['oil']], ['Samuel Fox’s new frame was made of:', ['steel']], ['The inventor of the folding umbrella also had to carry a:', ['walking stick', 'stick']], ['Umbrellas left on London transport each year:', ['80000', '80,000', '80 000', 'eighty thousand', 'about 80000', 'about eighty thousand']], ['After three months they are given to:', ['charity']]],
  },
];

// Listening Part 3: 5 personas y 8 opciones (sobran 3). answers: índice de la opción de cada persona.
export const LISTENING_MATCH_B2 = [
  {
    id: '2x1', title: 'Moving to another country', context: 'Escucha a cinco personas que hablan de mudarse a otro país. ¿Qué dice cada una?',
    people: ['Speaker 1', 'Speaker 2', 'Speaker 3', 'Speaker 4', 'Speaker 5'],
    script: [
      ['W', 'Speaker one. I’d taken lessons for years, so I arrived in Dublin feeling terribly confident. Then the taxi driver opened his mouth. I didn’t catch a single word! It was weeks before I could follow a normal conversation, and I kept nodding and hoping for the best.'],
      ['M', 'Speaker two. My company sent me to Oslo for six months, and that was eleven years ago. I never took a big decision to stay. I met someone, we got a dog, and one day I noticed I was supporting the wrong football team. I’ve no intention of leaving now.'],
      ['W', 'Speaker three. Everyone warned me about the weather, and they were right, but you can buy a coat. What you can’t buy is your mum’s kitchen on a Sunday. I ring home every day, and I still cry when I smell coffee made the way she makes it.'],
      ['M', 'Speaker four. I’d worked out my budget to the last penny. What I hadn’t counted on was the deposit, the council tax and a bus pass that costs more than my old car. By the end of the first month I was living on rice.'],
      ['W', 'Speaker five. At home I was the shy one, so I was expecting to be lonely. But when nobody knows you, you can be whoever you like! I joined a choir, then a hiking club, and now I’ve got more friends than I’ve ever had.'],
    ],
    options: ['I had trouble understanding people.', 'I ended up staying longer than planned.', 'I still miss my family.', 'It was more expensive than I had expected.', 'I became more sociable.', 'I regret moving abroad.', 'I couldn’t get used to the climate.', 'I found it hard to get a job.'],
    answers: [0, 1, 2, 3, 4],
  },
  {
    id: '2x2', title: 'A present I’ll never forget', context: 'Escucha a cinco personas que hablan de un regalo. ¿Qué dice cada una de él?',
    people: ['Speaker 1', 'Speaker 2', 'Speaker 3', 'Speaker 4', 'Speaker 5'],
    script: [
      ['M', 'Speaker one. My aunt gave me a book about stars when I was eight. I was furious, because I’d asked for a football. It stayed under my bed until I got the flu and had nothing else to do. Well, I’m an astronomer now, so you could say it worked.'],
      ['W', 'Speaker two. It was a beautiful silver bracelet, and I thanked my mother-in-law very warmly. The trouble was that I’d given it to her myself two years earlier! Neither of us has ever mentioned it. I wear it every time she visits.'],
      ['M', 'Speaker three. My brother isn’t good with his hands, so when he gave me a chair he’d made, I knew what it had cost him. It took him all winter. It isn’t straight, and nobody can sit on it for more than five minutes, but I’d save it from a fire before my computer.'],
      ['W', 'Speaker four. My friends paid for me to jump out of a plane. They thought I’d love it. I smiled, I said thank you, and then I didn’t sleep for a month. In the end I told them I had a bad back. The voucher is still in a drawer.'],
      ['M', 'Speaker five. We’d agreed not to buy each other anything that year, as we were both broke. So I was horrified when my girlfriend handed me two tickets for the final. I had nothing for her at all! I ran out to the petrol station and came back with a plant.'],
    ],
    options: ['It influenced my choice of career.', 'The same object had been given before.', 'Someone had put a lot of effort into it.', 'I have never used it.', 'I felt bad because I hadn’t bought anything.', 'It was broken when I opened it.', 'I later sold it.', 'I had to wait a long time to receive it.'],
    answers: [0, 1, 2, 3, 4],
  },
];

// Listening Part 4: entrevista con 7 preguntas.
export const LISTENING_LONG_B2 = [
  {
    id: '2i1', context: 'Escucha una entrevista con Marcus Vale, que se dedica a probar videojuegos y a diseñarlos.',
    script: [
      ['W', 'My guest today is the games designer Marcus Vale. Marcus, you started as a tester. Was that as much fun as it sounds?'],
      ['M', 'Everybody thinks you sit on a sofa playing all day. In reality you walk into the same wall four hundred times to see if you fall through it. It was mind-numbing. But it taught me exactly how games are put together, because you can’t break something until you understand it.'],
      ['W', 'How did you move into design?'],
      ['M', 'I’d love to say I was discovered. I was actually rather annoying. I used to add suggestions at the bottom of every error report. One day the boss called me in, and I was sure I was about to be sacked. She said, “Either stop this or do it properly.” So I did it properly.'],
      ['W', 'Your first big success had no weapons and no enemies. Was that a moral decision?'],
      ['M', 'Journalists always hope I’ll say yes. I’ve got nothing against action games; I play them myself. The truth is, we were a team of three and we couldn’t afford to animate any fights! We had to come up with something else, so we made a game about a postman. The limits did us a favour.'],
      ['W', 'It’s become especially popular with older players, hasn’t it?'],
      ['M', 'That’s what delighted me most. I got a letter from a retired nurse, aged eighty-one, who’d never touched a computer before. She and her grandson play it together every evening, on the phone, six hundred kilometres apart. I’ve got awards at home, but it’s that letter I’ve put on the wall.'],
      ['W', 'What about the criticism that games are addictive?'],
      ['M', 'I don’t think we should laugh it off, as some of my colleagues do. Some games are deliberately designed so that you can’t stop, and I find that worrying. In ours, after an hour, the postman yawns and says he’s going to bed. Our investors weren’t happy at all!'],
      ['W', 'What advice would you give to young designers?'],
      ['M', 'They usually ask me which program to learn, and it really doesn’t matter: it’ll be out of date in three years. I tell them to go outside. Work in a shop, learn to cook, get lost. If all you know is games, all you can make is copies.'],
      ['W', 'And what’s next for you?'],
      ['M', 'We’ve been offered a lot of money for a sequel. Never say never, but I’d rather leave the postman in peace. I’m working with a hospital at the moment, on a game that helps children who are about to have an operation. It’s much smaller, and nobody will write about it, and I haven’t been this excited for years.'],
    ],
    questions: [
      { q: 'What does Marcus say about being a tester?', options: ['It was boring but he learned a lot.', 'It was the job he had always wanted.', 'It was badly organised.'] },
      { q: 'How did Marcus become a designer?', options: ['His boss responded to his constant suggestions.', 'He applied for a job with another company.', 'Someone noticed how well he played.'] },
      { q: 'Why did his first successful game have no fighting?', options: ['His team didn’t have enough money.', 'He disapproves of violent games.', 'He wanted to attract older players.'] },
      { q: 'What is Marcus most proud of?', options: ['a letter from a player', 'the awards he has won', 'the number of copies sold'] },
      { q: 'What does he think about games being addictive?', options: ['It is a problem that should be taken seriously.', 'The danger has been exaggerated.', 'Players are responsible for their own behaviour.'] },
      { q: 'What does he advise young designers to do?', options: ['get experience of life outside games', 'learn the latest programs', 'study the work of other designers'] },
      { q: 'What is Marcus working on now?', options: ['a project to help young patients', 'a second part of his famous game', 'a book about his career'] },
    ],
  },
  {
    id: '2i2', context: 'Escucha una entrevista con Ingrid Moss, que restaura cuadros antiguos.',
    script: [
      ['M', 'I’m in the studio of Ingrid Moss, who restores old paintings. Ingrid, how does someone end up doing this?'],
      ['W', 'I’d trained as a painter, but I had a problem: I had nothing to say! I could paint beautifully in anybody’s style except my own. A teacher told me so, rather brutally, and then gave me the phone number of a restorer. I was hurt for about a week, and I’ve been grateful to him for thirty years.'],
      ['M', 'What’s the first thing you do when a painting arrives?'],
      ['W', 'Nothing. I put it over there and I look at it, sometimes for days. Clients get terribly impatient. But if you start cleaning before you’ve understood what you’re looking at, you can remove in ten seconds something that has survived for four centuries.'],
      ['M', 'Have you ever made a serious mistake?'],
      ['W', 'Early in my career I cleaned what I thought was a dirty mark on a lady’s cheek. Luckily I stopped in time. It was a beauty spot! I’d been in a hurry because of a deadline, and since then I’ve never accepted one.'],
      ['M', 'You once found a hidden painting, didn’t you?'],
      ['W', 'Yes, underneath a very dull picture of some cows. The X-ray showed a portrait of a young man. The newspapers went mad, and everyone wanted us to remove the cows. I argued against it. Somebody painted those cows, and they’ve got a right to exist too. In the end the museum agreed, and you can see the X-ray next to the painting.'],
      ['M', 'Some people say that restoration makes old paintings look too new.'],
      ['W', 'And sometimes they’re right. There was a fashion in the past for making everything shine. I think you should be able to see that a painting is old, just as you can with a person. My aim is that nobody will notice I was ever there.'],
      ['M', 'Isn’t it frustrating that nobody knows your name?'],
      ['W', 'People find this hard to believe, but no. I went to a gallery last month and stood behind a couple who were admiring a blue sky. I’d spent five months on that sky. They loved it, and they walked on. I was on cloud nine for the rest of the day.'],
      ['M', 'Will computers do your job one day?'],
      ['W', 'They already help us enormously: they can tell us exactly what a colour is made of. But deciding when to stop, that’s the real skill, and I can’t see a machine learning that. What worries me more is that so few young people are being trained. When my generation retires, there’ll be plenty of machines and nobody to use them.'],
    ],
    questions: [
      { q: 'Why did Ingrid become a restorer?', options: ['She was told that her own art lacked originality.', 'She couldn’t make a living as a painter.', 'She had always been interested in old paintings.'] },
      { q: 'What does she do first with a new painting?', options: ['She studies it carefully.', 'She cleans a small area.', 'She discusses it with the owner.'] },
      { q: 'What did she learn from her early mistake?', options: ['not to work under time pressure', 'not to work on portraits', 'to ask for a second opinion'] },
      { q: 'What did she think should happen to the painting of the cows?', options: ['It should be left as it was.', 'It should be removed to show the portrait.', 'It should be sold to another museum.'] },
      { q: 'What is her view of restored paintings?', options: ['They should still look their age.', 'They should look as bright as new.', 'They should carry the restorer’s name.'] },
      { q: 'How did Ingrid feel in the gallery?', options: ['delighted that her work wasn’t noticed', 'disappointed that nobody recognised her', 'annoyed by the couple’s comments'] },
      { q: 'What is she concerned about?', options: ['the lack of young restorers', 'being replaced by computers', 'the cost of modern equipment'] },
    ],
  },
];
