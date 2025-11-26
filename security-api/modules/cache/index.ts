import * as NodeCache from 'node-cache';
const stdTTL: number = 1000; // Tiempo de vida por defecto del caché en segundos
export /*bundle*/ const cache = new NodeCache({ stdTTL });
