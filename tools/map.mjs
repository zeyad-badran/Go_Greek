// Bakes the world outline used on the Locations page.
import {geoNaturalEarth1,geoPath} from 'd3-geo'; import {feature} from 'topojson-client'; import fs from 'fs';
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json'));
export const proj=geoNaturalEarth1().fitExtent([[0,0],[1000,500]],{type:'Sphere'});
const land=feature(w,w.objects.land); if(land.features) land.features=land.features;
const p=geoPath(proj).digits(1);
fs.writeFileSync('src/world.json',JSON.stringify({d:p(land)})); console.log(fs.statSync('src/world.json').size);
