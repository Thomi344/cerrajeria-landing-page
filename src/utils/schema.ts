// ---- Helpers para datos estructurados (JSON-LD) ----

export interface Miga {
    nombre: string;
    href: string; // --- Ruta relativa (ej: /zonas-de-cobertura/) ---
}

// --- ID del negocio: lo usan los demás schemas para referenciar al Locksmith del Layout ---
export const idNegocio = (site: URL | undefined) => new URL('/#negocio', site).href;

export const breadcrumbSchema = (migas: Miga[], site: URL | undefined) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": migas.map((miga, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": miga.nombre,
        "item": new URL(miga.href, site).href,
    })),
});

export const servicioSchema = (
    { nombre, descripcion, url, areaServed }: { nombre: string; descripcion: string; url: string; areaServed: string | string[] },
    site: URL | undefined,
) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": nombre,
    "serviceType": "Cerrajería",
    "description": descripcion,
    "url": new URL(url, site).href,
    "provider": { "@id": idNegocio(site) },
    "areaServed": (Array.isArray(areaServed) ? areaServed : [areaServed]).map((nombreLugar) => ({
        "@type": "Place",
        "name": nombreLugar,
    })),
});
