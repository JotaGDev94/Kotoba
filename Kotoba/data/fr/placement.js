// Banco de la prueba de nivel de francés (de momento, A1). Mismo formato que data/en/placement.js.
import { tidy } from './helpers.js';
import { EMAILS_A1, ARTICLES_A1, DIALOGUES_A1 } from './exam-a1.js';

const read = r => ({ id: r.id, text: r.text, questions: r.questions.slice(0, 3).map(q => [q.q, ...q.options]) });

export const PLACEMENT_FR = {
  A1: {
    grammar: tidy([
      ['Ma sœur ___ infirmière.', 'est', 'es', 'a', 'et'],
      ["J'___ vingt ans.", 'ai', 'suis', 'as', 'est'],
      ['Je ne mange pas ___ viande.', 'de', 'du', 'des', 'le'],
      ['Nous ___ au cinéma ce soir.', 'allons', 'allez', 'va', 'vont'],
      ["J'habite ___ Espagne.", 'en', 'à', 'au', 'dans'],
      ['Il ___ boire beaucoup d\'eau.', 'faut', 'fait', 'a', 'est'],
      ['Hier, elle ___ partie à midi.', 'est', 'a', 'va', 'es'],
      ["J'ai mal ___ dos.", 'au', 'à la', 'du', 'le'],
      ["J'aime beaucoup ___ robe.", 'cette', 'ce', 'cet', 'ces'],
      ['Ils ___ un film samedi dernier.', 'ont vu', 'sont vu', 'ont voir', 'avons vu'],
      ['Tu veux venir avec ___ ?', 'moi', 'je', 'me', 'mon'],
      ['Vous ___ quoi comme travail ?', 'faites', 'faisez', 'font', 'fait'],
    ]),
    vocab: tidy([
      ['La sœur de ma mère est ma ___.', 'tante', 'cousine', 'fille', 'femme'],
      ['Il pleut. Prends ton ___.', 'parapluie', 'chapeau de soleil', 'vélo', 'stylo'],
      ['On prépare le dîner dans la ___.', 'cuisine', 'chambre', 'salle de bains', 'gare'],
      ['Après mardi, c\'est ___.', 'mercredi', 'jeudi', 'lundi', 'samedi'],
      ['On achète le pain à la ___.', 'boulangerie', 'pharmacie', 'poste', 'banque'],
      ["J'ai froid. Je vais mettre un ___.", 'pull', 'verre', 'lit', 'plat'],
      ['Le train part du ___ numéro 3.', 'quai', 'billet', 'voyage', 'pont'],
      ["J'ai très ___. Je voudrais de l'eau.", 'soif', 'faim', 'froid', 'peur'],
      ['En ___, il neige souvent à la montagne.', 'hiver', 'été', 'août', 'juillet'],
    ]),
    reading: [read(EMAILS_A1[0]), read(ARTICLES_A1[0]), read(EMAILS_A1[2])],
    listening: DIALOGUES_A1,
  },
};
