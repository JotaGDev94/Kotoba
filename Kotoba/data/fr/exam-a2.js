// Banco del simulacro A2 de francés, con el estilo del DELF A2. Material original.
// En cada pregunta la respuesta correcta es la primera opción (se barajan al usarlas).
import { tidy } from './helpers.js';

// ---------- Compréhension de l'oral ----------
// Ejercicio 1: anuncios y mensajes breves, una pregunta cada uno.
export const ANNONCES_A2 = tidy([
  { context: 'En la estación.', q: 'Que doivent faire les voyageurs pour Rennes ?', script: [['F', "Mesdames et messieurs, à cause d'un problème technique, le train de 14 h 05 pour Rennes est annulé. Les voyageurs peuvent prendre le train suivant, à 15 h 05, avec le même billet."]], options: ['prendre le train suivant', 'acheter un nouveau billet', 'prendre un bus'] },
  { context: 'En unos grandes almacenes.', q: "Qu'est-ce qui est moins cher aujourd'hui ?", script: [['M', "Chers clients, c'est le dernier jour des soldes ! Au deuxième étage, toutes les chaussures pour enfants sont à moins cinquante pour cent. Profitez-en, demain ce sera trop tard !"]], options: ['les chaussures pour enfants', 'tous les vêtements', 'les jouets'] },
  { context: 'En el aeropuerto.', q: "Qu'est-ce qui change ?", script: [['F', "Attention, changement de porte. Le vol Air Sud 418 à destination de Lisbonne partira de la porte 22 et non de la porte 12. L'embarquement commencera à l'heure prévue."]], options: ['la porte', "l'heure du départ", 'la destination'] },
  { context: 'En una piscina.', q: 'Pourquoi est-ce que les personnes doivent sortir ?', script: [['M', "Votre attention, s'il vous plaît. En raison d'un orage, nous fermons la piscine extérieure. Merci de sortir de l'eau immédiatement. La piscine intérieure reste ouverte jusqu'à vingt heures."]], options: ["Il y a un orage.", "L'eau est trop froide.", 'La piscine ferme tous les jours à cette heure.'] },
  { context: 'En un contestador automático.', q: "Que faut-il faire pour changer un rendez-vous ?", script: [['F', "Bonjour, vous êtes bien au cabinet dentaire des Lilas. Pour prendre un rendez-vous, tapez un. Pour annuler ou changer un rendez-vous, tapez deux. En cas d'urgence, tapez trois."]], options: ['taper deux', 'taper un', 'taper trois'] },
  { context: 'En un tren.', q: "Qu'est-ce que l'homme propose ?", script: [['M', "Bonjour à tous et bienvenue à bord. Le wagon-bar est ouvert, voiture onze. Nous vous proposons aujourd'hui un menu à douze euros avec un sandwich, une boisson et un dessert."]], options: ['un repas à prix fixe', 'un café gratuit', 'une place en première classe'] },
  { context: 'En un parque zoológico.', q: "Où est-ce que l'enfant attend ses parents ?", script: [['F', "Le petit Gabriel, cinq ans, a perdu ses parents. Il porte un tee-shirt rouge et un chapeau. Il les attend à l'entrée principale, à côté de la boutique."]], options: ["à l'entrée principale", 'au restaurant', 'devant les animaux'] },
  { context: 'En un mensaje de voz.', q: "Pourquoi est-ce que Nadia appelle ?", script: [['F', "Salut, c'est Nadia. Je suis coincée dans les embouteillages, je n'arriverai pas avant vingt heures trente. Commencez à manger sans moi ! À tout à l'heure."]], options: ['Elle va être en retard.', 'Elle ne peut pas venir.', 'Elle a oublié le repas.'] },
  { context: 'En una biblioteca.', q: "Qu'est-ce qu'on peut encore faire maintenant ?", script: [['M', "La bibliothèque ferme ses portes dans quinze minutes. Vous pouvez encore emprunter des livres, mais il n'est plus possible d'utiliser les ordinateurs. À demain !"]], options: ['emprunter des livres', 'utiliser un ordinateur', 'rester étudier une heure'] },
  { context: 'En la radio.', q: "Quel temps fera-t-il samedi ?", script: [['F', "Pour ce week-end, un temps très différent d'un jour à l'autre : samedi, de la pluie et du vent dans toute la France, mais dimanche, le soleil reviendra avec vingt degrés à Paris."]], options: ['Il pleuvra.', 'Il y aura du soleil.', 'Il neigera.'] },
  { context: 'En un museo.', q: "Qu'est-ce qui est gratuit ?", script: [['M', "Pour votre visite, vous pouvez louer un audioguide à l'accueil pour cinq euros. Il y a aussi une application gratuite, disponible en six langues, à télécharger sur votre portable."]], options: ["l'application", "l'audioguide", 'la visite avec un guide'] },
  { context: 'En un mensaje de voz.', q: "Qu'est-ce que le client doit apporter ?", script: [['M', "Bonjour, ici le garage Morel. Votre voiture est réparée, vous pouvez venir la chercher à partir de demain matin. N'oubliez pas votre carte d'identité. Vous pourrez payer sur place."]], options: ["une pièce d'identité", 'les clés de la voiture', 'la facture'] },
]);

// Ejercicio 2: fragmentos de radio.
export const RADIO_A2 = tidy([
  {
    id: 'r1', context: 'Escuchas esta noticia en la radio.',
    script: [['F', "À Grenoble, une nouvelle idée pour les transports : depuis lundi, les bus et les tramways sont gratuits le samedi et le dimanche. La ville veut réduire la pollution et aider les magasins du centre. Pendant la semaine, le ticket coûte toujours deux euros. Les habitants sont contents, mais certains demandent aussi plus de bus la nuit."]],
    questions: [
      { q: 'Quand est-ce que les transports sont gratuits ?', options: ['le week-end', 'le lundi', 'tous les jours'] },
      { q: 'Pourquoi est-ce que la ville a pris cette décision ?', options: ['pour diminuer la pollution', 'pour vendre plus de voitures', "parce qu'il n'y a pas assez de bus"] },
      { q: 'Que demandent certains habitants ?', options: ['plus de bus la nuit', 'des tickets moins chers', 'un nouveau tramway'] },
    ],
  },
  {
    id: 'r2', context: 'Escuchas esta entrevista en la radio.',
    script: [['M', 'Clara Dubois, vous avez vingt-six ans et vous venez de gagner le prix du meilleur pain de la région. Félicitations !'], ['F', "Merci ! Je suis très surprise. J'ai commencé ce métier il y a seulement trois ans."], ['M', 'Et avant, que faisiez-vous ?'], ['F', "J'étais professeure de musique. J'aimais les enfants, mais je voulais travailler avec mes mains."], ['M', 'Et votre projet pour demain ?'], ['F', "L'année prochaine, j'ouvrirai ma propre boulangerie avec mon frère."]],
    questions: [
      { q: 'Clara est boulangère depuis combien de temps ?', options: ['trois ans', 'vingt-six ans', 'un an'] },
      { q: 'Quel était son métier avant ?', options: ['professeure', 'musicienne dans un groupe', 'vendeuse'] },
      { q: "Qu'est-ce qu'elle va faire l'année prochaine ?", options: ['ouvrir une boulangerie', 'participer à un autre concours', "retourner à l'école"] },
    ],
  },
  {
    id: 'r3', context: 'Escuchas este anuncio cultural en la radio.',
    script: [['F', "Vous aimez le cinéma en plein air ? Du dix au vingt juillet, le parc des Cèdres vous propose un film chaque soir à vingt-deux heures. L'entrée est libre, mais il n'y a pas de chaises : apportez une couverture ! S'il pleut, la séance aura lieu dans la salle des fêtes. Le programme est sur le site de la ville."]],
    questions: [
      { q: "Où est-ce qu'on verra les films ?", options: ['dans un parc', 'dans un cinéma', 'à la télévision'] },
      { q: "Qu'est-ce qu'il faut apporter ?", options: ['une couverture', 'une chaise', 'un billet'] },
      { q: "Qu'est-ce qui se passera s'il pleut ?", options: ['On changera de lieu.', "Il n'y aura pas de film.", 'Le film commencera plus tard.'] },
    ],
  },
  {
    id: 'r4', context: 'Escuchas este reportaje en la radio.',
    script: [['M', "Un Français sur trois a un jardin, mais que faire quand on habite en ville ? À Nantes, des voisins ont trouvé une solution : un jardin sur le toit de leur immeuble."], ['F', "Au début, on était quatre. Maintenant, on est vingt-cinq ! On cultive des tomates, des salades et des fraises. Mais le plus important, c'est qu'on se connaît enfin entre voisins."]],
    questions: [
      { q: 'Où est le jardin ?', options: ['sur un toit', 'dans un parc', 'à la campagne'] },
      { q: 'Combien de personnes participent maintenant ?', options: ['vingt-cinq', 'quatre', 'trois'] },
      { q: 'Pour la femme, quel est le plus grand avantage ?', options: ['connaître ses voisins', 'manger moins cher', 'faire du sport'] },
    ],
  },
]);

// Ejercicio 3: un mensaje más largo.
export const MESSAGES_A2 = tidy([
  {
    id: 'm1', context: 'Escuchas este mensaje de una amiga.',
    script: [['F', "Coucou, c'est Sophie ! Je t'appelle pour le week-end à la mer. Finalement, on ne partira pas vendredi soir, parce que Marc travaille tard. On partira samedi matin à huit heures, devant chez moi. J'ai réservé un petit appartement à côté du port, pas très grand, mais avec un balcon. Est-ce que tu peux apporter des draps ? Il n'y en a pas là-bas. Moi, je m'occupe de la nourriture. Ah, et prends un pull, le soir il fait frais ! Rappelle-moi avant jeudi. Bisous !"]],
    questions: [
      { q: 'Pourquoi est-ce que le départ change ?', options: ['Marc travaille.', 'Il va pleuvoir.', "L'appartement n'est pas libre."] },
      { q: "Quand est-ce qu'ils vont partir ?", options: ['samedi matin', 'vendredi soir', 'jeudi'] },
      { q: "Comment est l'appartement ?", options: ['petit', 'loin du port', 'sans balcon'] },
      { q: "Qu'est-ce que tu dois apporter ?", options: ['des draps', 'à manger', 'des serviettes'] },
      { q: 'Quel conseil donne Sophie ?', options: ['prendre un vêtement chaud', 'arriver en avance', "prendre de l'argent"] },
    ],
  },
  {
    id: 'm2', context: 'Escuchas este mensaje de tu jefe.',
    script: [['M', "Bonjour, c'est Philippe Garnier. Je suis à Bruxelles et mon train a deux heures de retard, donc je ne serai pas au bureau cet après-midi. Est-ce que vous pourriez recevoir madame Costa à ma place, à quinze heures ? Elle vient du Portugal pour visiter l'usine. Son dossier est dans le premier tiroir de mon bureau. Après la visite, réservez une table pour ce soir au restaurant du Lac, pour trois personnes. J'y serai à vingt heures. Merci beaucoup !"]],
    questions: [
      { q: "Quel est le problème de Philippe ?", options: ['Son train est en retard.', 'Il est malade.', 'Il a perdu un dossier.'] },
      { q: "Qu'est-ce que vous devez faire à 15 h ?", options: ['recevoir une cliente', "aller à la gare", 'téléphoner à Bruxelles'] },
      { q: 'Pourquoi est-ce que madame Costa vient ?', options: ["pour voir l'usine", 'pour chercher un emploi', 'pour signer un contrat'] },
      { q: 'Où est le dossier ?', options: ['dans un tiroir', "sur l'ordinateur", 'au restaurant'] },
      { q: 'Combien de personnes vont dîner ?', options: ['trois', 'deux', 'huit'] },
    ],
  },
  {
    id: 'm3', context: 'Escuchas este mensaje de tu antigua vecina.',
    script: [['F', "Bonjour, c'est Monique, ton ancienne voisine ! J'ai trouvé une lettre pour toi dans ma boîte ; je crois que c'est important, elle vient de l'université. Je ne peux pas te l'envoyer, je n'ai pas ta nouvelle adresse. Tu peux passer la prendre quand tu veux, sauf mercredi : je garde mes petits-enfants et on va au zoo. Si je ne suis pas là, demande au gardien. Et reste boire un café, tu me raconteras ta nouvelle vie ! À bientôt."]],
    questions: [
      { q: 'Pourquoi est-ce que Monique appelle ?', options: ['Elle a une lettre pour toi.', 'Elle va déménager.', "Elle veut t'inviter au zoo."] },
      { q: "Qui a envoyé la lettre ?", options: ["l'université", 'le gardien', 'la poste'] },
      { q: "Pourquoi est-ce qu'elle n'envoie pas la lettre ?", options: ["Elle n'a pas ton adresse.", "La lettre n'est pas importante.", 'La poste est fermée.'] },
      { q: "Quel jour est-ce qu'elle n'est pas libre ?", options: ['mercredi', 'samedi', 'lundi'] },
      { q: "Qu'est-ce qu'elle propose ?", options: ['de prendre un café', 'de garder des enfants', "d'aller à l'université"] },
    ],
  },
]);

// Ejercicio 4: cuatro diálogos; se relaciona cada uno con su situación. Sobran dos.
export const SITUATIONS_A2 = tidy([
  {
    id: 's1', context: 'Vas a oír cuatro diálogos. ¿Qué hacen las personas?', title: 'Quelle est la situation ?',
    script: [['F', 'Dialogue un.'], ['F', 'Et si on allait au théâtre samedi ?'], ['M', 'Avec plaisir ! Je prends les places.'], ['M', 'Dialogue deux.'], ['F', "Je suis vraiment désolée, j'ai cassé ton vase."], ['M', "Ce n'est pas grave, il était vieux."], ['F', 'Dialogue trois.'], ['M', "Cette soupe est froide et j'attends depuis une heure !"], ['F', 'Je vais appeler le chef, monsieur.'], ['M', 'Dialogue quatre.'], ['F', "Tu devrais te coucher plus tôt et boire moins de café."], ['M', 'Tu as raison, je vais essayer.']],
    people: ['Dialogue 1', 'Dialogue 2', 'Dialogue 3', 'Dialogue 4'], options: ['Proposer une sortie', "S'excuser", 'Se plaindre', 'Donner un conseil', 'Demander son chemin', 'Remercier quelqu\'un'], answers: [0, 1, 2, 3],
  },
  {
    id: 's2', context: 'Vas a oír cuatro diálogos. ¿Dónde están?', title: 'Où se passe la scène ?',
    script: [['F', 'Dialogue un.'], ['M', "Elle ne marche plus et je n'ai plus le ticket."], ['F', "Sans ticket, je ne peux pas vous rembourser."], ['M', 'Dialogue deux.'], ['F', "Vous vous êtes blessé comment ?"], ['M', 'Je suis tombé de vélo. Aïe !'], ['F', 'Dialogue trois.'], ['M', "Vous pourriez me réveiller à six heures ? Chambre douze."], ['F', 'Bien sûr, monsieur.'], ['M', 'Dialogue quatre.'], ['F', "Il faut combien d'œufs ?"], ['M', 'Trois. Et mélange bien la farine.']],
    people: ['Dialogue 1', 'Dialogue 2', 'Dialogue 3', 'Dialogue 4'], options: ['dans un magasin', "à l'hôpital", "à l'hôtel", 'dans une cuisine', 'dans un avion', 'dans une école'], answers: [0, 1, 2, 3],
  },
  {
    id: 's3', context: 'Vas a oír a cuatro personas. ¿Cómo se sienten?', title: 'Comment se sentent-ils ?',
    script: [['M', 'Personne un.'], ['F', "J'ai mon examen demain et je n'arrive pas à dormir…"], ['M', 'Personne deux.'], ['F', "Il a encore pris ma voiture sans demander ! C'est la dernière fois !"], ['M', 'Personne trois.'], ['F', "Ma fille a eu son diplôme. La première de la famille !"], ['M', 'Personne quatre.'], ['F', "Encore un dimanche de pluie. Rien à la télé, personne au téléphone…"]],
    people: ['Personne 1', 'Personne 2', 'Personne 3', 'Personne 4'], options: ['Elle est stressée.', 'Elle est en colère.', 'Elle est fière.', "Elle s'ennuie.", 'Elle est amoureuse.', 'Elle a honte.'], answers: [0, 1, 2, 3],
  },
]);

// ---------- Compréhension des écrits ----------
// Ejercicio 1: anuncios; se elige el adecuado para cada persona. Sobran dos.
export const ADS_A2 = tidy([
  {
    id: 'p1', title: 'Que faire ce week-end ?',
    texts: [
      ['Marché de Noël', 'Cadeaux faits à la main et spécialités de la région, samedi et dimanche de 10 h à 20 h.'],
      ['Nuit des étoiles', 'Venez observer le ciel avec des spécialistes. Samedi à 22 h, à la campagne. Vêtements chauds conseillés.'],
      ['Vide-grenier', 'Vendez ou achetez des objets anciens à petit prix. Dimanche dès 7 h, place de la mairie.'],
      ['Concert de jazz', 'Trois musiciens de La Nouvelle-Orléans. Samedi à 21 h. Tarif réduit pour les étudiants.'],
      ['Course des ponts', 'Dix kilomètres le long de la rivière. Certificat médical obligatoire. Dimanche à 9 h.'],
      ['Atelier chocolat', 'Pour les enfants de 5 à 10 ans et leurs parents. Samedi après-midi, sur réservation.'],
      ['Ciné-débat', "Un documentaire sur le climat, puis une discussion avec le réalisateur. Vendredi à 20 h."],
    ],
    people: ["Hugo s'entraîne trois fois par semaine et veut tester sa forme.", "Léa déménage et veut se séparer de ses vieux meubles.", "Omar s'intéresse à la protection de la planète.", 'Julie cherche une activité à faire avec son fils de sept ans.', "Marc adore l'astronomie."], answers: [4, 2, 6, 5, 1],
  },
  {
    id: 'p2', title: 'Offres de logement et de vacances',
    texts: [
      ['Studio en centre-ville', 'Meublé, cinquième étage sans ascenseur, 520 € par mois. Étudiants bienvenus.'],
      ['Maison avec jardin', 'Quatre chambres, à vingt minutes de Tours. Idéale pour une famille. Animaux acceptés.'],
      ['Auberge du Col', "En pleine montagne, départ de randonnées. Dîner et petit déjeuner compris."],
      ['Hôtel des Pins', "À cent mètres de la plage. Ascenseur et chambres pour personnes à mobilité réduite."],
      ['Colocation', "Deux étudiantes cherchent une troisième personne pour partager un grand appartement."],
      ['Échange de maisons', "Prêtez votre maison pendant l'été et habitez gratuitement dans un autre pays."],
      ['Camping des Lacs', 'Tentes et mobil-homes, piscine, clubs pour enfants en juillet et août.'],
    ],
    people: ["Les Petit ont trois enfants et un gros chien et ils veulent quitter la ville.", 'Monsieur Roy, en fauteuil roulant, rêve de passer une semaine à la mer.', "Anna commence l'université et ne veut pas vivre seule.", "Paul et Zoé veulent marcher toute la journée et bien manger le soir.", "Les Martin veulent passer août à l'étranger sans payer d'hôtel."], answers: [1, 3, 4, 2, 5],
  },
]);

// Ejercicio 2: un correo personal.
export const EMAILS_A2 = tidy([
  {
    id: 'e1', title: 'Des nouvelles du Canada',
    text: "Salut Mathieu,\n\nÇa fait déjà deux mois que je vis à Montréal ! Au début, c'était difficile : je ne connaissais personne et je ne comprenais pas toujours l'accent. Maintenant, ça va beaucoup mieux. Je partage un appartement avec une Mexicaine et un Belge, et on s'entend très bien.\n\nJe travaille le matin dans une librairie et j'étudie l'après-midi. Je gagne moins qu'en France, mais les gens sont plus détendus au travail.\n\nLe seul problème, c'est le froid : il a fait -20 degrés hier ! J'ai dû acheter un énorme manteau.\n\nEt toi, tu as réussi ton permis ? Si tu as des vacances en février, viens me voir : tu pourras dormir sur le canapé et on ira patiner !\n\nBises,\nJuliette",
    questions: [
      { q: 'Au début, Juliette…', options: ['se sentait seule.', 'adorait le froid.', 'habitait avec Mathieu.'] },
      { q: "Qu'est-ce qu'elle dit de ses colocataires ?", options: ['Elle les aime bien.', 'Ils font trop de bruit.', 'Ils sont tous français.'] },
      { q: 'Quand est-ce que Juliette étudie ?', options: ["l'après-midi", 'le matin', 'le soir'] },
      { q: 'Par rapport à la France, son travail est…', options: ['moins bien payé.', 'plus stressant.', 'mieux payé.'] },
      { q: "Qu'est-ce qu'elle propose à Mathieu ?", options: ['de lui rendre visite', "de chercher un travail à Montréal", "d'acheter un manteau"] },
    ],
  },
  {
    id: 'e2', title: "Un message de l'école de cuisine",
    text: "Bonjour,\n\nNous vous remercions pour votre inscription au cours « Cuisine du Sud ». Malheureusement, notre professeur, monsieur Blanc, s'est cassé le bras la semaine dernière. Le cours ne commencera donc pas le 5 mars, mais le 19 mars, toujours à 18 h 30.\n\nSi cette nouvelle date ne vous convient pas, vous pouvez :\n– choisir le cours de pâtisserie, qui commence le 6 mars ;\n– ou demander un remboursement avant le 1er mars.\n\nPour le premier cours, apportez seulement un tablier : nous nous occupons des ingrédients. Le parking de l'école est en travaux ; nous vous conseillons de venir en tramway (arrêt Halles).\n\nCordialement,\nCéline Fabre",
    questions: [
      { q: 'Pourquoi est-ce que le cours commence plus tard ?', options: ["Le professeur a eu un accident.", "L'école est en travaux.", "Il n'y a pas assez d'élèves."] },
      { q: 'Le cours « Cuisine du Sud » commence le…', options: ['19 mars.', '5 mars.', '6 mars.'] },
      { q: 'Que peut faire un élève qui n\'est pas libre à cette date ?', options: ['suivre un autre cours', "changer d'heure", 'avoir un cours particulier'] },
      { q: "Qu'est-ce qu'il faut apporter ?", options: ['un tablier', 'des légumes', 'un couteau'] },
      { q: "Comment est-ce que Céline conseille de venir ?", options: ['en transports en commun', 'en voiture', 'à vélo'] },
    ],
  },
  {
    id: 'e3', title: 'Une fête réussie',
    text: "Chère Amélie,\n\nQuel dommage, tu étais malade samedi ! La fête d'anniversaire de papi était géniale. On était quarante, et il ne savait rien : quand il est entré, il a pleuré de joie.\n\nPendant le repas, Lucas a montré de vieilles photos et tout le monde a beaucoup ri. Ensuite, on a dansé jusqu'à deux heures du matin. Même mamie !\n\nIl y a eu un petit problème : le gâteau est tombé dans la cuisine… Heureusement, tante Rose avait fait deux tartes.\n\nPapi a adoré ton cadeau : il porte ton écharpe tous les jours. Il voudrait te téléphoner pour te remercier. Tu es libre dimanche ?\n\nSoigne-toi bien !\nCamille",
    questions: [
      { q: "Pourquoi est-ce qu'Amélie n'était pas à la fête ?", options: ['Elle était malade.', 'Elle travaillait.', "Elle n'était pas invitée."] },
      { q: 'Pour le grand-père, la fête était…', options: ['une surprise.', 'trop longue.', 'ennuyeuse.'] },
      { q: "Qu'est-ce que Lucas a fait ?", options: ['Il a montré des photos.', 'Il a fait un gâteau.', 'Il a chanté.'] },
      { q: "Pourquoi est-ce qu'ils ont mangé des tartes ?", options: ['Le gâteau est tombé.', "Le grand-père n'aime pas le gâteau.", "Ils ont oublié d'acheter un gâteau."] },
      { q: "Qu'est-ce qu'Amélie a offert ?", options: ['une écharpe', 'une photo', 'une tarte'] },
    ],
  },
]);

// Ejercicio 3: un documento práctico (normas, instrucciones).
export const DOCS_A2 = tidy([
  {
    id: 'd1', title: "Règlement de la salle d'escalade",
    text: "• La salle est ouverte tous les jours de 9 h à 23 h, sauf le lundi matin.\n• Les enfants de moins de 14 ans doivent être accompagnés par un adulte.\n• Les débutants doivent suivre une leçon de 45 minutes avant de grimper seuls. Elle est comprise dans le prix de la première visite.\n• Les chaussures d'escalade sont obligatoires. Vous pouvez en louer à l'accueil (4 €).\n• Il est interdit de manger près des murs. Un espace pique-nique se trouve à l'étage.\n• En cas d'oubli d'un objet, écrivez-nous : nous gardons les objets trouvés pendant un mois.",
    questions: [
      { q: 'Quand est-ce que la salle est fermée ?', options: ['le lundi à 10 h', 'le dimanche soir', 'le lundi après-midi'] },
      { q: 'Un enfant de douze ans peut venir…', options: ['avec un adulte.', 'seul.', 'seulement le week-end.'] },
      { q: 'La première leçon…', options: ["n'est pas à payer en plus.", 'coûte 4 €.', 'dure deux heures.'] },
      { q: "Si on n'a pas de chaussures d'escalade, on peut…", options: ['en louer.', 'grimper sans chaussures.', "en acheter à l'étage."] },
      { q: "Où est-ce qu'on peut manger ?", options: ["à l'étage", 'près des murs', "à l'accueil"] },
    ],
  },
  {
    id: 'd2', title: "Conseils de sécurité pour l'été",
    text: "IL FAIT TRÈS CHAUD ? PROTÉGEZ-VOUS !\n\n1. Buvez de l'eau régulièrement, même si vous n'avez pas soif. Évitez l'alcool et les boissons très sucrées.\n2. Fermez les fenêtres pendant la journée et ouvrez-les la nuit.\n3. Ne faites pas de sport entre 11 h et 18 h.\n4. Ne laissez jamais un enfant ou un animal dans une voiture, même cinq minutes.\n5. Téléphonez tous les jours aux personnes âgées de votre famille ou de votre immeuble.\n\nVous avez mal à la tête ou des vertiges ? Allez dans un endroit frais et appelez un médecin. En cas d'urgence, faites le 15.",
    questions: [
      { q: 'Il faut boire de l\'eau…', options: ['souvent, même sans avoir soif.', 'seulement quand on a soif.', 'seulement pendant les repas.'] },
      { q: "Quand est-ce qu'il faut ouvrir les fenêtres ?", options: ['la nuit', "l'après-midi", 'toute la journée'] },
      { q: "À quelle heure est-ce qu'on peut courir ?", options: ['à 8 h', 'à 13 h', 'à 16 h'] },
      { q: 'Que faut-il faire pour les personnes âgées ?', options: ['les appeler', 'les emmener à la plage', 'leur acheter des médicaments'] },
      { q: 'Si on a des vertiges, il faut…', options: ['aller au frais.', 'prendre une douche chaude.', 'faire du sport.'] },
    ],
  },
  {
    id: 'd3', title: 'Comment emprunter un vélo en ville ?',
    text: "1. Téléchargez l'application VéloVille et créez un compte. Il faut avoir plus de 16 ans.\n2. Trouvez un vélo sur le plan et scannez le code qui se trouve sous la selle.\n3. Roulez ! Les 30 premières minutes sont gratuites ; ensuite, vous payez 1 € par demi-heure.\n4. Rendez le vélo dans une des 80 stations. Vérifiez que la lumière devient verte : sinon, le vélo n'est pas bien attaché et vous continuerez à payer.\n\nLe vélo a un problème ? Tournez la selle vers l'arrière et prenez-en un autre : notre équipe viendra le réparer.\n\nLe casque n'est pas fourni, mais nous vous le recommandons.",
    questions: [
      { q: 'Pour utiliser le service, il faut…', options: ['une application.', 'le permis de conduire.', 'acheter une carte dans une station.'] },
      { q: 'Où est le code ?', options: ['sous la selle', 'sur le plan', 'dans la station'] },
      { q: 'Combien coûte un trajet de vingt minutes ?', options: ['rien', '1 €', '2 €'] },
      { q: 'La lumière verte indique que…', options: ['le vélo est bien rendu.', 'le vélo est en panne.', 'il faut payer.'] },
      { q: 'Si le vélo est abîmé, il faut…', options: ['tourner la selle.', 'le réparer.', "téléphoner à l'équipe."] },
    ],
  },
]);

// Ejercicio 4: un artículo. [frase, ¿verdadero?] en `vf`.
export const ARTICLES_A2 = tidy([
  {
    id: 't1', title: 'Ils ont dit adieu à la voiture',
    text: "Il y a un an, la famille Moreau a vendu sa voiture. « Tout a commencé par une panne », raconte Élodie, 38 ans. « La réparation coûtait 2 000 euros. On a décidé d'essayer de vivre sans, juste un mois. »\n\nUn an plus tard, la famille n'a toujours pas de voiture. Les parents vont au travail à vélo et les deux enfants prennent le bus. Pour les grosses courses, ils se font livrer. Et pour les vacances ? Ils louent une voiture ou prennent le train.\n\nLe plus difficile, c'est l'hiver. « Quand il pleut et qu'il fait nuit, je regrette parfois », avoue Karim, le père. Mais la famille économise environ 300 euros par mois. Avec cet argent, ils ont fait leur premier voyage à l'étranger, en Grèce.",
    questions: [
      { q: "Pourquoi est-ce que la famille a commencé à vivre sans voiture ?", options: ['La réparation était trop chère.', 'Les parents ont perdu leur emploi.', "Ils voulaient partir à l'étranger."] },
      { q: 'Comment est-ce que les enfants se déplacent ?', options: ['en bus', 'à vélo', 'à pied'] },
      { q: "Qu'est-ce qu'ils ont fait avec l'argent économisé ?", options: ['un voyage', 'des travaux', 'un cadeau aux enfants'] },
    ],
    vf: [['Au début, ils voulaient essayer pendant un mois.', true], ["Ils n'utilisent plus jamais de voiture.", false], ["L'hiver est la saison la plus dure pour eux.", true]],
  },
  {
    id: 't2', title: 'Le café où on ne téléphone pas',
    text: "À Lille, le café « La Pause » a une règle étonnante : à l'entrée, les clients laissent leur portable dans une petite boîte. « Je voyais des couples qui ne se parlaient pas », explique Samuel, le patron. « Je voulais un endroit où les gens se regardent. »\n\nAu début, ses amis lui disaient que personne ne viendrait. Ils avaient tort : il faut maintenant réserver le samedi. Sur les tables, il y a des jeux, des livres et des cartes avec des questions pour commencer une conversation.\n\nLes clients qui ont besoin de téléphoner peuvent sortir quelques minutes. Et pour les remercier, Samuel offre un café à ceux qui restent plus de deux heures sans toucher leur téléphone.",
    questions: [
      { q: "Qu'est-ce que les clients font en arrivant ?", options: ['Ils laissent leur portable.', 'Ils choisissent un livre.', 'Ils paient leur café.'] },
      { q: 'Pourquoi est-ce que Samuel a créé cette règle ?', options: ['pour que les gens se parlent', 'parce que les portables font du bruit', "parce qu'il n'a pas Internet"] },
      { q: "Qu'est-ce qu'on trouve sur les tables ?", options: ['des jeux', 'des ordinateurs', 'des journaux'] },
    ],
    vf: [['Les amis de Samuel pensaient que son idée était mauvaise.', true], ['Le café est presque vide le samedi.', false], ["Il est possible de téléphoner à l'extérieur.", true]],
  },
  {
    id: 't3', title: 'À 81 ans, elle passe le bac',
    text: "Ce matin, au lycée Victor-Hugo, une élève n'était pas comme les autres. Denise Lambert, 81 ans, passait son premier examen du bac.\n\n« J'ai quitté l'école à 14 ans pour travailler dans une usine », explique-t-elle. « J'ai élevé quatre enfants et je n'ai jamais eu le temps d'étudier. » Après la mort de son mari, elle s'est inscrite à des cours du soir.\n\nElle étudiait trois heures par jour, avec l'aide de sa petite-fille pour les maths, la matière qu'elle déteste. Sa préférée ? La philosophie. « À mon âge, on a des choses à dire ! »\n\nLes autres élèves l'ont applaudie quand elle est sortie. Et si elle réussit ? « J'irai à l'université, bien sûr. »",
    questions: [
      { q: "Pourquoi est-ce que Denise a quitté l'école ?", options: ['pour travailler', 'pour se marier', "parce qu'elle était malade"] },
      { q: 'Qui l\'a aidée à étudier ?', options: ['sa petite-fille', 'son mari', 'un professeur de maths'] },
      { q: 'Quel est son projet ?', options: ["aller à l'université", 'écrire un livre', 'donner des cours'] },
    ],
    vf: [['Denise suivait des cours le soir.', true], ['Elle adore les maths.', false], ['Les autres élèves étaient contents pour elle.', true]],
  },
]);

// ---------- Production écrite (opcional, corrige la IA) ----------
export const WRITING_EVENT_A2 = tidy([
  { task: 'Vous avez passé un week-end chez des amis à la campagne. Racontez sur votre blog.', points: ['dites où vous étiez et avec qui', 'racontez ce que vous avez fait', 'donnez vos impressions (le lieu, les gens, le temps)'] },
  { task: "Racontez votre premier jour dans un nouveau travail ou une nouvelle école.", points: ['décrivez le lieu et les personnes', 'racontez ce qui s\'est passé', 'dites comment vous vous sentiez'] },
  { task: "Racontez un souvenir de vacances de votre enfance.", points: ['dites où et quand', 'décrivez ce que vous faisiez tous les jours', 'racontez un moment spécial'] },
]);
export const WRITING_REPLY_A2 = tidy([
  { task: 'Votre amie Chloé vous invite à son mariage en juin, mais vous ne pouvez pas y aller. Répondez-lui.', points: ['remerciez et félicitez Chloé', 'refusez et expliquez pourquoi', 'proposez de la voir un autre jour'] },
  { task: 'Votre ami Julien va passer un mois dans votre ville et demande des conseils. Répondez-lui.', points: ['dites que vous êtes content(e)', 'conseillez un quartier et des activités', 'proposez votre aide'] },
  { task: "Vous avez perdu un sac dans un train. Écrivez au service des objets trouvés.", points: ['dites quand et dans quel train', 'décrivez le sac et son contenu', 'demandez comment le récupérer'] },
]);
