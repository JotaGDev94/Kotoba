// Charlas guiadas de francés (sin IA). El formato está explicado en js/chat-script.js.
import { typo } from './helpers.js';

const SRC = `
# cafe | ☕ | A1 | En la terraza de un café | Pide algo de beber y de comer, y paga. | Camarero
a: Bonjour ! Qu'est-ce que je vous sers ? = ¡Buenos días! ¿Qué le sirvo?
+ Bonjour ! Je voudrais un café, s'il vous plaît. = ¡Buenos días! Querría un café, por favor. > lait
+ Bonjour, un jus d'orange, s'il vous plaît. = Buenos días, un zumo de naranja, por favor. > food
~ Je veux un café. = Quiero un café. > lait ! «Je veux» suena brusco. Mejor «Je voudrais un café, s'il vous plaît», y siempre con un «Bonjour» delante.
- Je suis un café, s'il vous plaît. = Soy un café, por favor. ! Has dicho «soy un café». Para pedir: «Je voudrais…».
lait: Un expresso ou un café au lait ? = ¿Un solo o un café con leche?
+ Un café au lait, s'il vous plaît. = Un café con leche, por favor. > food
+ Un expresso, merci. = Un solo, gracias. > food
- Oui, s'il vous plaît. = Sí, por favor. ! Te dan a elegir entre dos: di cuál quieres.
food: Très bien. Et avec ceci ? = Muy bien. ¿Y algo más?
+ Un croissant, s'il vous plaît. = Un cruasán, por favor. > paycro
+ C'est tout, merci. = Eso es todo, gracias. > pay
~ Rien. = Nada. > pay ! Se entiende, pero «Rien» a secas suena seco. Mejor: «C'est tout, merci».
- Avec mon ami. = Con mi amigo. ! «Et avec ceci ?» no pregunta con quién vas: es «¿algo más?».
paycro: Voilà. Ça fait cinq euros quarante. Vous payez comment ? = Aquí tiene. Son cinco euros con cuarenta. ¿Cómo paga?
+ Par carte, s'il vous plaît. = Con tarjeta, por favor. > end
+ En espèces. Voilà. = En efectivo. Aquí tiene. > end
~ Avec la carte. = Con la tarjeta. > end ! Se entiende, pero se dice «par carte».
pay: Voilà. Ça fait trois euros vingt. Vous payez comment ? = Aquí tiene. Son tres euros con veinte. ¿Cómo paga?
+ Par carte, s'il vous plaît. = Con tarjeta, por favor. > end
+ Je peux payer en espèces ? = ¿Puedo pagar en efectivo? > end
- Il est trois heures vingt. = Son las tres y veinte. ! «Trois euros vingt» es el precio, no la hora.
end: Parfait, merci. Bonne journée ! = Perfecto, gracias. ¡Que tenga un buen día!
+ Merci, à vous aussi. Au revoir ! = Gracias, igualmente. ¡Adiós! > bye
+ Merci, bonne journée ! = Gracias, ¡buen día! > bye
~ Salut ! = ¡Chao! > bye ! «Salut» es para amigos. Con un camarero: «Au revoir».
bye: Au revoir, à bientôt ! = ¡Adiós, hasta pronto!

# rencontre | 👋 | A1 | Conocer a alguien | Preséntate en una fiesta y habla un poco de ti. | Emma
a: Salut ! Moi, c'est Emma. Tu t'appelles comment ? = ¡Hola! Yo soy Emma. ¿Cómo te llamas?
+ Salut ! Moi, c'est Alex. = ¡Hola! Yo soy Alex. > from
+ Je m'appelle Alex. Enchanté ! = Me llamo Alex. ¡Encantado! > from
~ Mon nom est Alex. = Mi nombre es Alex. > from ! Se entiende, pero es raro al hablar, y «nom» suele ser el apellido. Di «Je m'appelle Alex».
- Je t'appelles Alex. = Yo te llamas Alex. ! Has mezclado las personas: «je m'appelle», «tu t'appelles».
from: Enchantée ! Tu n'es pas d'ici, non ? Tu viens d'où ? = ¡Encantada! No eres de aquí, ¿no? ¿De dónde eres?
+ Je viens d'Espagne. Et toi ? = Soy de España. ¿Y tú? > job
+ Je suis espagnol, de Valence. Et toi ? = Soy español, de Valencia. ¿Y tú? > job
~ Je suis d'Espagne. Et vous ? = Soy de España. ¿Y usted? > job ! Emma te tutea y estáis en una fiesta: «Et toi ?». Y suena más natural «Je viens d'Espagne».
- Je vais en Espagne. = Voy a España. ! Eso es que vas a viajar allí. El origen: «Je viens d'Espagne».
job: Je suis de Lille. Et qu'est-ce que tu fais dans la vie ? = Soy de Lille. ¿Y a qué te dedicas?
+ Je suis étudiant. = Soy estudiante. > study
+ Je travaille dans un restaurant. = Trabajo en un restaurante. > work
~ Je suis un étudiant. = Soy un estudiante. > study ! Con las profesiones no va artículo: «Je suis étudiant».
- Je fais un café. = Hago un café. ! «Qu'est-ce que tu fais dans la vie ?» pregunta por tu trabajo, no por lo que haces ahora.
study: Ah, sympa ! Et tu aimes Lyon ? = ¡Ah, qué guay! ¿Y te gusta Lyon?
+ Oui, j'adore ! C'est une très belle ville. = ¡Sí, me encanta! Es una ciudad preciosa. > drink
+ Oui, mais il fait froid en hiver. = Sí, pero hace frío en invierno. > drink
~ Oui, me plaît beaucoup. = Sí, me gusta mucho. > drink ! Falta el sujeto: «ça me plaît beaucoup». Lo más sencillo es «Oui, j'aime beaucoup».
work: C'est un travail difficile, non ? = Es un trabajo difícil, ¿no?
+ Un peu, mais mes collègues sont sympas. = Un poco, pero mis compañeros son majos. > drink
+ Non, ça va. J'aime bien cuisiner. = No, está bien. Me gusta cocinar. > drink
- Oui, je suis difficile. = Sí, soy difícil. ! Has dicho que el difícil eres tú. El trabajo: «Oui, c'est difficile».
drink: Je comprends ! Tu veux boire quelque chose ? = ¡Te entiendo! ¿Quieres beber algo?
+ Oui, avec plaisir ! = ¡Sí, con mucho gusto! > endyes
+ Non merci, je dois partir. On se retrouve demain ? = No, gracias, tengo que irme. ¿Quedamos mañana? > endno
~ Oui, je veux. = Sí, quiero. > endyes ! Suena a boda. Para aceptar: «Oui, avec plaisir !» o «Oui, je veux bien».
endyes: Super ! Viens, les verres sont dans la cuisine. = ¡Genial! Ven, los vasos están en la cocina.
endno: D'accord, bonne idée ! Rentre bien, à demain ! = ¡Vale, buena idea! ¡Que llegues bien, hasta mañana!

# chemin | 🗺️ | A1 | Preguntar el camino | Pregunta a una señora cómo llegar a la estación. | Señora
a: Bonjour. Vous cherchez quelque chose ? = Buenos días. ¿Busca algo?
+ Bonjour madame. Oui, je cherche la gare. = Buenos días, señora. Sí, busco la estación. > far
+ Oui, bonjour. Pour aller à la gare, s'il vous plaît ? = Sí, buenos días. ¿Para ir a la estación, por favor? > far
~ Où est la gare ? = ¿Dónde está la estación? > far ! Es correcto, pero sin saludo suena seco. Empieza por «Bonjour» o «Excusez-moi».
- Salut, tu sais où est la gare ? = Hola, ¿sabes dónde está la estación? ! A una señora desconocida no se la tutea: «Vous savez où est la gare ?».
far: La gare ? C'est à deux kilomètres. Vous êtes à pied ? = ¿La estación? Está a dos kilómetros. ¿Va usted a pie?
+ Oui, je suis à pied. = Sí, voy a pie. > choice
+ Oui. C'est loin ? = Sí. ¿Está lejos? > choice
~ Oui, je suis en pied. = Sí, voy en pie. > choice ! Se dice «à pied». «En» es para los vehículos: «en bus», «en voiture».
- Oui, j'ai mal au pied. = Sí, me duele el pie. ! Eso es que te duele el pie. Para ir andando: «à pied».
choice: À pied, c'est vingt minutes. Mais il y a aussi le bus. = A pie son veinte minutos. Pero también está el autobús.
+ Je préfère marcher. C'est par où ? = Prefiero andar. ¿Por dónde es? > walk
+ Où est l'arrêt de bus, s'il vous plaît ? = ¿Dónde está la parada del autobús, por favor? > bus
~ Je préfère à pied. = Prefiero a pie. > walk ! Mejor con un verbo: «Je préfère y aller à pied» o «Je préfère marcher».
walk: Alors, allez tout droit et tournez à gauche après le pont. = Entonces vaya todo recto y gire a la izquierda después del puente.
+ Tout droit et à gauche après le pont. Merci ! = Todo recto y a la izquierda después del puente. ¡Gracias! > endwalk
+ Pardon, vous pouvez répéter, s'il vous plaît ? = Perdón, ¿puede repetir, por favor? > again
- À droite après le pont, merci. = A la derecha después del puente, gracias. ! Ha dicho «à gauche»: a la izquierda.
again: Bien sûr. Tout droit… jusqu'au pont… et à gauche. = Claro. Todo recto… hasta el puente… y a la izquierda.
+ D'accord, j'ai compris. Merci beaucoup ! = Vale, lo he entendido. ¡Muchas gracias! > endwalk
+ Merci, c'est très gentil. = Gracias, es muy amable. > endwalk
bus: En face de la pharmacie. Prenez le bus numéro 12. = Enfrente de la farmacia. Coja el autobús número 12.
+ Le 12, en face de la pharmacie. Merci, madame ! = El 12, enfrente de la farmacia. ¡Gracias, señora! > endbus
+ Le ticket coûte combien ? = ¿Cuánto cuesta el billete? > price
- Je prends la pharmacie, merci. = Cojo la farmacia, gracias. ! Lo que tienes que coger es el autobús: «Je prends le bus».
price: Un euro quatre-vingt-dix, je crois. = Un euro con noventa, creo.
+ Très bien, merci beaucoup. Bonne journée ! = Muy bien, muchas gracias. ¡Buen día! > endbus
+ D'accord. Merci, au revoir ! = Vale. ¡Gracias, adiós! > endbus
endwalk: Je vous en prie. Bonne promenade ! = De nada. ¡Buen paseo!
endbus: De rien, bon voyage ! = De nada, ¡buen viaje!

# boulangerie | 🥖 | A1 | En la panadería | Compra pan y algo dulce antes de que cierren. | Panadera
a: Bonjour ! Je vous écoute. = ¡Buenos días! Dígame.
+ Bonjour ! Une baguette, s'il vous plaît. = ¡Buenos días! Una baguette, por favor. > trad
+ Bonjour, je voudrais du pain, s'il vous plaît. = Buenos días, querría pan, por favor. > which
~ Je voudrais pain. = Querría pan. > which ! Falta el partitivo: «du pain». En francés el nombre casi nunca va solo.
- Je vous écoute aussi. = Yo también la escucho. ! «Je vous écoute» es su manera de decir «dígame, ¿qué desea?».
which: Une baguette ou un pain complet ? = ¿Una baguette o un pan integral?
+ Une baguette, s'il vous plaît. = Una baguette, por favor. > trad
+ Un petit pain complet, s'il vous plaît. = Un pan integral pequeño, por favor. > sweet
- Je suis complet, merci. = Estoy completo, gracias. ! «Complet» se refiere al pan: integral. Tienes que elegir uno.
trad: Bien cuite ou pas trop cuite ? = ¿Muy hecha o no demasiado?
+ Bien cuite, s'il vous plaît. = Muy hecha, por favor. > sweet
+ Pas trop cuite, merci. = No demasiado hecha, gracias. > sweet
- Oui, la cuisine. = Sí, la cocina. ! «Cuite» viene de «cuire» (cocer): te pregunta si la quieres más o menos tostada.
sweet: Et avec ceci ? Il me reste des tartes aux pommes. = ¿Algo más? Me quedan tartaletas de manzana.
+ Oh oui ! Deux tartes, s'il vous plaît. = ¡Uy, sí! Dos tartaletas, por favor. > pay2
+ Non merci, ce sera tout. = No, gracias, eso es todo. > pay1
~ Je prends deux. = Cojo dos. > pay2 ! Falta «en»: «J'en prends deux» (me llevo dos). O repite el nombre: «Deux tartes, s'il vous plaît».
pay2: Très bon choix ! Ça fait huit euros soixante-dix. = ¡Muy buena elección! Son ocho euros con setenta.
+ Voilà dix euros. = Aquí tiene diez euros. > end2
+ Je peux payer par carte ? = ¿Puedo pagar con tarjeta? > end2
- Voilà huit euros soixante. = Aquí tiene ocho euros con sesenta. ! Ha dicho «soixante-dix»: setenta. Después de «soixante», espera a ver qué viene.
pay1: D'accord. Ça fait un euro trente. = De acuerdo. Es un euro con treinta.
+ Voilà. Merci, au revoir ! = Aquí tiene. ¡Gracias, adiós! > end1
+ Voilà deux euros. = Aquí tiene dos euros. > end1
- Voilà trois euros trente. = Aquí tiene tres euros con treinta. ! Ha dicho «un euro trente»: 1,30 €. Le das de más.
end2: Merci ! Mangez-les aujourd'hui, elles sont toutes fraîches ! = ¡Gracias! ¡Cómaselas hoy, están recién hechas!
end1: Merci, bonne soirée ! = ¡Gracias, buenas tardes!
`;
// Tipografía francesa sin tocar el « ! » que separa cada consejo (está siempre en la parte española).
export default SRC.split('\n').map(line => {
  const i = line.indexOf(' = ');
  if (i < 0) return line;
  const [es, ...tip] = line.slice(i + 3).split(' ! ');
  return `${typo(line.slice(0, i))} = ${es}${tip.length ? ` ! ${typo(tip.join(' ! '))}` : ''}`;
}).join('\n');
