import { rows as sudirman } from './sudirman.js';
import { rows as kotaTua } from './kota-tua.js';
import { rows as kuningan } from './kuningan.js';
import { rows as utara } from './utara.js';
import { rows as bekasi } from './bekasi.js';
import { rows as bogor } from './bogor.js';

// Landmarks beyond Jabodetabek are in ../wilayah and only load near the camera.
// Rows inside Jakarta also clear the buildings of the city centre map.
export const areas={sudirman,'kota-tua':kotaTua,kuningan,utara,bekasi,bogor};
export const inJakarta=[...sudirman,...kotaTua,...kuningan,...utara],around=[...bekasi,...bogor];
