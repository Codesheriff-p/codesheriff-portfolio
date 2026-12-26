import { profile } from "@/data/site";
import { CallPlanner } from "@/components/ui/CallPlanner";
import { CopyEmail } from "@/components/ui/CopyEmail";

export function CTA() {
  return (
    <section id="contact" data-spy className="shell pt-24 sm:pt-32">
      <h2 className="section-title">Have an idea? Let&rsquo;s talk.</h2>
      <p className="mt-4 text-center text-lg text-muted">{profile.availability}.</p>
      <div className="mt-8 grid gap-4 sm:mt-10">
        <CallPlanner />
        <div className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <a
            href={`mailto:${profile.email}`}
            className="break-all text-xl font-extrabold tracking-[-0.035em] underline-offset-4 hover:underline sm:text-3xl"
          >
            {profile.email}
          </a>
          <CopyEmail label="Copy" className="bg-well" />
        </div>
      </div>
    </section>
  );
}
