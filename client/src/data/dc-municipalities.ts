// Washington DC neighborhoods as municipalities — 21 entries
// URL structure: /district-of-columbia/district-of-columbia/{neighborhood-slug}

export interface DCMunicipality {
  county: string;
  countySlug: string;
  name: string;
  slug: string;
  cls: string;
}

export const DC_MUNICIPALITIES: DCMunicipality[] = [
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Adams Morgan",slug:"adams-morgan",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Anacostia",slug:"anacostia",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Brookland",slug:"brookland",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Capitol Hill",slug:"capitol-hill",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Columbia Heights",slug:"columbia-heights",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Congress Heights",slug:"congress-heights",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Downtown",slug:"downtown",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Dupont Circle",slug:"dupont-circle",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Foggy Bottom",slug:"foggy-bottom",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Georgetown",slug:"georgetown",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Ivy City",slug:"ivy-city",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Logan Circle",slug:"logan-circle",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Mount Pleasant",slug:"mount-pleasant",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Mount Vernon Square",slug:"mount-vernon-square",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"National Mall",slug:"national-mall",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Navy Yard",slug:"navy-yard",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"NoMa & Union Market",slug:"noma-union-market",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Penn Quarter & Chinatown",slug:"penn-quarter-chinatown",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Petworth",slug:"petworth",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Shaw",slug:"shaw",cls:"Neighborhood"},
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Southwest & The Wharf",slug:"southwest-the-wharf",cls:"Neighborhood"}
];

export const DC_MUN_MAP: Record<string, Record<string, DCMunicipality>> = {};
for (const m of DC_MUNICIPALITIES) {
  if (!DC_MUN_MAP[m.countySlug]) DC_MUN_MAP[m.countySlug] = {};
  DC_MUN_MAP[m.countySlug][m.slug] = m;
}
