import { profile, socials } from "@/data/site";

export function Footer() {
  return (
    <footer className="shell flex items-center justify-between pb-32 pt-10">
      <p className="text-muted">
        © {new Date().getFullYear()} {profile.name}
      </p>
      <ul className="flex gap-1">
        {socials.map(({ label, href, icon: Icon, color }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="flex h-11 w-11 items-center justify-center rounded-2xl transition-colors hover:bg-card"
              style={{ color }}
            >
              <Icon size={20} />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
