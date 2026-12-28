// Banco del simulacro B1 de francés, con el estilo del DELF B1. Material original.
// En cada pregunta la respuesta correcta es la primera opción (se barajan al usarlas).
import { tidy } from './helpers.js';

// ---------- Compréhension de l'oral ----------
// Ejercicio 1: conversaciones entre dos personas.
export const CONVERSATIONS_B1 = tidy([
  {
    id: 'c1', context: 'Escuchas esta conversación entre dos amigos.',
    script: [
      ['F', "Tiens, Marc ! Ça fait des mois qu'on ne t'a pas vu à la piscine !"],
      ['M', "Salut Hélène ! Je n'y vais plus. Je me suis mis à la course à pied."],
      ['F', "Toi ? Tu disais toujours que courir, c'était ennuyeux !"],
      ['M', "Je sais. Mais ma fille s'est inscrite à un semi-marathon et elle ne voulait pas s'entraîner seule. Au début, je le faisais pour l'accompagner, et maintenant c'est moi qui la réveille le dimanche !"],
      ['F', "Et tes problèmes de genou ?"],
      ['M', "J'ai consulté un médecin avant de commencer. Il m'a conseillé de courir sur des chemins plutôt que sur la route, et de changer de chaussures tous les six mois. Depuis, je n'ai plus mal."],
      ['F', "J'aimerais bien essayer, mais j'aurais peur de vous ralentir."],
      ['M', "Mais non ! On a créé un petit groupe avec des voisins. Chacun va à son rythme et on se retrouve à la fin pour prendre un café. Viens dimanche, à neuf heures, devant le stade."],
      ['F', "Dimanche, je reçois mes beaux-parents. La semaine suivante, plutôt ?"],
      ['M', "Parfait. Je t'enverrai un message pour te le rappeler."],
    ],
    questions: [
      { q: 'Pourquoi est-ce que Marc a commencé à courir ?', options: ['pour accompagner sa fille', 'parce que la piscine a fermé', 'pour perdre du poids'] },
      { q: 'Avant, que pensait Marc de la course à pied ?', options: ["Il trouvait ça ennuyeux.", 'Il trouvait ça trop cher.', "Il rêvait d'en faire."] },
      { q: 'Quel conseil est-ce que le médecin lui a donné ?', options: ['de courir sur des chemins', "d'arrêter le sport six mois", 'de courir moins de trois fois par semaine'] },
      { q: "De quoi est-ce qu'Hélène a peur ?", options: ["d'être trop lente", 'de se blesser', 'de se lever tôt'] },
      { q: "Qu'est-ce que le groupe fait après la course ?", options: ['Il prend un café.', 'Il va à la piscine.', 'Il déjeune chez Marc.'] },
      { q: 'Quand est-ce qu\'Hélène va venir ?', options: ['dans deux semaines', 'ce dimanche', 'dans six mois'] },
    ],
  },
  {
    id: 'c2', context: 'Escuchas esta conversación entre dos compañeras de trabajo.',
    script: [
      ['F', "Tu as l'air fatiguée, Inès. Ça va ?"],
      ['F2', "J'ai passé la nuit à remplir des papiers. J'ai décidé de reprendre mes études, à quarante-deux ans !"],
      ['F', "C'est vrai ? Mais tu vas quitter l'entreprise ?"],
      ['F2', "Non, justement. J'ai négocié avec la directrice : je travaillerai à mi-temps pendant un an. Je pensais qu'elle refuserait, mais elle m'a même encouragée."],
      ['F', "Et tu vas étudier quoi ?"],
      ['F2', "La cuisine professionnelle. J'ai toujours voulu ouvrir un petit restaurant. Si je l'avais fait plus jeune, ce serait plus simple, mais tant pis."],
      ['F', "Et ton mari, qu'est-ce qu'il en dit ?"],
      ['F2', "Il est inquiet pour l'argent, c'est normal. Mais mes enfants sont ravis : ils vont goûter tous mes plats !"],
      ['F', "Si tu as besoin de quelqu'un pour tester les desserts, pense à moi !"],
      ['F2', "D'accord ! En échange, tu pourrais m'aider pour les cours de comptabilité ? C'est ce qui me fait le plus peur."],
      ['F', "Marché conclu !"],
    ],
    questions: [
      { q: "Pourquoi est-ce qu'Inès est fatiguée ?", options: ['Elle a rempli un dossier toute la nuit.', 'Elle travaille trop.', 'Ses enfants ne dorment pas.'] },
      { q: "Qu'est-ce qui va changer dans son travail ?", options: ['Elle fera moins d\'heures.', "Elle changera d'entreprise.", 'Elle deviendra directrice.'] },
      { q: "Comment est-ce que la directrice a réagi ?", options: ['Elle a soutenu Inès.', 'Elle a refusé.', "Elle s'est fâchée."] },
      { q: "Quel est le projet d'Inès ?", options: ['ouvrir un restaurant', 'écrire un livre de cuisine', 'donner des cours'] },
      { q: "Qu'est-ce qui inquiète son mari ?", options: ["l'argent", 'les horaires', 'les enfants'] },
      { q: "Quelle aide est-ce qu'Inès demande à sa collègue ?", options: ['de l\'aider en comptabilité', 'de garder ses enfants', 'de lui prêter de l\'argent'] },
    ],
  },
  {
    id: 'c3', context: 'Escuchas esta conversación entre un inquilino y su vecina.',
    script: [
      ['M', "Bonjour, madame Leroy. Vous avez vu l'affiche dans l'entrée ? Ils veulent couper le grand arbre de la cour !"],
      ['F', "Oui, je l'ai lue. Il paraît qu'il est malade et qu'il risque de tomber sur le toit."],
      ['M', "Malade ? Il avait plein de feuilles au printemps ! À mon avis, c'est surtout pour faire trois places de parking."],
      ['F', "Vous croyez ? Je n'y avais pas pensé."],
      ['M', "Le propriétaire en parlait déjà l'année dernière. Moi, je propose qu'on demande l'avis d'un spécialiste avant de décider."],
      ['F', "C'est raisonnable. Mais qui va payer ?"],
      ['M', "Mon cousin travaille au service des jardins de la ville. Il viendrait gratuitement."],
      ['F', "Alors, il faut en parler à la réunion de jeudi. Vous y serez ?"],
      ['M', "Malheureusement, je travaille ce soir-là. Vous pourriez lire une lettre de ma part ?"],
      ['F', "Bien sûr. Et je vais demander aux autres voisins de la signer. Ma fille a appris à faire du vélo sous cet arbre, vous savez."],
    ],
    questions: [
      { q: "Pour quelle raison officielle est-ce qu'on veut couper l'arbre ?", options: ['Il est malade.', "Il fait trop d'ombre.", 'Il est trop vieux pour être beau.'] },
      { q: "Selon l'homme, quelle est la vraie raison ?", options: ['faire un parking', 'réparer le toit', 'vendre le bois'] },
      { q: "Qu'est-ce que l'homme propose ?", options: ['de consulter un spécialiste', 'de planter un autre arbre', "d'appeler la police"] },
      { q: "Pourquoi est-ce que ce ne serait pas cher ?", options: ['Son cousin le ferait gratuitement.', 'La ville paierait les travaux.', 'Le propriétaire a accepté de payer.'] },
      { q: "Pourquoi est-ce que l'homme ne sera pas à la réunion ?", options: ['Il travaille.', 'Il est en voyage.', "Il n'est pas invité."] },
      { q: "Qu'est-ce que la femme va faire ?", options: ['lire une lettre à la réunion', 'écrire au journal', 'déménager'] },
    ],
  },
]);

// Ejercicio 2: programas de radio.
export const RADIO_B1 = tidy([
  {
    id: 'rb1', context: 'Escuchas esta entrevista en la radio.',
    script: [
      ['M', "Bonjour et bienvenue dans « La vie autrement ». Aujourd'hui, nous recevons Agnès Morin, qui a créé un « café des réparations ». De quoi s'agit-il ?"],
      ['F', "C'est très simple. Un samedi par mois, les gens viennent avec un objet cassé : une lampe, un vélo, un grille-pain… et des bénévoles les aident à le réparer."],
      ['M', "Ils ne le réparent pas à leur place ?"],
      ['F', "Non, et c'est important ! L'idée, c'est que chacun apprenne. Si vous repartez en sachant changer une pile ou un câble, on a gagné."],
      ['M', "Comment vous est venue cette idée ?"],
      ['F', "Ma machine à laver est tombée en panne et le vendeur m'a dit qu'il valait mieux en acheter une neuve. J'étais furieuse. J'ai trouvé une vidéo, j'ai changé une pièce à douze euros, et elle marche encore !"],
      ['M', "Est-ce que tout se répare ?"],
      ['F', "Malheureusement, non. On réussit à peu près six fois sur dix. Certains appareils sont fabriqués de telle façon qu'on ne peut même pas les ouvrir."],
      ['M', "Et de quoi avez-vous besoin aujourd'hui ?"],
      ['F', "Pas d'argent : la mairie nous prête une salle. Ce qui nous manque, ce sont des gens qui savent coudre, car on nous apporte de plus en plus de vêtements."],
    ],
    questions: [
      { q: 'Combien de fois par mois est-ce que le café ouvre ?', options: ['une fois', 'quatre fois', 'deux fois'] },
      { q: "Quel est l'objectif principal d'Agnès ?", options: ['apprendre aux gens à réparer', 'vendre des objets réparés', 'trouver du travail aux bénévoles'] },
      { q: "Qu'est-ce qui lui a donné l'idée ?", options: ['une machine à laver en panne', 'un voyage', 'une émission de télévision'] },
      { q: 'Selon Agnès, les réparations réussissent…', options: ['un peu plus d\'une fois sur deux.', 'presque toujours.', 'rarement.'] },
      { q: 'Quel est le problème de certains appareils ?', options: ["Il est impossible de les ouvrir.", 'Ils sont trop lourds.', 'Ils sont dangereux.'] },
      { q: 'De quoi est-ce que le café a besoin ?', options: ['de personnes qui cousent', "d'une salle plus grande", "d'argent"] },
    ],
  },
  {
    id: 'rb2', context: 'Escuchas esta crónica en la radio.',
    script: [
      ['F', "Et maintenant, notre chronique « Bien dormir ». Selon une enquête récente, les Français dorment en moyenne moins de sept heures par nuit, soit une heure et demie de moins qu'il y a cinquante ans. Docteur Vidal, qui est responsable ? Les écrans ?"],
      ['M', "On accuse toujours les écrans, et ils ont leur part de responsabilité. Mais la première cause, c'est le manque de régularité. On se couche à onze heures la semaine et à trois heures le samedi. Le corps ne comprend plus rien !"],
      ['F', "Peut-on rattraper le sommeil perdu en dormant jusqu'à midi le dimanche ?"],
      ['M', "C'est une fausse bonne idée. Vous n'aurez pas sommeil le soir et vous commencerez mal la semaine. Je conseille plutôt une sieste de vingt minutes, avant quinze heures."],
      ['F', "Et pour ceux qui se réveillent la nuit ?"],
      ['M', "Surtout, ne regardez pas l'heure ! Si vous ne dormez pas au bout d'un quart d'heure, levez-vous et lisez quelques pages, dans une autre pièce."],
      ['F', "Un livre passionnant ?"],
      ['M', "Au contraire ! Le plus ennuyeux possible."],
    ],
    questions: [
      { q: 'Par rapport à il y a cinquante ans, les Français dorment…', options: ['moins.', 'plus.', 'autant.'] },
      { q: 'Selon le docteur, quelle est la première cause du problème ?', options: ['les horaires irréguliers', 'les écrans', 'le café'] },
      { q: 'Que pense-t-il des longues matinées au lit le dimanche ?', options: ["Ce n'est pas une solution.", "C'est excellent pour la santé.", "C'est utile pour les enfants."] },
      { q: 'Quelle sieste est-ce qu\'il conseille ?', options: ["courte, en début d'après-midi", 'longue, après le travail', 'courte, juste avant le dîner'] },
      { q: "Que faut-il faire si on ne dort pas après quinze minutes ?", options: ['se lever et lire', "regarder l'heure", 'prendre un médicament'] },
      { q: 'Quel type de livre est-ce qu\'il recommande ?', options: ['un livre ennuyeux', 'un roman policier', 'un livre de médecine'] },
    ],
  },
  {
    id: 'rb3', context: 'Escuchas esta entrevista en la radio.',
    script: [
      ['M', "Léonie Faure, à vingt-neuf ans, vous avez quitté Paris pour devenir bergère dans les Pyrénées. Vos amis ont dû être surpris !"],
      ['F', "Ils pensaient que je reviendrais au bout de deux semaines ! Je travaillais dans la publicité, je n'avais jamais touché un mouton."],
      ['M', "Qu'est-ce qui vous a décidée ?"],
      ['F', "Un été, j'ai aidé un ami de mon père à garder ses bêtes. Quand je suis rentrée au bureau, j'ai compris que je n'y étais plus à ma place."],
      ['M', "Le plus dur, c'est la solitude ?"],
      ['F', "Pas du tout, j'adore ça. Le plus dur, c'est le mauvais temps, quand il pleut trois jours de suite et que rien ne sèche."],
      ['M', "Vous gagnez votre vie ?"],
      ['F', "Je gagne deux fois moins qu'avant, mais je ne dépense presque rien. En hiver, je travaille dans une école de ski."],
      ['M', "Et vous n'avez aucun regret ?"],
      ['F', "Un seul : le cinéma ! Le plus proche est à une heure et demie de route."],
    ],
    questions: [
      { q: 'Quel était le métier de Léonie à Paris ?', options: ['Elle travaillait dans la publicité.', 'Elle était professeure de ski.', 'Elle travaillait dans un cinéma.'] },
      { q: 'Que pensaient ses amis ?', options: ["qu'elle reviendrait vite", "qu'elle avait raison", "qu'elle gagnerait bien sa vie"] },
      { q: "Quand est-ce qu'elle a découvert ce métier ?", options: ['pendant un été', "pendant ses études", "quand elle était petite"] },
      { q: "Pour elle, qu'est-ce qui est le plus difficile ?", options: ['la pluie', 'la solitude', 'le manque d\'argent'] },
      { q: "Qu'est-ce qu'elle fait en hiver ?", options: ['Elle travaille dans une école de ski.', 'Elle retourne à Paris.', 'Elle garde les moutons.'] },
      { q: "Qu'est-ce qui lui manque ?", options: ['le cinéma', 'ses collègues', 'les restaurants'] },
    ],
  },
]);

// Ejercicio 3: reportajes.
export const REPORTS_B1 = tidy([
  {
    id: 'p1', context: 'Escuchas este reportaje.',
    script: [
      ['F', "Dans ce collège de Bretagne, les élèves n'ont plus de sonnerie depuis la rentrée. Fini le bruit qui annonçait la fin des cours ! C'est une professeure de musique qui a eu l'idée, après avoir mesuré le bruit dans les couloirs. Résultat : quatre-vingt-dix décibels, autant qu'une tondeuse à gazon !"],
      ['M', "Au début, je pensais que les élèves seraient toujours en retard. En fait, c'est le contraire. Comme personne ne les prévient, ils regardent l'heure eux-mêmes. Ils sont devenus plus responsables."],
      ['F', "Les élèves, eux, sont partagés. Certains apprécient le calme ; d'autres se plaignent des professeurs qui oublient de finir à l'heure. Une horloge a donc été installée dans chaque classe. Le directeur souhaite maintenant aller plus loin : l'année prochaine, la cantine sera divisée en petites salles, pour qu'on puisse enfin déjeuner sans crier. Une dizaine d'écoles de la région ont déjà demandé à visiter le collège."],
    ],
    questions: [
      { q: "Qu'est-ce qui a disparu dans ce collège ?", options: ['la sonnerie', 'la cantine', 'les horloges'] },
      { q: "Qui a eu l'idée ?", options: ['une professeure', 'le directeur', 'les élèves'] },
      { q: "Quelle a été la surprise du professeur interrogé ?", options: ['Les élèves arrivent à l\'heure.', 'Les élèves sont plus bruyants.', 'Les parents sont contre.'] },
      { q: 'De quoi se plaignent certains élèves ?', options: ['Des cours finissent en retard.', 'Il y a trop de calme.', "Il n'y a pas assez de musique."] },
      { q: "Que va-t-il se passer l'année prochaine ?", options: ['La cantine va changer.', 'Le collège va fermer.', 'La sonnerie va revenir.'] },
      { q: "Quelle est la réaction d'autres écoles ?", options: ['Elles sont intéressées.', 'Elles critiquent le projet.', 'Elles ont déjà fait la même chose.'] },
    ],
  },
  {
    id: 'p2', context: 'Escuchas este reportaje.',
    script: [
      ['M', "Qui n'a jamais rêvé de vivre dans un château ? À Vendeuvre, trois familles l'ont fait. En 2019, elles ont acheté ensemble un château abandonné depuis trente ans, pour le prix d'un appartement parisien. Aujourd'hui, elles y vivent à onze, avec quatre chèvres."],
      ['F', "On nous disait qu'on était fous ! Et c'est vrai que la première année a été terrible : il n'y avait pas de chauffage et il pleuvait dans les chambres. On a dormi tous les onze dans la cuisine."],
      ['M', "Depuis, le toit a été refait grâce à une aide de la région, mais aussi grâce aux dons de quatre cents internautes. En échange, ceux-ci peuvent passer une nuit au château. Chaque famille a son espace privé, mais les repas du soir se prennent ensemble."],
      ['F', "Le secret, c'est la réunion du lundi. On dit tout ce qui ne va pas, même les petites choses. Sinon, on ne tiendrait pas !"],
      ['M', "Prochaine étape : ouvrir le parc au public, avec un café et des concerts d'été."],
    ],
    questions: [
      { q: 'Combien de familles vivent dans le château ?', options: ['trois', 'onze', 'quatre'] },
      { q: "Quel était le prix du château ?", options: ["celui d'un appartement à Paris", 'plusieurs millions', 'un euro'] },
      { q: 'Pourquoi est-ce que la première année a été difficile ?', options: ['Il faisait froid et il pleuvait à l\'intérieur.', 'Les familles se disputaient.', "Les voisins n'étaient pas d'accord."] },
      { q: "Que reçoivent les gens qui ont donné de l'argent ?", options: ['une nuit au château', 'une photo du toit', 'un repas'] },
      { q: 'Que font les habitants tous ensemble ?', options: ['Ils dînent.', 'Ils dorment.', 'Ils prennent le petit déjeuner.'] },
      { q: 'À quoi sert la réunion du lundi ?', options: ['à parler des problèmes', 'à préparer les concerts', "à compter l'argent"] },
    ],
  },
  {
    id: 'p3', context: 'Escuchas este reportaje.',
    script: [
      ['F', "Il est six heures du matin. Pendant que la ville dort, Karim commence sa tournée. Depuis un an, ce boulanger de Lille ne jette plus rien. Chaque soir, il lui restait une trentaine de baguettes. Il a d'abord essayé de les vendre moins cher, sans succès."],
      ['M', "Un jour, un client qui fabrique de la bière m'a raconté qu'autrefois, on en faisait avec du pain. Je me suis dit : pourquoi pas ? On a fait un essai dans mon garage. La première bière était imbuvable ! Il nous a fallu six mois pour trouver la bonne recette."],
      ['F', "Aujourd'hui, la « Baguette blonde » se vend dans une vingtaine de magasins et de restaurants. Une partie de l'argent est donnée à une association qui distribue des repas. D'autres boulangers ont rejoint l'aventure et apportent leur pain chaque semaine. Karim, lui, n'en boit presque pas : il se lève trop tôt ! Son nouveau projet ? Des biscuits, pour que les enfants puissent en profiter aussi."],
    ],
    questions: [
      { q: 'Quel était le problème de Karim ?', options: ['Il lui restait du pain.', 'Il manquait de clients.', 'Il se levait trop tard.'] },
      { q: "Quelle a été sa première solution ?", options: ['baisser les prix', 'donner le pain', 'faire moins de pain'] },
      { q: "Qui lui a donné l'idée de la bière ?", options: ['un client', 'un autre boulanger', 'une association'] },
      { q: 'La première bière…', options: ['était mauvaise.', 'a eu beaucoup de succès.', 'a été faite dans une usine.'] },
      { q: "Que fait-il d'une partie de l'argent ?", options: ['Il la donne à une association.', 'Il la partage avec ses clients.', 'Il achète un garage.'] },
      { q: 'Pourquoi est-ce qu\'il veut faire des biscuits ?', options: ['pour les enfants', "parce que la bière se vend mal", "parce qu'il n'aime pas la bière"] },
    ],
  },
]);

// ---------- Compréhension des écrits ----------
// Ejercicio 1: comparar cuatro ofertas con unos criterios. ok[anuncio][criterio]: 1 = cumple. `best`: el único que los cumple todos.
export const OFFERS_B1 = tidy([
  {
    id: 'o1', title: 'Un week-end entre amis',
    text: "Vous organisez un week-end avec cinq amis. Vous voulez : un logement à moins de deux heures de Lyon, une activité sportive, la possibilité de venir avec un chien et un prix maximum de 100 € par personne.",
    criteria: ['moins de deux heures de Lyon', 'activité sportive', 'chien accepté', '100 € maximum par personne'],
    ads: [
      ['Le Moulin des Fées', "À une heure de Lyon, au bord d'une rivière. Location de canoës sur place et sentiers de randonnée. Forfait week-end tout compris : 90 € par personne. Nos amis à quatre pattes sont les bienvenus !"],
      ['Le Chalet blanc', "En pleine montagne, à trois heures de route de Lyon. Escalade et VTT avec un guide. 80 € par personne le week-end. Animaux acceptés sans supplément."],
      ['Les Terrasses du Lac', "À quatre-vingt-dix minutes de Lyon. Piscine chauffée, cours de voile et de tennis. Forfait à 95 € par personne. Pour le confort de tous, nous n'acceptons pas les animaux."],
      ['La Ferme de Louise', "À trente minutes de Lyon, venez vous reposer : cuisine du jardin, lecture au coin du feu, sieste sous les arbres. Pas d'activités organisées, juste le calme ! 60 € par personne. Chiens acceptés."],
    ],
    ok: [[1, 1, 1, 1], [0, 1, 1, 1], [1, 1, 0, 1], [1, 0, 1, 1]], best: 0,
  },
  {
    id: 'o2', title: 'Un cours de cuisine',
    text: "Vous voulez offrir un cours de cuisine à votre mère. Elle travaille tous les jours jusqu'à 18 h et elle est végétarienne. Elle préfère les petits groupes (dix personnes maximum) et voudrait rapporter une recette écrite.",
    criteria: ['cours après 18 h ou le week-end', 'menu végétarien possible', 'dix personnes maximum', 'recettes écrites fournies'],
    ads: [
      ['Aux petits oignons', "Cours tous les mardis de 14 h à 17 h. Groupes de six personnes. Menus de saison, avec une version sans viande ni poisson. Un joli livret de recettes vous est offert."],
      ['Chef Mario', "Le samedi matin, apprenez les secrets de la viande et du poisson à l'italienne. Huit participants maximum. Recettes envoyées par courriel. Désolé, nous ne proposons pas de menu végétarien."],
      ['La Cuillère verte', "Cuisine 100 % végétale ! Cours le jeudi de 19 h à 21 h, par groupes de huit. Vous repartez avec votre plat et la fiche de la recette."],
      ['Grand Atelier', "Ambiance garantie : trente personnes cuisinent ensemble le vendredi soir ! Menu au choix, dont un sans viande ni poisson. Toutes les recettes sont imprimées."],
    ],
    ok: [[0, 1, 1, 1], [1, 0, 1, 1], [1, 1, 1, 1], [1, 1, 0, 1]], best: 2,
  },
  {
    id: 'o3', title: 'Un emploi pour l\'été',
    text: "Vous cherchez un travail pour juillet et août. Vous voulez un emploi en plein air, en contact avec le public, avec un logement fourni. Vous n'avez pas le permis de conduire.",
    criteria: ['en juillet et en août', 'en plein air', 'logement fourni', 'permis de conduire non nécessaire'],
    ads: [
      ['Vendeur de glaces', "Sur la plage de Biarritz, du 1er juillet au 31 août. Vous aimez le soleil et les gens ? Aucun permis demandé, tout se fait à pied. Attention : nous ne pouvons pas vous loger."],
      ['Animateur de camping', "Deux mois en Ardèche, juillet et août. Vous organiserez des jeux et des tournois dehors pour les vacanciers. Chambre individuelle offerte. Pas besoin de permis, tout est sur place."],
      ['Réceptionniste', "Hôtel de charme en Provence, juillet et août. Vous accueillez les clients à la réception. Studio mis à votre disposition. Permis non demandé."],
      ['Guide à vélo', "Accompagnez des touristes dans les vignes, tout l'été, de juillet à fin août. Logement compris. Vous devrez conduire la camionnette qui transporte les vélos."],
    ],
    ok: [[1, 1, 0, 1], [1, 1, 1, 1], [1, 0, 1, 1], [1, 1, 1, 0]], best: 1,
  },
]);

// Ejercicios 2 y 3: artículos. vf: [frase, ¿verdadera?]
export const ARTICLES_B1 = tidy([
  {
    id: 'b1', title: 'La semaine de quatre jours : le grand test',
    text: "Travailler moins pour travailler mieux ? C'est ce que propose Clément Rey, directeur d'une entreprise de quarante employés près d'Angers. Depuis dix-huit mois, ses bureaux ferment le vendredi. Les salaires, eux, n'ont pas bougé.\n\n« Au départ, je cherchais surtout à recruter, avoue-t-il. Les jeunes diplômés préféraient les grandes villes. Maintenant, je reçois dix fois plus de candidatures. »\n\nPour que le système fonctionne, il a fallu changer les habitudes. Les réunions ne durent plus que vingt minutes et on n'envoie plus de courriels après 18 heures. Bien que les journées soient un peu plus longues, la plupart des employés sont enthousiastes. « Le vendredi, je fais mes courses et mes papiers. Du coup, le week-end, je suis vraiment avec mes enfants », raconte Sonia, comptable.\n\nTout n'est pourtant pas parfait. Certains clients se sont plaints de ne trouver personne le vendredi, si bien que deux employés répondent désormais au téléphone ce jour-là, chacun leur tour. D'autres salariés, comme Patrick, trouvent le rythme trop intense : « On n'a plus le temps de discuter à la machine à café. Ça me manque. »\n\nLes chiffres, cependant, donnent raison au directeur : les ventes ont augmenté de 8 % et les arrêts maladie ont diminué de moitié. Clément Rey refuse néanmoins de donner des leçons. « Ça marche chez nous. Je ne dis pas que ça marcherait dans un hôpital ou dans un restaurant. »",
    questions: [
      { q: 'Pourquoi est-ce que Clément Rey a choisi la semaine de quatre jours ?', options: ['pour attirer de nouveaux employés', 'pour payer des salaires moins élevés', 'parce que ses clients le demandaient'] },
      { q: "Qu'est-ce qui a changé dans l'organisation du travail ?", options: ['Les réunions sont plus courtes.', 'Les journées sont plus courtes.', 'On travaille à la maison.'] },
      { q: "Quel est l'avantage pour Sonia ?", options: ['Elle profite mieux du week-end.', 'Elle gagne plus.', 'Elle voit plus ses collègues.'] },
      { q: "Comment est-ce que l'entreprise a répondu aux plaintes des clients ?", options: ['Deux personnes travaillent le vendredi.', 'Elle a rouvert tous les bureaux.', 'Elle a baissé ses prix.'] },
      { q: "Qu'est-ce que Patrick regrette ?", options: ['les moments de conversation', 'son ancien salaire', 'ses anciens horaires de train'] },
      { q: 'Que pense le directeur de ce système ?', options: ["Il ne convient pas à tous les métiers.", 'Toutes les entreprises devraient le copier.', "C'était une erreur."] },
    ],
    vf: [["Les employés gagnent autant qu'avant.", true], ['Les employés sont plus souvent malades.', false], ["Les ventes de l'entreprise ont progressé.", true]],
  },
  {
    id: 'b2', title: 'Ces voyageurs qui prennent leur temps',
    text: "Ils mettent trois jours pour aller de Paris à Lisbonne, et ils en sont fiers. Les adeptes du « voyage lent » sont de plus en plus nombreux. Leur principe : le trajet fait partie des vacances.\n\nMathilde, 34 ans, n'a pas pris l'avion depuis six ans. « Au début, c'était pour des raisons écologiques. Mais j'ai découvert autre chose : le plaisir de voir le paysage changer. En avion, on passe d'un aéroport à un autre ; en train, on voyage. » Son meilleur souvenir ? Une nuit dans un wagon italien, où une famille de Naples a partagé son repas avec elle.\n\nBien sûr, il faut avoir du temps. Mathilde, qui est traductrice, travaille dans le train. Ce n'est pas le cas de tout le monde. « Avec deux enfants et cinq semaines de congés, je ne peux pas passer quatre jours en route », remarque Yann, infirmier. De plus, le train coûte souvent plus cher que l'avion, ce que les associations jugent injuste.\n\nLes compagnies ferroviaires ont compris l'intérêt de cette mode. Des trains de nuit qui avaient disparu il y a dix ans circulent de nouveau, et certains affichent complet plusieurs mois à l'avance.\n\nPour le sociologue Rémi Costa, il ne s'agit pas seulement d'écologie. « Nous vivons dans l'urgence. Aller lentement, c'est reprendre le contrôle de son temps. » À condition, ajoute-t-il en souriant, de ne pas passer le trajet à regarder son téléphone.",
    questions: [
      { q: 'Quelle est l\'idée principale du « voyage lent » ?', options: ['Le trajet est aussi important que la destination.', 'Il faut partir moins souvent.', 'Il faut voyager seul.'] },
      { q: "Au début, pourquoi est-ce que Mathilde a arrêté l'avion ?", options: ["pour protéger l'environnement", 'parce qu\'elle avait peur', 'pour dépenser moins'] },
      { q: 'Quel est son meilleur souvenir ?', options: ['un repas partagé dans un train', 'une nuit dans un hôtel de Naples', "la vue depuis l'avion"] },
      { q: 'Pour Yann, quel est le problème ?', options: ['Il manque de temps.', "Il n'aime pas le train.", 'Ses enfants sont malades en voiture.'] },
      { q: "Qu'est-ce que les associations critiquent ?", options: ['le prix du train', 'le bruit des trains de nuit', 'la lenteur des trains'] },
      { q: 'Selon le sociologue, voyager lentement permet…', options: ['de mieux maîtriser son temps.', 'de rencontrer sa famille.', 'de travailler davantage.'] },
    ],
    vf: [['Mathilde peut travailler pendant ses trajets.', true], ['Les trains de nuit sont en train de disparaître.', false], ["Le sociologue conseille d'utiliser son téléphone dans le train.", false]],
  },
  {
    id: 'b3', title: 'Un bébé dans la maison de retraite',
    text: "Il est dix heures. Dans le salon de la résidence des Tilleuls, à Dijon, Lucienne, 91 ans, chante une chanson à Noé, 2 ans. Il n'est pas son petit-fils : il vient de la crèche installée au rez-de-chaussée du même bâtiment.\n\nL'idée est née il y a cinq ans, quand la ville cherchait un local pour une crèche. La directrice des Tilleuls, Anne Gilbert, avait un étage vide. « Je me suis dit que nos deux mondes avaient beaucoup à se donner. » Il a d'abord fallu convaincre les familles : certains parents craignaient les microbes ; certains résidents, le bruit. « J'ai proposé un essai de trois mois. Personne n'a voulu revenir en arrière. »\n\nTrois matins par semaine, petits et grands se retrouvent pour cuisiner, jardiner ou écouter des histoires. Rien n'est obligatoire : ceux qui préfèrent le calme restent dans leur chambre. Les effets sont visibles. « Des personnes qui ne parlaient presque plus se remettent à raconter leur vie », constate une infirmière. Quant aux enfants, ils apprennent la patience et n'ont pas peur des fauteuils roulants.\n\nLe projet a aussi ses moments difficiles, notamment lorsqu'un résident meurt. L'équipe a choisi de ne pas mentir aux enfants. « On leur explique avec des mots simples. Ils comprennent souvent mieux que nous. »\n\nUne vingtaine d'établissements ont suivi l'exemple de Dijon. Faute d'argent, beaucoup d'autres attendent.",
    questions: [
      { q: "Qu'est-ce que la résidence des Tilleuls a de particulier ?", options: ['Elle partage son bâtiment avec une crèche.', 'Elle accueille des familles entières.', 'Elle est dirigée par les résidents.'] },
      { q: "Pourquoi est-ce que la directrice a pu réaliser ce projet ?", options: ['Elle avait de la place.', 'Elle avait beaucoup d\'argent.', 'Les parents le demandaient.'] },
      { q: 'De quoi certains parents avaient-ils peur ?', options: ['des maladies', 'du bruit', 'du prix'] },
      { q: "Comment est-ce que la directrice a convaincu tout le monde ?", options: ['en proposant une période de test', 'en baissant les prix', 'en invitant un médecin'] },
      { q: 'Quel est l\'effet sur certaines personnes âgées ?', options: ['Elles parlent davantage.', 'Elles dorment mieux.', 'Elles marchent plus.'] },
      { q: "Pourquoi est-ce que d'autres résidences ne font pas la même chose ?", options: ["Elles n'ont pas assez d'argent.", 'La loi l\'interdit.', "Les résidents ne sont pas d'accord."] },
    ],
    vf: [['Lucienne est la grand-mère de Noé.', false], ['Les résidents choisissent de participer ou non.', true], ["Quand quelqu'un meurt, on le cache aux enfants.", false]],
  },
  {
    id: 'b4', title: 'Faut-il payer les élèves pour lire ?',
    text: "Deux euros par livre lu : c'est ce que touchent depuis janvier les adolescents de Saint-Aubin, un village de trois mille habitants. L'argent n'est pas versé en espèces, mais sous forme de bons à dépenser au cinéma, à la piscine ou à la librairie.\n\nLe maire, Gérard Blin, défend son idée : « La bibliothèque était vide. On peut se plaindre des jeunes, ou bien essayer quelque chose. » Pour obtenir son bon, il faut raconter le livre à un bibliothécaire pendant cinq minutes. Impossible, donc, de tricher en lisant un résumé.\n\nEn six mois, le nombre de livres empruntés par les 12-16 ans a été multiplié par quatre. Mais la mesure est loin de plaire à tous. « Lire doit rester un plaisir, pas un travail, estime Catherine Aubry, professeure de français. Que se passera-t-il quand on arrêtera de les payer ? » D'autres critiquent le coût : douze mille euros par an.\n\nLes premiers concernés, eux, voient les choses simplement. « J'ai commencé pour le cinéma, reconnaît Tom, 14 ans. Et puis je suis tombé sur une série de science-fiction. J'ai lu les cinq tomes en un mois, et j'ai même oublié de demander mes bons ! »\n\nUne chercheuse de l'université voisine suit l'expérience. Il est trop tôt, selon elle, pour tirer des conclusions, mais elle a déjà remarqué que les jeunes les plus éloignés de la lecture étaient ceux qui avaient le plus progressé.",
    questions: [
      { q: "Qu'est-ce que les jeunes reçoivent ?", options: ['des bons pour des loisirs', "de l'argent en espèces", 'des livres gratuits'] },
      { q: 'Quel était le problème au départ ?', options: ['La bibliothèque n\'avait pas de visiteurs.', 'Les jeunes volaient des livres.', 'La librairie allait fermer.'] },
      { q: 'Comment est-ce qu\'on vérifie que le livre a été lu ?', options: ['Le jeune en parle avec un bibliothécaire.', 'Le jeune écrit un résumé.', 'Les parents signent un papier.'] },
      { q: 'Que craint Catherine Aubry ?', options: ["que les jeunes ne lisent plus sans argent", 'que les livres soient trop difficiles', 'que la bibliothèque soit trop bruyante'] },
      { q: "Pourquoi est-ce que Tom a oublié ses bons ?", options: ['Il était passionné par sa lecture.', "Il n'aime plus le cinéma.", 'Il avait perdu sa carte.'] },
      { q: 'Que dit la chercheuse ?', options: ["Il faut encore attendre avant de conclure.", "L'expérience est un échec.", 'Tous les jeunes ont progressé de la même façon.'] },
    ],
    vf: [["Le nombre de livres empruntés a beaucoup augmenté.", true], ["Tout le monde est favorable à cette mesure.", false], ["Les jeunes qui lisaient peu ont fait beaucoup de progrès.", true]],
  },
]);

// ---------- Production écrite (opcional, corrige la IA): un solo texto de 160 palabras ----------
export const WRITING_B1 = tidy([
  { task: "Sur un forum, on discute de cette question : « Faut-il interdire le téléphone portable à l'école ? » Vous écrivez un message pour donner votre avis.", points: ['présentez le sujet et votre opinion', 'donnez au moins deux arguments avec des exemples personnels', 'concluez'] },
  { task: "Votre ville veut fermer le centre aux voitures. Vous écrivez au courrier des lecteurs du journal local.", points: ['dites si vous êtes pour ou contre', 'expliquez les avantages et les inconvénients', 'proposez une solution'] },
  { task: "Le magazine « Changer de vie » demande à ses lecteurs de raconter un changement important. Vous écrivez votre témoignage.", points: ['racontez votre situation avant et ce qui a changé', 'décrivez vos sentiments', 'dites si vous avez des regrets et pourquoi'] },
  { task: "Un ami français hésite : il voudrait quitter son travail pour faire le tour du monde pendant un an. Il vous demande votre avis. Vous lui répondez.", points: ['réagissez à son projet', 'donnez des arguments pour et contre', 'conseillez-le en imaginant ce que vous feriez à sa place'] },
  { task: "Sur un site, vous lisez : « Apprendre une langue avec une application, c'est aussi bien qu'avec un professeur. » Vous réagissez dans un commentaire.", points: ['dites si vous êtes d\'accord', 'parlez de votre expérience', 'terminez par un conseil aux lecteurs'] },
]);

// ---------- Audición breve para la prueba de nivel ----------
export const SHORT_B1 = tidy([
  { q: "Qu'est-ce que la femme reproche à l'homme ?", script: [['F', "Tu aurais pu me prévenir que tu rentrerais tard ! J'avais préparé à dîner."], ['M', "Tu as raison, j'aurais dû t'appeler. La réunion a duré plus longtemps que prévu."]], options: ["de ne pas avoir téléphoné", "de ne pas avoir fait à dîner", "d'avoir oublié la réunion"] },
  { q: "Que va faire l'homme ?", script: [['F', "Si j'étais toi, j'accepterais ce poste sans hésiter."], ['M', "Je sais, mais il faudrait que je déménage, et ma fille vient de changer d'école. Je préfère refuser."]], options: ['rester où il est', 'accepter le poste', "changer sa fille d'école"] },
  { q: 'Que pense la femme de la pièce de théâtre ?', script: [['M', "Alors, cette pièce ? Tout le monde en dit du bien."], ['F', "Les comédiens sont excellents, c'est vrai. Mais je n'ai pas été convaincue par la fin, et bien que ce soit une comédie, j'ai très peu ri."]], options: ['Elle est un peu déçue.', "Elle l'a adorée.", 'Elle a trouvé les acteurs mauvais.'] },
  { q: 'Pourquoi est-ce que le magasin est fermé ?', script: [['F', "En raison d'une fuite d'eau dans nos locaux, votre magasin restera fermé jusqu'à jeudi. Les commandes déjà payées pourront être retirées à notre magasin de la gare."]], options: ["à cause d'un problème d'eau", 'à cause d\'une grève', 'parce qu\'il déménage'] },
  { q: "Qu'est-ce que l'homme demande à la femme ?", script: [['M', "Tu pourrais garder le chat pendant qu'on est en Grèce ? Il suffit de passer une fois par jour."], ['F', "Volontiers, à condition que tu me laisses les clés avant samedi."]], options: ['de s\'occuper de son chat', 'de lui rendre ses clés', 'de partir en Grèce avec lui'] },
  { q: 'Que dit la journaliste ?', script: [['F', "Contrairement à ce qui avait été annoncé, le concert de ce soir n'est pas annulé. Il aura lieu à l'intérieur, dans la salle des fêtes, et commencera avec une heure de retard."]], options: ['Le concert a changé de lieu.', 'Le concert est annulé.', 'Le concert commencera plus tôt.'] },
  { q: "Pourquoi est-ce que la femme est contente ?", script: [['M', "Tu en fais une tête ! C'est une bonne nouvelle ?"], ['F', "Oui ! Je croyais avoir raté mon examen, et je viens d'apprendre que j'ai eu quatorze !"]], options: ['Elle a réussi un examen.', 'Elle a trouvé un emploi.', "Elle a reçu une invitation."] },
  { q: "Quel est le conseil de l'homme ?", script: [['F', "Je n'arrive plus à me concentrer. Plus je travaille, moins j'avance."], ['M', "Au lieu de rester devant ton écran, sors marcher une demi-heure. Moi, c'est en marchant que je trouve mes meilleures idées."]], options: ['de faire une promenade', "d'acheter un autre écran", 'de travailler davantage'] },
]);
