// =====================================================================
// CÁBALA PARAGUAYA: un sueño y un apodo para cada número del 0 al 99.
// Lo usan la Tómbola de los sueños (el sueño te da el número) y el cantor de la Lotería.
// ➜ ES TUYO: podés cambiar cualquier nombre o frase sin tocar nada más.
//    Formato de cada línea:  ["Sueño (lo que se busca en la Tómbola)", "frase del cantor"]
//    El cantor dice:  ¡El <número>, <frase>!
// =====================================================================
const CABALA = [
  ["Huevos", "los huevitos de la gallina"], ["Agua", "el agüita fresca para el tereré"], ["Niño", "el mitã que no para de correr"],
  ["San Blas", "San Blas, cuidame la garganta"], ["Cama", "la cama para la siesta"], ["Gato", "el mbarakaja de la vecina"],
  ["Perro", "el jagua que ladra de noche"], ["Machete", "el machete del chacarero"], ["Incendio", "tata, se prendió el pastizal"],
  ["Arroyo", "el arroyito donde se bañan los mitã"], ["Leche", "la lechita recién ordeñada"], ["Palo", "el yvyra bien derechito"],
  ["Soldado", "el soldadito de plomo"], ["Mala racha", "Karai Octubre, ojo con la mala racha"], ["Borracho", "el que se pasó de caña"],
  ["Mujer joven", "la niña bonita, kuñataĩ iporã"], ["Anillo", "el anillo de compromiso"], ["Mala pata", "la mala pata"],
  ["Asado", "el asado del domingo"], ["Pescado", "la pira recién sacada del río"], ["Fiesta", "la fiesta con polca y guarania"],
  ["Chismosa", "la vecina chismosa"], ["Loco", "el loco del barrio"], ["Cocinero", "el cocinero de la fiesta"],
  ["Caballo", "el caballo de carrera"], ["Gallina", "la gallina clueca"], ["Misa", "la misa de las siete"],
  ["Peine", "el peine del abuelo"], ["Cerros", "los cerros de Paraguarí"], ["San Pedro", "San Pedro con las llaves"],
  ["Pueblo", "el pueblito de calles de tierra colorada"], ["Corte de luz", "se cortó la luz"], ["Plata", "la plata, el guaraní"],
  ["Cristo", "Cristo Rey"], ["Cabeza", "la cabeza dura"], ["Pájaro campana", "el pájaro campana, que canta en la selva"],
  ["Manteca", "la manteca para la chipa"], ["Dentista", "el dentista"], ["Piedras", "las piedras del camino"],
  ["Lluvia", "llovió, llovió"], ["Cura", "el pa'i de la parroquia"], ["Cuchillo", "el cuchillo bien afilado"],
  ["Zapatos", "los zapatos de domingo"], ["Balcón", "el balcón de la abuela"], ["Cárcel", "la cárcel"],
  ["Vino", "el vino de la boda"], ["Tomate", "el tomate de la quinta"], ["Muerto", "el muerto"],
  ["Muerto que habla", "el muerto que habla"], ["Carne", "el so'o de la parrilla"], ["Pan", "el pan calentito"],
  ["Serrucho", "el serrucho del carpintero"], ["Madre e hijo", "mamá y el mitã"], ["Barco", "el barco del río Paraguay"],
  ["Vaca", "la vaka lechera"], ["Música", "el arpa paraguaya"], ["Caída", "se cayó de la hamaca"],
  ["Jorobado", "el jorobado de la suerte"], ["Ahogado", "casi se ahoga en el Paraná"], ["Plantas", "las plantitas del patio"],
  ["Virgen", "la Virgen de Caacupé"], ["Escopeta", "la escopeta del cazador"], ["Inundación", "la crecida del río"],
  ["Casamiento", "el casamiento por iglesia"], ["Llanto", "lloró el mitã"], ["Cazador", "el cazador del Chaco"],
  ["Lombrices", "las lombrices del pescador"], ["Mordedura", "mordió el jagua"], ["Sobrinos", "los sobrinos de visita"],
  ["Vicio", "el vicio del truco"], ["Sueño", "soñé con vos"], ["Tereré", "el tereré con yuyos"],
  ["Sorpresa", "¡sorpresa!"], ["Hospital", "el hospital de clínicas"], ["Cartero", "el cartero con la carta"],
  ["Payaso", "el payaso del cumpleaños"], ["Pombero", "el Pombero, no le dejes sin tabaco"], ["Luisón", "el Luisón, cuidado con la luna llena"],
  ["Selección", "la Albirroja"], ["Estadio", "el estadio repleto"], ["Sopa paraguaya", "la sopa paraguaya, que no es sopa"],
  ["Chipa", "la chipa calentita"], ["Mbejú", "el mbejú con queso"], ["Ñandutí", "el ñandutí de Itauguá"],
  ["Guampa", "la guampa del tereré"], ["Cosecha", "la cosecha del chacarero"], ["Mandioca", "la mandi'o con queso"],
  ["Kiveve", "el kiveve de zapallo"], ["Dos patitos", "los dos patitos nadando"], ["Polca", "la polca paraguaya"],
  ["Abuelo", "el abuelo que cuenta historias"], ["Abuela", "la abuela con su mate cocido"], ["Plaza", "la plaza del pueblo"],
  ["Tren", "el tren de antes"], ["Estrella", "la estrella del Sur"], ["Luna", "jasy, la luna llena"],
  ["Sol", "kuarahy, el sol de mediodía"], ["Arcoíris", "el arcoíris después de la tormenta"], ["Trueno", "el trueno de la tormenta"],
  ["Suerte", "a un paso de la gloria"]
];
const cabalaNombre = (n) => (CABALA[n] ? CABALA[n][0] : "");
const cabalaFrase = (n) => (CABALA[n] ? `¡El ${n}, ${CABALA[n][1]}!` : `¡El ${n}!`);
