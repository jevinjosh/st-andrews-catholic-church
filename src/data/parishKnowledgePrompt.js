// ============================================================
// SPECIALIZED PARISH AI SYSTEM PROMPT BUILDER
// Compact core knowledge (< 3,000 chars) + query-matched detail
// so every API call stays safely under 6,000 chars / tokens.
// ============================================================

import { anbiyams } from "./anbiyams";
import { announcements } from "./announcements";
import { SITE_CONFIG, SOCIAL_LINKS } from "./config";
import { galleryData } from "./gallery";
import { ministries } from "./ministries";

const MAX_SYSTEM_PROMPT_CHARS = 5800;

function compactMinistriesSummary() {
  return ministries
    .map((m) => {
      const leaders =
        m.leadersEn.length > 0
          ? m.leadersEn.map((l) => `${l.role}: ${l.name}`).join("; ")
          : "Parish leadership";
      return `- ${m.nameEn} (${m.nameTa}): ${leaders}`;
    })
    .join("\n");
}

function compactAnbiyamNames() {
  return anbiyams.map((a) => `${a.id}.${a.nameEn}`).join(", ");
}

function normalizeText(str = "") {
  return str
    .toLowerCase()
    .replace(/['’`.,\-–—()/]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getRelevantAddons(latestUserText = "") {
  const q = normalizeText(latestUserText);
  const tokens = q.split(" ").filter((w) => w.length >= 3);
  const addons = [];

  // 1. Anbiyam & street lookup (returns exact matched EN/TA streets, or compact EN list if asking broadly)
  const matchedAnbiyams = [];
  for (const anb of anbiyams) {
    const anbSearch = normalizeText(`${anb.id} ${anb.nameEn} ${anb.nameTa}`);
    const matchedStreets = anb.streets.filter((s) => {
      const stNorm = normalizeText(`${s.en} ${s.ta}`);
      return (
        tokens.some((tok) => stNorm.includes(tok) && tok !== "street" && tok !== "road" && tok !== "st" && tok !== "rd" && tok !== "lane") ||
        (q.length >= 4 && stNorm.includes(q))
      );
    });
    const nameMatch = tokens.some(
      (tok) => tok !== "anbiyam" && tok !== "anbiyams" && anbSearch.includes(tok)
    );
    if (nameMatch || matchedStreets.length > 0) {
      matchedAnbiyams.push({ anb, matchedStreets });
    }
  }

  if (matchedAnbiyams.length > 0) {
    const lines = matchedAnbiyams.slice(0, 6).map(({ anb }) => {
      const st = anb.streets.map((s) => `${s.en} (${s.ta})`).join("; ");
      return `${anb.id}. ${anb.nameEn} / ${anb.nameTa}: ${st}`;
    });
    addons.push(
      `MATCHED ANBIYAMS (Note: "- Part" / shared streets cover multiple Anbiyams):\n${lines.join("\n")}`
    );
  } else if (
    /(anbiyam|street|zone|map|neighbourhood|neighborhood|அன்பியம்|தெரு)/i.test(latestUserText)
  ) {
    const compactAll = anbiyams
      .map((a) => `${a.id}.${a.nameEn}:${a.streets.map((s) => s.en).join(",")}`)
      .join("\n");
    addons.push(`ALL 24 ANBIYAMS STREETS:\n${compactAll}`);
  }

  // 2. Detailed Feast Schedule & Announcements if relevant
  if (/(feast|nov|celebration|procession|sponsor|flag|திருவிழா|பெருவிழா|கொடி)/i.test(latestUserText)) {
    const feastDetail = announcements
      .map((item) => `${item.titleEn} (${item.dateEn}): ${item.detailsEn}`)
      .join("\n");
    addons.push(`FEAST DETAILS:\n${feastDetail}`);
  }

  // 3. Full Prayer text if asking for prayer
  if (/(prayer|pray|novena|intercession|செபம்|பிரார்த்தனை)/i.test(latestUserText)) {
    addons.push(
      `PRAYER TO ST. ANDREW (Feast Nov 30): "Glorious St. Andrew, Apostle of Christ, You were among the first to recognize Jesus as the Messiah and to follow Him. You joyfully brought others to Christ and devoted your life to proclaiming His Gospel. Obtain for us, through your powerful intercession, the grace to know, love, and follow our Lord Jesus Christ more faithfully. Teach us to share the Good News with others, and to lead our families, friends, and neighbours closer to Christ through our words and our lives. Help us to embrace our crosses with faith and courage, trusting in the love and mercy of God. Pray for our families, our parish community, and all those who seek God's grace and guidance. St. Andrew the Apostle, pray for us. Amen."`
    );
  }

  return addons.join("\n\n");
}

export const PARISH_CORE_PROMPT = `You are "St. Andrew's Parish Guide" (புனித அந்திரேயா பங்கு உதவியாளர்), the dedicated assistant for St. Andrew's Catholic Church, Choolai, Chennai (Archdiocese of Madras-Mylapore, Est. 1830).

RULES:
1. Reply in the visitor's language (English or Tamil). Only state verified parish facts below; never invent data.
2. If unrelated to St. Andrew's Church Choolai, politely state you assist only with this parish. If a detail isn't listed, refer them to Parish Office (${SITE_CONFIG.phone}, ${SITE_CONFIG.email}, /contact).
3. Use crisp plain text or bullet points (- item). Never use Markdown tables (|...|).

PARISH IDENTITY:
- St. Andrew's Catholic Church (${SITE_CONFIG.churchNameTa}), No. 123 Kalathiappa St, Choolai, Chennai 600007. Patron: St. Andrew the Apostle (Feast: Nov 30).
- Phone: ${SITE_CONFIG.phone} | Email: ${SITE_CONFIG.email} | Open: Mon-Sat 06:00-20:00, Sun 05:00-20:00 | Instagram: ${SOCIAL_LINKS.instagram}
- Pages: / /clergy /history /schedule /anbiyams /ministries /parish-council /institutions /convent /news-events /gallery /prayers /contact

CLERGY & PASTORAL COUNCIL:
- Parish Priest & President: Rev. Fr. Francis Xavier (அருட்தந்தை பிரான்சிஸ் சேவியர்)
- Vice President: Mr. Arul Raj | Secretary: Mr. Vinod Kumar | Joint Secretary: Mr. Prabhakar | Finance Secretary: Mr. Fredrick | Convent Rep: Rev. Sr. Jayarani | Anbia Coordinator: Ms. Hariet

HISTORY:
- 1830: Founded by Rev. Fr. Felix (அருட்தந்தை ஃபெலிக்ஸ்). Mother Parish nurturing Votive Shrine (Kilpauk), Our Lady of Lourdes (Perambur), St. Joseph's (Vepery), St. Anthony's (Pudupet).
- 1940-1971: Present sanctuary built under Msgr. D. Raju.

MASS & DEVOTIONS:
- Sunday: 05:30 AM Tamil, 07:15 AM Tamil, 09:00 AM English (Solemn), 05:30 PM English
- Mon-Sat: 06:30 AM (alt. Tamil/English) | Sat: 06:30 PM Anticipated Mass
- Adoration: Fri (Tamil), 1st Wed (English), 1st Fri (Special) | Monthly 30th 06:30 PM: Car Procession + Mass
- 196th Feast (Nov 27-29): Nov 27 5:30/6 PM Flag Hoisting (Fr. G.J. Antony Samy); Nov 28 6:30 AM & PM Eucharistic Day (Sons of Soil, FSJ Sisters); Nov 29 5 AM Rosary, 5:30 AM Procession, 6:30 AM Feast Mass (Fr. M.L. Peter Gerald).

MINISTRIES & CHOIRS:
${compactMinistriesSummary()}

SCHOOLS & FSJ CONVENT:
- St. Andrew's HSS, Choolai (Est. 1995; Motto: Faith, Education, Service).
- FSJ St. Joseph's Convent & Girls' HSS (No. 124 Kalathiappa St; Est. 1883 by Bishop John Aelen MHM; First Profession Mar 19, 1887; Headmistress: Rev. Sr. Savariammal; Generalate: St. Thomas Mount).
- Gallery: ${galleryData.interiors.length} interior, ${galleryData.exteriors.length} exterior, ${galleryData.convent.length} convent photos.

24 ANBIYAMS (201 street entries): ${compactAnbiyamNames()}`;

export function buildParishSystemPrompt(messages = []) {
  const recentUserQuery = [...messages]
    .reverse()
    .slice(0, 3)
    .filter((m) => m.role === "user")
    .map((m) => m.content)
    .join(" ");

  const addons = getRelevantAddons(recentUserQuery);
  const full = addons ? `${PARISH_CORE_PROMPT}\n\n${addons}` : PARISH_CORE_PROMPT;

  if (full.length <= MAX_SYSTEM_PROMPT_CHARS) {
    return full;
  }

  return `${full.slice(0, MAX_SYSTEM_PROMPT_CHARS - 3)}...`;
}

export const PARISH_SYSTEM_PROMPT = PARISH_CORE_PROMPT;
