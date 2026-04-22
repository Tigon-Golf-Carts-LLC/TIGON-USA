/**
 * Sitemap Generator
 * Builds per-state sitemap URL batches (≤1000 URLs each) from county and
 * municipality data. All data is pure TypeScript — no browser APIs used.
 */

import { COUNTIES, SLUG_TO_ABBR } from "../client/src/data/counties";
import { ALL_STATES } from "../client/src/data/states";

import { AK_MUN_MAP } from "../client/src/data/ak-municipalities";
import { AL_MUN_MAP } from "../client/src/data/al-municipalities";
import { AR_MUN_MAP } from "../client/src/data/ar-municipalities";
import { AZ_MUN_MAP } from "../client/src/data/az-municipalities";
import { CA_MUN_MAP } from "../client/src/data/ca-municipalities";
import { CO_MUN_MAP } from "../client/src/data/co-municipalities";
import { CT_MUN_MAP } from "../client/src/data/ct-municipalities";
import { DC_MUN_MAP } from "../client/src/data/dc-municipalities";
import { DE_MUN_MAP } from "../client/src/data/de-municipalities";
import { FL_MUN_MAP } from "../client/src/data/fl-municipalities";
import { GA_MUN_MAP } from "../client/src/data/ga-municipalities";
import { HI_MUN_MAP } from "../client/src/data/hi-municipalities";
import { IA_MUN_MAP } from "../client/src/data/ia-municipalities";
import { ID_MUN_MAP } from "../client/src/data/id-municipalities";
import { IL_MUN_MAP } from "../client/src/data/il-municipalities";
import { IN_MUN_MAP } from "../client/src/data/in-municipalities";
import { KS_MUN_MAP } from "../client/src/data/ks-municipalities";
import { LA_MUN_MAP } from "../client/src/data/la-municipalities";
import { MA_MUN_MAP } from "../client/src/data/ma-municipalities";
import { MD_MUN_MAP } from "../client/src/data/md-municipalities";
import { ME_MUN_MAP } from "../client/src/data/me-municipalities";
import { MI_MUN_MAP } from "../client/src/data/mi-municipalities";
import { MN_MUN_MAP } from "../client/src/data/mn-municipalities";
import { MO_MUN_MAP } from "../client/src/data/mo-municipalities";
import { MS_MUN_MAP } from "../client/src/data/ms-municipalities";
import { MT_MUN_MAP } from "../client/src/data/mt-municipalities";
import { NC_MUN_MAP } from "../client/src/data/nc-municipalities";
import { ND_MUN_MAP } from "../client/src/data/nd-municipalities";
import { NE_MUN_MAP } from "../client/src/data/ne-municipalities";
import { NH_MUN_MAP } from "../client/src/data/nh-municipalities";
import { NJ_MUN_MAP } from "../client/src/data/nj-municipalities";
import { NM_MUN_MAP } from "../client/src/data/nm-municipalities";
import { NV_MUN_MAP } from "../client/src/data/nv-municipalities";
import { NY_MUN_MAP } from "../client/src/data/ny-municipalities";
import { OH_MUN_MAP } from "../client/src/data/oh-municipalities";
import { OK_MUN_MAP } from "../client/src/data/ok-municipalities";
import { OR_MUN_MAP } from "../client/src/data/or-municipalities";
import { PA_MUN_MAP } from "../client/src/data/pa-municipalities";
import { PR_MUN_MAP } from "../client/src/data/pr-municipalities";
import { RI_MUN_MAP } from "../client/src/data/ri-municipalities";
import { SC_MUN_MAP } from "../client/src/data/sc-municipalities";
import { SD_MUN_MAP } from "../client/src/data/sd-municipalities";
import { TN_MUN_MAP } from "../client/src/data/tn-municipalities";
import { TX_MUN_MAP } from "../client/src/data/tx-municipalities";
import { UT_MUN_MAP } from "../client/src/data/ut-municipalities";
import { VA_MUN_MAP } from "../client/src/data/va-municipalities";
import { VT_MUN_MAP } from "../client/src/data/vt-municipalities";
import { WA_MUN_MAP } from "../client/src/data/wa-municipalities";
import { WI_MUN_MAP } from "../client/src/data/wi-municipalities";
import { WV_MUN_MAP } from "../client/src/data/wv-municipalities";
import { WY_MUN_MAP } from "../client/src/data/wy-municipalities";

type MunMap = Record<string, Record<string, { slug: string }>>;

const MUN_MAPS: Record<string, MunMap> = {
  alaska: AK_MUN_MAP,
  alabama: AL_MUN_MAP,
  arkansas: AR_MUN_MAP,
  arizona: AZ_MUN_MAP,
  california: CA_MUN_MAP,
  colorado: CO_MUN_MAP,
  connecticut: CT_MUN_MAP,
  "district-of-columbia": DC_MUN_MAP,
  delaware: DE_MUN_MAP,
  florida: FL_MUN_MAP,
  georgia: GA_MUN_MAP,
  hawaii: HI_MUN_MAP,
  iowa: IA_MUN_MAP,
  idaho: ID_MUN_MAP,
  illinois: IL_MUN_MAP,
  indiana: IN_MUN_MAP,
  kansas: KS_MUN_MAP,
  louisiana: LA_MUN_MAP,
  massachusetts: MA_MUN_MAP,
  maryland: MD_MUN_MAP,
  maine: ME_MUN_MAP,
  michigan: MI_MUN_MAP,
  minnesota: MN_MUN_MAP,
  missouri: MO_MUN_MAP,
  mississippi: MS_MUN_MAP,
  montana: MT_MUN_MAP,
  "north-carolina": NC_MUN_MAP,
  "north-dakota": ND_MUN_MAP,
  nebraska: NE_MUN_MAP,
  "new-hampshire": NH_MUN_MAP,
  "new-jersey": NJ_MUN_MAP,
  "new-mexico": NM_MUN_MAP,
  nevada: NV_MUN_MAP,
  "new-york": NY_MUN_MAP,
  ohio: OH_MUN_MAP,
  oklahoma: OK_MUN_MAP,
  oregon: OR_MUN_MAP,
  pennsylvania: PA_MUN_MAP,
  "puerto-rico": PR_MUN_MAP,
  "rhode-island": RI_MUN_MAP,
  "south-carolina": SC_MUN_MAP,
  "south-dakota": SD_MUN_MAP,
  tennessee: TN_MUN_MAP,
  texas: TX_MUN_MAP,
  utah: UT_MUN_MAP,
  virginia: VA_MUN_MAP,
  vermont: VT_MUN_MAP,
  washington: WA_MUN_MAP,
  wisconsin: WI_MUN_MAP,
  "west-virginia": WV_MUN_MAP,
  wyoming: WY_MUN_MAP,
};

const ABBR_TO_SLUG: Record<string, string> = {};
for (const [slug, abbr] of Object.entries(SLUG_TO_ABBR)) {
  ABBR_TO_SLUG[abbr] = slug;
}

const BATCH_SIZE = 1000;

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function buildStateUrls(stateSlug: string): string[] {
  const abbr = SLUG_TO_ABBR[stateSlug];
  if (!abbr) return [];

  const urls: string[] = [];
  urls.push(`/${stateSlug}`);

  const stateCounties = COUNTIES.filter((c) => c.s === abbr);
  const munMap = MUN_MAPS[stateSlug] ?? {};

  for (const county of stateCounties) {
    urls.push(`/${stateSlug}/${county.sl}`);
    const towns = munMap[county.sl];
    if (towns) {
      for (const townSlug of Object.keys(towns)) {
        urls.push(`/${stateSlug}/${county.sl}/${townSlug}`);
      }
    }
  }

  return urls;
}

export interface StateSitemapInfo {
  stateSlug: string;
  batches: string[][];
}

let _cache: StateSitemapInfo[] | null = null;

export function getAllStateSitemapInfo(): StateSitemapInfo[] {
  if (_cache) return _cache;
  _cache = ALL_STATES.map((state) => {
    const urls = buildStateUrls(state.slug);
    return { stateSlug: state.slug, batches: chunkArray(urls, BATCH_SIZE) };
  });
  return _cache;
}

export function getStateSitemapBatch(
  stateSlug: string,
  batchIndex: number
): string[] | null {
  const info = getAllStateSitemapInfo().find((s) => s.stateSlug === stateSlug);
  if (!info || batchIndex < 0 || batchIndex >= info.batches.length) return null;
  return info.batches[batchIndex];
}

export function buildUrlsetXml(
  baseUrl: string,
  urls: string[],
  today: string,
  priority = "0.6",
  changefreq = "monthly"
): string {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  for (const url of urls) {
    xml += `  <url>\n`;
    xml += `    <loc>${baseUrl}${url}</loc>\n`;
    xml += `    <lastmod>${today}</lastmod>\n`;
    xml += `    <changefreq>${changefreq}</changefreq>\n`;
    xml += `    <priority>${priority}</priority>\n`;
    xml += `  </url>\n`;
  }
  xml += `</urlset>`;
  return xml;
}

export function buildSitemapIndexXml(
  baseUrl: string,
  sitemapUrls: string[],
  today: string
): string {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  for (const url of sitemapUrls) {
    xml += `  <sitemap>\n`;
    xml += `    <loc>${baseUrl}${url}</loc>\n`;
    xml += `    <lastmod>${today}</lastmod>\n`;
    xml += `  </sitemap>\n`;
  }
  xml += `</sitemapindex>`;
  return xml;
}
