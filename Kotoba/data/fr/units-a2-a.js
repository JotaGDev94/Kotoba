// Francés A2 — Unidades 21 a 25. Formato explicado en helpers.js.
import { parseUnits } from './helpers.js';

export const FR_A2_A = parseUnits(`
# u21 | 🧑‍🦱 | Cómo es la gente | Elle est comment ? | Describir el físico y el carácter de una persona.
v le caractère | el carácter | n | lə kaʁaktɛʁ
v la personne | la persona | n | la pɛʁsɔn | Siempre femenino, aunque hables de un hombre.
v gentil | amable / bueno | adj | ʒɑ̃ti | Fem. gentille. La l del masculino no suena.
v méchant | malo (de carácter) | adj | meʃɑ̃ | Fem. méchante.
v timide | tímido | adj | timid
v bavard | hablador | adj | bavaʁ | Fem. bavarde.
v sérieux | serio | adj | seʁjø | Fem. sérieuse. También «responsable, formal».
v paresseux | vago / perezoso | adj | paʁesø | Fem. paresseuse.
v travailleur | trabajador | adj | tʁavajœʁ | Fem. travailleuse.
v intelligent | inteligente | adj | ɛ̃teliʒɑ̃ | Fem. intelligente.
v bête | tonto | adj | bɛt | Como nombre, une bête es un animal o un bicho.
v poli | educado | adj | pɔli | Fem. polie. «Éduqué» no se usa para los modales.
v généreux | generoso | adj | ʒeneʁø | Fem. généreuse.
v égoïste | egoísta | adj | eɡɔist
v patient | paciente | adj | pasjɑ̃ | Fem. patiente. La t suena «s».
v mince | delgado | adj | mɛ̃s
v gros | gordo / grueso | adj | ɡʁo | Fem. grosse. De una persona suena duro: mejor un peu rond.
v les cheveux | el pelo | nm | le ʃəvø | Siempre en plural para el pelo de la cabeza.
v blond | rubio | adj | blɔ̃ | Fem. blonde.
v brun | moreno (de pelo) | adj | bʁœ̃ | Fem. brune.
v roux | pelirrojo | adj | ʁu | Fem. rousse.
v court | corto | adj | kuʁ | Fem. courte.
v long | largo | adj | lɔ̃ | Fem. longue.
v la barbe | la barba | n | la baʁb
v mignon | mono / guapo | adj | miɲɔ̃ | Fem. mignonne.
v connaître | conocer | v | kɔnɛtʁ | Je connais, vous connaissez.
v ressembler à | parecerse a | v | ʁəsɑ̃ble a | Sin reflexivo: je ressemble à ma mère.
g cest-ilest | C'est o il est | c'est un ami · il est gentil · c'est mon voisin
e <p><b>C'est</b> + nombre con artículo o posesivo: <i><b>C'est</b> une amie, <b>c'est</b> mon frère</i>. <b>Il / elle est</b> + adjetivo o profesión sin artículo: <i><b>Elle est</b> gentille, <b>il est</b> médecin</i>.</p><p>El error típico es «il est un ami»: di <b>c'est un ami</b>.</p>
x C'est une personne très gentille. = Es una persona muy amable.
x Il est grand et brun. = Es alto y moreno.
x C'est mon cousin. Il est avocat. = Es mi primo. Es abogado.
g decrire | Describir el físico | il a les cheveux courts · elle a les yeux verts · il porte des lunettes
e <p>Pelo y ojos van con <b>avoir</b> y artículo definido: <i>Elle <b>a les</b> cheveux longs</i>. Lo que se lleva puesto, con <b>porter</b>: <i>Il <b>porte</b> une barbe / des lunettes</i>.</p><p>Para preguntar: <b>Il est comment ?</b> (¿cómo es?). <i>Comment est-il ?</i> es lo mismo en formal.</p>
x Elle a les cheveux blonds et courts. = Tiene el pelo rubio y corto.
x Il a les yeux bleus. = Tiene los ojos azules.
x Mon oncle porte une barbe. = Mi tío lleva barba.
r <b>Il est comment ?</b> pregunta por cómo es. <b>Comment il va ?</b>, por cómo está de salud.
g adj-irreg | Adjetivos que cambian | un bel homme · un nouvel ami · un vieil ordinateur
e <p><b>beau, nouveau, vieux</b> tienen otra forma ante un masculino que empieza por vocal o h muda: <b>bel, nouvel, vieil</b>. Femenino: <b>belle, nouvelle, vieille</b>.</p><p>Otros femeninos que despistan: <i>gentil → gentille, long → longue, roux → rousse, travailleur → travailleuse, généreux → généreuse</i>.</p>
x gentil → gentille = amable (ella)
x généreux → généreuse = generosa
x travailleur → travailleuse = trabajadora
x C'est un vieil ami. = Es un viejo amigo.
d La nueva vecina | Léa y Thomas hablan de la chica del tercero.
l Léa : Tu connais la nouvelle voisine ? = ¿Conoces a la nueva vecina?
l Thomas : Non. Elle est comment ? = No. ¿Cómo es?
l Léa : Grande, rousse, avec les cheveux très longs. = Alta, pelirroja, con el pelo muy largo.
l Thomas : Ah oui ! Je l'ai vue dans l'escalier. Elle a l'air timide. = ¡Ah, sí! La vi en la escalera. Parece tímida.
l Léa : Pas du tout ! Elle est très bavarde. Et vraiment gentille. = ¡Para nada! Es muy habladora. Y amable de verdad.
l Thomas : Elle ressemble un peu à ta sœur, non ? = Se parece un poco a tu hermana, ¿no?
l Léa : Oui, mais ma sœur est moins patiente ! = ¡Sí, pero mi hermana es menos paciente!
R <b>Avoir l'air</b> + adjetivo = «parecer, tener pinta de»: <i>Tu as l'air fatigué</i>. Se usa sin parar.
s C'est|*un~une~des~la|ami|très|généreux. = Es un amigo muy generoso.
s *Il est~C'est~Il a~Ça est|timide|et|sérieux. = Es tímido y serio.
s *C'est~Il est~Elle est~Il a|mon|professeur|de|français. = Es mi profesor de francés.
s Elle|*a~est~fait~va|les|cheveux|longs. = Tiene el pelo largo.
s Il|*porte~est~fait~va|une|barbe. = Lleva barba.
s Tu|ressembles|*à~de~la~en|ta|mère. = Te pareces a tu madre.
s Je|*connais~sais~connaît~peux|bien|cette|personne. = Conozco bien a esa persona.
s C'est|un|*vieil~vieux~vieille~vieilles|ordinateur. = Es un ordenador viejo.
s Tu|*as~es~fais~vas|l'air|fatigué. = Pareces cansado.

# u22 | 🚋 | La ciudad o el campo | La ville est plus bruyante. | Comparar lugares, personas y cosas.
v bruyant | ruidoso | adj | bʁɥijɑ̃ | Fem. bruyante.
v tranquille | tranquilo / sin ruido | adj | tʁɑ̃kil | Aquí -ille suena «il», no «iy».
v dangereux | peligroso | adj | dɑ̃ʒʁø | Fem. dangereuse.
v propre | limpio | adj | pʁɔpʁ | Delante del nombre es «propio»: ma propre chambre.
v sale | sucio | adj | sal | Falso amigo: no es «sale» de salir.
v moderne | moderno | adj | mɔdɛʁn
v ancien | antiguo | adj | ɑ̃sjɛ̃ | Fem. ancienne. Delante del nombre: «ex»: mon ancien patron.
v pratique | práctico / cómodo | adj | pʁatik
v le quartier | el barrio | n | lə kaʁtje
v la banlieue | las afueras | n | la bɑ̃ljø | Con cuidado: en París, la banlieue evoca barrios muy distintos.
v le centre-ville | el centro | n | lə sɑ̃tʁəvil
v l'immeuble | el edificio (de pisos) | nm | limœbl
v la circulation | el tráfico | n | la siʁkylasjɔ̃
v l'embouteillage | el atasco | nm | lɑ̃butɛjaʒ
v la pollution | la contaminación | n | la pɔlysjɔ̃
v l'habitant | el habitante | nm | labitɑ̃
v la vie | la vida | n | la vi
v l'air | el aire | nm | lɛʁ
v la ferme | la granja | n | la fɛʁm
v le tramway | el tranvía | n | lə tʁamwɛ | Casi siempre: le tram.
v s'ennuyer | aburrirse | v | sɑ̃nɥije | Je m'ennuie.
v respirer | respirar | v | ʁɛspiʁe
v se garer | aparcar | v | sə ɡaʁe | «Parquer» no se usa para el coche propio.
v plus | más | adv | plys / ply | Ante adjetivo, la s no suena.
v moins | menos | adv | mwɛ̃
v aussi | tan / también | adv | osi
v meilleur | mejor (adjetivo) | adj | mɛjœʁ | Fem. meilleure.
g comparatif | Más, menos, tan… que | plus / moins / aussi + adjetivo + que
e <p><b>plus</b> grand <b>que</b> (más… que), <b>moins</b> cher <b>que</b> (menos… que), <b>aussi</b> calme <b>que</b> (tan… como). Ojo: «tan… como» también lleva <b>que</b>, no «comme».</p><p>Con pronombre, el tónico: <i>Il est plus grand que <b>moi</b></i>.</p>
x La ville est plus bruyante que la campagne. = La ciudad es más ruidosa que el campo.
x Le bus est moins cher que le taxi. = El autobús es menos caro que el taxi.
x Mon quartier est aussi calme que ton village. = Mi barrio es tan tranquilo como tu pueblo.
g meilleur-mieux | meilleur y mieux | un meilleur film · elle chante mieux
e <p>«Mejor» son dos palabras. <b>meilleur(e)</b> acompaña a un nombre o a être (es el comparativo de <i>bon</i>); <b>mieux</b> acompaña a un verbo (el de <i>bien</i>).</p><p>«Peor» suele ser <b>pire</b> o <b>moins bon</b>. «Plus bon» no existe.</p>
x Le café est meilleur ici. = El café es mejor aquí.
x Je dors mieux à la campagne. = Duermo mejor en el campo.
x La circulation est pire le lundi. = El tráfico es peor los lunes.
r <b>C'est mieux comme ça</b> (es mejor así) se dice con <i>mieux</i>: es una frase hecha con <i>c'est</i>.
g plus-de | Comparar cantidades | plus de / moins de / autant de + nombre + que
e <p>Con nombres hace falta <b>de</b>: <b>plus de</b> bruit, <b>moins de</b> voitures, <b>autant d'</b>habitants (tantos). En «más que», aquí la s de <i>plus</i> sí suele sonar.</p>
x Il y a plus de bruit en ville. = Hay más ruido en la ciudad.
x Il y a moins de magasins ici. = Aquí hay menos tiendas.
x J'ai autant de travail que toi. = Tengo tanto trabajo como tú.
d ¿Nos mudamos? | Marion quiere irse al campo; Paul no lo ve claro.
l Marion : J'en ai marre de la ville. Il y a trop de bruit ! = Estoy harta de la ciudad. ¡Hay demasiado ruido!
l Paul : Oui, mais la campagne est moins pratique. = Sí, pero el campo es menos cómodo.
l Marion : Les maisons sont plus grandes et moins chères. = Las casas son más grandes y menos caras.
l Paul : D'accord, mais il y a moins de cinémas. = Vale, pero hay menos cines.
l Marion : Et l'air est meilleur. Tu vas mieux dormir ! = Y el aire es mejor. ¡Vas a dormir mejor!
l Paul : Je dors déjà très bien. Et je vais m'ennuyer… = Ya duermo muy bien. Y me voy a aburrir…
l Marion : Bon, on commence par un week-end ? = Bueno, ¿empezamos por un fin de semana?
R <b>J'en ai marre (de…)</b> = estoy harto (de…). Es coloquial y muy frecuente; más suave: <i>J'en ai assez</i>.
s La|ville|est|*plus~plus de~mieux~très|bruyante|*que~comme~de~qui|la|campagne. = La ciudad es más ruidosa que el campo.
s Le|bus|est|*moins~moins de~plus~peu|cher|que|le|taxi. = El autobús es menos caro que el taxi.
s Ce|quartier|est|*aussi~autant~plus~comme|tranquille|que|le|parc. = Este barrio es tan tranquilo como el parque.
s Il|y a|*plus de~plus~très~mieux|circulation|le|lundi. = Hay más tráfico los lunes.
s Ce|restaurant|est|*meilleur~mieux~plus bon~bien|que|l'autre. = Este restaurante es mejor que el otro.
s Tu|chantes|*mieux~meilleur~plus bien~bon|que|moi. = Cantas mejor que yo.
s Mon|frère|est|plus|grand|que|*moi~je~me~mon. = Mi hermano es más alto que yo.
s J'ai|*autant de~aussi~autant~plus de|travail|que|toi. = Tengo tanto trabajo como tú.
s Je|m'ennuie|*un peu~un~petit~peu de|à|la|campagne. = Me aburro un poco en el campo.

# u23 | 🏔️ | El mundo y la naturaleza | C'est la plus haute montagne. | Hablar de la naturaleza, los animales y los récords.
v le monde | el mundo | n | lə mɔ̃d | Tout le monde = todo el mundo, todos.
v la terre | la tierra | n | la tɛʁ
v le ciel | el cielo | n | lə sjɛl
v la lune | la luna | n | la lyn
v l'étoile | la estrella | nf | letwal
v la rivière | el río | n | la ʁivjɛʁ | Un río grande que llega al mar es un fleuve: la Seine, le Rhône.
v l'océan | el océano | nm | lɔseɑ̃
v la côte | la costa | n | la kot
v le désert | el desierto | n | lə dezɛʁ | Con ss, dessert, es el postre.
v le champ | el campo (de cultivo) | n | lə ʃɑ̃
v l'arbre | el árbol | nm | laʁbʁ
v la feuille | la hoja | n | la fœj | También la de papel.
v l'herbe | la hierba | nf | lɛʁb
v l'animal | el animal | nm | lanimal | Plural: les animaux.
v l'oiseau | el pájaro | nm | lwazo | Plural: les oiseaux, «lezuazó»: ninguna letra suena como se escribe.
v la vache | la vaca | n | la vaʃ
v le mouton | la oveja | n | lə mutɔ̃
v le cochon | el cerdo | n | lə kɔʃɔ̃ | La carne es le porc.
v le loup | el lobo | n | lə lu
v haut | alto (cosas) | adj | o | Fem. haute. Una persona alta es grande.
v profond | profundo | adj | pʁɔfɔ̃ | Fem. profonde.
v sauvage | salvaje | adj | sovaʒ
v célèbre | famoso | adj | selɛbʁ
v rare | raro (poco frecuente) | adj | ʁaʁ | «Raro» de extraño es bizarre.
v camper | acampar | v | kɑ̃pe
v découvrir | descubrir | v | dekuvʁiʁ | Se conjuga como ouvrir.
v tout le monde | todo el mundo | exp | tu lə mɔ̃d | Con el verbo en singular: tout le monde est là.
g superlatif | El más, el menos | le plus grand · la moins chère · les plus beaux
e <p><b>le / la / les plus</b> (o <b>moins</b>) + adjetivo. «De» introduce el grupo: <i>la plus grande ville <b>du</b> pays</i>.</p><p>Si el adjetivo va detrás del nombre, el artículo se repite: <i><b>le</b> film <b>le</b> plus drôle</i>. Eso no pasa en español.</p>
x C'est la plus haute montagne d'Europe. = Es la montaña más alta de Europa.
x C'est l'animal le plus rapide du monde. = Es el animal más rápido del mundo.
x Quel est le mois le moins cher ? = ¿Cuál es el mes menos caro?
r En la conversación basta con <b>le plus</b> al final: <i>C'est lui que j'aime <b>le plus</b></i> (es el que más me gusta), y ahí la s suena.
g le-meilleur | le meilleur y le mieux | le meilleur fromage · celui que j'aime le mieux
e <p>El superlativo de <i>bon</i> es <b>le meilleur / la meilleure</b>: <i>la meilleure plage de la côte</i>. El de <i>bien</i>, <b>le mieux</b>: <i>C'est ici qu'on mange <b>le mieux</b></i>.</p><p>«El peor»: <b>le pire</b>.</p>
x C'est la meilleure plage de la côte. = Es la mejor playa de la costa.
x C'est le meilleur moment de la journée. = Es el mejor momento del día.
x Le pire, c'est la pluie. = Lo peor es la lluvia.
g tout | tout, toute, tous, toutes | tout le pays · toute la nuit · tous les jours · toutes les villes
e <p>«Todo el / toda la / todos los / todas las»: <b>tout le, toute la, tous les, toutes les</b>. En <i>tous les jours</i>, la s de <b>tous</b> no suena.</p><p>Solo, <b>tout</b> es «todo»: <i>J'ai tout mangé</i>.</p>
x Il a plu toute la nuit. = Ha llovido toda la noche.
x Tous les arbres sont verts. = Todos los árboles están verdes.
x J'ai visité tout le pays. = He visitado todo el país.
d Acampada en los Alpes | Nina y Lucas miran las estrellas.
l Nina : Regarde toutes ces étoiles ! = ¡Mira todas esas estrellas!
l Lucas : C'est le plus beau ciel de ma vie. = Es el cielo más bonito de mi vida.
l Nina : Et là-bas, c'est le mont Blanc ? = Y allí, ¿es el Mont Blanc?
l Lucas : Oui, la plus haute montagne de France. = Sí, la montaña más alta de Francia.
l Nina : Tu as entendu ce bruit ? C'est un loup ! = ¿Has oído ese ruido? ¡Es un lobo!
l Lucas : Mais non, les loups sont rares ici. C'est une vache ! = Que no, los lobos son raros aquí. ¡Es una vaca!
l Nina : Tout le monde dort, sauf nous et les vaches… = Todo el mundo duerme, menos nosotros y las vacas…
R En Francia no se puede acampar en cualquier sitio. El <b>bivouac</b> (una noche, de siete a nueve) se permite en muchas zonas de montaña; infórmate antes.
s C'est|la|*plus~mieux~très~meilleure|haute|montagne|du|pays. = Es la montaña más alta del país.
s C'est|l'animal|*le~la~que~au|plus|rapide|du|monde. = Es el animal más rápido del mundo.
s C'est|la|*meilleure~mieux~plus bonne~meilleur|plage|de|la|côte. = Es la mejor playa de la costa.
s Il|a|plu|*toute~tout~tous~toutes|la|nuit. = Ha llovido toda la noche.
s *Tous~Tout~Toutes~Toute|les|oiseaux|sont|partis. = Todos los pájaros se han ido.
s Tout|le|monde|*est~sont~êtes~es|content. = Todo el mundo está contento.
s C'est|le|lac|le|plus|profond|*du~de le~que~au|monde. = Es el lago más profundo del mundo.
s On|a|campé|*sous~sur~entre~chez|les|étoiles. = Acampamos bajo las estrellas.
s Quelle|est|la|ville|*la~le~que~une|moins|chère ? = ¿Cuál es la ciudad menos cara?

# u24 | 🚑 | ¿Qué pasó? | Je marchais quand… | Contar un accidente o una anécdota con dos pasados.
v l'accident | el accidente | nm | laksidɑ̃
v l'ambulance | la ambulancia | nf | lɑ̃bylɑ̃s
v le pompier | el bombero | n | lə pɔ̃pje | En Francia también atienden urgencias médicas: el 18.
v le voleur | el ladrón | n | lə vɔlœʁ | Fem. la voleuse.
v voler | robar / volar | v | vɔle | El contexto lo aclara: on m'a volé mon sac.
v le témoin | el testigo | n | lə temwɛ̃
v le chauffeur | el conductor | n | lə ʃofœʁ
v le piéton | el peatón | n | lə pjetɔ̃
v le trottoir | la acera | n | lə tʁɔtwaʁ
v le coup | el golpe | n | lə ku | Sale en mil expresiones: un coup de fil es una llamada.
v le sang | la sangre | n | lə sɑ̃
v blessé | herido | adj | blese | Fem. blessée.
v grave | grave | adj | ɡʁav
v surpris | sorprendido | adj | syʁpʁi | Fem. surprise.
v soudain | de repente | adv | sudɛ̃ | Al hablar: tout à coup.
v glisser | resbalar | v | ɡlise
v casser | romper | v | kase
v crier | gritar | v | kʁije
v se passer | pasar / ocurrir | v | sə pase | Qu'est-ce qui s'est passé ?
v freiner | frenar | v | fʁene
v rouler | circular / ir (en coche) | v | ʁule | Vous roulez trop vite !
v s'arrêter | pararse | v | saʁete
v raconter | contar (una historia) | v | ʁakɔ̃te | Contar números es compter.
v ramasser | recoger (del suelo) | v | ʁamase
v le secours | el socorro / el auxilio | n | lə səkuʁ | Au secours ! = ¡Socorro!
v quand | cuando | conj | kɑ̃
v pendant que | mientras | conj | pɑ̃dɑ̃ kə | Con un nombre es pendant, sin que.
g imparfait | El imperfecto | nous parlons → je parlais, tu parlais, il parlait, nous parlions, vous parliez, ils parlaient
e <p>Se toma la forma de <b>nous</b>, se quita <b>-ons</b> y se añade <b>-ais, -ais, -ait, -ions, -iez, -aient</b>. Cuatro de las seis suenan igual: «é».</p><p>Solo <b>être</b> es irregular: <b>j'étais</b>, tu étais, il était, nous étions, vous étiez, ils étaient.</p>
x parler → je parlais = yo hablaba
x faire → je faisais = yo hacía
x finir → nous finissions = terminábamos
x prendre → ils prenaient = cogían
g imp-pc | Imperfecto o passé composé | Je dormais quand tu as appelé.
e <p>Funciona casi como en español: el <b>imparfait</b> es el decorado (lo que pasaba, cómo era) y el <b>passé composé</b>, lo que ocurrió: <i>Il <b>pleuvait</b> et je <b>suis tombé</b></i> (llovía y me caí).</p><p>«Estaba durmiendo» también es imparfait: <i>je dormais</i>.</p>
x Je dormais quand tu as appelé. = Estaba durmiendo cuando llamaste.
x Il pleuvait, alors je suis rentré. = Llovía, así que volví a casa.
x La voiture roulait vite et elle a glissé. = El coche iba deprisa y resbaló.
g quand-pendant | quand y pendant que | quand + frase · pendant que + frase · pendant + nombre
e <p><b>quand</b> (cuando) presenta el momento; <b>pendant que</b> (mientras), dos cosas a la vez: <i>Il cuisinait <b>pendant que</b> je travaillais</i>. Con un nombre, solo <b>pendant</b>: <i>pendant le film</i>.</p>
x Quand je suis arrivé, il pleuvait. = Cuando llegué, llovía.
x Il lisait pendant que je cuisinais. = Él leía mientras yo cocinaba.
x J'ai dormi pendant le film. = Dormí durante la película.
r Para pedir que te lo cuenten: <b>Qu'est-ce qui s'est passé ?</b> o, entre amigos, <b>Il s'est passé quoi ?</b>
d Un susto con la bici | Un agente habla con una testigo.
l Policier : Bonjour madame. Vous avez vu l'accident ? = Buenos días, señora. ¿Ha visto usted el accidente?
l Témoin : Oui, j'attendais le bus sur le trottoir. = Sí, estaba esperando el autobús en la acera.
l Policier : Qu'est-ce qui s'est passé ? = ¿Qué ha pasado?
l Témoin : Une voiture arrivait très vite. Le vélo traversait la rue. = Un coche venía muy deprisa. La bici cruzaba la calle.
l Policier : La voiture a freiné ? = ¿El coche frenó?
l Témoin : Oui, mais trop tard. Le jeune homme est tombé. = Sí, pero demasiado tarde. El chico se cayó.
l Policier : Il était blessé ? = ¿Estaba herido?
l Témoin : Un peu, à la jambe. J'ai appelé les secours tout de suite. = Un poco, en la pierna. Llamé a emergencias enseguida.
R Teléfonos útiles en Francia: <b>15</b> (médicos, SAMU), <b>17</b> (policía), <b>18</b> (bomberos) y <b>112</b> (todo, en cualquier país de la UE).
s Je|*dormais~ai dormi~dormait~dors|quand|le|téléphone|a|sonné. = Estaba durmiendo cuando sonó el teléfono.
s Il|*pleuvait~a plu~pleut~pleuvais|et|je|suis|tombé. = Llovía y me caí.
s Nous|*étions~étiez~sommes~avons|dans|la|rue. = Estábamos en la calle.
s Qu'est-ce|qui|s'|*est~a~es~ai|passé ? = ¿Qué ha pasado?
s Elle|lisait|*pendant que~pendant~quand est-ce que~après|je|cuisinais. = Leía mientras yo cocinaba.
s J'ai|dormi|*pendant~pendant que~quand~depuis|le|film. = Dormí durante la película.
s *Quand~Quel~Que~Où|je|suis|arrivé,|il|était|tard. = Cuando llegué, era tarde.
s On|m'|*a~ai~est~as|volé|mon|sac. = Me han robado el bolso.
s La|voiture|ne|*s'est~est~s'a~se|pas|arrêtée. = El coche no se paró.

# u25 | 🧸 | Cuando era pequeño | Quand j'étais petit… | Contar cómo era tu infancia y qué ha cambiado.
v l'enfance | la infancia | nf | lɑ̃fɑ̃s
v la maîtresse | la maestra | n | la mɛtʁɛs | Masc. le maître. También significa «amante».
v le jouet | el juguete | n | lə ʒwɛ
v la poupée | la muñeca (juguete) | n | la pupe
v le ballon | el balón / el globo | n | lə balɔ̃
v la balle | la pelota (pequeña) | n | la bal
v le dessin animé | los dibujos animados | n | lə desɛ̃ anime
v la bande dessinée | el cómic | n | la bɑ̃d desine | Casi siempre: la BD.
v les bonbons | los caramelos | nm | le bɔ̃bɔ̃
v la cour | el patio | n | la kuʁ | En el colegio, la cour de récréation.
v la récréation | el recreo | n | la ʁekʁeasjɔ̃ | Los niños dicen la récré.
v la bêtise | la travesura / la tontería | n | la betiz | Faire des bêtises.
v le rêve | el sueño (que se sueña) | n | lə ʁɛv | Tener sueño es avoir sommeil.
v rêver | soñar | v | ʁeve | Rêver de quelque chose.
v le secret | el secreto | n | lə səkʁɛ
v l'adulte | el adulto | nm | ladylt | Una mujer: une adulte.
v grandir | crecer | v | ɡʁɑ̃diʁ
v se souvenir de | acordarse de | v | sə suvniʁ də | Je me souviens de lui.
v devenir | llegar a ser / convertirse en | v | dəvniʁ | Con être: il est devenu médecin.
v changer d'avis | cambiar de opinión | v | ʃɑ̃ʒe davi
v croire | creer | v | kʁwaʁ | Je crois, vous croyez.
v avoir peur de | tener miedo de | v | avwaʁ pœʁ də
v sage | formal / que se porta bien | adj | saʒ | Dicho a un niño: Sois sage ! = ¡Pórtate bien!
v à l'époque | en aquella época | adv | a lepɔk
v autrefois | antiguamente | adv | otʁəfwa
v avant | antes | adv | avɑ̃
v tout le temps | todo el tiempo | adv | tu lə tɑ̃
g imp-habitude | Lo que hacías antes | Quand j'étais petit, je jouais dehors.
e <p>Para costumbres del pasado (lo que «solías hacer»), <b>imparfait</b>: <i>Tous les étés, on <b>allait</b> à la mer</i>. No hay un verbo especial como «soler»: basta el tiempo.</p><p>Suele acompañar a <b>avant</b>, <b>à l'époque</b>, <b>tous les jours</b>, <b>quand j'étais petit(e)</b>.</p>
x Quand j'étais petite, j'avais peur du noir. = Cuando era pequeña, me daba miedo la oscuridad.
x On allait à l'école à pied. = Íbamos a la escuela a pie.
x Tous les étés, nous campions. = Todos los veranos acampábamos.
g ne-plus | Ya no, todavía | je ne joue plus · je joue encore
e <p>«Ya no» = <b>ne… plus</b>: <i>Je <b>ne</b> fume <b>plus</b></i>. Aquí la s de <i>plus</i> <b>no suena nunca</b>. Lo contrario es <b>encore</b> o <b>toujours</b> (todavía): <i>J'habite <b>toujours</b> ici</i>.</p>
x Je ne mange plus de bonbons. = Ya no como caramelos.
x Il n'habite plus ici. = Ya no vive aquí.
x Tu lis encore des BD ? = ¿Todavía lees cómics?
r Al hablar se cae el «ne»: <b>J'en veux plus</b> (sin s) = ya no quiero más. <b>J'en veux plus</b> (con s) = quiero más. Una s lo cambia todo.
g souvenir | Acordarse | je me souviens de · je me rappelle
e <p><b>se souvenir de</b> se conjuga como <i>venir</i>: <b>je me souviens de</b> mon école. También <b>se rappeler</b>, sin <i>de</i>: <b>je me rappelle</b> mon école. Los dos son correctos; al hablar gana el segundo.</p>
x Je me souviens de ma première maîtresse. = Me acuerdo de mi primera maestra.
x Tu te souviens de ce jour ? = ¿Te acuerdas de aquel día?
x Je me rappelle son nom. = Recuerdo su nombre.
d El álbum de fotos | Chloé mira fotos antiguas con su abuelo.
l Chloé : C'est toi, papi, sur cette photo ? = ¿Eres tú, abuelo, en esta foto?
l Grand-père : Oui ! J'avais huit ans. J'étais très sage… = ¡Sí! Tenía ocho años. Me portaba muy bien…
l Chloé : Vraiment ? Mamie dit que tu faisais des bêtises ! = ¿De verdad? ¡La abuela dice que hacías travesuras!
l Grand-père : Bon, un peu. On jouait dehors toute la journée. = Bueno, un poco. Jugábamos fuera todo el día.
l Chloé : Vous n'aviez pas la télé ? = ¿No teníais tele?
l Grand-père : Non, personne n'avait la télé à l'époque. = No, nadie tenía tele en aquella época.
l Chloé : Et tu rêvais de devenir quoi ? = ¿Y qué soñabas con ser?
l Grand-père : Pompier ! Et puis j'ai changé d'avis. = ¡Bombero! Y luego cambié de opinión.
R A los abuelos se les llama <b>papi</b> y <b>mamie</b> (o papy, mémé, pépé, según la familia).
s Quand|j'|*étais~ai été~était~suis|petit,|j'habitais|à|Lyon. = Cuando era pequeño, vivía en Lyon.
s On|*jouait~jouaient~a joué~jouons|dans|la|cour|tous les jours. = Jugábamos en el patio todos los días.
s Je|*ne~n'~pas~non|mange|*plus~jamais~rien~encore|de|bonbons. = Ya no como caramelos.
s Je|*me~te~se~moi|souviens|*de~à~que~le|ce|jour. = Me acuerdo de aquel día.
s Elle|*avait~avais~a eu~était|peur|du|loup. = Le daba miedo el lobo.
s Il|n'habite|*plus~jamais~rien~encore|ici. = Ya no vive aquí.
s Mes|parents|*travaillaient~travaillait~travaillent~travaillions|beaucoup. = Mis padres trabajaban mucho.
s Il|*est~a~va~fait|devenu|médecin. = Se hizo médico.
s À l'époque,|nous|*avions~avons~étions~aviez|un|chien. = En aquella época teníamos un perro.
`);
