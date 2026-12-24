import raw from "@/data/team.json";

type Member = { name: string; role: string; file: string; line: string; founder?: boolean; link?: string; page?: string; soon?: boolean };
const team = raw as { groups: { label: string; members: Member[] }[]; ai: Member[] };

const Avatar = ({ m, big = false }: { m: Member; big?: boolean }) => (
  <img
    className={`team-avatar${big ? " team-avatar--big" : ""}`}
    src={`/team/teles-team-${m.file}-512.webp`}
    alt={`Illustrated avatar of ${m.name}, ${m.role} at TELES ADS`}
    width={big ? 160 : 112}
    height={big ? 160 : 112}
    loading="lazy"
    decoding="async"
  />
);

const Card = ({ m, big = false }: { m: Member; big?: boolean }) => (
  <article className={`team-card${big ? " team-card--big" : ""}${m.soon ? " team-card--soon" : ""}`} data-team>
    <Avatar m={m} big={big} />
    <h3 className="team-name">{m.name}{m.soon && <span className="team-soon">Coming soon</span>}</h3>
    <p className="team-role">{m.role}</p>
    <p className="team-line">{m.line}</p>
    {m.page ? <a className="team-link" href={m.page}>Meet Ton'y Ai</a> : m.link && <a className="team-link" href={`https://t.me/${m.link}`} target="_blank" rel="noopener">Open @{m.link} ↗</a>}
  </article>
);

/** Full "Meet the team" section (About page): grouped by role, founder first and bigger, AI row last. */
export function TeamSection() {
  return (
    <section className="meet-team" id="meet-the-team">
      <div className="sec-head">
        <p className="kicker">Meet the team</p>
        <h2 className="sec-title dual" data-split>The people<br />and the bots</h2>
        <p className="meet-team-note">Illustrated avatars of our team.</p>
      </div>
      <div className="team-grid">
        {team.groups.flatMap((g) => g.members.map((m) => <Card key={m.name} m={m} big={Boolean(m.founder)} />))}
      </div>
      <div className="sec-head meet-team-ai-head">
        <p className="kicker">Our AI</p>
      </div>
      <div className="team-grid team-grid--ai">
        {team.ai.map((m) => <Card key={m.name} m={m} />)}
      </div>
    </section>
  );
}

/** 4-avatar preview above the footer on the homepage. */
export function TeamPreview() {
  const picks = ["shah-tosif-founder", "blaze-ads-manager", "byte-bot-developer", "nova-manager"];
  const flat = team.groups.flatMap((g) => g.members);
  return (
    <section className="team-preview" aria-label="Meet the TELES ADS team">
      <div className="team-preview-row">
        {picks.map((f) => { const m = flat.find((x) => x.file === f)!; return (
          <a key={f} href="/about/#meet-the-team" className="team-preview-item" aria-label={`${m.name}, ${m.role}`}>
            <Avatar m={m} />
            <span className="team-preview-name">{m.name}</span>
          </a>
        ); })}
      </div>
      <a className="talk team-preview-cta" href="/about/#meet-the-team"><span className="talk-fill"></span><span className="talk-text">Meet the team</span><span className="talk-dot">→</span></a>
    </section>
  );
}
