// Francés A1 — Unidades 1 a 5. Francés de Francia. Formato explicado en helpers.js.
import { parseUnits } from './helpers.js';

export const FR_A1_A = parseUnits(`
# u1 | 👋 | Saludos y presentaciones | Bonjour ! Enchanté ! | Saludar, despedirte, presentarte y elegir entre tu y vous.
v bonjour | buenos días / buenas tardes | exp | bɔ̃ʒuʁ | Vale todo el día, hasta que anochece.
v salut | hola / adiós (informal) | exp | saly | Solo con gente a la que tuteas. Sirve para saludar y para despedirse.
v bonsoir | buenas noches (al llegar) | exp | bɔ̃swaʁ
v bonne nuit | buenas noches (al irse a dormir) | exp | bɔn nɥi
v au revoir | adiós | exp | o ʁəvwaʁ
v à bientôt | hasta pronto | exp | a bjɛ̃to
v à demain | hasta mañana | exp | a dəmɛ̃
v bonne journée | que tengas un buen día | exp | bɔn ʒuʁne | Se dice al despedirse, por ejemplo al salir de una tienda.
v s'il vous plaît | por favor (de usted) | exp | sil vu plɛ
v s'il te plaît | por favor (de tú) | exp | sil tə plɛ
v merci | gracias | exp | mɛʁsi
v de rien | de nada | exp | də ʁjɛ̃
v pardon | perdón | exp | paʁdɔ̃
v excusez-moi | disculpe | exp | ɛkskyze mwa
v oui | sí | exp | wi
v non | no | exp | nɔ̃
v enchanté | encantado | exp | ɑ̃ʃɑ̃te | Una mujer escribe enchantée; suena igual.
v ça va | estoy bien / ¿qué tal? | exp | sa va | Pregunta y respuesta a la vez: Ça va ? — Ça va.
v très bien | muy bien | exp | tʁɛ bjɛ̃
v monsieur | señor | n | məsjø | Se escribe con «on» y «r», pero suena «mesié».
v madame | señora | n | madam
v le nom | el apellido | n | lə nɔ̃ | En los formularios, nom es el apellido y prénom, el nombre de pila.
v le prénom | el nombre de pila | n | lə pʁenɔ̃
v s'appeler | llamarse | v | sapəle
v l'ami | el amigo | nm | lami | En femenino, l'amie: suena igual.
v l'étudiant | el estudiante | nm | letydjɑ̃ | En femenino, l'étudiante: ahí sí suena la t.
v le professeur | el profesor | n | lə pʁɔfɛsœʁ | Se acorta en prof: le prof, la prof.
g appeler | Je m'appelle… — presentarse | je m'appelle · tu t'appelles · vous vous appelez
e <p>Para decir tu nombre: <b>Je m'appelle Ana</b> (me llamo Ana). Para preguntarlo: <b>Tu t'appelles comment ?</b> (de tú) o <b>Vous vous appelez comment ?</b> (de usted).</p><p>En francés el sujeto <b>nunca</b> se omite: siempre hay que decir <i>je, tu, il…</i></p>
x Je m'appelle Laura. = Me llamo Laura.
x Tu t'appelles comment ? = ¿Cómo te llamas?
x Vous vous appelez comment ? = ¿Cómo se llama usted?
r En una fiesta lo normal es <b>Moi, c'est Laura</b> (yo soy Laura). «Comment vous appelez-vous ?» es más formal y escrito.
g etre-1 | être: je suis, tu es, vous êtes | je suis · tu es · vous êtes
e <p><b>être</b> significa «ser» y «estar» a la vez: <b>je suis</b> (soy/estoy), <b>tu es</b> (eres/estás), <b>vous êtes</b> (es usted / sois).</p><p>Las consonantes finales no suenan: <i>suis</i> es «sui» y <i>es</i> suena «e» abierta.</p>
x Je suis étudiant. = Soy estudiante.
x Tu es mon ami. = Eres mi amigo.
x Vous êtes le professeur ? = ¿Es usted el profesor?
r Al hablar deprisa, <b>je suis</b> suena a menudo «chui» y <b>tu es</b>, «té» (t'es). Lo oirás todo el rato, pero no lo escribas.
g tu-vous | tu o vous | tu = amigos, familia, niños · vous = desconocidos, trabajo, tiendas
e <p><b>tu</b> es para amigos, familia, niños y gente joven entre sí. <b>vous</b> es «usted», y también «vosotros/ustedes». Con el mismo sujeto cambia el verbo y todo lo demás: <i>s'il <b>te</b> plaît / s'il <b>vous</b> plaît</i>.</p><p>El francés usa el usted <b>mucho más</b> que el español de España: en una tienda o con un camarero, siempre <b>vous</b>.</p>
x Comment vas-tu ? = ¿Cómo estás?
x Comment allez-vous ? = ¿Cómo está usted?
x Ça va bien, et toi ? = Estoy bien, ¿y tú?
r Si dudas, empieza por <b>vous</b>. La otra persona dirá <b>On peut se tutoyer ?</b> (¿nos tuteamos?) cuando quiera cambiar.
d Primer día de clase | Carlos llega a una escuela de francés en Lyon y habla con la profesora.
l Claire : Bonjour ! Je suis Claire, le professeur de français. = ¡Buenos días! Soy Claire, la profesora de francés.
l Carlos : Bonjour, madame. Enchanté ! = Buenos días, señora. ¡Encantado!
l Claire : Enchantée. Vous vous appelez comment ? = Encantada. ¿Cómo se llama?
l Carlos : Je m'appelle Carlos. Carlos García. = Me llamo Carlos. Carlos García.
l Claire : García, c'est votre nom ? = ¿García es su apellido?
l Carlos : Oui, et Carlos, c'est mon prénom. = Sí, y Carlos es mi nombre.
l Claire : Très bien, merci. Bienvenue à Lyon ! = Muy bien, gracias. ¡Bienvenido a Lyon!
R En Francia se dice <b>bonjour</b> al entrar en cualquier sitio: tienda, ascensor, consulta. Empezar a hablar sin saludar parece de mala educación, más que en España.
s Je|m'appelle|Carlos. = Me llamo Carlos.
s Tu|t'appelles|comment ? = ¿Cómo te llamas?
s Vous|vous|appelez|comment ? = ¿Cómo se llama usted?
s Je|*suis|étudiant. = Soy estudiante.
s Vous|*êtes|le|professeur ? = ¿Es usted el profesor?
s Tu|*es|très|gentil. = Eres muy amable.
s Ça va|bien,|merci. = Estoy bien, gracias.
s Un café,|s'il|*vous|plaît. = Un café, por favor. (de usted)
s Au revoir|et|bonne journée ! = ¡Adiós y que tenga un buen día!

# u2 | 🌍 | Países y nacionalidades | Vous venez d'où ? | Decir de dónde eres, dónde vives y qué idiomas hablas.
v le pays | el país | n | lə pei
v l'Espagne | España | nf | lɛspaɲ
v espagnol | español | adj | ɛspaɲɔl | Fem. espagnole. La nacionalidad va en minúscula; la persona, en mayúscula: un Espagnol.
v la France | Francia | n | la fʁɑ̃s
v français | francés | adj | fʁɑ̃sɛ | Fem. française: ahí suena la s.
v l'Angleterre | Inglaterra | nf | lɑ̃ɡlətɛʁ
v anglais | inglés | adj | ɑ̃ɡlɛ | Fem. anglaise.
v l'Allemagne | Alemania | nf | lalmaɲ
v allemand | alemán | adj | almɑ̃ | Fem. allemande.
v l'Italie | Italia | nf | litali
v italien | italiano | adj | italjɛ̃ | Fem. italienne.
v le Mexique | México | n | lə mɛksik
v mexicain | mexicano | adj | mɛksikɛ̃ | Fem. mexicaine.
v les États-Unis | Estados Unidos | nm | le‿zetazyni | Se hace el enlace: «lezetazuní».
v américain | estadounidense | adj | ameʁikɛ̃ | Fem. américaine.
v la ville | la ciudad | n | la vil
v la langue | la lengua / el idioma | n | la lɑ̃ɡ
v habiter | vivir (en un sitio) | v | abite | La h no suena: j'habite.
v parler | hablar | v | paʁle
v venir | venir | v | vəniʁ
v où | dónde | adv | u | Con acento, «dónde»; sin acento, ou es «o».
v un peu | un poco | adv | œ̃ pø
v zéro | cero | num | zeʁo
v trois | tres | num | tʁwa
v sept | siete | num | sɛt | La p es muda.
v onze | once | num | ɔ̃z
v quinze | quince | num | kɛ̃z
v vingt | veinte | num | vɛ̃ | La g y la t son mudas.
g etre-all | être completo | je suis · tu es · il/elle est · nous sommes · vous êtes · ils/elles sont
e <p>Todas las formas en presente:</p><ul><li>je <b>suis</b> · tu <b>es</b> · il / elle <b>est</b></li><li>nous <b>sommes</b> · vous <b>êtes</b> · ils / elles <b>sont</b></li></ul><p><b>il / elle</b> = él / ella; <b>ils / elles</b> = ellos / ellas (la -s final no suena).</p>
x Elle est italienne. = Es italiana.
x Nous sommes espagnols. = Somos españoles.
x Ils sont à Paris. = Están en París.
r Al hablar, en lugar de <b>nous sommes</b> casi siempre se dice <b>on est</b>: «On est espagnols».
g nationalites | Masculino y femenino de las nacionalidades | français → française · italien → italienne
e <p>El femenino suele añadir una <b>-e</b>, que hace sonar la consonante final: <i>français</i> (fransé) → <i>française</i> (fransés). Las que acaban en <b>-ien</b> duplican la n: <i>italien → italienne</i>. Las que ya acaban en -e no cambian: <i>belge, suisse</i>.</p>
x espagnol → espagnole = española
x français → française = francesa
x italien → italienne = italiana
x allemand → allemande = alemana
g prep-pays | à Paris, en France, au Mexique | à + ciudad · en + país femenino · au + país masculino · aux + plural
e <p>Con ciudades, <b>à</b>: <i>à Madrid</i>. Con países femeninos (casi todos los que acaban en -e) o que empiezan por vocal, <b>en</b>: <i>en Espagne</i>. Con masculinos, <b>au</b>: <i>au Mexique, au Japon</i>. Con plurales, <b>aux</b>: <i>aux États-Unis</i>.</p><p>Para el origen: <b>de</b> Madrid, <b>d'</b>Espagne, <b>de</b> France, <b>du</b> Mexique, <b>des</b> États-Unis.</p>
x J'habite à Madrid, en Espagne. = Vivo en Madrid, en España.
x Il habite au Mexique. = Vive en México.
x Je viens de France. = Vengo de Francia.
r <b>Le Mexique</b> es masculino aunque acabe en -e: es una de las pocas excepciones, junto con <i>le Cambodge</i>.
d En el albergue | Lucía conoce a Thomas en la cocina de un albergue de Marsella.
l Thomas : Salut ! Moi, c'est Thomas. Tu viens d'où ? = ¡Hola! Yo soy Thomas. ¿De dónde eres?
l Lucía : Salut ! Je suis espagnole. J'habite à Séville. = ¡Hola! Soy española. Vivo en Sevilla.
l Thomas : Séville, c'est une belle ville ! = ¡Sevilla es una ciudad preciosa!
l Lucía : Oui ! Et toi, tu es français ? = ¡Sí! ¿Y tú eres francés?
l Thomas : Non, je suis belge. Je viens de Bruxelles. = No, soy belga. Soy de Bruselas.
l Lucía : Ah, d'accord. Tu parles espagnol ? = Ah, vale. ¿Hablas español?
l Thomas : Un peu. Mais tu parles très bien français ! = Un poco. ¡Pero tú hablas muy bien francés!
R En la calle se dice <b>Tu viens d'où ?</b> y <b>Tu habites où ?</b>, con la palabra interrogativa al final. Dicho al revés (<i>D'où viens-tu ?</i>) suena escrito.
s Elle|*est|italienne. = Es italiana.
s Nous|*sommes|espagnols. = Somos españoles.
s Ils|*sont|à|Paris. = Están en París.
s Tu|es|française|ou|belge ? = ¿Eres francesa o belga?
s Mon|professeur|est|allemand. = Mi profesor es alemán.
s Elle|parle|anglais|et|un peu|italien. = Habla inglés y un poco de italiano.
s J'|habite|*en|Espagne. = Vivo en España.
s Il|habite|*au|Mexique. = Vive en México.
s Vous|habitez|*à|Lyon ? = ¿Vive usted en Lyon?

# u3 | 👨‍👩‍👧 | La familia | Voici ma famille. | Presentar a tu familia, decir la edad y lo que tienes.
v la famille | la familia | n | la famij
v les parents | los padres | nm | le paʁɑ̃ | También «parientes»; por el contexto se entiende.
v le père | el padre | n | lə pɛʁ
v la mère | la madre | n | la mɛʁ
v le frère | el hermano | n | lə fʁɛʁ
v la sœur | la hermana | n | la sœʁ
v le fils | el hijo | n | lə fis | Se pronuncia «fis»: la l es muda y la s suena.
v la fille | la hija / la chica | n | la fij
v l'enfant | el niño / el hijo | nm | lɑ̃fɑ̃ | Puede ser masculino o femenino: un enfant, une enfant.
v le garçon | el chico | n | lə ɡaʁsɔ̃
v le mari | el marido | n | lə maʁi
v la femme | la mujer / la esposa | n | la fam | Se escribe con e, pero suena «fam».
v l'homme | el hombre | nm | lɔm
v le grand-père | el abuelo | n | lə ɡʁɑ̃pɛʁ
v la grand-mère | la abuela | n | la ɡʁɑ̃mɛʁ
v l'oncle | el tío | nm | lɔ̃kl
v la tante | la tía | n | la tɑ̃t
v le cousin | el primo | n | lə kuzɛ̃ | Fem. la cousine.
v le copain | el amigo (colega) / el novio | n | lə kɔpɛ̃ | Fem. la copine. «Mon copain» suele ser «mi novio»; «un copain», un amigo.
v le bébé | el bebé | n | lə bebe
v le chat | el gato | n | lə ʃa
v le chien | el perro | n | lə ʃjɛ̃
v l'âge | la edad | nm | lɑʒ
v l'an | el año (al contar) | nm | lɑ̃
v marié | casado | adj | maʁje | Fem. mariée.
v célibataire | soltero | adj | selibatɛʁ
v avoir | tener | v | avwaʁ
g possessifs | Mi, tu, su: mon, ma, mes | mon/ma/mes · ton/ta/tes · son/sa/ses · notre/nos · votre/vos · leur/leurs
e <p>Cambian según el <b>género de lo poseído</b>, no del dueño: <b>mon</b> père, <b>ma</b> mère, <b>mes</b> parents. Lo mismo con <i>ton, ta, tes</i> (tu) y <i>son, sa, ses</i> (su).</p><p>En plural: <b>notre / nos</b> (nuestro/s), <b>votre / vos</b> (su, vuestro/s), <b>leur / leurs</b> (su, de ellos).</p><p>Delante de vocal se usa <b>mon, ton, son</b> aunque la palabra sea femenina: <i>mon amie</i>.</p>
x Voici ma sœur et mes parents. = Esta es mi hermana y estos son mis padres.
x Son mari est français. = Su marido es francés.
x Leur fille a trois ans. = Su hija tiene tres años. (de ellos)
g avoir | avoir: tener | j'ai · tu as · il/elle a · nous avons · vous avez · ils/elles ont
e <p>Es el verbo más útil con <i>être</i>: <b>j'ai, tu as, il a, nous avons, vous avez, ils ont</b>.</p><p>Cuidado con el oído: <i>ils <b>ont</b></i> (tienen) suena «ilz-on», con z; <i>ils <b>sont</b></i> (son) suena «il-son», con s.</p>
x J'ai deux frères. = Tengo dos hermanos.
x Vous avez des enfants ? = ¿Tiene usted hijos?
x Ils ont un chien. = Tienen un perro.
r «Tu as» se come la u al hablar: <b>T'as des frères ?</b>
g age | Decir la edad | avoir + número + ans
e <p>Como en español, la edad se <b>tiene</b>: <b>J'ai vingt ans</b>. Pero la palabra <b>ans</b> (años) es obligatoria: «J'ai vingt» no se entiende.</p><p>Para preguntar: <b>Tu as quel âge ?</b> / <b>Vous avez quel âge ?</b></p>
x Tu as quel âge ? = ¿Cuántos años tienes?
x J'ai trente ans. = Tengo treinta años.
x Mon grand-père a quatre-vingts ans. = Mi abuelo tiene ochenta años.
d Las fotos del móvil | Nadia le enseña a Marc fotos de su familia.
l Marc : C'est qui, sur la photo ? = ¿Quién es el de la foto?
l Nadia : C'est mon frère, Karim. Et voici sa femme. = Es mi hermano, Karim. Y esta es su mujer.
l Marc : Ils ont des enfants ? = ¿Tienen hijos?
l Nadia : Oui, une fille et un bébé. = Sí, una niña y un bebé.
l Marc : La petite fille a quel âge ? = ¿Cuántos años tiene la niña?
l Nadia : Elle a six ans. Et toi, tu as des frères et sœurs ? = Tiene seis años. ¿Y tú, tienes hermanos?
l Marc : Non, je suis fils unique. Mais j'ai un chat ! = No, soy hijo único. ¡Pero tengo un gato!
R <b>C'est qui ?</b> es lo normal al hablar; <b>Qui est-ce ?</b> es la versión cuidada.
s Voici|*mon|père|et|ma|mère. = Este es mi padre y esta es mi madre.
s *Ma|sœur|est|mariée. = Mi hermana está casada.
s Où|sont|*tes|parents ? = ¿Dónde están tus padres?
s J'|*ai|deux|frères. = Tengo dos hermanos.
s Vous|*avez|des|enfants ? = ¿Tiene usted hijos?
s Ils|*ont|un|chien. = Tienen un perro.
s Tu|as|*quel|âge ? = ¿Cuántos años tienes?
s Mon|fils|*a|dix|ans. = Mi hijo tiene diez años.
s Ma|grand-mère|a|soixante-dix|ans. = Mi abuela tiene setenta años.

# u4 | 🎒 | Cosas de cada día | Qu'est-ce que c'est ? | Nombrar objetos, usar los artículos y preguntar qué es algo.
v le sac | el bolso / la bolsa | n | lə sak
v le téléphone | el teléfono | n | lə telefɔn | El móvil es le portable.
v la clé | la llave | n | la kle | También se escribe clef.
v le livre | el libro | n | lə livʁ
v le cahier | el cuaderno | n | lə kaje
v le stylo | el bolígrafo | n | lə stilo
v l'ordinateur | el ordenador | nm | lɔʁdinatœʁ
v la table | la mesa | n | la tabl
v la chaise | la silla | n | la ʃɛz
v la porte | la puerta | n | la pɔʁt
v la fenêtre | la ventana | n | la fənɛtʁ
v la montre | el reloj (de pulsera) | n | la mɔ̃tʁ
v les lunettes | las gafas | nf | le lynɛt
v le parapluie | el paraguas | n | lə paʁaplɥi
v l'argent | el dinero | nm | laʁʒɑ̃ | También significa «plata».
v la carte | la tarjeta / el mapa / la carta | n | la kaʁt
v la voiture | el coche | n | la vwatyʁ
v le vélo | la bici | n | lə velo
v la photo | la foto | n | la fɔto
v la chose | la cosa | n | la ʃoz
v nouveau | nuevo | adj | nuvo | Fem. nouvelle.
v vieux | viejo | adj | vjø | Fem. vieille.
v petit | pequeño | adj | pəti | Fem. petite.
v grand | grande / alto | adj | ɡʁɑ̃ | Fem. grande.
v utile | útil | adj | ytil
v quoi | qué (al final de la frase) | pron | kwa
v dans | en / dentro de | prep | dɑ̃
g un-une-des | un, une, des | un sac · une clé · des lunettes
e <p><b>un</b> (masculino), <b>une</b> (femenino) y <b>des</b> (plural de los dos). A diferencia del español, el plural <b>no se puede omitir</b>: «Tengo libros» = <b>J'ai des livres</b>.</p><p>Aprende cada nombre con su artículo: el género no siempre coincide con el español (<i>une voiture, un vélo</i>).</p>
x C'est un stylo. = Es un bolígrafo.
x J'ai une question. = Tengo una pregunta.
x Il y a des clés dans mon sac. = Hay llaves en mi bolso.
g le-la-les | le, la, l', les | le livre · la table · l'ordinateur · les photos
e <p><b>le</b> (masculino), <b>la</b> (femenino), <b>les</b> (plural). Delante de vocal o h muda, <b>le</b> y <b>la</b> se convierten en <b>l'</b>: <i>l'ami, l'école, l'homme</i>.</p><p>El plural se forma con <b>-s</b>, que <b>no suena</b>: lo que marca el plural al oído es el artículo (<i>le livre / les livres</i>).</p>
x le livre → les livres = los libros
x la clé → les clés = las llaves
x l'ordinateur → les ordinateurs = los ordenadores
r En <i>les ordinateurs</i> sí se oye la s de «les», unida a la vocal: «lez-ordinatër». Es la <b>liaison</b>; la practicas en Pronunciación.
g cest | C'est / Ce sont | Qu'est-ce que c'est ? — C'est… / Ce sont…
e <p><b>Qu'est-ce que c'est ?</b> (se dice «keskesé») = ¿Qué es esto? Se responde <b>C'est…</b> en singular y <b>Ce sont…</b> en plural.</p><p>En negativo: <b>Ce n'est pas</b> mon sac.</p>
x Qu'est-ce que c'est ? = ¿Qué es esto?
x C'est la clé de la voiture. = Es la llave del coche.
x Ce sont mes lunettes. = Son mis gafas.
r Al hablar: <b>C'est quoi, ça ?</b> Y en plural mucha gente dice <b>C'est mes lunettes</b> en vez de «Ce sont».
d Objetos perdidos | Julie ha perdido el bolso y pregunta en la oficina de la estación.
l Julie : Bonjour. Vous avez un sac noir, s'il vous plaît ? = Buenos días. ¿Tienen un bolso negro, por favor?
l Agent : Bonjour, madame. C'est un grand sac ? = Buenos días, señora. ¿Es un bolso grande?
l Julie : Non, un petit sac, avec des clés et un livre. = No, un bolso pequeño, con llaves y un libro.
l Agent : Et ça, qu'est-ce que c'est ? = ¿Y esto qué es?
l Julie : Oui, c'est mon sac ! = ¡Sí, es mi bolso!
l Agent : Ce sont vos lunettes aussi ? = ¿Son suyas también estas gafas?
l Julie : Oui ! Merci beaucoup, monsieur. = ¡Sí! Muchas gracias, señor.
R <b>Ça</b> es «esto/eso» y sirve para señalar cualquier cosa: si no sabes el nombre de algo, señala y di <b>ça, s'il vous plaît</b>.
s C'est|*un|nouveau|téléphone. = Es un teléfono nuevo.
s J'ai|*une|petite|voiture. = Tengo un coche pequeño.
s J'ai|*des|photos|de|Paris. = Tengo fotos de París.
s *La|porte|est|ouverte. = La puerta está abierta.
s Où|sont|*les|clés ? = ¿Dónde están las llaves?
s *L'|ordinateur|est|sur|la|table. = El ordenador está encima de la mesa.
s Qu'est-ce que|c'est ? = ¿Qué es esto?
s C'est|le|sac|*de|ma|sœur. = Es el bolso de mi hermana.
s Ce|*sont|mes|lunettes. = Son mis gafas.

# u5 | 🕒 | Números, horas y días | Il est quelle heure ? | Decir la hora, los días y contar hasta cien.
v l'heure | la hora | nf | lœʁ
v la minute | el minuto | n | la minyt
v midi | mediodía / las doce | n | midi
v minuit | medianoche | n | minɥi
v le jour | el día | n | lə ʒuʁ
v la semaine | la semana | n | la səmɛn
v le week-end | el fin de semana | n | lə wikɛnd
v lundi | lunes | n | lœ̃di | Los días van en minúscula y sin artículo para un día concreto: lundi = el lunes que viene.
v mardi | martes | n | maʁdi
v mercredi | miércoles | n | mɛʁkʁədi
v jeudi | jueves | n | ʒødi
v vendredi | viernes | n | vɑ̃dʁədi
v samedi | sábado | n | samdi
v dimanche | domingo | n | dimɑ̃ʃ
v le matin | la mañana | n | lə matɛ̃
v l'après-midi | la tarde | nm | lapʁɛmidi | También se usa en femenino.
v le soir | la tarde-noche | n | lə swaʁ
v la nuit | la noche | n | la nɥi
v aujourd'hui | hoy | adv | oʒuʁdɥi
v demain | mañana (el día siguiente) | adv | dəmɛ̃
v maintenant | ahora | adv | mɛ̃tnɑ̃
v trente | treinta | num | tʁɑ̃t
v soixante | sesenta | num | swasɑ̃t | La x suena s.
v soixante-dix | setenta | num | swasɑ̃tdis | Literalmente «sesenta-diez».
v quatre-vingts | ochenta | num | katʁəvɛ̃ | Literalmente «cuatro veintes».
v quatre-vingt-dix | noventa | num | katʁəvɛ̃dis
v cent | cien | num | sɑ̃
g heure | Decir la hora | Il est huit heures (dix / et quart / et demie / moins le quart)
e <p><b>Il est</b> + número + <b>heure(s)</b>: <i>il est une heure, il est huit heures</i>. La palabra <i>heures</i> es obligatoria.</p><ul><li>8:15 — huit heures <b>et quart</b></li><li>8:30 — huit heures <b>et demie</b></li><li>8:45 — neuf heures <b>moins le quart</b></li><li>8:50 — neuf heures <b>moins dix</b></li></ul>
x Il est quelle heure ? = ¿Qué hora es?
x Il est huit heures et demie. = Son las ocho y media.
x Il est midi moins dix. = Son las doce menos diez.
r En horarios, trenes y citas se usa el formato de 24 horas: <b>dix-huit heures trente</b> (18:30). Se escribe con h: <b>18 h 30</b>.
g quand | à, le, de… à… | à 8 heures · le lundi · lundi · de 9 h à 17 h
e <p><b>à</b> para la hora: <i>à neuf heures</i>. Con los días no hay preposición: <b>lundi</b> = este lunes; <b>le lundi</b> = todos los lunes. Con las partes del día, <b>le</b>: <i>le matin</i> = por la mañana.</p><p>De… a…: <b>de</b> neuf heures <b>à</b> midi, <b>du</b> lundi <b>au</b> vendredi.</p>
x Le cours est à dix heures. = La clase es a las diez.
x Le magasin est fermé le dimanche. = La tienda cierra los domingos.
x Je travaille du lundi au vendredi. = Trabajo de lunes a viernes.
g nombres | Los números del 20 al 100 | vingt et un · trente-deux · soixante-douze · quatre-vingt-quinze
e <p>Hasta el 69 es regular: <i>vingt-deux, trente-trois…</i>, con <b>et un</b> en 21, 31, 41, 51 y 61.</p><p>Luego se suma: <b>70</b> = 60+10 (<i>soixante-dix</i>), <b>71</b> = 60+11 (<i>soixante et onze</i>), <b>75</b> = <i>soixante-quinze</i>. <b>80</b> = 4×20 (<i>quatre-vingts</i>), <b>81</b> = <i>quatre-vingt-un</i>. <b>90</b> = 80+10 (<i>quatre-vingt-dix</i>), <b>99</b> = <i>quatre-vingt-dix-neuf</i>.</p>
x soixante-quinze = 75
x quatre-vingt-quatre = 84
x quatre-vingt-dix-neuf = 99
r En Bélgica y Suiza se dice <b>septante</b> (70) y <b>nonante</b> (90), mucho más fáciles. En Francia te entenderán, pero no lo dice nadie.
d ¿A qué hora quedamos? | Hugo y Inès intentan ir al cine.
l Hugo : Le film est à quelle heure ? = ¿A qué hora es la película?
l Inès : À vingt heures quinze. = A las ocho y cuarto.
l Hugo : Et il est quelle heure, maintenant ? = ¿Y qué hora es ahora?
l Inès : Sept heures moins le quart. = Las siete menos cuarto.
l Hugo : Parfait. On a le temps ! = Perfecto. ¡Tenemos tiempo!
l Inès : Oui, mais le cinéma est fermé le lundi… = Sí, pero el cine cierra los lunes…
l Hugo : Et aujourd'hui, c'est lundi. Mince ! = Y hoy es lunes. ¡Vaya!
R <b>Mince !</b> es «¡vaya!, ¡jolín!», la versión educada de otra palabra que oirás mucho.
s Il|*est|huit|heures. = Son las ocho.
s Il|est|dix|heures|et|demie. = Son las diez y media.
s Il|est|midi|moins|*le|quart. = Son las doce menos cuarto.
s Le|cours|est|*à|neuf|heures. = La clase es a las nueve.
s Je|travaille|*du|lundi|au|vendredi. = Trabajo de lunes a viernes.
s Aujourd'hui,|c'est|mercredi. = Hoy es miércoles.
s Mon|père|a|soixante-quinze|ans. = Mi padre tiene setenta y cinco años.
s Ça fait|quatre-vingts|euros. = Son ochenta euros.
s Il y a|quatre-vingt-dix|personnes. = Hay noventa personas.
`);
