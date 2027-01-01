import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { MemberCard } from "@/components/members/MemberCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { memberGroups, members } from "@/content/members";

export const metadata: Metadata = {
  title: "Members",
  description: "The faculty advisor, advisory board and core team behind E-Cell REC.",
};

export default function MembersPage() {
  return (
    <>
      <PageHero
        titleLines={["The team that runs", "E-Cell REC"]}
        intro="The faculty advisor and advisory board guide the cell. The core team plans and runs every event, workshop and program."
      />

      <div className="bg-paper">
        {memberGroups.map((group) => {
          const groupMembers = members.filter((m) => m.group === group.id);
          if (groupMembers.length === 0) return null;
          return (
            <section
              key={group.id}
              aria-labelledby={`group-${group.id}`}
              className="py-16 md:py-24"
            >
              <div className="container-x">
                <h2 id={`group-${group.id}`} className="text-title font-extrabold uppercase">
                  {group.title}
                </h2>
                {group.description && <p className="mt-4 text-lead text-ink-soft">{group.description}</p>}
                <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4">
                  {groupMembers.map((m, i) => (
                    <li key={m.id} className="max-sm:last:odd:col-span-2">
                      <MemberCard member={m} index={i} wideOnPhone={i === groupMembers.length - 1 && i % 2 === 0} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>

      <FinalCta
        title="Want to join the team?"
        body="Fill in the membership form with your skills and interests. You don't need prior experience."
      />
    </>
  );
}
