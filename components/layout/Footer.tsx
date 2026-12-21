import { profile, socials } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 pt-14 sm:px-10">
      <div className="flex flex-col items-center gap-6 pb-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm text-neutral-500">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <div className="flex gap-3">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                {...(social.href.startsWith("mailto:princeamaeze04@gmail.com")
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-neutral-300 transition-colors hover:border-white/20 hover:text-neutral-50"
              >
                <Icon size={20} />
              </a>
            );
          })}
        </div>
      </div>
      <div className="overflow-hidden pb-4">
        <p
          className="text-stroke select-none whitespace-nowrap text-center font-display text-[9.5vw] leading-none"
          aria-hidden="true"
        >
          {profile.name.toUpperCase()}
        </p>
      </div>
    </footer>
  );
}
