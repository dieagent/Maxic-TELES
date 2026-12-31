/* Lead bot link with a page tag, so @TelesAgencyAI can tell which page a lead came from.
   Telegram's start parameter takes A-Z a-z 0-9 _ - (max 64); the bot keeps the first 40,
   so tags are cut to 40 here, at a hyphen where possible.
   Tags: w_home, w_<page slug>, b_<blog slug>, w_404, and for language folders
   br_ (/pt-br/), nl_ (/nl/), ar_ (/ar/), ua_ (/ua/) or the folder name, plus the page slug. */
export const LEAD_BOT = "TelesAgencyAI";
const MAX = 40;
const LANG: Record<string, string> = { "pt-br": "br", nl: "nl", ar: "ar", ua: "ua" };
const isLangDir = (s: string) => s in LANG || /^[a-z]{2}(-[a-z]{2})?$/.test(s);

export function botTag(path: string): string {
  const parts = path.split("/").filter(Boolean);
  let tag: string;
  if (parts.length === 0) tag = "w_home";
  else if (parts[0] === "blog") tag = parts.length > 1 ? `b_${parts.slice(1).join("_")}` : "w_blog";
  else if (parts.length > 1 && isLangDir(parts[0])) tag = `${LANG[parts[0]] ?? parts[0].replace("-", "")}_${parts.slice(1).join("_")}`;
  else tag = `w_${parts.join("_")}`;
  tag = tag.replace(/[^A-Za-z0-9_-]/g, "_");
  if (tag.length > MAX) {
    const cut = tag.slice(0, MAX);
    const dash = cut.lastIndexOf("-");
    tag = dash > MAX - 12 ? cut.slice(0, dash) : cut;
  }
  return tag;
}

export const botHref = (path: string) => `https://t.me/${LEAD_BOT}?start=${botTag(path)}`;
