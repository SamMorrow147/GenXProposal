import Image from "next/image";
import type { Proposal } from "@/types/proposal";
import Reveal from "@/components/Reveal";

export default function Cover({ proposal }: { proposal: Proposal }) {
  return (
    <div className="relative">
      <Reveal>
        <h1 className="font-display leading-tight tracking-tight text-center">
          <span className="block text-3xl font-bold sm:text-4xl lg:text-5xl">
            {proposal.client.name}
          </span>
          <span className="mt-2 block text-lg font-light accent-text sm:text-2xl lg:text-3xl">
            {proposal.client.proposalTitle}
          </span>
        </h1>
        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="flex items-center gap-4">
            <Image
              src={proposal.client.brandLogo?.src ?? "/brand/clubhaus-chip.png"}
              alt={proposal.client.brandLogo?.alt ?? "Clubhaus Agency"}
              width={112}
              height={56}
              className="h-12 w-auto"
            />
            {proposal.client.partnerLogos?.map((logo) => (
              <Image
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                width={40}
                height={40}
                className="h-9 w-9"
              />
            ))}
          </div>
          <p className="text-xs uppercase tracking-[0.35em] text-muted">
            Powered by {proposal.client.poweredBy ?? "Clubhaus Agency"}
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-10 max-w-3xl text-lg leading-relaxed text-muted">
          {proposal.intro.opening}
        </p>
      </Reveal>

      <div className="mt-16 grid gap-10 sm:grid-cols-2">
        <Reveal delay={0.15}>
          <h2 className="font-display text-xl font-semibold">Our Approach</h2>
          <p className="mt-3 leading-relaxed text-muted">
            {proposal.intro.approach}
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <h2 className="font-display text-xl font-semibold">
            What You Can Expect
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            {proposal.intro.whatToExpect}
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.25}>
        <h2 className="mt-20 font-display text-xl font-semibold">
          On Deck For This Project
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {proposal.team.map((member) => (
            <div
              key={member.name}
              className="rounded-2xl border border-borderline bg-surface p-6"
            >
              <p className="font-display text-lg font-semibold">{member.name}</p>
              <div className="mt-4 space-y-1 text-sm text-muted">
                <p>{member.email}</p>
                <p>{member.phone}</p>
                {member.website && <p>{member.website}</p>}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
