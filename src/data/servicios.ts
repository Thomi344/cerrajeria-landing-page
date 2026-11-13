// ---- Información de los servicios (cada uno genera su página en /servicios/<slug>/) ----

// src/data/servicios.ts

export interface Servicio {
    slug: string;
    titulo: string;           // --- Nombre corto (tarjetas y menús) ---
    h1: string;
    metaTitle: string;
    metaDescription: string;
    resumen: string;          // --- Texto de la tarjeta en la home ---
    icono: string;            // --- Path del SVG (stroke) ---
    intro: string[];          // --- Párrafos de introducción ---
    cuandoLlamar: string[];   // --- Situaciones típicas ---
    comoTrabajamos: { titulo: string; texto: string }[];
    faqs: { pregunta: string; respuesta: string }[];
}

export const servicios: Servicio[] = [
    {
        slug: 'apertura-de-puertas',
        titulo: 'Apertura de Puertas',
        h1: 'Apertura de puertas sin romper, las 24 horas',
        metaTitle: 'Apertura de Puertas sin Romper 24hs en CABA y GBA | Wally',
        metaDescription: '¿Te quedaste afuera? Abrimos puertas de casas, departamentos y comercios sin romper la cerradura, las 24 horas en CABA y GBA. Presupuesto antes de ir.',
        resumen: 'Abrimos puertas comunes y de seguridad con técnicas no destructivas. Trabajamos con cerraduras Acytra, Trabex, Kallay y Privé.',
        icono: 'M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z',
        intro: [
            'Quedarse afuera de casa es una de las urgencias más comunes: llaves olvidadas adentro, perdidas o una cerradura que dejó de girar. En la mayoría de los casos la puerta se puede abrir sin romper nada.',
            'Usamos técnicas de apertura no destructivas que respetan la cerradura y el marco. Si al revisar la cerradura vemos que hay que reemplazar alguna pieza, te lo explicamos y te pasamos el precio antes de seguir.',
        ],
        cuandoLlamar: [
            'Te quedaste afuera con las llaves adentro.',
            'Perdiste las llaves o te las robaron.',
            'La llave gira en falso o la cerradura se trabó.',
            'Se rompió la llave dentro del cilindro.',
            'La puerta cerró con la llave puesta del lado de adentro.',
        ],
        comoTrabajamos: [
            { titulo: 'Nos contás qué pasó', texto: 'Por WhatsApp o teléfono nos decís el tipo de puerta y cerradura. Con eso te damos un precio aproximado antes de salir.' },
            { titulo: 'Abrimos sin romper', texto: 'En el lugar revisamos la cerradura y elegimos la técnica de apertura que no daña la puerta ni el marco.' },
            { titulo: 'Dejamos todo funcionando', texto: 'Si la cerradura quedó gastada o perdiste las llaves, te ofrecemos cambiar la combinación para que nadie más pueda entrar.' },
        ],
        faqs: [
            {
                pregunta: '¿Siempre se puede abrir una puerta sin romper la cerradura?',
                respuesta: 'En la gran mayoría de los casos sí. Solo cuando la cerradura ya está rota por dentro o fue forzada puede ser necesario reemplazar alguna pieza, y en ese caso te lo avisamos antes.',
            },
            {
                pregunta: 'Después de abrir, ¿tengo que cambiar la cerradura?',
                respuesta: 'Si tenés tus llaves y la cerradura funciona bien, no. Si perdiste las llaves o te las robaron, lo recomendable es un cambio de combinación para que esas llaves dejen de servir.',
            },
        ],
    },
    {
        slug: 'apertura-de-autos',
        titulo: 'Apertura de Autos',
        h1: 'Apertura de autos sin daños, las 24 horas',
        metaTitle: 'Apertura de Autos 24hs en CABA y GBA | Cerrajería Wally',
        metaDescription: '¿Dejaste las llaves adentro del auto? Abrimos autos y baúles sin romper vidrios ni rayar la pintura, las 24 horas en CABA y GBA.',
        resumen: 'Abrimos autos y baúles sin romper vidrios ni rayar la pintura. También destrabamos volantes y reparamos tambores de arranque.',
        icono: 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12',
        intro: [
            'Dejar las llaves adentro del auto o en el baúl le pasa a cualquiera. Lo importante es no forzar la puerta ni romper un vidrio: casi siempre sale más caro que llamar a un cerrajero.',
            'Abrimos el vehículo con herramientas específicas de apertura automotor, sin rayar la pintura ni doblar el marco de la puerta. También resolvemos volantes trabados y tambores de arranque que no giran.',
        ],
        cuandoLlamar: [
            'Las llaves quedaron adentro del auto o en el baúl.',
            'Perdiste la única llave del auto.',
            'El volante quedó trabado y la llave no gira.',
            'El tambor de la puerta o del arranque está gastado.',
            'Se partió la llave dentro de la cerradura del auto.',
        ],
        comoTrabajamos: [
            { titulo: 'Nos pasás marca y modelo', texto: 'Con la marca, el modelo y el año del auto sabemos qué herramienta llevar y te damos un precio aproximado.' },
            { titulo: 'Vamos a donde estés', texto: 'Trabajamos en la calle, en tu casa o en un estacionamiento, las 24 horas.' },
            { titulo: 'Abrimos sin daños', texto: 'Usamos herramientas de apertura automotor que no rompen vidrios ni burletes.' },
        ],
        faqs: [
            {
                pregunta: '¿Abren cualquier marca de auto?',
                respuesta: 'Trabajamos con la mayoría de las marcas y modelos que circulan en Argentina. Pasanos la marca, el modelo y el año y te confirmamos antes de ir.',
            },
            {
                pregunta: 'Perdí la única llave del auto, ¿pueden hacerme una nueva?',
                respuesta: 'En muchos modelos sí. Si la llave es codificada o tiene telemando, mirá el servicio de llaves codificadas: te explicamos qué se necesita para hacer la copia.',
            },
        ],
    },
    {
        slug: 'cambio-de-combinacion',
        titulo: 'Cambio de Combinación',
        h1: 'Cambio de combinación y de cerraduras',
        metaTitle: 'Cambio de Combinación de Cerraduras en CABA y GBA | Wally',
        metaDescription: 'Cambiamos la combinación o el cilindro de tu cerradura para que las llaves viejas dejen de funcionar. Mudanzas, robos o llaves perdidas. CABA y GBA.',
        resumen: 'Cambiamos la combinación o el cilindro para que las llaves perdidas o viejas dejen de abrir tu puerta. Instalamos cerrojos y cerraduras multipunto.',
        icono: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z',
        intro: [
            'Cuando te mudás, perdés las llaves o te las roban, no hace falta cambiar toda la cerradura. Cambiar la combinación o el cilindro (tambor) alcanza para que las llaves anteriores dejen de abrir la puerta.',
            'Es una solución más rápida y económica que reemplazar la cerradura completa. Si tu cerradura ya está gastada o querés más seguridad, también instalamos cerrojos adicionales y cerraduras multipunto.',
        ],
        cuandoLlamar: [
            'Te mudaste a una casa o departamento alquilado.',
            'Perdiste las llaves o te robaron la cartera o la mochila.',
            'Cambió el personal de tu comercio.',
            'Querés que una sola llave abra varias puertas.',
            'La cerradura está gastada y la llave entra con dificultad.',
        ],
        comoTrabajamos: [
            { titulo: 'Revisamos tu cerradura', texto: 'Vemos la marca y el modelo para saber si conviene cambiar la combinación, el cilindro o la cerradura entera.' },
            { titulo: 'Te pasamos el presupuesto', texto: 'Antes de empezar sabés cuánto vas a pagar y cuántas llaves nuevas te quedan.' },
            { titulo: 'Te entregamos las llaves nuevas', texto: 'Probamos la cerradura con vos y te entregamos el juego de llaves nuevo.' },
        ],
        faqs: [
            {
                pregunta: '¿Qué diferencia hay entre cambiar la combinación y cambiar la cerradura?',
                respuesta: 'Al cambiar la combinación se modifica el mecanismo interno para que funcione con llaves nuevas; la cerradura queda en la puerta. Cambiar la cerradura implica reemplazarla entera, algo necesario solo si está rota o si querés pasar a un modelo de más seguridad.',
            },
            {
                pregunta: '¿Pueden hacer que una sola llave abra todas las puertas?',
                respuesta: 'Si las cerraduras son compatibles, sí. Lo revisamos en el lugar y te decimos qué se puede unificar.',
            },
        ],
    },
    {
        slug: 'puertas-blindadas',
        titulo: 'Puertas Blindadas',
        h1: 'Cerrajería para puertas blindadas y Pentágono',
        metaTitle: 'Cerrajero de Puertas Blindadas y Pentágono 24hs | Wally',
        metaDescription: 'Apertura, reparación y cambio de combinación de puertas blindadas, Pentágono y cerraduras multipunto en CABA y GBA. Atención las 24 horas.',
        resumen: 'Apertura, reparación y cambio de combinación de puertas blindadas, Pentágono y cerraduras multipunto.',
        icono: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
        intro: [
            'Las puertas blindadas y las de tipo Pentágono tienen cerraduras de seguridad con varios puntos de cierre. Cuando fallan, intentar forzarlas puede dañar el blindaje y encarecer mucho la reparación.',
            'Abrimos, reparamos y cambiamos la combinación de este tipo de puertas, cuidando el blindaje y el marco. También reemplazamos cilindros por modelos de mayor seguridad.',
        ],
        cuandoLlamar: [
            'La puerta blindada no abre o la llave no gira.',
            'Los cerrojos no salen o no entran del todo.',
            'Perdiste la llave de una cerradura de seguridad.',
            'Querés cambiar la combinación de una puerta Pentágono.',
            'Querés reforzar la cerradura con un cilindro de mayor seguridad.',
        ],
        comoTrabajamos: [
            { titulo: 'Identificamos la cerradura', texto: 'Cada marca y modelo de puerta de seguridad tiene su mecanismo. Con una foto de la cerradura podemos orientarte antes de ir.' },
            { titulo: 'Apertura cuidando el blindaje', texto: 'Priorizamos técnicas no destructivas para no dañar la estructura de la puerta.' },
            { titulo: 'Reparación o cambio', texto: 'Si la cerradura tiene arreglo, la reparamos; si no, te ofrecemos opciones de reemplazo con precio claro.' },
        ],
        faqs: [
            {
                pregunta: '¿Se puede cambiar la combinación de una puerta Pentágono?',
                respuesta: 'Sí. En la mayoría de los modelos se puede cambiar la combinación o el cilindro sin reemplazar la cerradura completa.',
            },
            {
                pregunta: '¿Abrir una puerta blindada la daña?',
                respuesta: 'Con técnicas no destructivas, normalmente no. Si la cerradura está rota por dentro, te explicamos qué hay que hacer antes de intervenir.',
            },
        ],
    },
    {
        slug: 'cajas-fuertes',
        titulo: 'Cajas Fuertes',
        h1: 'Apertura y service de cajas fuertes',
        metaTitle: 'Apertura de Cajas Fuertes en CABA y GBA | Cerrajería Wally',
        metaDescription: '¿Olvidaste la clave o perdiste la llave de la caja fuerte? Apertura, cambio de clave y service de cajas fuertes para hogares y comercios en CABA y GBA.',
        resumen: 'Apertura de cajas fuertes por olvido de clave o pérdida de llave, cambio de combinación y service de mecanismos.',
        icono: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
        intro: [
            'Olvidarse la clave de una caja fuerte o perder su llave es más común de lo que parece, sobre todo en cajas que se usan poco. También pasa que el teclado electrónico deja de responder por las pilas o por un desperfecto.',
            'Abrimos cajas fuertes de hogares y comercios, cambiamos combinaciones y hacemos el service del mecanismo. Para abrir una caja fuerte te vamos a pedir que acredites que sos el dueño o responsable.',
        ],
        cuandoLlamar: [
            'Olvidaste la combinación o la clave.',
            'Perdiste la llave de la caja fuerte.',
            'El teclado electrónico no responde.',
            'La manija gira pero la puerta no abre.',
            'Querés cambiar la clave después de una mudanza o un cambio de personal.',
        ],
        comoTrabajamos: [
            { titulo: 'Nos mandás una foto', texto: 'Con una foto de la caja fuerte (marca, tipo de cerradura) te orientamos sobre la apertura.' },
            { titulo: 'Verificamos la titularidad', texto: 'Por seguridad, antes de abrir confirmamos que la caja es tuya o que tenés autorización.' },
            { titulo: 'Apertura y puesta a punto', texto: 'Abrimos la caja y, si hace falta, cambiamos la clave o reparamos el mecanismo.' },
        ],
        faqs: [
            {
                pregunta: '¿Se puede abrir una caja fuerte sin romperla?',
                respuesta: 'Depende del modelo y del problema. En muchas cajas electrónicas y de llave la apertura se hace sin dañarlas; en cajas de alta seguridad a veces hay que intervenir la puerta. Te lo explicamos antes de empezar.',
            },
            {
                pregunta: '¿Qué necesito para que me abran la caja fuerte?',
                respuesta: 'Que estés presente y puedas acreditar que la caja es tuya o que tenés autorización, por ejemplo siendo el titular del domicilio o del comercio.',
            },
        ],
    },
    {
        slug: 'llaves-codificadas',
        titulo: 'Llaves Codificadas',
        h1: 'Copias de llaves codificadas y telemandos',
        metaTitle: 'Llaves Codificadas y Telemandos para Autos | Cerrajería Wally',
        metaDescription: 'Copias de llaves codificadas, telemandos y carcasas para autos en CABA y GBA. Te decimos qué necesitás según la marca y el modelo de tu auto.',
        resumen: 'Copias de llaves codificadas y telemandos para autos, cambio de carcasas y reparación de tambores.',
        icono: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z',
        intro: [
            'La mayoría de los autos modernos usan llaves con chip (codificadas): aunque una copia tenga el mismo corte, el auto no arranca si el chip no está programado.',
            'Hacemos copias de llaves codificadas y telemandos, cambiamos carcasas rotas y reparamos tambores. Según la marca y el modelo te decimos qué se puede hacer y qué necesitás llevar.',
        ],
        cuandoLlamar: [
            'Querés una copia de la llave de tu auto.',
            'Perdiste una llave y te quedó una sola.',
            'El telemando dejó de abrir el auto.',
            'Se rompió la carcasa de la llave.',
            'La llave entra pero el auto no arranca.',
        ],
        comoTrabajamos: [
            { titulo: 'Marca, modelo y año', texto: 'Con esos datos sabemos qué tipo de llave lleva tu auto y qué equipo necesitamos.' },
            { titulo: 'Copia y programación', texto: 'Cortamos la llave y programamos el chip o el telemando para que funcione con tu auto.' },
            { titulo: 'Prueba final', texto: 'Probamos apertura y arranque con vos antes de terminar.' },
        ],
        faqs: [
            {
                pregunta: '¿Por qué mi copia de llave abre la puerta pero el auto no arranca?',
                respuesta: 'Porque probablemente tu auto usa llave codificada. La copia tiene el corte correcto pero no el chip programado, que es lo que habilita el arranque.',
            },
            {
                pregunta: '¿Necesito la llave original para hacer una copia?',
                respuesta: 'Tener una llave que funcione simplifica mucho el trabajo. Si perdiste todas, consultanos con la marca y el modelo para ver las opciones.',
            },
        ],
    },
];

export const urlServicio = (slug: string) => `/servicios/${slug}/`;
export const buscarServicio = (slug: string) => servicios.find((s) => s.slug === slug);
