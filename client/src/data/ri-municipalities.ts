// Rhode Island municipalities — generated from state data
// 39 total municipalities across 5 counties

export interface RIMunicipality {
  county: string;
  countySlug: string;
  name: string;
  slug: string;
  cls: string;
}

export const RI_MUNICIPALITIES: RIMunicipality[] = [
  {county:"Bristol",countySlug:"bristol",name:"Barrington",slug:"barrington",cls:"Town"},
  {county:"Bristol",countySlug:"bristol",name:"Bristol",slug:"bristol",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"Burrillville",slug:"burrillville",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"Central Falls",slug:"central-falls",cls:"City"},
  {county:"Washington",countySlug:"washington",name:"Charlestown",slug:"charlestown",cls:"Town"},
  {county:"Kent",countySlug:"kent",name:"Coventry",slug:"coventry",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"Cranston",slug:"cranston",cls:"City"},
  {county:"Providence",countySlug:"providence",name:"Cumberland",slug:"cumberland",cls:"Town"},
  {county:"Kent",countySlug:"kent",name:"East Greenwich",slug:"east-greenwich",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"East Providence",slug:"east-providence",cls:"City"},
  {county:"Washington",countySlug:"washington",name:"Exeter",slug:"exeter",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"Foster",slug:"foster",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"Glocester",slug:"glocester",cls:"Town"},
  {county:"Washington",countySlug:"washington",name:"Hopkinton",slug:"hopkinton",cls:"Town"},
  {county:"Newport",countySlug:"newport",name:"Jamestown",slug:"jamestown",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"Johnston",slug:"johnston",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"Lincoln",slug:"lincoln",cls:"Town"},
  {county:"Newport",countySlug:"newport",name:"Little Compton",slug:"little-compton",cls:"Town"},
  {county:"Newport",countySlug:"newport",name:"Middletown",slug:"middletown",cls:"Town"},
  {county:"Washington",countySlug:"washington",name:"Narragansett",slug:"narragansett",cls:"Town"},
  {county:"Newport",countySlug:"newport",name:"Newport",slug:"newport",cls:"City"},
  {county:"Washington",countySlug:"washington",name:"New Shoreham",slug:"new-shoreham",cls:"Town"},
  {county:"Washington",countySlug:"washington",name:"North Kingstown",slug:"north-kingstown",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"North Providence",slug:"north-providence",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"North Smithfield",slug:"north-smithfield",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"Pawtucket",slug:"pawtucket",cls:"City"},
  {county:"Newport",countySlug:"newport",name:"Portsmouth",slug:"portsmouth",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"Providence",slug:"providence",cls:"City"},
  {county:"Washington",countySlug:"washington",name:"Richmond",slug:"richmond",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"Scituate",slug:"scituate",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"Smithfield",slug:"smithfield",cls:"Town"},
  {county:"Washington",countySlug:"washington",name:"South Kingstown",slug:"south-kingstown",cls:"Town"},
  {county:"Newport",countySlug:"newport",name:"Tiverton",slug:"tiverton",cls:"Town"},
  {county:"Bristol",countySlug:"bristol",name:"Warren",slug:"warren",cls:"Town"},
  {county:"Kent",countySlug:"kent",name:"Warwick",slug:"warwick",cls:"City"},
  {county:"Washington",countySlug:"washington",name:"Westerly",slug:"westerly",cls:"Town"},
  {county:"Kent",countySlug:"kent",name:"West Greenwich",slug:"west-greenwich",cls:"Town"},
  {county:"Kent",countySlug:"kent",name:"West Warwick",slug:"west-warwick",cls:"Town"},
  {county:"Providence",countySlug:"providence",name:"Woonsocket",slug:"woonsocket",cls:"City"},
];

// Lookup: RI_MUN_MAP[countySlug][munSlug]
export const RI_MUN_MAP: Record<string, Record<string, RIMunicipality>> = {};
for (const m of RI_MUNICIPALITIES) {
  if (!RI_MUN_MAP[m.countySlug]) RI_MUN_MAP[m.countySlug] = {};
  RI_MUN_MAP[m.countySlug][m.slug] = m;
}
