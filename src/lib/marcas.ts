// Detecta la marca de un caso a partir de su título (y descripción).
// Para agregar un modelo nuevo, añádelo a la lista de palabras de su marca.
export const MARCAS: Record<string, string[]> = {
  Volkswagen: ['volkswagen', 'vw', 'passat', 'jetta', 'vento', 'beatle', 'beetle', 'polo', 'golf', 'tiguan', 'routan'],
  Audi: ['audi'],
  Nissan: ['nissan', 'murano', 'kick', 'rogue', 'sentra', 'versa', 'x-trail', 'xtrail', 'altima'],
  Mazda: ['mazda', 'cx-3', 'cx-5', 'cx-9'],
  Chevrolet: ['chevrolet', 'cavalier', 'equinox', 'colorado', 'suburban', 'aveo', 'trax'],
  Ford: ['ford', 'focus', 'f-150', 'f150', 'escape', 'fiesta', 'explorer'],
  Honda: ['honda', 'accord', 'civic', 'cr-v', 'crv', 'odyssey', 'odisey'],
  Jeep: ['jeep', 'cherokee', 'cheroke', 'wrangler', 'patriot', 'compass'],
  Dodge: ['dodge', 'dakota', 'ram'],
  Toyota: ['toyota', 'corolla', 'camry', 'c-hr', 'rav4'],
  BMW: ['bmw'],
  'Mercedes-Benz': ['mercedes', 'benz', 'cla'],
};

export function detectarMarca(texto: string): string {
  const t = texto.toLowerCase();
  for (const [marca, claves] of Object.entries(MARCAS)) {
    if (claves.some((c) => new RegExp(`(^|[^a-z0-9])${c.replace(/[-]/g, '\\-')}([^a-z0-9]|$)`).test(t))) {
      return marca;
    }
  }
  return 'Otras';
}
