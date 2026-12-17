// ---- Informacion de zonas y barrios ----

// src/data/zonas.ts
// Cada zona genera su propia landing (/cerrajero-zona-<zona>/) y una por cada barrio.
// IMPORTANTE (SEO): para que Google no vea las páginas como duplicadas, cada zona
// tiene textos propios. Si el cliente aporta datos reales de un barrio (reseñas,
// fotos, tiempos de llegada medidos), cargalos en `descripcion` del barrio.

export interface Barrio {
    nombre: string;            // --- Nombre corto: define la URL (no cambiar, rompe links) ---
    nombreCompleto?: string;   // --- Nombre para títulos cuando el corto es ambiguo ---
    descripcion?: string;      // --- Texto real y propio del barrio (opcional) ---
}

export interface FaqZona {
    pregunta: string;
    respuesta: string;
}

export interface Zona {
    nombre: string;
    region: string;
    ubicacion: string;          // --- Partido o comuna, para dar contexto geográfico ---
    barrios: Barrio[];
    intro: string;              // --- Párrafo propio de la zona ---
    viviendas: string;          // --- Tipo de edificación y trabajos más habituales ---
    serviciosDestacados: string[]; // --- Slugs de src/data/servicios.ts ---
    faqs: FaqZona[];            // --- Preguntas propias de la zona ---
}

export const zonas: Zona[] = [
    {
        nombre: 'Lomas de Zamora',
        region: 'Zona Sur',
        ubicacion: 'Partido de Lomas de Zamora',
        barrios: [
            { nombre: 'Las Lomitas', descripcion: 'Las Lomitas es un barrio residencial del partido de Lomas de Zamora, de casas bajas y calles tranquilas. La mayoría de los llamados son por puertas de calle y portones que no abren.' },
            { nombre: 'Banfield', descripcion: 'Banfield está entre Lomas de Zamora y Lanús, con estación del Roca y muchas casas antiguas con puertas de madera maciza y cerraduras de paleta que con los años se traban.' },
            { nombre: 'Temperley', descripcion: 'Temperley tiene una de las estaciones de tren más grandes del sur del conurbano y un centro comercial con mucho movimiento. Atendemos tanto casas del barrio como locales cerca de la estación.' },
            { nombre: 'Turdera', descripcion: 'Turdera es una localidad chica entre Temperley y Llavallol, de casas con jardín y rejas al frente. Son frecuentes los candados y cerrojos de portón que se oxidan.' },
            { nombre: 'Llavallol', descripcion: 'Llavallol está en el extremo sur del partido de Lomas de Zamora, con estación del Roca y barrios de casas. Trabajamos sobre todo en puertas de entrada, portones y autos.' },
            { nombre: 'Parque Barón', descripcion: 'Parque Barón es un barrio del partido de Lomas de Zamora, de viviendas familiares. Los pedidos más comunes son aperturas por llaves perdidas y cambios de cilindro.' },
        ],
        intro: 'Lomas de Zamora combina un centro comercial muy activo alrededor de la estación y la peatonal Laprida con barrios residenciales de casas bajas como Banfield, Temperley y Turdera.',
        viviendas: 'Predominan casas con rejas, portones y puertas de madera maciza, además de PH y locales sobre las avenidas. Los pedidos más comunes son aperturas de puertas de calle, cambio de combinación después de una mudanza o pérdida de llaves y refuerzo de cerraduras en portones.',
        serviciosDestacados: ['apertura-de-puertas', 'cambio-de-combinacion', 'apertura-de-autos'],
        faqs: [
            {
                pregunta: '¿Trabajan con portones y rejas en casas de Lomas de Zamora?',
                respuesta: 'Sí. En Banfield, Temperley y el resto de Lomas es muy habitual que la urgencia sea en un portón o una reja con candado o cerrojo. Abrimos, reparamos y cambiamos ese tipo de cerraduras además de las de puertas de entrada.',
            },
        ],
    },
    {
        nombre: 'Ezeiza',
        region: 'Ezeiza y alrededores',
        ubicacion: 'Partido de Ezeiza',
        barrios: [
            { nombre: 'Canning', descripcion: 'Canning es una localidad repartida entre Ezeiza y Esteban Echeverría, conocida por sus barrios cerrados y countries. Coordinamos el ingreso con la guardia del barrio.' },
            { nombre: 'Tristán Suárez', descripcion: 'Tristán Suárez es una localidad del partido de Ezeiza que crece alrededor de la Ruta 205, con casas y comercios. Atendemos aperturas de casas, locales y autos.' },
            { nombre: 'La Unión', descripcion: 'La Unión es una localidad del partido de Ezeiza de casas bajas y barrios abiertos. Las urgencias más habituales son llaves perdidas y cerraduras de portón.' },
            { nombre: 'Carlos Spegazzini', descripcion: 'Carlos Spegazzini es una localidad del partido de Ezeiza, residencial y con muchos barrios nuevos. Trabajamos en puertas de entrada, portones y autos.' },
            { nombre: 'Aeropuerto', nombreCompleto: 'Aeropuerto de Ezeiza', descripcion: 'En el Aeropuerto Internacional de Ezeiza atendemos sobre todo autos en las playas de estacionamiento: llaves olvidadas adentro, perdidas en el viaje o baúles que no abren.' },
        ],
        intro: 'Ezeiza reúne zonas muy distintas: barrios cerrados y countries en Canning, localidades residenciales como Tristán Suárez y La Unión, y el Aeropuerto Internacional con sus estacionamientos.',
        viviendas: 'Trabajamos tanto en casas de barrios privados, con cerraduras de seguridad y puertas blindadas, como en viviendas de barrio abierto. Cerca del aeropuerto la consulta más frecuente es la apertura de autos con las llaves adentro o perdidas en el viaje.',
        serviciosDestacados: ['apertura-de-autos', 'llaves-codificadas', 'puertas-blindadas'],
        faqs: [
            {
                pregunta: '¿Pueden ir a un barrio cerrado o country de Canning?',
                respuesta: 'Sí. Solo necesitamos que avises en la guardia para que nos autoricen el ingreso. Si nos pasás el nombre del barrio y el lote por WhatsApp, coordinamos la entrada para no perder tiempo.',
            },
            {
                pregunta: 'Dejé las llaves adentro del auto en el estacionamiento del aeropuerto, ¿qué hago?',
                respuesta: 'No fuerces la puerta ni rompas un vidrio. Escribinos con la marca y el modelo del auto y en qué playa de estacionamiento estás. Abrimos el vehículo con herramientas de apertura sin daños.',
            },
        ],
    },
    {
        nombre: 'Palermo',
        region: 'Capital Federal',
        ubicacion: 'Comuna 14, CABA',
        barrios: [
            { nombre: 'Palermo Soho', descripcion: 'Palermo Soho, alrededor de Plaza Serrano, mezcla PH reciclados, edificios y locales de diseño y gastronomía. Hacemos aperturas de departamentos y cambios de combinación en comercios.' },
            { nombre: 'Palermo Hollywood', descripcion: 'Palermo Hollywood, del otro lado de las vías y de la avenida Juan B. Justo, tiene productoras, restaurantes y edificios nuevos. Trabajamos mucho con puertas blindadas de departamento.' },
            { nombre: 'Las Cañitas', descripcion: 'Las Cañitas, junto al Campo Argentino de Polo, es una zona de edificios y restaurantes. Las urgencias típicas son puertas de departamento y accesos de edificio.' },
            { nombre: 'Barrio Norte', descripcion: 'Barrio Norte es el nombre tradicional de la zona de Recoleta más cercana a Santa Fe, con edificios antiguos de puertas pesadas y cerraduras de seguridad. Lo cubrimos desde Palermo.' },
            { nombre: 'Plaza Italia', descripcion: 'Plaza Italia es el cruce de Santa Fe, Las Heras y Sarmiento, con estación de la Línea D y paradas de muchas líneas de colectivo. Si perdiste las llaves en el viaje, vamos a tu casa o al lugar donde estés.' },
        ],
        intro: 'Palermo es el barrio más extenso de la Ciudad y mezcla edificios de departamentos, PH reciclados y una gran cantidad de locales gastronómicos y comercios en Soho, Hollywood y Las Cañitas.',
        viviendas: 'Gran parte de los trabajos son en edificios: puertas de departamento blindadas o con cerraduras multipunto, puertas de palier y accesos de PH. En locales comerciales son frecuentes los cambios de combinación cuando rota el personal.',
        serviciosDestacados: ['puertas-blindadas', 'apertura-de-puertas', 'cambio-de-combinacion'],
        faqs: [
            {
                pregunta: '¿Abren puertas blindadas de departamentos en Palermo sin romperlas?',
                respuesta: 'En la mayoría de los casos sí. Las puertas de departamento con cerraduras de seguridad o blindaje tipo Pentágono se abren con técnicas no destructivas. Si la cerradura está dañada, te explicamos las opciones antes de tocar nada.',
            },
            {
                pregunta: 'Tengo un local en Palermo y cambió el personal, ¿qué conviene hacer?',
                respuesta: 'Lo más práctico suele ser un cambio de combinación o del cilindro, así las llaves viejas dejan de funcionar sin cambiar toda la cerradura. Podemos coordinarlo fuera del horario de atención del local.',
            },
        ],
    },
    {
        nombre: 'San Isidro',
        region: 'Zona Norte',
        ubicacion: 'Partido de San Isidro',
        barrios: [
            { nombre: 'Acassuso', descripcion: 'Acassuso es una localidad ribereña entre Martínez y San Isidro, de casas amplias con varias puertas de acceso y cerraduras de alta seguridad.' },
            { nombre: 'Beccar', descripcion: 'Beccar está entre San Isidro y San Fernando, con zonas de casas sobre el río y barrios residenciales hacia el oeste. Atendemos casas, portones y autos.' },
            { nombre: 'Boulogne', descripcion: 'Boulogne está en el oeste del partido de San Isidro, junto a la Panamericana, con casas y barrios residenciales. Los pedidos más comunes son aperturas y cambios de cilindro.' },
            { nombre: 'Martínez', descripcion: 'Martínez es la localidad más comercial de San Isidro, con edificios, locales y casas. Trabajamos en departamentos, comercios y aperturas de autos.' },
            { nombre: 'Villa Adelina', descripcion: 'Villa Adelina se reparte entre San Isidro y Vicente López, con casas y comercios de barrio. Atendemos aperturas de puertas, portones y autos.' },
            { nombre: 'La Horqueta', descripcion: 'La Horqueta es una zona residencial del oeste de San Isidro, de casas con parque y varias puertas de acceso. Trabajamos con cerraduras multipunto, puertas de seguridad y portones.' },
        ],
        intro: 'En San Isidro conviven el casco histórico, zonas de casas amplias en Acassuso y Beccar, edificios y comercios en Martínez y barrios residenciales como Boulogne y Villa Adelina.',
        viviendas: 'Son comunes las casas con varias puertas de acceso, cerraduras de alta seguridad y cerrojos adicionales, y los edificios con puertas blindadas. También atendemos aperturas de autos en zonas comerciales.',
        serviciosDestacados: ['cambio-de-combinacion', 'puertas-blindadas', 'cajas-fuertes'],
        faqs: [
            {
                pregunta: '¿Pueden unificar las llaves de todas las puertas de mi casa en San Isidro?',
                respuesta: 'Muchas veces sí: si las cerraduras son compatibles, podemos cambiar las combinaciones para que una sola llave abra varias puertas. Lo vemos en el lugar y te decimos qué se puede hacer antes de empezar.',
            },
        ],
    },
    {
        nombre: 'Almirante Brown',
        region: 'Zona Sur',
        ubicacion: 'Partido de Almirante Brown',
        barrios: [
            { nombre: 'Adrogué', descripcion: 'Adrogué, cabecera de Almirante Brown, es conocida por sus calles arboladas y casonas antiguas. Muchas puertas tienen cerraduras viejas que se pueden reparar o reemplazar sin romper la madera.' },
            { nombre: 'Burzaco', descripcion: 'Burzaco es una localidad de Almirante Brown con estación del Roca y barrios de casas. Las urgencias habituales son puertas de calle trabadas y llaves perdidas.' },
            { nombre: 'Claypole', descripcion: 'Claypole está en el límite de Almirante Brown con Quilmes y Florencio Varela, con barrios de casas y rejas. Trabajamos en puertas de entrada, portones y autos.' },
            { nombre: 'Longchamps', descripcion: 'Longchamps es una localidad del sur de Almirante Brown, con estación del Roca y casas con terreno. Son frecuentes los portones y las puertas de chapa.' },
            { nombre: 'Rafael Calzada', descripcion: 'Rafael Calzada es una localidad residencial de Almirante Brown, de casas bajas. Atendemos aperturas, cambios de combinación y refuerzo de cerraduras.' },
            { nombre: 'José Mármol', descripcion: 'José Mármol es una localidad de Almirante Brown, vecina de Adrogué, con casas familiares. Los pedidos más comunes son aperturas por llaves perdidas y cambios de cilindro.' },
            { nombre: 'San José', nombreCompleto: 'San José (Almirante Brown)', descripcion: 'San José es una localidad de Almirante Brown que limita con Temperley, de casas y comercio de barrio. Atendemos puertas de calle, rejas y autos, también de noche.' },
        ],
        intro: 'Almirante Brown se extiende desde Adrogué, con sus calles arboladas y casonas antiguas, hasta localidades residenciales como Burzaco, Longchamps, Claypole, Rafael Calzada y José Mármol.',
        viviendas: 'La mayoría de los trabajos son en casas: puertas de madera con cerraduras antiguas que se traban, portones, rejas y puertas de chapa. Muchas consultas son para reemplazar cerraduras viejas por modelos de mayor seguridad.',
        serviciosDestacados: ['apertura-de-puertas', 'cambio-de-combinacion', 'apertura-de-autos'],
        faqs: [
            {
                pregunta: 'Tengo una cerradura antigua en una casa de Adrogué que se traba, ¿se puede reparar?',
                respuesta: 'Depende del estado del mecanismo. Muchas cerraduras antiguas se pueden limpiar y ajustar; si no conviene, te ofrecemos un reemplazo que entre en el mismo calado de la puerta para no tener que romper la madera.',
            },
        ],
    },
    {
        nombre: 'Quilmes',
        region: 'Zona Sur',
        ubicacion: 'Partido de Quilmes',
        barrios: [
            { nombre: 'Quilmes Centro', descripcion: 'El centro de Quilmes, alrededor de la peatonal Rivadavia y la estación, concentra comercios, oficinas y edificios. Atendemos locales y departamentos a cualquier hora.' },
            { nombre: 'Bernal', descripcion: 'Bernal, entre Quilmes y Wilde, es una localidad residencial donde está la Universidad Nacional de Quilmes. Trabajamos en casas, departamentos y comercios.' },
            { nombre: 'Ezpeleta', descripcion: 'Ezpeleta está entre Quilmes y Berazategui, con barrios de casas y estación del Roca. Las urgencias típicas son puertas de calle y portones.' },
            { nombre: 'San Francisco Solano', descripcion: 'San Francisco Solano se reparte entre Quilmes y Almirante Brown, con mucho comercio de barrio. Atendemos casas, locales y autos.' },
            { nombre: 'Don Bosco', descripcion: 'Don Bosco es una localidad de Quilmes, vecina de Bernal, con estación del Roca y casas familiares. Hacemos aperturas, cambios de cilindro y reparaciones.' },
        ],
        intro: 'Quilmes tiene un centro comercial con mucho movimiento alrededor de la peatonal Rivadavia y la estación, y localidades residenciales como Bernal, Don Bosco, Ezpeleta y San Francisco Solano.',
        viviendas: 'En el centro atendemos sobre todo comercios y edificios; en Bernal, Ezpeleta y Solano predominan las casas con rejas y portones. Las urgencias más habituales son llaves perdidas, cerraduras trabadas y cambios de combinación.',
        serviciosDestacados: ['cambio-de-combinacion', 'apertura-de-puertas', 'apertura-de-autos'],
        faqs: [
            {
                pregunta: '¿Atienden comercios del centro de Quilmes fuera del horario comercial?',
                respuesta: 'Sí, trabajamos las 24 horas. Si la persiana o la puerta de tu local no abre a la mañana, o necesitás cambiar la combinación después del cierre, coordinamos el horario que te sirva.',
            },
        ],
    },
    {
        nombre: 'Avellaneda',
        region: 'Zona Sur',
        ubicacion: 'Partido de Avellaneda',
        barrios: [
            { nombre: 'Avellaneda Centro', nombreCompleto: 'Centro de Avellaneda', descripcion: 'El centro de Avellaneda, sobre la avenida Mitre y cerca de los estadios de Racing e Independiente, tiene mucho comercio y edificios. Atendemos persianas, oficinas y departamentos.' },
            { nombre: 'Sarandí', descripcion: 'Sarandí combina fábricas y talleres con barrios de casas. Abrimos portones de depósito, puertas de casa y autos con la llave adentro.' },
            { nombre: 'Wilde', descripcion: 'Wilde es una localidad residencial del partido de Avellaneda, vecina de Bernal. Las urgencias típicas son puertas de calle trabadas y llaves perdidas.' },
            { nombre: 'Villa Domínico', descripcion: 'Villa Domínico, entre Sarandí y Wilde, es una zona de casas bajas y comercio de barrio. Salimos a cualquier hora para abrir o cambiar cerraduras.' },
            { nombre: 'Gerli', descripcion: 'Gerli se reparte entre Avellaneda y Lanús, alrededor de su estación del Roca. Atendemos los dos lados de las vías.' },
            { nombre: 'Piñeyro', descripcion: 'Piñeyro es un barrio de casas bajas del partido de Avellaneda, cerca del Riachuelo. Trabajamos en puertas de entrada, rejas y portones.' },
        ],
        intro: 'Avellaneda está pegada a la Ciudad, del otro lado del Riachuelo, y mezcla zonas industriales, un centro comercial sobre la avenida Mitre y barrios de casas como Wilde, Sarandí y Villa Domínico.',
        viviendas: 'Atendemos locales y persianas en el centro, portones de depósitos y talleres en Sarandí y Piñeyro, y casas con rejas en Wilde y Villa Domínico. También hacemos aperturas de autos.',
        serviciosDestacados: ['apertura-de-puertas', 'apertura-de-autos', 'cambio-de-combinacion'],
        faqs: [
            {
                pregunta: '¿Abren portones de depósitos y talleres en Avellaneda?',
                respuesta: 'Sí. En Sarandí y Piñeyro es habitual que la urgencia sea un portón o un candado que no abre al empezar el día. Lo abrimos y, si la cerradura quedó dañada, la reemplazamos en el momento.',
            },
        ],
    },
    {
        nombre: 'Lanús',
        region: 'Zona Sur',
        ubicacion: 'Partido de Lanús',
        barrios: [
            { nombre: 'Lanús Este', descripcion: 'Lanús Este tiene un centro comercial muy movido junto a la estación y barrios de casas hacia el este. Atendemos locales, departamentos y viviendas.' },
            { nombre: 'Lanús Oeste', descripcion: 'Lanús Oeste concentra comercios cerca de la estación y muchas casas de barrio. Abrimos puertas, rejas y autos.' },
            { nombre: 'Remedios de Escalada', descripcion: 'Remedios de Escalada es conocida por los talleres ferroviarios del Roca. Es una localidad de casas donde atendemos aperturas y cambios de cilindro.' },
            { nombre: 'Valentín Alsina', descripcion: 'Valentín Alsina limita con la Ciudad por el Puente Alsina y tiene mucho comercio y pequeñas industrias. Abrimos locales, talleres y viviendas.' },
            { nombre: 'Monte Chingolo', descripcion: 'Monte Chingolo, en el este del partido de Lanús, es una zona de casas y comercio de barrio. Salimos de día y de noche.' },
        ],
        intro: 'Lanús queda dividido por las vías del Roca en Lanús Este y Lanús Oeste, cada uno con su centro comercial, y se completa con localidades como Remedios de Escalada, Valentín Alsina, Monte Chingolo y la parte lanusense de Gerli.',
        viviendas: 'La mayoría de los trabajos son en casas con rejas y puertas de chapa o madera, y en comercios cerca de las estaciones. En Valentín Alsina también atendemos talleres y pequeñas industrias.',
        serviciosDestacados: ['apertura-de-puertas', 'cambio-de-combinacion', 'apertura-de-autos'],
        faqs: [
            {
                pregunta: '¿Atienden los dos lados de las vías en Lanús?',
                respuesta: 'Sí, cubrimos Lanús Este y Lanús Oeste y todas sus localidades. Mandanos la ubicación por WhatsApp y vamos directo a tu dirección.',
            },
        ],
    },
    {
        nombre: 'Vicente López',
        region: 'Zona Norte',
        ubicacion: 'Partido de Vicente López',
        barrios: [
            { nombre: 'Olivos', descripcion: 'Olivos combina edificios sobre Maipú y Libertador con casas cerca del río y el puerto. Atendemos departamentos con puertas blindadas, casas y comercios.' },
            { nombre: 'Florida', descripcion: 'Florida está dividida por las vías del Mitre en Florida Este y Florida Oeste, con casas, edificios bajos y comercios. Trabajamos en aperturas y cambios de combinación.' },
            { nombre: 'La Lucila', descripcion: 'La Lucila es una localidad ribereña entre Olivos y Martínez, de casas amplias y edificios. Son comunes las cerraduras de seguridad y las puertas con varios cerrojos.' },
            { nombre: 'Munro', descripcion: 'Munro es conocida por su zona comercial sobre la avenida Vélez Sarsfield. Atendemos comercios, casas y talleres, también fuera del horario comercial.' },
            { nombre: 'Villa Martelli', descripcion: 'Villa Martelli limita con Saavedra y es donde está Tecnópolis. Tiene casas, empresas y depósitos; atendemos puertas de calle, portones y accesos de locales.' },
            { nombre: 'Carapachay', descripcion: 'Carapachay, en el oeste de Vicente López y en el límite con San Martín, mezcla talleres e industrias con barrios de casas. Abrimos puertas de vivienda, portones de taller y autos.' },
        ],
        intro: 'Vicente López es el primer partido de Zona Norte saliendo de la Ciudad: edificios sobre Libertador y Maipú, casas en Olivos, La Lucila y Florida, y zonas más comerciales e industriales en Munro y Villa Martelli.',
        viviendas: 'Trabajamos en departamentos con puertas blindadas, casas con cerraduras de seguridad y comercios. En edificios es habitual que la urgencia sea quedarse afuera con la llave puesta del lado de adentro.',
        serviciosDestacados: ['puertas-blindadas', 'apertura-de-puertas', 'llaves-codificadas'],
        faqs: [
            {
                pregunta: 'Me quedé afuera del departamento con la llave puesta del lado de adentro, ¿se puede abrir?',
                respuesta: 'Sí, es una de las urgencias más comunes en edificios de Olivos y Florida. Con la llave puesta adentro la apertura es más delicada, pero en la mayoría de los casos se resuelve sin romper la cerradura.',
            },
        ],
    },
    {
        nombre: 'Tigre',
        region: 'Zona Norte',
        ubicacion: 'Partido de Tigre',
        barrios: [
            { nombre: 'Tigre Centro', nombreCompleto: 'Centro de Tigre', descripcion: 'El centro de Tigre, cerca de la estación y del Puerto de Frutos, tiene comercios, casas y edificios. Abrimos locales y viviendas a cualquier hora.' },
            { nombre: 'Nordelta', descripcion: 'Nordelta es un complejo de barrios cerrados con guardia en cada acceso. Dejá autorizado nuestro ingreso y vamos directo a tu casa.' },
            { nombre: 'General Pacheco', descripcion: 'General Pacheco es un polo industrial del partido de Tigre, con fábricas y barrios de casas alrededor. Abrimos portones, oficinas y viviendas.' },
            { nombre: 'Don Torcuato', descripcion: 'Don Torcuato es una localidad residencial de Tigre junto a la Panamericana. Atendemos casas y autos, también de madrugada.' },
            { nombre: 'Benavídez', descripcion: 'Benavídez creció con barrios cerrados sobre la Panamericana y la ruta 27. Coordinamos con la guardia y abrimos sin dañar la cerradura.' },
            { nombre: 'Rincón de Milberg', descripcion: 'Rincón de Milberg está junto al río, con casas y barrios privados. Abrimos viviendas, portones y autos.' },
        ],
        intro: 'Tigre abarca el centro histórico junto al río, barrios cerrados como Nordelta y Benavídez, la zona industrial de General Pacheco y localidades residenciales como Don Torcuato.',
        viviendas: 'En barrios cerrados trabajamos con puertas de seguridad y cerraduras multipunto; en General Pacheco atendemos portones y accesos de empresas; en el centro y Don Torcuato, casas, locales y autos.',
        serviciosDestacados: ['puertas-blindadas', 'apertura-de-autos', 'cambio-de-combinacion'],
        faqs: [
            {
                pregunta: '¿Pueden entrar a Nordelta o a un barrio cerrado de Benavídez?',
                respuesta: 'Sí. Solo necesitamos que avises en la guardia para que nos autoricen el ingreso. Pasanos por WhatsApp el nombre del barrio y el lote, así no perdemos tiempo en la entrada.',
            },
        ],
    },
    {
        nombre: 'Morón',
        region: 'Zona Oeste',
        ubicacion: 'Partido de Morón',
        barrios: [
            { nombre: 'Morón Centro', descripcion: 'El centro de Morón, alrededor de la estación del Sarmiento y la Catedral, concentra comercios y edificios. Atendemos locales, oficinas y departamentos.' },
            { nombre: 'Castelar', descripcion: 'Castelar es una localidad residencial de Morón con estación del Sarmiento y casas con jardín. Trabajamos en puertas de entrada, portones y autos.' },
            { nombre: 'Haedo', descripcion: 'Haedo, con estación del Sarmiento y del ramal a Temperley, tiene casas y edificios bajos. Los pedidos más comunes son aperturas y cambios de cilindro.' },
            { nombre: 'El Palomar', descripcion: 'El Palomar se reparte entre Morón y Tres de Febrero, junto a la base aérea. Es una zona de casas donde atendemos puertas, portones y autos.' },
            { nombre: 'Villa Sarmiento', descripcion: 'Villa Sarmiento es una localidad chica de Morón, vecina de Haedo y Ramos Mejía, de casas familiares. Hacemos aperturas, reparaciones y cambios de combinación.' },
        ],
        intro: 'Morón es uno de los centros de Zona Oeste: un casco céntrico con comercios y edificios, y localidades residenciales como Castelar, Haedo, El Palomar y Villa Sarmiento.',
        viviendas: 'Atendemos casas con rejas y portones, departamentos en el centro y comercios. Los pedidos más frecuentes son aperturas por llaves perdidas, cambios de cilindro y refuerzo de cerraduras en puertas de calle.',
        serviciosDestacados: ['apertura-de-puertas', 'cambio-de-combinacion', 'cajas-fuertes'],
        faqs: [
            {
                pregunta: '¿Cambian el cilindro de la cerradura en el momento en Morón y Castelar?',
                respuesta: 'Sí, en general el cambio de cilindro se resuelve en la misma visita. Si tu cerradura usa una pieza poco habitual, te lo avisamos por WhatsApp.',
            },
        ],
    },
    {
        nombre: 'La Matanza',
        region: 'Zona Oeste',
        ubicacion: 'Partido de La Matanza',
        barrios: [
            { nombre: 'Ramos Mejía', descripcion: 'Ramos Mejía tiene un centro comercial muy fuerte sobre la avenida Rivadavia y la estación del Sarmiento. Abrimos locales, edificios y casas.' },
            { nombre: 'San Justo', descripcion: 'San Justo es la cabecera de La Matanza, con la municipalidad, comercios y barrios de casas. Salimos a cualquier hora para abrir o cambiar cerraduras.' },
            { nombre: 'Aldo Bonzi', descripcion: 'Aldo Bonzi es una localidad residencial de La Matanza, vecina de Tapiales. Abrimos puertas de casa, portones y autos.' },
            { nombre: 'Tapiales', descripcion: 'En Tapiales funciona el Mercado Central, con depósitos, comercios y casas alrededor. Abrimos portones, oficinas y viviendas.' },
            { nombre: 'Lomas del Mirador', descripcion: 'Lomas del Mirador limita con la Ciudad sobre la General Paz. Atendemos casas, departamentos y comercios.' },
            { nombre: 'Ciudad Evita', descripcion: 'Ciudad Evita es un barrio planificado de casas con jardín, famoso por su trazado. Mandanos la ubicación por WhatsApp y vamos directo.' },
        ],
        intro: 'La Matanza es el partido más poblado de la provincia. Atendemos sus localidades más cercanas a la General Paz: Ramos Mejía, San Justo, Lomas del Mirador, Tapiales, Aldo Bonzi y Ciudad Evita.',
        viviendas: 'En Ramos Mejía y San Justo trabajamos en comercios, edificios y casas; alrededor del Mercado Central, en portones y accesos de depósitos. Los pedidos más comunes son llaves perdidas y puertas de calle trabadas.',
        serviciosDestacados: ['apertura-de-puertas', 'cambio-de-combinacion', 'apertura-de-autos'],
        faqs: [
            {
                pregunta: 'Perdí las llaves de casa en San Justo, ¿conviene abrir y cambiar la combinación?',
                respuesta: 'Es lo más recomendable: si las llaves se perdieron con algún dato de tu dirección, cualquiera podría usarlas. Abrimos la puerta y cambiamos el cilindro o la combinación en la misma visita.',
            },
        ],
    },
    {
        nombre: 'Tres de Febrero',
        region: 'Zona Oeste',
        ubicacion: 'Partido de Tres de Febrero',
        barrios: [
            { nombre: 'Caseros', descripcion: 'Caseros es la cabecera de Tres de Febrero, con comercios y edificios alrededor de su estación. Abrimos locales, departamentos y casas.' },
            { nombre: 'Ciudad Jardín', nombreCompleto: 'Ciudad Jardín Lomas del Palomar', descripcion: 'Ciudad Jardín Lomas del Palomar es un barrio de calles curvas y casas con parque. Trabajamos con portones, puertas de entrada y cerraduras de seguridad.' },
            { nombre: 'Santos Lugares', descripcion: 'Santos Lugares es un barrio tranquilo de casas de Tres de Febrero. Abrimos puertas trabadas y cambiamos cilindros en el momento.' },
            { nombre: 'Sáenz Peña', descripcion: 'Sáenz Peña está pegada a la General Paz, en el límite con la Ciudad. Atendemos casas, comercios y autos.' },
            { nombre: 'Villa Bosch', descripcion: 'Villa Bosch es una localidad residencial de Tres de Febrero. Abrimos casas, rejas y portones a cualquier hora.' },
        ],
        intro: 'Tres de Febrero tiene a Caseros como cabecera y localidades residenciales como Santos Lugares, Sáenz Peña, Villa Bosch y Ciudad Jardín, varias de ellas pegadas a la Ciudad.',
        viviendas: 'Predominan las casas con rejas, portones y puertas de madera, con comercios y edificios alrededor de las estaciones. En Ciudad Jardín son frecuentes las puertas de seguridad en casas con parque.',
        serviciosDestacados: ['apertura-de-puertas', 'cambio-de-combinacion', 'puertas-blindadas'],
        faqs: [
            {
                pregunta: '¿Cambian cerraduras de portón en casas de Tres de Febrero?',
                respuesta: 'Sí. Abrimos, reparamos o reemplazamos cerraduras y cerrojos de portones y rejas, además de las de puertas de entrada. Lo evaluamos en el lugar según el tipo de portón.',
            },
        ],
    },
    {
        nombre: 'Caballito',
        region: 'Capital Federal',
        ubicacion: 'Comuna 6, CABA',
        barrios: [
            { nombre: 'Primera Junta', descripcion: 'Primera Junta, sobre Rivadavia y alrededor de la histórica estación de la Línea A, es una de las zonas más comerciales de Caballito. Atendemos locales y departamentos.' },
            { nombre: 'Parque Rivadavia', descripcion: 'La zona de Parque Rivadavia, con su feria de libros los fines de semana, tiene edificios y PH antiguos. Las urgencias típicas son puertas de departamento y de palier.' },
            { nombre: 'Cid Campeador', descripcion: 'La zona del monumento al Cid Campeador, en el cruce de avenidas del oeste de Caballito, tiene edificios altos y comercios. Trabajamos mucho con puertas blindadas.' },
            { nombre: 'Parque Centenario', descripcion: 'Alrededor de Parque Centenario, donde se cruzan Caballito, Almagro y Villa Crespo, hay edificios y PH. Atendemos aperturas, cambios de combinación y llaves rotas en el cilindro.' },
            { nombre: 'Acoyte', descripcion: 'La zona de la avenida Acoyte, con su estación de la Línea A, combina comercio de barrio con edificios de departamentos. Lo más habitual son cerraduras de palier gastadas y puertas de departamento que no abren.' },
        ],
        intro: 'Caballito, en el centro geográfico de la Ciudad, es un barrio muy denso con edificios de departamentos, PH antiguos y mucho comercio sobre Avenida Rivadavia y alrededor de Primera Junta.',
        viviendas: 'La mayoría de las urgencias son en departamentos y PH: puertas de entrada que no abren, cerraduras de palier gastadas y llaves rotas dentro del cilindro. También hacemos cambios de combinación cuando alguien se muda.',
        serviciosDestacados: ['apertura-de-puertas', 'cambio-de-combinacion', 'puertas-blindadas'],
        faqs: [
            {
                pregunta: 'Se me rompió la llave dentro de la cerradura en un PH de Caballito, ¿qué hago?',
                respuesta: 'No intentes sacarla con alicates porque puede quedar más adentro. Extraemos la parte rota y, si el cilindro quedó dañado, lo reemplazamos en el momento.',
            },
        ],
    },
    {
        nombre: 'Belgrano',
        region: 'Capital Federal',
        ubicacion: 'Comuna 13, CABA',
        barrios: [
            { nombre: 'Belgrano R', descripcion: 'Belgrano R es la zona de casonas y calles arboladas alrededor de la estación del Mitre. Muchas casas tienen puertas antiguas con cerraduras de varias vueltas que con el tiempo se endurecen.' },
            { nombre: 'Belgrano C', descripcion: 'Belgrano C, alrededor del cruce de Cabildo y Juramento, es el corazón comercial del barrio. Abrimos locales, oficinas y departamentos a cualquier hora.' },
            { nombre: 'Barrio Chino', nombreCompleto: 'Barrio Chino de Belgrano', descripcion: 'El Barrio Chino ocupa unas pocas cuadras sobre Arribeños y Mendoza, con comercios que abren temprano y cierran tarde. Si la persiana o la puerta del local no abre, lo resolvemos en el lugar.' },
            { nombre: 'Bajo Belgrano', descripcion: 'El Bajo Belgrano, entre las vías y la avenida Libertador, tiene edificios nuevos, clubes y casas. Trabajamos en puertas de departamento y portones de cochera.' },
        ],
        intro: 'Belgrano reúne realidades muy distintas: la avenida Cabildo llena de comercios, torres frente a las Barrancas, las casonas de Belgrano R y los edificios nuevos del Bajo Belgrano.',
        viviendas: 'Trabajamos tanto en puertas blindadas de torres y edificios como en cerraduras antiguas de casonas. En Cabildo y Juramento son frecuentes las aperturas y cambios de cilindro en locales y oficinas.',
        serviciosDestacados: ['puertas-blindadas', 'apertura-de-puertas', 'cambio-de-combinacion'],
        faqs: [
            {
                pregunta: 'Tengo una casona en Belgrano R con una cerradura antigua que cuesta girar, ¿hay que cambiarla?',
                respuesta: 'No siempre. Muchas cerraduras de varias vueltas se pueden limpiar, lubricar y ajustar. Si el mecanismo está gastado, buscamos un reemplazo que entre en el mismo calado para no dañar la puerta.',
            },
        ],
    },
    {
        nombre: 'Recoleta',
        region: 'Capital Federal',
        ubicacion: 'Comuna 2, CABA',
        barrios: [
            { nombre: 'La Isla', nombreCompleto: 'La Isla de Recoleta', descripcion: 'La Isla es la zona alta y residencial de Recoleta alrededor de Plaza Mitre, con edificios señoriales y cerraduras de alta seguridad. Abrimos sin dañar puertas blindadas ni marcos de madera.' },
            { nombre: 'Plaza Francia', descripcion: 'Alrededor de Plaza Francia y el Cementerio de la Recoleta hay edificios residenciales, hoteles y mucho movimiento de fin de semana. Atendemos departamentos y accesos de edificio.' },
            { nombre: 'Pueyrredón', nombreCompleto: 'Pueyrredón, Recoleta', descripcion: 'Sobre la avenida Pueyrredón, del lado de Recoleta, hay consultorios, comercios y edificios de departamentos. Hacemos aperturas de oficinas y viviendas y cambios de cilindro.' },
        ],
        intro: 'Recoleta es uno de los barrios más tradicionales de la Ciudad, con edificios señoriales, porteros y puertas de entrada macizas, desde La Isla y Plaza Francia hasta la avenida Pueyrredón. Barrio Norte lo cubrimos desde su propia página.',
        viviendas: 'Predominan los edificios antiguos con puertas de madera maciza, puertas de departamento blindadas y cerraduras de seguridad. Trabajamos con cuidado sobre carpinterías antiguas, que no conviene forzar.',
        serviciosDestacados: ['puertas-blindadas', 'apertura-de-puertas', 'cajas-fuertes'],
        faqs: [
            {
                pregunta: '¿Pueden abrir la puerta de un edificio antiguo de Recoleta sin dañar la madera?',
                respuesta: 'En la mayoría de los casos sí. Usamos técnicas de apertura no destructivas pensadas para carpinterías antiguas. Si la cerradura está rota por dentro, te explicamos las opciones en el lugar antes de tocar nada.',
            },
        ],
    },
    {
        nombre: 'Villa Urquiza',
        region: 'Capital Federal',
        ubicacion: 'Comuna 12, CABA',
        barrios: [
            { nombre: 'Urquiza Centro', nombreCompleto: 'Centro de Villa Urquiza', descripcion: 'El centro de Villa Urquiza, alrededor de Triunvirato y Monroe, concentra comercios y edificios nuevos. Atendemos departamentos, locales y cerraduras electrónicas.' },
            { nombre: 'DoHo', nombreCompleto: 'DoHo (Donado y Holmberg)', descripcion: 'DoHo, la zona de Donado y Holmberg, se llenó de edificios nuevos con cerraduras multipunto. Cuando se traban, hay que abrirlas con la herramienta justa para no dañar la puerta.' },
            { nombre: 'Villa Pueyrredón', descripcion: 'Villa Pueyrredón es un barrio de casas bajas y calles tranquilas en el norte de la Ciudad. Lo más común son portones, rejas y puertas de chapa que no abren.' },
            { nombre: 'Parque Chas', descripcion: 'Parque Chas es famoso por sus calles en círculo. Mandanos la ubicación por WhatsApp y vamos directo a tu puerta.' },
        ],
        intro: 'Villa Urquiza creció mucho en altura alrededor de Triunvirato y en la zona de Donado y Holmberg, pero conserva calles de casas bajas, igual que sus vecinos Villa Pueyrredón y Parque Chas.',
        viviendas: 'En los edificios nuevos son frecuentes las puertas con cerraduras multipunto y electrónicas; en las calles de casas trabajamos con rejas, portones y puertas de chapa o madera.',
        serviciosDestacados: ['apertura-de-puertas', 'puertas-blindadas', 'cambio-de-combinacion'],
        faqs: [
            {
                pregunta: 'La cerradura multipunto de mi departamento nuevo en Villa Urquiza se trabó, ¿la fuerzo?',
                respuesta: 'No. Forzar una multipunto suele torcer los pasadores y empeora el problema. Escribinos: la abrimos con herramientas específicas y revisamos por qué se trabó para que no vuelva a pasar.',
            },
        ],
    },
    {
        nombre: 'La Plata',
        region: 'La Plata y Gran La Plata',
        ubicacion: 'Partido de La Plata',
        barrios: [
            { nombre: 'City Bell', descripcion: 'City Bell, al norte del casco de La Plata, tiene casas con jardín y un centro comercial propio. Trabajamos en casas, portones y comercios.' },
            { nombre: 'Gonnet', descripcion: 'Manuel B. Gonnet, entre Ringuelet y City Bell, es una zona de casas amplias y arboladas. Son frecuentes las puertas de seguridad y los portones.' },
            { nombre: 'Villa Elisa', descripcion: 'Villa Elisa, en el extremo norte del partido de La Plata, es residencial y de casas con terreno. Atendemos aperturas, portones y autos.' },
            { nombre: 'Tolosa', descripcion: 'Tolosa es la localidad pegada al casco por el noroeste, una de las más antiguas de La Plata. Tiene casas viejas con cerraduras que se pueden reparar sin cambiar la puerta.' },
            { nombre: 'Los Hornos', descripcion: 'Los Hornos está al sudoeste del casco de La Plata, con barrios de casas. Las urgencias habituales son llaves perdidas y puertas de calle trabadas.' },
            { nombre: 'Casco Urbano', nombreCompleto: 'Casco Urbano de La Plata', descripcion: 'El Casco Urbano de La Plata, con sus diagonales y plazas cada seis cuadras, tiene muchos departamentos que se alquilan a estudiantes. Hacemos cambios de combinación entre inquilinos.' },
            { nombre: 'Ringuelet', descripcion: 'Ringuelet está al norte del casco de La Plata, entre Tolosa y Gonnet, con casas y comercios de barrio. Atendemos aperturas y cambios de cilindro.' },
            { nombre: 'Villa Elvira', descripcion: 'Villa Elvira está al este del casco de La Plata, con barrios de casas. Trabajamos en puertas de entrada, portones y autos.' },
        ],
        intro: 'La Plata combina el Casco Urbano, con su trazado de diagonales, edificios y muchos departamentos de estudiantes, con localidades de casas con jardín como City Bell, Gonnet y Villa Elisa.',
        viviendas: 'En el Casco Urbano son frecuentes los cambios de combinación entre inquilinos y las aperturas de departamentos; en City Bell, Gonnet y Villa Elisa trabajamos más en casas, portones y puertas de seguridad.',
        serviciosDestacados: ['cambio-de-combinacion', 'apertura-de-puertas', 'apertura-de-autos'],
        faqs: [
            {
                pregunta: 'Alquilo un departamento en el Casco Urbano de La Plata, ¿conviene cambiar la combinación al mudarme?',
                respuesta: 'Es lo más recomendable, porque no sabés cuántas copias de la llave anterior quedaron dando vueltas. Coordinalo con el propietario: el cambio de combinación es rápido y mucho más económico que cambiar la cerradura.',
            },
        ],
    },
];

// --- Nombre para mostrar en títulos (usa el nombre completo si existe) ---
export const nombreVisible = (barrio: Barrio) => barrio.nombreCompleto ?? barrio.nombre;

