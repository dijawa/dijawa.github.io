import { rows as sudirman } from './sudirman.js';
import { rows as kotaTua } from './kota-tua.js';
import { rows as kuningan } from './kuningan.js';
import { rows as utara } from './utara.js';
import { rows as bekasi } from './bekasi.js';
import { rows as bogor } from './bogor.js';
import { rows as bandung } from './bandung.js';
import { rows as cirebon } from './cirebon.js';

// Rows inside Jakarta also clear the buildings of the city centre map.
export const areas={sudirman,'kota-tua':kotaTua,kuningan,utara,bekasi,bogor,bandung,cirebon};
export const inJakarta=[...sudirman,...kotaTua,...kuningan,...utara],around=[...bekasi,...bogor,...bandung,...cirebon];
