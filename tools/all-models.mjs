// For the checks: the landmarks of every region from their source, without a browser.
import { readdirSync } from 'node:fs';
import { attach } from '../src/models/regional-models.js';

const folder=new URL('../src/models/wilayah/',import.meta.url);
export const regionFiles=readdirSync(folder).filter(f=>f.endsWith('.js')).sort();

export async function regional(sites) {
  const areas={};
  for(const file of regionFiles)areas[file.slice(0,-3)]=(await import(new URL(file,folder))).rows;
  for(const rows of Object.values(areas))attach(rows,sites);
  return areas;
}
