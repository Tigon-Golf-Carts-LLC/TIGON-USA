// Puerto Rico municipalities — 78 municipalities
// In PR, municipalities serve as both county and city equivalents
// URL structure: /puerto-rico/{municipality-slug}/{municipality-slug}
// Classification per official PR government data (City vs Town)

export interface PRMunicipality {
  county: string;
  countySlug: string;
  name: string;
  slug: string;
  cls: string;
}

export const PR_MUNICIPALITIES: PRMunicipality[] = [
  {county:"Adjuntas",countySlug:"adjuntas",name:"Adjuntas",slug:"adjuntas",cls:"Town"},
  {county:"Aguada",countySlug:"aguada",name:"Aguada",slug:"aguada",cls:"Town"},
  {county:"Aguadilla",countySlug:"aguadilla",name:"Aguadilla",slug:"aguadilla",cls:"City"},
  {county:"Aguas Buenas",countySlug:"aguas-buenas",name:"Aguas Buenas",slug:"aguas-buenas",cls:"Town"},
  {county:"Aibonito",countySlug:"aibonito",name:"Aibonito",slug:"aibonito",cls:"Town"},
  {county:"Añasco",countySlug:"anasco",name:"Añasco",slug:"anasco",cls:"Town"},
  {county:"Arecibo",countySlug:"arecibo",name:"Arecibo",slug:"arecibo",cls:"City"},
  {county:"Arroyo",countySlug:"arroyo",name:"Arroyo",slug:"arroyo",cls:"Town"},
  {county:"Barceloneta",countySlug:"barceloneta",name:"Barceloneta",slug:"barceloneta",cls:"Town"},
  {county:"Barranquitas",countySlug:"barranquitas",name:"Barranquitas",slug:"barranquitas",cls:"Town"},
  {county:"Bayamón",countySlug:"bayamon",name:"Bayamón",slug:"bayamon",cls:"City"},
  {county:"Cabo Rojo",countySlug:"cabo-rojo",name:"Cabo Rojo",slug:"cabo-rojo",cls:"Town"},
  {county:"Caguas",countySlug:"caguas",name:"Caguas",slug:"caguas",cls:"City"},
  {county:"Camuy",countySlug:"camuy",name:"Camuy",slug:"camuy",cls:"Town"},
  {county:"Canóvanas",countySlug:"canovanas",name:"Canóvanas",slug:"canovanas",cls:"Town"},
  {county:"Carolina",countySlug:"carolina",name:"Carolina",slug:"carolina",cls:"City"},
  {county:"Cataño",countySlug:"catano",name:"Cataño",slug:"catano",cls:"Town"},
  {county:"Cayey",countySlug:"cayey",name:"Cayey",slug:"cayey",cls:"Town"},
  {county:"Ceiba",countySlug:"ceiba",name:"Ceiba",slug:"ceiba",cls:"Town"},
  {county:"Ciales",countySlug:"ciales",name:"Ciales",slug:"ciales",cls:"Town"},
  {county:"Cidra",countySlug:"cidra",name:"Cidra",slug:"cidra",cls:"Town"},
  {county:"Coamo",countySlug:"coamo",name:"Coamo",slug:"coamo",cls:"Town"},
  {county:"Comerío",countySlug:"comerio",name:"Comerío",slug:"comerio",cls:"Town"},
  {county:"Corozal",countySlug:"corozal",name:"Corozal",slug:"corozal",cls:"Town"},
  {county:"Culebra",countySlug:"culebra",name:"Culebra",slug:"culebra",cls:"Town"},
  {county:"Dorado",countySlug:"dorado",name:"Dorado",slug:"dorado",cls:"Town"},
  {county:"Fajardo",countySlug:"fajardo",name:"Fajardo",slug:"fajardo",cls:"Town"},
  {county:"Florida",countySlug:"florida",name:"Florida",slug:"florida",cls:"Town"},
  {county:"Guánica",countySlug:"guanica",name:"Guánica",slug:"guanica",cls:"Town"},
  {county:"Guayama",countySlug:"guayama",name:"Guayama",slug:"guayama",cls:"Town"},
  {county:"Guayanilla",countySlug:"guayanilla",name:"Guayanilla",slug:"guayanilla",cls:"Town"},
  {county:"Guaynabo",countySlug:"guaynabo",name:"Guaynabo",slug:"guaynabo",cls:"City"},
  {county:"Gurabo",countySlug:"gurabo",name:"Gurabo",slug:"gurabo",cls:"Town"},
  {county:"Hatillo",countySlug:"hatillo",name:"Hatillo",slug:"hatillo",cls:"Town"},
  {county:"Hormigueros",countySlug:"hormigueros",name:"Hormigueros",slug:"hormigueros",cls:"Town"},
  {county:"Humacao",countySlug:"humacao",name:"Humacao",slug:"humacao",cls:"City"},
  {county:"Isabela",countySlug:"isabela",name:"Isabela",slug:"isabela",cls:"Town"},
  {county:"Jayuya",countySlug:"jayuya",name:"Jayuya",slug:"jayuya",cls:"Town"},
  {county:"Juana Díaz",countySlug:"juana-diaz",name:"Juana Díaz",slug:"juana-diaz",cls:"Town"},
  {county:"Juncos",countySlug:"juncos",name:"Juncos",slug:"juncos",cls:"Town"},
  {county:"Lajas",countySlug:"lajas",name:"Lajas",slug:"lajas",cls:"Town"},
  {county:"Lares",countySlug:"lares",name:"Lares",slug:"lares",cls:"Town"},
  {county:"Las Marías",countySlug:"las-marias",name:"Las Marías",slug:"las-marias",cls:"Town"},
  {county:"Las Piedras",countySlug:"las-piedras",name:"Las Piedras",slug:"las-piedras",cls:"Town"},
  {county:"Loíza",countySlug:"loiza",name:"Loíza",slug:"loiza",cls:"Town"},
  {county:"Luquillo",countySlug:"luquillo",name:"Luquillo",slug:"luquillo",cls:"Town"},
  {county:"Manatí",countySlug:"manati",name:"Manatí",slug:"manati",cls:"Town"},
  {county:"Maricao",countySlug:"maricao",name:"Maricao",slug:"maricao",cls:"Town"},
  {county:"Maunabo",countySlug:"maunabo",name:"Maunabo",slug:"maunabo",cls:"Town"},
  {county:"Mayagüez",countySlug:"mayaguez",name:"Mayagüez",slug:"mayaguez",cls:"City"},
  {county:"Moca",countySlug:"moca",name:"Moca",slug:"moca",cls:"Town"},
  {county:"Morovis",countySlug:"morovis",name:"Morovis",slug:"morovis",cls:"Town"},
  {county:"Naguabo",countySlug:"naguabo",name:"Naguabo",slug:"naguabo",cls:"Town"},
  {county:"Naranjito",countySlug:"naranjito",name:"Naranjito",slug:"naranjito",cls:"Town"},
  {county:"Orocovis",countySlug:"orocovis",name:"Orocovis",slug:"orocovis",cls:"Town"},
  {county:"Patillas",countySlug:"patillas",name:"Patillas",slug:"patillas",cls:"Town"},
  {county:"Peñuelas",countySlug:"penuelas",name:"Peñuelas",slug:"penuelas",cls:"Town"},
  {county:"Ponce",countySlug:"ponce",name:"Ponce",slug:"ponce",cls:"City"},
  {county:"Quebradillas",countySlug:"quebradillas",name:"Quebradillas",slug:"quebradillas",cls:"Town"},
  {county:"Rincón",countySlug:"rincon",name:"Rincón",slug:"rincon",cls:"Town"},
  {county:"Río Grande",countySlug:"rio-grande",name:"Río Grande",slug:"rio-grande",cls:"Town"},
  {county:"Sabana Grande",countySlug:"sabana-grande",name:"Sabana Grande",slug:"sabana-grande",cls:"Town"},
  {county:"Salinas",countySlug:"salinas",name:"Salinas",slug:"salinas",cls:"Town"},
  {county:"San Germán",countySlug:"san-german",name:"San Germán",slug:"san-german",cls:"Town"},
  {county:"San Juan",countySlug:"san-juan",name:"San Juan",slug:"san-juan",cls:"City"},
  {county:"San Lorenzo",countySlug:"san-lorenzo",name:"San Lorenzo",slug:"san-lorenzo",cls:"Town"},
  {county:"San Sebastián",countySlug:"san-sebastian",name:"San Sebastián",slug:"san-sebastian",cls:"Town"},
  {county:"Santa Isabel",countySlug:"santa-isabel",name:"Santa Isabel",slug:"santa-isabel",cls:"Town"},
  {county:"Toa Alta",countySlug:"toa-alta",name:"Toa Alta",slug:"toa-alta",cls:"City"},
  {county:"Toa Baja",countySlug:"toa-baja",name:"Toa Baja",slug:"toa-baja",cls:"City"},
  {county:"Trujillo Alto",countySlug:"trujillo-alto",name:"Trujillo Alto",slug:"trujillo-alto",cls:"City"},
  {county:"Utuado",countySlug:"utuado",name:"Utuado",slug:"utuado",cls:"Town"},
  {county:"Vega Alta",countySlug:"vega-alta",name:"Vega Alta",slug:"vega-alta",cls:"Town"},
  {county:"Vega Baja",countySlug:"vega-baja",name:"Vega Baja",slug:"vega-baja",cls:"City"},
  {county:"Vieques",countySlug:"vieques",name:"Vieques",slug:"vieques",cls:"Town"},
  {county:"Villalba",countySlug:"villalba",name:"Villalba",slug:"villalba",cls:"Town"},
  {county:"Yabucoa",countySlug:"yabucoa",name:"Yabucoa",slug:"yabucoa",cls:"Town"},
  {county:"Yauco",countySlug:"yauco",name:"Yauco",slug:"yauco",cls:"Town"}
];

export const PR_MUN_MAP: Record<string, Record<string, PRMunicipality>> = {};
for (const m of PR_MUNICIPALITIES) {
  if (!PR_MUN_MAP[m.countySlug]) PR_MUN_MAP[m.countySlug] = {};
  PR_MUN_MAP[m.countySlug][m.slug] = m;
}
