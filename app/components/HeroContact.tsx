// Quick links under a page title, so a recruiter can act without scrolling.
export default function HeroContact() {
  const links = [
    { label: 'CV (PDF)', href: '/cv/Ricardo_Moreira_CV.pdf' },
    { label: 'Email', href: 'mailto:ricardo.moreira.designs@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ricardo-moreira-2360ba25b/' },
  ];
  return (
    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="uppercase tracking-wider link-accent"
        >
          {l.label}
        </a>
      ))}
      <span className="text-zinc-500">Open to remote · Europe or Australian hours</span>
    </div>
  );
}
