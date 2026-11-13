// ---- Datos del negocio (señales de confianza y schema) ----

// src/data/negocio.ts
// Completá estos campos SOLO con datos reales y verificables.
// Si un campo queda vacío, el sitio no muestra esa afirmación.

export const NEGOCIO = {
    nombre: 'Cerrajería Wally',

    // --- Link público del Perfil de Empresa de Google (ej: https://g.page/r/...) ---
    googleBusinessUrl: '',

    // --- Número de matrícula, si existe. Si está vacío no se dice "matriculados" ---
    matricula: '',

    // --- Cantidad de clientes atendidos, solo si hay registro (ej: '500') ---
    clientesAtendidos: '',

    redes: {
        instagram: 'https://www.instagram.com/cerrajeria_wally/',
        facebook: 'https://www.facebook.com/p/Cerrajeria-Wally-61584870712647/',
        tiktok: 'https://www.tiktok.com/@cerrajeria_wally',
    },
};

// --- Lista de perfiles oficiales para el schema (sameAs) ---
export const perfilesOficiales = [
    NEGOCIO.redes.instagram,
    NEGOCIO.redes.facebook,
    NEGOCIO.redes.tiktok,
    NEGOCIO.googleBusinessUrl,
].filter(Boolean);
