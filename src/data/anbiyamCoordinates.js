// ============================================================
// VERIFIED STREET COORDINATES (OpenStreetMap Overpass, Choolai / Purasawalkam / Vepery)
// Stored separately from src/data/anbiyams.js to preserve original parish data intact.
// Coordinates are never fabricated: unmapped or ambiguous streets are flagged unverified
// and fall back to Google Maps search URLs.
// ============================================================

import { anbiyams } from "./anbiyams";

export const CHOOLAI_CENTER = [13.0916, 80.2586];

export const CHURCH_LANDMARK = {
  nameEn: "St. Andrew's Catholic Church",
  nameTa: "புனித அந்திரேயா கத்தோலிக்க திருச்சபை",
  addressEn: "123, Kalathiappa Street, Choolai, Chennai 600007",
  lat: 13.089575,
  lon: 80.261786,
};

/**
 * Normalize a street name by stripping partial-coverage markers and punctuation
 * so shared streets across multiple Anbiyams map to one canonical key.
 */
export function normalizeStreetKey(streetName = "") {
  return streetName
    .replace(/\s*[–—-]\s*Part\s*$/i, "")
    .replace(/—\s*பாதி பகுதி/gi, "")
    .toLowerCase()
    .replace(/[".',]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function isPartialStreet(streetEn = "") {
  return /[–—-]\s*Part\s*$/i.test(streetEn);
}

export function stripPartialSuffix(streetName = "") {
  return streetName.replace(/–\s*Part|—\s*பாதி பகுதி/gi, "").trim();
}

export function buildGoogleMapsSearchUrl(streetEn) {
  const cleanStreet = stripPartialSuffix(streetEn);
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${cleanStreet}, Choolai, Chennai, Tamil Nadu 600007, India`
  )}`;
}

export function buildGoogleMapsDirectionsUrl(originLoc, destinationLoc, travelMode = "walking") {
  const toParam = (loc) => {
    if (loc.verified && typeof loc.lat === "number" && typeof loc.lon === "number") {
      return `${loc.lat},${loc.lon}`;
    }
    return `${stripPartialSuffix(loc.streetEn)}, Choolai, Chennai, Tamil Nadu 600007, India`;
  };

  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    toParam(originLoc)
  )}&destination=${encodeURIComponent(toParam(destinationLoc))}&travelmode=${encodeURIComponent(
    travelMode
  )}`;
}

// Verified OpenStreetMap coordinates within the Choolai / Purasawalkam / Vepery / Kosapet / Otteri locality
const VERIFIED_COORDINATES = {
  "ananda krishnan street": { lat: 13.09177, lon: 80.266042, osmName: "Anandakrishna Iyer Street" },
  "ananda vinayagar street": { lat: 13.097116, lon: 80.256063, osmName: "Ananda Vinayagar Koil Street" },
  "andiyappan street": { lat: 13.092654, lon: 80.265623, osmName: "Andiyappa Mudali Street" },
  "angalamman koil street": { lat: 13.09446, lon: 80.262928, osmName: "Angalamman Kovil Street" },
  "anumantharayan koil street": { lat: 13.096615, lon: 80.251944, osmName: "Hanumantharayan Koil Street" },
  "appasamy street": { lat: 13.098087, lon: 80.25794, osmName: "Appasamy Street" },
  "arani muthu street": { lat: 13.089033, lon: 80.266766, osmName: "Arani Muthu Street" },
  "ari muthu street": { lat: 13.093129, lon: 80.264786, osmName: "Arimuthu Maistry Street" },
  "bakthavatchalam street": { lat: 13.088697, lon: 80.25287, osmName: "Bakthavachalam Lane" },
  "bhavani ellaiyamman koil street": { lat: 13.093248, lon: 80.252628, osmName: "Bhavani Amman Koil Street" },
  "bricklin road": { lat: 13.091916, lon: 80.250944, osmName: "Brick Kiln Road" },
  "chellappa street": { lat: 13.095334, lon: 80.253045, osmName: "Chellappa Street", segments: 2 },
  "cherkavel subramani street": { lat: 13.090864, lon: 80.263708, osmName: "Chokkavelsubramani Street" },
  "chinnathambi street": { lat: 13.094335, lon: 80.255115, osmName: "Chinnathambi Street" },
  "choolai high road": { lat: 13.090832, lon: 80.268177, osmName: "Choolai High Road" },
  "dharmaraja koil street": { lat: 13.090098, lon: 80.260316, osmName: "Dharmaraja Koil Street" },
  "grama street": { lat: 13.086647, lon: 80.2508, osmName: "Grama Street" },
  "hunters road": { lat: 13.087421, lon: 80.259684, osmName: "Hunters Road" },
  "km garden 2nd street": { lat: 13.094151, lon: 80.259592, osmName: "KM Garden 2nd Street" },
  "km garden 6th street": { lat: 13.093861, lon: 80.259438, osmName: "KM Garden 6th Street" },
  "kalathiyappa street": { lat: 13.089575, lon: 80.261786, osmName: "Kalathiyappan Street" },
  "kamarajar street": { lat: 13.093027, lon: 80.251788, osmName: "Kamarajar Street" },
  "kandappa street": { lat: 13.096914, lon: 80.253183, osmName: "Kandappa Street" },
  "kandasamy koil street": { lat: 13.095313, lon: 80.255375, osmName: "Kandhasamy Koil Street" },
  "kattur nallamuthu street": { lat: 13.094685, lon: 80.263766, osmName: "Kattur Nallamuthu Street" },
  "kuttichetti street": { lat: 13.093027, lon: 80.258015, osmName: "Kutti Chetty Street" },
  "lettang road": { lat: 13.083236, lon: 80.256669, osmName: "Lettangs Road" },
  "mangapathi street": { lat: 13.083891, lon: 80.264799, osmName: "Mangapathi Street", segments: 3 },
  "mookku street": { lat: 13.092737, lon: 80.254716, osmName: "Mooku Street" },
  "murugesan street": { lat: 13.092959, lon: 80.260761, osmName: "Murugesan Street" },
  "muthu naicken street": { lat: 13.092848, lon: 80.257186, osmName: "Muthu Naicken Street" },
  "nancy street": { lat: 13.089526, lon: 80.253795, osmName: "Nancy Street" },
  "narasinga perumal street": { lat: 13.09238, lon: 80.260689, osmName: "Narasinga Perumal Koil Street" },
  "new manickam street": { lat: 13.091608, lon: 80.255383, osmName: "Pudu Manickam Naigar Street", segments: 2 },
  "new perans road": { lat: 13.098612, lon: 80.259676, osmName: "New Farrance Road", segments: 2 },
  "new perans 1st lane": { lat: 13.098973, lon: 80.256973, osmName: "New Ferrance Road 1st Lane" },
  "new perans 2nd lane": { lat: 13.098931, lon: 80.257206, osmName: "New Ferrance Road 2nd Lane" },
  "pandaram street": { lat: 13.086561, lon: 80.251758, osmName: "Pandaram Street" },
  "parasuraman street": { lat: 13.098044, lon: 80.258456, osmName: "Parasuraman Street" },
  "parthasarathy street": { lat: 13.08826, lon: 80.251877, osmName: "Parthasarathy Street" },
  "perambur barracks road": { lat: 13.091935, lon: 80.25881, osmName: "Perambur Barracks Salai", segments: 10 },
  "periya thambi street": { lat: 13.092831, lon: 80.266638, osmName: "Periyathambi Mudali Street" },
  "ponnan lane": { lat: 13.090698, lon: 80.255272, osmName: "Ponnan Lane" },
  "ponnan street": { lat: 13.090639, lon: 80.252166, osmName: "Ponnan Street" },
  "prasanna vinayagar koil street": { lat: 13.089339, lon: 80.255979, osmName: "Prasanna Vinayagar Koil Street" },
  "purasawalkam high road": { lat: 13.085667, lon: 80.248354, osmName: "Purasawalkam High Road", segments: 16 },
  "raghavan street": { lat: 13.091278, lon: 80.260296, osmName: "Raghava Street" },
  "rangaiya street": { lat: 13.092187, lon: 80.260428, osmName: "Rangiah Street", segments: 2 },
  "rathinasabapathy street": { lat: 13.088488, lon: 80.252202, osmName: "Rathinasababathy Street" },
  "ritherdon road": { lat: 13.08313, lon: 80.258636, osmName: "Ritherdon Road" },
  "sachithananda street": { lat: 13.094013, lon: 80.256296, osmName: "Sachidanandam Street" },
  "sadasivam street": { lat: 13.088254, lon: 80.25153, osmName: "Sadashivam Street" },
  "sami street": { lat: 13.0889, lon: 80.267949, osmName: "Sami Pillai Street" },
  "shanmugarayan street": { lat: 13.08918, lon: 80.252026, osmName: "Shanmugarayan Street" },
  "st thomas": { lat: 13.097722, lon: 80.254324, osmName: "Strahans Road", segments: 11 },
  "st thomas road": { lat: 13.097722, lon: 80.254324, osmName: "Strahans Road", segments: 11 },
  "subramanian street": { lat: 13.086532, lon: 80.252852, osmName: "Subramannia Street" },
  "sundaram lane": { lat: 13.08745, lon: 80.252022, osmName: "Sundaram Lane" },
  "sundarampillai street": { lat: 13.08742, lon: 80.25337, osmName: "Sundaram Pillai Street" },
  "thacker street": { lat: 13.085141, lon: 80.256721, osmName: "Thakker Street" },
  "thana street": { lat: 13.088209, lon: 80.254931, osmName: "Tana Street" },
  "thandavan street": { lat: 13.088755, lon: 80.253941, osmName: "Thandavan Street" },
  "thiru vi ka street": { lat: 13.093896, lon: 80.252014, osmName: "Thiru Vi Ka Street" },
  "thirumalaiyappan street": { lat: 13.090288, lon: 80.257866, osmName: "Thirumalayappa Mudali Street" },
  "vv koil street": { lat: 13.094145, lon: 80.254548, osmName: "VV Koil Street" },
  "vadamalai pillai street": { lat: 13.090672, lon: 80.256728, osmName: "Vadamalai Pillai Street", segments: 2 },
  "valliammal road": { lat: 13.08171, lon: 80.257316, osmName: "Valliammal Road", segments: 2 },
  "valluvar street": { lat: 13.090008, lon: 80.257703, osmName: "Valluvar Street" },
  "vathiyar kandan street": { lat: 13.089733, lon: 80.266449, osmName: "Vathiar Kandan Street" },
  "veerasamy street": { lat: 13.088358, lon: 80.254007, osmName: "Veerasamy Street" },
  "venkatachalam street": { lat: 13.089474, lon: 80.256764, osmName: "Venkatachalam Street" },
  "venkatesan street": { lat: 13.090796, lon: 80.254949, osmName: "Venkatesan Street" },
};

// Known ambiguous or multi-segment names intentionally left unpinned so no misleading markers appear
const AMBIGUOUS_REASONS = {
  "arunachalam street": "ambiguous",
  "corporation lane": "multi-segment",
  "ponniyamman koil street": "ambiguous",
  "vadamalai street": "ambiguous",
};

/**
 * Build a deduplicated list of street locations with all associated Anbiyams.
 * Shared streets appear once on the map with every associated Anbiyam listed in the popup.
 */
export function buildStreetDirectoryIndex() {
  const byKey = new Map();

  for (const anbiyam of anbiyams) {
    for (const street of anbiyam.streets) {
      const key = normalizeStreetKey(street.en);
      const coord = VERIFIED_COORDINATES[key] || null;
      const partial = isPartialStreet(street.en);

      if (!byKey.has(key)) {
        byKey.set(key, {
          key,
          streetEn: stripPartialSuffix(street.en),
          streetTa: stripPartialSuffix(street.ta),
          verified: Boolean(coord),
          statusReason: coord ? "verified" : AMBIGUOUS_REASONS[key] || "unverified",
          lat: coord?.lat ?? null,
          lon: coord?.lon ?? null,
          osmName: coord?.osmName ?? null,
          segments: coord?.segments ?? 1,
          hasPartialCoverage: partial,
          anbiyams: [],
        });
      }

      const entry = byKey.get(key);
      if (partial) entry.hasPartialCoverage = true;
      if (!entry.anbiyams.some((a) => a.id === anbiyam.id)) {
        entry.anbiyams.push({
          id: anbiyam.id,
          nameEn: anbiyam.nameEn,
          nameTa: anbiyam.nameTa,
          rawStreetEn: street.en,
          rawStreetTa: street.ta,
          isPartial: partial,
        });
      }
    }
  }

  return Array.from(byKey.values());
}

export function getStreetCoordinateMeta(streetEn) {
  const key = normalizeStreetKey(streetEn);
  const coord = VERIFIED_COORDINATES[key] || null;
  return {
    key,
    verified: Boolean(coord),
    statusReason: coord ? "verified" : AMBIGUOUS_REASONS[key] || "unverified",
    lat: coord?.lat ?? null,
    lon: coord?.lon ?? null,
    osmName: coord?.osmName ?? null,
    segments: coord?.segments ?? 1,
    isPartial: isPartialStreet(streetEn),
  };
}
