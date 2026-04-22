// Puerto Rico municipalities — 78 municipalities
// In PR, municipalities serve as both county and city equivalents
// URL structure: /puerto-rico/{municipality-slug}/{municipality-slug}

export interface PRMunicipality {
  county: string;
  countySlug: string;
  name: string;
  slug: string;
  cls: string;
}

export const PR_MUNICIPALITIES: PRMunicipality[] = [
  {county:"Adjuntas",countySlug:"adjuntas",name:"Adjuntas",slug:"adjuntas",cls:"City"},
  {county:"Aguada",countySlug:"aguada",name:"Aguada",slug:"aguada",cls:"City"},
  {county:"Aguadilla",countySlug:"aguadilla",name:"Aguadilla",slug:"aguadilla",cls:"City"},
  {county:"Aguas Buenas",countySlug:"aguas-buenas",name:"Aguas Buenas",slug:"aguas-buenas",cls:"City"},
  {county:"Aibonito",countySlug:"aibonito",name:"Aibonito",slug:"aibonito",cls:"City"},
  {county:"Añasco",countySlug:"anasco",name:"Añasco",slug:"anasco",cls:"City"},
  {county:"Arecibo",countySlug:"arecibo",name:"Arecibo",slug:"arecibo",cls:"City"},
  {county:"Arroyo",countySlug:"arroyo",name:"Arroyo",slug:"arroyo",cls:"City"},
  {county:"Barceloneta",countySlug:"barceloneta",name:"Barceloneta",slug:"barceloneta",cls:"City"},
  {county:"Barranquitas",countySlug:"barranquitas",name:"Barranquitas",slug:"barranquitas",cls:"City"},
  {county:"Bayamón",countySlug:"bayamon",name:"Bayamón",slug:"bayamon",cls:"City"},
  {county:"Cabo Rojo",countySlug:"cabo-rojo",name:"Cabo Rojo",slug:"cabo-rojo",cls:"City"},
  {county:"Caguas",countySlug:"caguas",name:"Caguas",slug:"caguas",cls:"City"},
  {county:"Camuy",countySlug:"camuy",name:"Camuy",slug:"camuy",cls:"City"},
  {county:"Canóvanas",countySlug:"canovanas",name:"Canóvanas",slug:"canovanas",cls:"City"},
  {county:"Carolina",countySlug:"carolina",name:"Carolina",slug:"carolina",cls:"City"},
  {county:"Cataño",countySlug:"catano",name:"Cataño",slug:"catano",cls:"City"},
  {county:"Cayey",countySlug:"cayey",name:"Cayey",slug:"cayey",cls:"City"},
  {county:"Ceiba",countySlug:"ceiba",name:"Ceiba",slug:"ceiba",cls:"City"},
  {county:"Ciales",countySlug:"ciales",name:"Ciales",slug:"ciales",cls:"City"},
  {county:"Cidra",countySlug:"cidra",name:"Cidra",slug:"cidra",cls:"City"},
  {county:"Coamo",countySlug:"coamo",name:"Coamo",slug:"coamo",cls:"City"},
  {county:"Comerío",countySlug:"comerio",name:"Comerío",slug:"comerio",cls:"City"},
  {county:"Corozal",countySlug:"corozal",name:"Corozal",slug:"corozal",cls:"City"},
  {county:"Culebra",countySlug:"culebra",name:"Culebra",slug:"culebra",cls:"City"},
  {county:"Dorado",countySlug:"dorado",name:"Dorado",slug:"dorado",cls:"City"},
  {county:"Fajardo",countySlug:"fajardo",name:"Fajardo",slug:"fajardo",cls:"City"},
  {county:"Florida",countySlug:"florida",name:"Florida",slug:"florida",cls:"City"},
  {county:"Guánica",countySlug:"guanica",name:"Guánica",slug:"guanica",cls:"City"},
  {county:"Guayama",countySlug:"guayama",name:"Guayama",slug:"guayama",cls:"City"},
  {county:"Guayanilla",countySlug:"guayanilla",name:"Guayanilla",slug:"guayanilla",cls:"City"},
  {county:"Guaynabo",countySlug:"guaynabo",name:"Guaynabo",slug:"guaynabo",cls:"City"},
  {county:"Gurabo",countySlug:"gurabo",name:"Gurabo",slug:"gurabo",cls:"City"},
  {county:"Hatillo",countySlug:"hatillo",name:"Hatillo",slug:"hatillo",cls:"City"},
  {county:"Hormigueros",countySlug:"hormigueros",name:"Hormigueros",slug:"hormigueros",cls:"City"},
  {county:"Humacao",countySlug:"humacao",name:"Humacao",slug:"humacao",cls:"City"},
  {county:"Isabela",countySlug:"isabela",name:"Isabela",slug:"isabela",cls:"City"},
  {county:"Jayuya",countySlug:"jayuya",name:"Jayuya",slug:"jayuya",cls:"City"},
  {county:"Juana Díaz",countySlug:"juana-diaz",name:"Juana Díaz",slug:"juana-diaz",cls:"City"},
  {county:"Juncos",countySlug:"juncos",name:"Juncos",slug:"juncos",cls:"City"},
  {county:"Lajas",countySlug:"lajas",name:"Lajas",slug:"lajas",cls:"City"},
  {county:"Lares",countySlug:"lares",name:"Lares",slug:"lares",cls:"City"},
  {county:"Las Marías",countySlug:"las-marias",name:"Las Marías",slug:"las-marias",cls:"City"},
  {county:"Las Piedras",countySlug:"las-piedras",name:"Las Piedras",slug:"las-piedras",cls:"City"},
  {county:"Loíza",countySlug:"loiza",name:"Loíza",slug:"loiza",cls:"City"},
  {county:"Luquillo",countySlug:"luquillo",name:"Luquillo",slug:"luquillo",cls:"City"},
  {county:"Manatí",countySlug:"manati",name:"Manatí",slug:"manati",cls:"City"},
  {county:"Maricao",countySlug:"maricao",name:"Maricao",slug:"maricao",cls:"City"},
  {county:"Maunabo",countySlug:"maunabo",name:"Maunabo",slug:"maunabo",cls:"City"},
  {county:"Mayagüez",countySlug:"mayaguez",name:"Mayagüez",slug:"mayaguez",cls:"City"},
  {county:"Moca",countySlug:"moca",name:"Moca",slug:"moca",cls:"City"},
  {county:"Morovis",countySlug:"morovis",name:"Morovis",slug:"morovis",cls:"City"},
  {county:"Naguabo",countySlug:"naguabo",name:"Naguabo",slug:"naguabo",cls:"City"},
  {county:"Naranjito",countySlug:"naranjito",name:"Naranjito",slug:"naranjito",cls:"City"},
  {county:"Orocovis",countySlug:"orocovis",name:"Orocovis",slug:"orocovis",cls:"City"},
  {county:"Patillas",countySlug:"patillas",name:"Patillas",slug:"patillas",cls:"City"},
  {county:"Peñuelas",countySlug:"penuelas",name:"Peñuelas",slug:"penuelas",cls:"City"},
  {county:"Ponce",countySlug:"ponce",name:"Ponce",slug:"ponce",cls:"City"},
  {county:"Quebradillas",countySlug:"quebradillas",name:"Quebradillas",slug:"quebradillas",cls:"City"},
  {county:"Rincón",countySlug:"rincon",name:"Rincón",slug:"rincon",cls:"City"},
  {county:"Río Grande",countySlug:"rio-grande",name:"Río Grande",slug:"rio-grande",cls:"City"},
  {county:"Sabana Grande",countySlug:"sabana-grande",name:"Sabana Grande",slug:"sabana-grande",cls:"City"},
  {county:"Salinas",countySlug:"salinas",name:"Salinas",slug:"salinas",cls:"City"},
  {county:"San Germán",countySlug:"san-german",name:"San Germán",slug:"san-german",cls:"City"},
  {county:"San Juan",countySlug:"san-juan",name:"San Juan",slug:"san-juan",cls:"City"},
  {county:"San Lorenzo",countySlug:"san-lorenzo",name:"San Lorenzo",slug:"san-lorenzo",cls:"City"},
  {county:"San Sebastián",countySlug:"san-sebastian",name:"San Sebastián",slug:"san-sebastian",cls:"City"},
  {county:"Santa Isabel",countySlug:"santa-isabel",name:"Santa Isabel",slug:"santa-isabel",cls:"City"},
  {county:"Toa Alta",countySlug:"toa-alta",name:"Toa Alta",slug:"toa-alta",cls:"City"},
  {county:"Toa Baja",countySlug:"toa-baja",name:"Toa Baja",slug:"toa-baja",cls:"City"},
  {county:"Trujillo Alto",countySlug:"trujillo-alto",name:"Trujillo Alto",slug:"trujillo-alto",cls:"City"},
  {county:"Utuado",countySlug:"utuado",name:"Utuado",slug:"utuado",cls:"City"},
  {county:"Vega Alta",countySlug:"vega-alta",name:"Vega Alta",slug:"vega-alta",cls:"City"},
  {county:"Vega Baja",countySlug:"vega-baja",name:"Vega Baja",slug:"vega-baja",cls:"City"},
  {county:"Vieques",countySlug:"vieques",name:"Vieques",slug:"vieques",cls:"City"},
  {county:"Villalba",countySlug:"villalba",name:"Villalba",slug:"villalba",cls:"City"},
  {county:"Yabucoa",countySlug:"yabucoa",name:"Yabucoa",slug:"yabucoa",cls:"City"},
  {county:"Yauco",countySlug:"yauco",name:"Yauco",slug:"yauco",cls:"City"}
];

export const PR_MUN_MAP: Record<string, Record<string, PRMunicipality>> = {};
for (const m of PR_MUNICIPALITIES) {
  if (!PR_MUN_MAP[m.countySlug]) PR_MUN_MAP[m.countySlug] = {};
  PR_MUN_MAP[m.countySlug][m.slug] = m;
}
