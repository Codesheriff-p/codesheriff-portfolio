import { profile, socials } from "@/data/site";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-plaster">
      <div className="shell flex flex-col gap-6 border-t border-plaster/20 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-plaster/75">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <ul className="flex flex-wrap gap-x-7 gap-y-3">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("mailto:")
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex items-center gap-2 py-1 font-medium transition-colors hover:text-brass"
              >
                <Icon size={18} />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p
        className="-ml-[0.03em] select-none pb-[0.12em] whitespace-nowrap text-center font-display text-[14.4vw] font-bold leading-none tracking-[-0.06em] text-brass"
        aria-hidden="true"
      >
        {profile.name}
      </p>
    </footer>
  );
}
