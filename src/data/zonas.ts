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
            { nombre: 'Las Lomitas' },
            { nombre: 'Banfield' },
            { nombre: 'Temperley' },
            { nombre: 'Turdera' },
            { nombre: 'Llavallol' },
            { nombre: 'Parque Barón' },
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
            { nombre: 'Canning' },
            { nombre: 'Tristán Suárez' },
            { nombre: 'La Unión' },
            { nombre: 'Carlos Spegazzini' },
            { nombre: 'Aeropuerto', nombreCompleto: 'Aeropuerto de Ezeiza' },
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
            { nombre: 'Palermo Soho' },
            { nombre: 'Palermo Hollywood' },
            { nombre: 'Las Cañitas' },
            { nombre: 'Barrio Norte' },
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
            { nombre: 'Acassuso' },
            { nombre: 'Beccar' },
            { nombre: 'Boulogne' },
            { nombre: 'Martínez' },
            { nombre: 'Villa Adelina' },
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
            { nombre: 'Adrogué' },
            { nombre: 'Burzaco' },
            { nombre: 'Claypole' },
            { nombre: 'Longchamps' },
            { nombre: 'Rafael Calzada' },
            { nombre: 'José Mármol' },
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
            { nombre: 'Quilmes Centro' },
            { nombre: 'Bernal' },
            { nombre: 'Ezpeleta' },
            { nombre: 'San Francisco Solano' },
            { nombre: 'Don Bosco' },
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
        nombre: 'Vicente López',
        region: 'Zona Norte',
        ubicacion: 'Partido de Vicente López',
        barrios: [
            { nombre: 'Olivos' },
            { nombre: 'Florida' },
            { nombre: 'La Lucila' },
            { nombre: 'Munro' },
            { nombre: 'Villa Martelli' },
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
        nombre: 'Morón',
        region: 'Zona Oeste',
        ubicacion: 'Partido de Morón',
        barrios: [
            { nombre: 'Morón Centro' },
            { nombre: 'Castelar' },
            { nombre: 'Haedo' },
            { nombre: 'El Palomar' },
            { nombre: 'Villa Sarmiento' },
        ],
        intro: 'Morón es uno de los centros de Zona Oeste: un casco céntrico con comercios y edificios, y localidades residenciales como Castelar, Haedo, El Palomar y Villa Sarmiento.',
        viviendas: 'Atendemos casas con rejas y portones, departamentos en el centro y comercios. Los pedidos más frecuentes son aperturas por llaves perdidas, cambios de cilindro y refuerzo de cerraduras en puertas de calle.',
        serviciosDestacados: ['apertura-de-puertas', 'cambio-de-combinacion', 'cajas-fuertes'],
        faqs: [
            {
                pregunta: '¿Cambian el cilindro de la cerradura en el momento en Morón y Castelar?',
                respuesta: 'Sí, en general el cambio de cilindro se resuelve en la misma visita. Si tu cerradura usa una pieza poco habitual, te lo avisamos antes de ir para que no haya sorpresas.',
            },
        ],
    },
    {
        nombre: 'Caballito',
        region: 'Capital Federal',
        ubicacion: 'Comuna 6, CABA',
        barrios: [
            { nombre: 'Primera Junta' },
            { nombre: 'Parque Rivadavia' },
            { nombre: 'Cid Campeador' },
            { nombre: 'Parque Centenario' },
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
        nombre: 'La Plata',
        region: 'La Plata y Gran La Plata',
        ubicacion: 'Partido de La Plata',
        barrios: [
            { nombre: 'City Bell' },
            { nombre: 'Gonnet' },
            { nombre: 'Villa Elisa' },
            { nombre: 'Tolosa' },
            { nombre: 'Los Hornos' },
            { nombre: 'Casco Urbano', nombreCompleto: 'Casco Urbano de La Plata' },
            { nombre: 'Ringuelet' },
            { nombre: 'Villa Elvira' },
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

// --- Agrupación para la sección "Zonas donde trabajamos" (orden en que se muestran) ---
export const gruposDeZonas = ['CABA', 'Zona Norte', 'Zona Oeste', 'Zona Sur', 'La Plata'] as const;
export type GrupoZona = typeof gruposDeZonas[number];

const grupoPorRegion: Record<string, GrupoZona> = {
    'Capital Federal': 'CABA',
    'Zona Norte': 'Zona Norte',
    'Zona Oeste': 'Zona Oeste',
    'Zona Sur': 'Zona Sur',
    'Ezeiza y alrededores': 'Zona Sur',
    'La Plata y Gran La Plata': 'La Plata',
};

export const grupoDeZona = (zona: Zona): GrupoZona => grupoPorRegion[zona.region] ?? 'Zona Sur';
