// Washington DC municipalities — 1 entry (Washington is both the city and the district)
// URL: /district-of-columbia/district-of-columbia/washington

export interface DCMunicipality {
  county: string;
  countySlug: string;
  name: string;
  slug: string;
  cls: string;
}

export const DC_MUNICIPALITIES: DCMunicipality[] = [
  {county:"District of Columbia",countySlug:"district-of-columbia",name:"Washington",slug:"washington",cls:"City"}
];

export const DC_MUN_MAP: Record<string, Record<string, DCMunicipality>> = {};
for (const m of DC_MUNICIPALITIES) {
  if (!DC_MUN_MAP[m.countySlug]) DC_MUN_MAP[m.countySlug] = {};
  DC_MUN_MAP[m.countySlug][m.slug] = m;
}
