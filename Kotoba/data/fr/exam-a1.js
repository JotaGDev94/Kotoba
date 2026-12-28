// Banco del simulacro A1 de francés, con el estilo del DELF A1. Material original.
// En cada pregunta la respuesta correcta es la primera opción (se barajan al usarlas).
import { tidy } from './helpers.js';

// ---------- Compréhension de l'oral ----------
// Ejercicio 1: un mensaje de voz de un amigo o conocido.
export const MESSAGES_A1 = tidy([
  {
    id: 'm1', context: 'Escuchas este mensaje en tu contestador.',
    script: [['F', "Salut, c'est Julie ! On va au cinéma samedi avec Marc. Le film commence à vingt heures trente. On se retrouve à vingt heures devant le café de la gare. Après, on mange une pizza. Tu viens ? Appelle-moi ce soir au 06 45 12 80 33. Bisous !"]],
    questions: [
      { q: 'Quand est-ce que Julie va au cinéma ?', options: ['samedi', 'dimanche', 'ce soir'] },
      { q: 'Le rendez-vous est à quelle heure ?', options: ['à 20 h', 'à 20 h 30', 'à 21 h'] },
      { q: 'Où est le rendez-vous ?', options: ['devant le café', 'dans le cinéma', 'chez Marc'] },
      { q: "Qu'est-ce que tu dois faire ce soir ?", options: ['téléphoner à Julie', 'acheter une pizza', 'aller à la gare'] },
    ],
  },
  {
    id: 'm2', context: 'Tu vecino te ha dejado este mensaje.',
    script: [['M', "Bonjour, c'est Paul, votre voisin du troisième étage. Je pars en vacances lundi pour une semaine. Est-ce que vous pouvez donner à manger à mon chat, s'il vous plaît ? Il mange le matin et le soir. Les clés sont chez la gardienne. Merci beaucoup, et je vous apporte un cadeau d'Italie !"]],
    questions: [
      { q: 'Qui est Paul ?', options: ['un voisin', 'un collègue', 'le gardien'] },
      { q: 'Il part quand ?', options: ['lundi', 'ce soir', 'dans une semaine'] },
      { q: "Qu'est-ce qu'il demande ?", options: ['de donner à manger au chat', "d'acheter un cadeau", 'de chercher une valise'] },
      { q: 'Il va dans quel pays ?', options: ['en Italie', 'en Espagne', 'en France'] },
    ],
  },
  {
    id: 'm3', context: 'Escuchas este mensaje de la consulta del médico.',
    script: [['F', "Bonjour, c'est le cabinet du docteur Martin. Votre rendez-vous de mardi à dix heures n'est pas possible : le docteur est malade. Nous vous proposons jeudi à quinze heures quinze. Apportez votre carte et la liste de vos médicaments. Vous pouvez nous appeler jusqu'à dix-huit heures. Merci, au revoir."]],
    questions: [
      { q: 'Pourquoi est-ce que le rendez-vous change ?', options: ['Le docteur est malade.', 'Le cabinet est fermé.', 'Vous êtes en retard.'] },
      { q: 'Le nouveau rendez-vous est quel jour ?', options: ['jeudi', 'mardi', 'vendredi'] },
      { q: 'À quelle heure ?', options: ['à 15 h 15', 'à 10 h', 'à 18 h'] },
      { q: "Qu'est-ce que vous devez apporter ?", options: ['la liste des médicaments', "de l'argent", 'une photo'] },
    ],
  },
]);

// Ejercicio 2: un anuncio en un lugar público.
export const ANNONCES_A1 = tidy([
  {
    id: 'a1', context: 'Estás en la estación y escuchas este anuncio.',
    script: [['F', "Votre attention, s'il vous plaît. Le train numéro 6215 pour Marseille, départ prévu à neuf heures vingt, a trente minutes de retard. Il part de la voie quatre. Un café est offert au bar du train. Nous vous remercions de votre patience."]],
    questions: [
      { q: 'Où va le train ?', options: ['à Marseille', 'à Paris', 'à Lyon'] },
      { q: 'Quel est le problème ?', options: ['Il est en retard.', 'Il est complet.', 'Il ne part pas.'] },
      { q: 'Il part de quelle voie ?', options: ['de la voie 4', 'de la voie 9', 'de la voie 30'] },
      { q: "Qu'est-ce qui est gratuit ?", options: ['un café', 'un billet', 'un journal'] },
    ],
  },
  {
    id: 'a2', context: 'Estás en un supermercado y escuchas este anuncio.',
    script: [['M', "Chers clients, bonjour ! Aujourd'hui, au rayon fruits et légumes, le kilo de pommes est à un euro cinquante. Et pour deux fromages achetés, le troisième est gratuit ! Votre magasin ferme aujourd'hui à dix-neuf heures. Demain dimanche, nous sommes ouverts de neuf heures à midi. Bonnes courses !"]],
    questions: [
      { q: 'Combien coûte le kilo de pommes ?', options: ['1,50 €', '2,50 €', '1,15 €'] },
      { q: "Qu'est-ce qui est gratuit ?", options: ['un fromage', 'un kilo de pommes', 'le pain'] },
      { q: "Le magasin ferme à quelle heure aujourd'hui ?", options: ['à 19 h', 'à 9 h', 'à midi'] },
      { q: 'Quel jour sommes-nous ?', options: ['samedi', 'dimanche', 'lundi'] },
    ],
  },
  {
    id: 'a3', context: 'Estás en un museo y escuchas este anuncio.',
    script: [['F', "Mesdames et messieurs, la visite guidée en espagnol commence dans dix minutes. Le rendez-vous est au premier étage, à côté de la librairie. La visite dure une heure. Nous vous rappelons que les photos sont interdites et que les sacs doivent rester à l'entrée. Bonne visite !"]],
    questions: [
      { q: 'La visite est en quelle langue ?', options: ['en espagnol', 'en anglais', 'en français'] },
      { q: 'Où est le rendez-vous ?', options: ['au premier étage', "à l'entrée", 'au café'] },
      { q: 'La visite dure combien de temps ?', options: ['une heure', 'dix minutes', 'deux heures'] },
      { q: "Qu'est-ce qui est interdit ?", options: ['prendre des photos', 'parler', 'acheter des livres'] },
    ],
  },
]);

// Ejercicio 3: diálogos cortos.
export const DIALOGUES_A1 = tidy([
  { context: 'En una tienda.', q: 'Combien paie la femme ?', script: [['F', 'Bonjour, elle coûte combien, cette jupe ?'], ['M', "Trente euros. Mais aujourd'hui, elle est à vingt-quatre euros."], ['F', 'Très bien, je la prends !']], options: ['24 €', '30 €', '34 €'] },
  { context: 'En una cafetería.', q: "Qu'est-ce que l'homme prend ?", script: [['F', 'Bonjour ! Un café ?'], ['M', "Non, un thé, s'il vous plaît. Et un croissant."], ['F', 'Désolée, il n\'y a pas de croissants.'], ['M', 'Alors juste le thé, merci.']], options: ['un thé', 'un café', 'un thé et un croissant'] },
  { context: 'Dos amigos hablan por teléfono.', q: 'Où est Thomas ?', script: [['F', 'Thomas ? Tu es à la maison ?'], ['M', 'Non, je suis dans le bus. Je vais chez ma grand-mère.']], options: ['dans le bus', 'à la maison', 'chez sa grand-mère'] },
  { context: 'En la calle.', q: 'Où est la pharmacie ?', script: [['M', 'Pardon madame, il y a une pharmacie près d\'ici ?'], ['F', "Oui, prenez la deuxième rue à gauche. C'est à côté de la poste."]], options: ['à côté de la poste', 'à droite', 'en face de la gare'] },
  { context: 'Una mujer habla de su familia.', q: "Combien d'enfants a la femme ?", script: [['M', 'Vous avez des enfants ?'], ['F', 'Oui, un fils et deux filles. Mon fils a dix ans.']], options: ['trois', 'deux', 'dix'] },
  { context: 'Dos compañeros de trabajo.', q: "Qu'est-ce que l'homme a fait dimanche ?", script: [['F', 'Tu as passé un bon week-end ?'], ['M', "Oui ! Samedi, j'ai travaillé, mais dimanche, je suis allé à la plage."]], options: ['Il est allé à la plage.', 'Il a travaillé.', 'Il est resté à la maison.'] },
  { context: 'Dos amigas.', q: "Quand est l'anniversaire de Léa ?", script: [['F', "C'est quand, ton anniversaire, Léa ? En juin ?"], ['F2', 'Non, le deux juillet !']], options: ['le 2 juillet', 'le 2 juin', 'le 12 juillet'] },
  { context: 'En la consulta del médico.', q: 'Où est-ce que le garçon a mal ?', script: [['F', 'Alors, tu as mal à la tête ?'], ['M', "Non, à la gorge. Et j'ai très soif."]], options: ['à la gorge', 'à la tête', 'au ventre'] },
  { context: 'Un hombre habla de su trabajo.', q: "Quelle est la profession de l'homme ?", script: [['F', 'Vous travaillez dans un hôpital ?'], ['M', "Oui, mais je ne suis pas médecin. Je suis cuisinier : je prépare les repas des malades."]], options: ['cuisinier', 'médecin', 'infirmier'] },
  { context: 'La previsión del tiempo.', q: 'Quel temps fait-il demain ?', script: [['F', "Aujourd'hui, il pleut dans le nord. Mais demain, bonne nouvelle : du soleil et vingt-cinq degrés !"]], options: ['Il fait beau.', 'Il pleut.', 'Il neige.'] },
  { context: 'Dos amigos hacen planes.', q: "Qu'est-ce qu'ils vont faire ce soir ?", script: [['M', 'On va au restaurant ce soir ?'], ['F', "Je suis fatiguée… On regarde un film chez moi ?"], ['M', "D'accord, j'apporte le dessert."]], options: ['regarder un film', 'aller au restaurant', 'faire un gâteau'] },
  { context: 'En una clase.', q: 'La fille vient de quel pays ?', script: [['M', 'Tu parles très bien français ! Tu es belge ?'], ['F', "Non, je suis allemande, mais ma mère est française."]], options: ["d'Allemagne", 'de Belgique', 'de France'] },
]);

// Ejercicio 4: cuatro escenas; se relaciona cada una con su lugar. Sobran dos.
export const SITUATIONS_A1 = tidy([
  {
    id: 's1', context: 'Vas a oír cuatro diálogos muy cortos. ¿Dónde están?', title: 'Où sont-ils ?',
    script: [['F', 'Dialogue un.'], ['M', "Une baguette et deux croissants, s'il vous plaît."], ['F', 'Dialogue deux.'], ['M', "Ouvrez la bouche. Vous avez mal depuis quand ?"], ['F', 'Dialogue trois.'], ['M', 'Un aller-retour pour Lille, en deuxième classe.'], ['F', 'Dialogue quatre.'], ['M', "J'ai une réservation pour deux nuits. Voici mon passeport."]],
    people: ['Dialogue 1', 'Dialogue 2', 'Dialogue 3', 'Dialogue 4'], options: ['à la boulangerie', 'chez le médecin', 'à la gare', "à l'hôtel", 'au cinéma', 'à la banque'], answers: [0, 1, 2, 3],
  },
  {
    id: 's2', context: 'Vas a oír a cuatro personas. ¿Qué están haciendo?', title: "Qu'est-ce qu'ils font ?",
    script: [['F', 'Personne un.'], ['M', "Je cherche un pull bleu, taille quarante-deux."], ['F', 'Personne deux.'], ['M', "Allô maman ? Oui, je suis bien arrivé."], ['F', 'Personne trois.'], ['M', "D'abord, les pommes de terre. Après, les œufs et un peu de sel."], ['F', 'Personne quatre.'], ['M', "Allez, cours ! Passe le ballon ! Oui, but !"]],
    people: ['Personne 1', 'Personne 2', 'Personne 3', 'Personne 4'], options: ['Il achète un vêtement.', 'Il téléphone.', 'Il cuisine.', 'Il regarde un match.', 'Il lit un livre.', 'Il prend une douche.'], answers: [0, 1, 2, 3],
  },
  {
    id: 's3', context: 'Vas a oír a cuatro personas. ¿Qué les pasa?', title: 'Quel est le problème ?',
    script: [['M', 'Personne un.'], ['F', "Brrr ! Tu peux fermer la fenêtre, s'il te plaît ?"], ['M', 'Personne deux.'], ['F', "Il est déjà neuf heures ? Mon cours commence à neuf heures !"], ['M', 'Personne trois.'], ['F', "Elles ne sont pas dans mon sac. Je ne peux pas entrer chez moi !"], ['M', 'Personne quatre.'], ['F', "Je n'ai rien mangé depuis hier soir. On va au restaurant ?"]],
    people: ['Personne 1', 'Personne 2', 'Personne 3', 'Personne 4'], options: ['Elle a froid.', 'Elle est en retard.', 'Elle a perdu ses clés.', 'Elle a faim.', 'Elle est malade.', "Elle n'a pas d'argent."], answers: [0, 1, 2, 3],
  },
]);

// ---------- Compréhension des écrits ----------
// Ejercicio 1: un mensaje o correo.
export const EMAILS_A1 = tidy([
  {
    id: 'e1', title: 'Un message de Camille',
    text: "Salut Inès !\n\nÇa va ? Je t'écris de mon nouvel appartement à Nantes. Il est petit, mais il y a un beau balcon et la cuisine est grande. J'habite au quatrième étage, sans ascenseur : c'est mon sport de la journée !\n\nSamedi 12 mai, je fais une fête avec mes amis et mes voisins. Tu viens ? Ça commence à 19 h. Tu peux dormir ici, j'ai un canapé.\n\nPrends le tramway numéro 1 à la gare et descends place Bretagne. Est-ce que tu peux apporter ta guitare ?\n\nBises,\nCamille",
    questions: [
      { q: "Comment est l'appartement de Camille ?", options: ['petit', 'grand', 'vieux'] },
      { q: "Pourquoi est-ce que Camille écrit ?", options: ['pour inviter Inès', 'pour chercher un appartement', 'pour vendre un canapé'] },
      { q: 'La fête commence à quelle heure ?', options: ['à 19 h', 'à 12 h', 'à 17 h'] },
      { q: 'Comment est-ce que Inès doit venir de la gare ?', options: ['en tramway', 'à pied', 'en voiture'] },
      { q: "Qu'est-ce qu'elle doit apporter ?", options: ['sa guitare', 'un gâteau', 'un canapé'] },
    ],
  },
  {
    id: 'e2', title: 'Un courriel de votre collègue',
    text: "Bonjour,\n\nJe suis malade et je ne peux pas venir au bureau aujourd'hui. Est-ce que vous pouvez m'aider ?\n\nÀ 10 h, il y a une réunion avec madame Leroy, salle 5. Les documents sont sur mon bureau, à côté de l'ordinateur. L'après-midi, un client espagnol va téléphoner : il s'appelle monsieur Ruiz et il ne parle pas français.\n\nJe reviens jeudi.\n\nMerci beaucoup !\nNicolas",
    questions: [
      { q: 'Pourquoi est-ce que Nicolas ne travaille pas ?', options: ['Il est malade.', 'Il est en vacances.', 'Il a une réunion.'] },
      { q: 'La réunion est à quelle heure ?', options: ['à 10 h', 'à 5 h', "l'après-midi"] },
      { q: 'Où sont les documents ?', options: ['sur le bureau de Nicolas', 'dans la salle 5', 'chez madame Leroy'] },
      { q: "Qu'est-ce que monsieur Ruiz va faire ?", options: ['téléphoner', 'venir au bureau', 'écrire un courriel'] },
      { q: 'Quand est-ce que Nicolas revient ?', options: ['jeudi', 'demain', 'lundi'] },
    ],
  },
  {
    id: 'e3', title: 'Une carte postale',
    text: "Chers parents,\n\nJe suis à Annecy depuis trois jours avec Hugo. La ville est magnifique et le lac est très bleu ! Il fait chaud, alors nous nageons tous les matins. Hier, nous avons fait du vélo autour du lac : quarante kilomètres ! Aujourd'hui, j'ai mal aux jambes…\n\nNous dormons dans un petit hôtel près de la vieille ville. Le soir, on mange beaucoup de fromage, bien sûr.\n\nNous rentrons dimanche en train.\n\nGros bisous,\nSarah",
    questions: [
      { q: 'À qui est-ce que Sarah écrit ?', options: ['à ses parents', 'à Hugo', 'à un hôtel'] },
      { q: 'Quel temps fait-il ?', options: ['Il fait chaud.', 'Il pleut.', 'Il fait froid.'] },
      { q: "Qu'est-ce qu'ils ont fait hier ?", options: ['du vélo', 'de la natation', 'une visite du château'] },
      { q: 'Où est-ce qu\'ils dorment ?', options: ["à l'hôtel", 'chez des amis', 'dans le train'] },
      { q: 'Ils rentrent quand ?', options: ['dimanche', "aujourd'hui", 'dans trois jours'] },
    ],
  },
]);

// Ejercicio 2: carteles y avisos.
export const SIGNS_A1 = tidy([
  { text: 'FERMÉ LE LUNDI\nOuvert du mardi au samedi, 9 h – 19 h', options: ['On ne peut pas acheter ici le lundi.', 'Le magasin ouvre à 19 h.', 'Le magasin est ouvert tous les jours.'] },
  { text: 'Défense de fumer', options: ['On ne peut pas fumer ici.', 'Ici, on vend des cigarettes.', "Il y a une place pour fumer ici."] },
  { text: "ASCENSEUR EN PANNE\nPrenez l'escalier", options: ["L'ascenseur ne marche pas.", "L'escalier est fermé.", "Il n'y a pas d'escalier."] },
  { text: 'SOLDES !\nTout à -50 % jusqu\'à samedi', options: ['Les prix sont plus bas cette semaine.', 'Le magasin ferme samedi.', 'Tout coûte 50 euros.'] },
  { text: 'Maman, je suis chez Tom. Je rentre à 18 h. Ne prépare pas mon dîner, je mange ici ! Léo', options: ['Léo dîne chez Tom.', 'Tom dîne chez Léo.', 'Léo rentre dîner à la maison.'] },
  { text: 'Merci de laisser cet endroit propre', options: ['Il ne faut pas salir.', "L'endroit est fermé.", 'Il faut nettoyer votre voiture.'] },
  { text: 'PISCINE MUNICIPALE\nBonnet obligatoire', options: ['Il faut porter un bonnet pour nager.', 'On vend des bonnets.', 'La piscine est interdite aux enfants.'] },
  { text: 'À LOUER\nStudio, 25 m², centre-ville, 480 € par mois', options: ['On propose un petit appartement.', 'On vend une maison.', 'On cherche un appartement.'] },
  { text: 'Chat perdu ! Noir et blanc, il s\'appelle Moka. Appelez le 07 11 54 90 62', options: ["Quelqu'un cherche son chat.", "Quelqu'un vend un chat.", "Quelqu'un a trouvé un chat."] },
  { text: "Le cours de français de 14 h est annulé aujourd'hui.", options: ["Il n'y a pas de cours cet après-midi.", 'Le cours commence à 14 h.', 'Le cours change de salle.'] },
  { text: 'Poussez la porte et sonnez au premier étage', options: ['Il faut entrer et monter.', 'La porte est fermée.', 'Il faut téléphoner.'] },
  { text: 'PETIT DÉJEUNER\nservi de 7 h à 10 h 30\nau rez-de-chaussée', options: ['On peut manger ici à 9 h.', 'Le petit déjeuner est dans la chambre.', 'On mange au premier étage.'] },
]);

// Ejercicio 3: anuncios; se elige el adecuado para cada persona. Sobran dos.
export const ADS_A1 = tidy([
  {
    id: 'p1', title: 'Activités du quartier',
    texts: [
      ['Chorale', 'Tous les mardis à 20 h. Pas besoin de savoir lire la musique !'],
      ['Club de randonnée', 'Départ le dimanche à 8 h devant la mairie. Bonnes chaussures obligatoires.'],
      ['Cours de cuisine', 'Le samedi matin, apprenez à préparer un repas français.'],
      ['Atelier théâtre', 'Pour les enfants de 6 à 12 ans, le mercredi après-midi.'],
      ['Piscine', 'Cours de natation pour adultes, lundi et jeudi à midi.'],
      ['Club de lecture', 'Un livre par mois, une discussion autour d\'un thé.'],
    ],
    people: ["Anne adore chanter, mais elle travaille pendant la journée.", 'Marc aime marcher dans la nature le week-end.', 'Julie cherche une activité pour son fils de huit ans.', 'Karim ne sait pas nager et il veut apprendre.'], answers: [0, 1, 3, 4],
  },
  {
    id: 'p2', title: 'Petites annonces',
    texts: [
      ['À vendre : vélo', 'Vélo de ville, presque neuf, 90 €. Le soir après 18 h.'],
      ['Baby-sitter', 'Étudiante sérieuse garde vos enfants le soir et le week-end.'],
      ['Chambre à louer', 'Chez l\'habitant, près de l\'université, 350 € par mois.'],
      ["Cours d'espagnol", 'Professeur mexicain, tous niveaux, à la maison ou en ligne.'],
      ['Restaurant cherche serveur', 'Du jeudi au dimanche, le soir. Expérience demandée.'],
      ['Donne canapé', 'Gratuit ! Il faut venir le chercher avec une voiture.'],
    ],
    people: ['Lucas est étudiant et il cherche un logement pas cher.', 'Sophie et Alain veulent sortir samedi soir, mais ils ont un bébé.', 'Nadia part travailler à Madrid et veut apprendre la langue.', 'Pierre a travaillé dans un café et il cherche un emploi.'], answers: [2, 1, 3, 4],
  },
]);

// Ejercicio 4: un artículo sencillo.
export const ARTICLES_A1 = tidy([
  {
    id: 't1', title: 'Une boulangère pas comme les autres',
    text: "À 72 ans, Monique Petit se lève encore à trois heures du matin. Elle est boulangère dans un petit village de Bourgogne. « Mon père et mon grand-père étaient boulangers », explique-t-elle.\n\nTous les jours, sauf le lundi, elle prépare 200 baguettes. À sept heures, elle prend sa vieille voiture bleue et apporte le pain aux personnes âgées qui ne peuvent pas marcher.\n\nEt les vacances ? « Une semaine en août, chez ma fille, à la mer. Mais après trois jours, je fais du pain pour tout le monde ! »",
    questions: [
      { q: 'À quelle heure est-ce que Monique se lève ?', options: ['à 3 h', 'à 7 h', 'à 5 h'] },
      { q: 'Quel jour est-ce qu\'elle ne travaille pas ?', options: ['le lundi', 'le dimanche', 'le samedi'] },
      { q: "Qu'est-ce qu'elle fait avec sa voiture ?", options: ['Elle apporte du pain à des personnes.', 'Elle va à la mer.', 'Elle va chercher son père.'] },
      { q: 'Où est-ce qu\'elle passe ses vacances ?', options: ['chez sa fille', "à l'hôtel", 'dans son village'] },
      { q: "Pendant les vacances, Monique…", options: ['fait du pain.', 'dort beaucoup.', 'cherche du travail.'] },
    ],
  },
  {
    id: 't2', title: 'Le bus des livres',
    text: "Dans les montagnes des Pyrénées, il n'y a pas de bibliothèque dans tous les villages. Alors, une fois par semaine, la bibliothèque vient en bus !\n\nLe chauffeur s'appelle Didier. Il conduit et il donne aussi des idées de lecture. Dans son bus, il y a 2 000 livres, des journaux et des films. Les habitants peuvent prendre cinq livres pendant un mois, et c'est gratuit.\n\n« Les enfants adorent monter dans le bus », dit Didier. « Et pour les personnes seules, c'est le moment de discuter et de boire un café. »",
    questions: [
      { q: 'Le bus vient quand ?', options: ['une fois par semaine', 'tous les jours', 'une fois par mois'] },
      { q: 'Quelle est la profession de Didier ?', options: ['chauffeur', 'journaliste', 'professeur'] },
      { q: "Qu'est-ce qu'on ne trouve PAS dans le bus ?", options: ['des vêtements', 'des films', 'des journaux'] },
      { q: 'Combien ça coûte ?', options: ['rien', '5 €', '2 €'] },
      { q: 'Pour les personnes seules, le bus est important pour…', options: ['parler avec quelqu\'un.', 'aller en ville.', 'acheter du café.'] },
    ],
  },
]);

// ---------- Production écrite (opcional, corrige la IA) ----------
export const FORMS_A1 = tidy([
  { task: 'Vous vous inscrivez à un cours de français en ligne. Remplissez la fiche.', points: ['Nom et prénom', 'Nationalité', 'Âge', 'Profession', 'Langues parlées', 'Loisir préféré', 'Pourquoi apprenez-vous le français ?'] },
  { task: 'Vous arrivez dans un hôtel à Bordeaux. Remplissez la fiche.', points: ['Nom et prénom', 'Nationalité', 'Adresse (ville et pays)', "Date d'arrivée", 'Date de départ', 'Nombre de personnes', 'Comment êtes-vous venu(e) ?'] },
]);
export const WRITING_A1 = tidy([
  { task: "Vous êtes en vacances en France. Écrivez une carte postale à un ami français.", points: ['dites où vous êtes et avec qui', 'parlez du temps et de vos activités', 'dites quand vous rentrez'] },
  { task: 'Votre amie Léa vous invite à son anniversaire samedi. Répondez à son message.', points: ['remerciez Léa', "acceptez l'invitation", "demandez l'heure et l'adresse", 'dites ce que vous allez apporter'] },
  { task: 'Un ami français vient dans votre ville ce week-end. Écrivez-lui un message.', points: ['donnez un rendez-vous (jour, heure, lieu)', 'proposez deux activités', 'parlez du temps'] },
  { task: 'Vous ne pouvez pas aller au cours de français demain. Écrivez à votre professeure, madame Morel.', points: ['saluez et présentez vos excuses', 'expliquez pourquoi', 'demandez les devoirs'] },
]);
