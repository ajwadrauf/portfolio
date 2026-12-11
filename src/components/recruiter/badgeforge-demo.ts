export type Language = "EN" | "FR";
export type BadgeType = "Promo" | "A" | "C";
export type LocalCopy = { title: string; description: string; cta: string; legal: string };

export const sampleBrief = {
  name: "Weekend favourites",
  team: "Retail marketing",
  launch: "2027-01-08",
  end: "2027-01-10",
  channel: "Online & in store",
};

export const sampleCopy: Record<Language, LocalCopy> = {
  EN: { title: "Weekend favourites*", description: "Explore the Raspberry Ganache collection and save on selected items.", cta: "Shop the edit", legal: "" },
  FR: { title: "Les favoris du week-end*", description: "Découvrez la collection Ganache framboise et économisez sur une sélection d’articles.", cta: "Voir la sélection", legal: "Offre sur une sélection d’articles, jusqu’à épuisement des stocks." },
};
export const demoLegal = "Offer applies to selected items while supplies last.";
export const sampleImage = "/studio/velune/campaign-flow/carton.webp";
export const sampledDestinations = { EN: "https://example.com/weekend", FR: "https://example.com/fr/week-end" };
export const sampleSubject = "20% off sitewide";
export const suggestedSubject = "20% off selected weekend favourites";

const entity: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(input: string) {
  return input.replace(/[&<>"']/g, symbol => entity[symbol]);
}

function luminance(hex: string) {
  const channels = hex.slice(1).match(/../g);
  if (!channels || channels.length !== 3) return 0;
  const linear = channels.map(channel => {
    const number = parseInt(channel, 16) / 255;
    return number <= .04045 ? number / 12.92 : Math.pow((number + .055) / 1.055, 2.4);
  });
  return .2126 * linear[0] + .7152 * linear[1] + .0722 * linear[2];
}

export function badgeContrast(foreground: string, background: string) {
  const values = [luminance(foreground), luminance(background)];
  return (Math.max(...values) + .05) / (Math.min(...values) + .05);
}

export function isHttpsDestination(input: string) {
  try {
    const url = new URL(input);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function trackedDestination(input: string, campaignId: string, language: Language) {
  if (!isHttpsDestination(input) || !campaignId.trim()) return "";
  const url = new URL(input);
  url.searchParams.set("utm_source", "email");
  url.searchParams.set("utm_medium", "crm");
  url.searchParams.set("utm_campaign", campaignId);
  url.searchParams.set("utm_content", language.toLowerCase());
  return url.href;
}

export function buildSampleEmail(copy: LocalCopy, lang: Language, type: BadgeType, options: {
  background: string; foreground: string; ctaBackground: string; destination: string; imageAlt: string;
}) {
  const image = '<img src="' + ("https://www.ajwadrauf.com" + sampleImage) + '" alt="' + escapeHtml(options.imageAlt) + '" width="210" style="display:block;max-width:100%;height:auto;">';
  const text = '<h1 style="font-size:26px;margin:0 0 8px;">' + escapeHtml(copy.title) + '</h1><p style="margin:0 0 14px;">' + escapeHtml(copy.description) + '</p>'
    + '<a href="' + escapeHtml(options.destination || "#") + '" style="display:inline-block;padding:9px 13px;background:' + options.ctaBackground + ';color:' + options.foreground + ';">' + escapeHtml(copy.cta) + '</a>';
  const cells = type === "C" ? '<td colspan="2" style="padding:16px;">' + text + '</td>' :
    (type === "Promo" ? '<td colspan="2" style="padding:16px;">' + image + text + '</td>' :
    '<td width="36%" style="padding:12px;">' + image + '</td><td style="padding:16px;">' + text + '</td>');
  return [
    '<!doctype html>',
    '<html lang="' + lang.toLowerCase() + '"><head><meta charset="utf-8"><title>BadgeForge sample badge</title></head>',
    '<body><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:auto;background:' + options.background + ';color:' + options.foreground + ';font:16px Arial,sans-serif;">',
    '<tr>' + cells + '</tr>',
    copy.legal ? '<tr><td colspan="2" style="padding:10px 16px;font-size:12px;">' + escapeHtml(copy.legal) + '</td></tr>' : '',
    '</table></body></html>',
  ].filter(Boolean).join("\n");
}

function csvCell(value: string) {
  const neutral = /^[\s]*[=+\-@]/.test(value) ? "'" + value : value;
  return '"' + neutral.replaceAll('"', '""') + '"';
}

export function sampleLinkPlan(campaign: string, links: Record<Language, string>) {
  return [["Campaign", "Language", "Tracked URL"], [campaign, "EN", links.EN], [campaign, "FR", links.FR]]
    .map(row => row.map(csvCell).join(",")).join("\r\n");
}
