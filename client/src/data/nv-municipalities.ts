// Nevada municipalities — 19 cities
// Generated from 2020 census data

export interface NVMunicipality {
  county: string;
  countySlug: string;
  name: string;
  slug: string;
  cls: string;
}

export const NV_MUNICIPALITIES: NVMunicipality[] = [
  {county:"Clark",countySlug:"clark",name:"Boulder City",slug:"boulder-city",cls:"City"},
  {county:"Lincoln",countySlug:"lincoln",name:"Caliente",slug:"caliente",cls:"City"},
  {county:"Elko",countySlug:"elko",name:"Carlin",slug:"carlin",cls:"City"},
  {county:"Carson City",countySlug:"carson-city",name:"Carson City",slug:"carson-city",cls:"City"},
  {county:"Elko",countySlug:"elko",name:"Elko",slug:"elko",cls:"City"},
  {county:"White Pine",countySlug:"white-pine",name:"Ely",slug:"ely",cls:"City"},
  {county:"Churchill",countySlug:"churchill",name:"Fallon",slug:"fallon",cls:"City"},
  {county:"Lyon",countySlug:"lyon",name:"Fernley",slug:"fernley",cls:"City"},
  {county:"Clark",countySlug:"clark",name:"Henderson",slug:"henderson",cls:"City"},
  {county:"Clark",countySlug:"clark",name:"Las Vegas",slug:"las-vegas",cls:"City"},
  {county:"Pershing",countySlug:"pershing",name:"Lovelock",slug:"lovelock",cls:"City"},
  {county:"Clark",countySlug:"clark",name:"Mesquite",slug:"mesquite",cls:"City"},
  {county:"Clark",countySlug:"clark",name:"North Las Vegas",slug:"north-las-vegas",cls:"City"},
  {county:"Washoe",countySlug:"washoe",name:"Reno",slug:"reno",cls:"City"},
  {county:"Washoe",countySlug:"washoe",name:"Sparks",slug:"sparks",cls:"City"},
  {county:"Elko",countySlug:"elko",name:"Wells",slug:"wells",cls:"City"},
  {county:"Elko",countySlug:"elko",name:"West Wendover",slug:"west-wendover",cls:"City"},
  {county:"Humboldt",countySlug:"humboldt",name:"Winnemucca",slug:"winnemucca",cls:"City"},
  {county:"Lyon",countySlug:"lyon",name:"Yerington",slug:"yerington",cls:"City"},
];

export const NV_MUN_MAP: Record<string, Record<string, NVMunicipality>> = {};
for (const m of NV_MUNICIPALITIES) {
  if (!NV_MUN_MAP[m.countySlug]) NV_MUN_MAP[m.countySlug] = {};
  NV_MUN_MAP[m.countySlug][m.slug] = m;
}
