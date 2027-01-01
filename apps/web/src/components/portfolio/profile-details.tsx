import { GitBranch } from "lucide-react";

import { Dialog } from "@/components/ui/dialog";
import { m } from "@/paraglide/messages.js";
import { FreelanceMissions } from "./freelance-missions";
import { ProfileAvatar } from "./profile-avatar";
import { profile } from "./projects";
import "./profile-details.css";

export function ProfileHeading() {
  return (
    <div className="flex items-center gap-3 pr-10 sm:pr-0 md:gap-4">
      <ProfileAvatar className="size-14 min-[23rem]:size-16 md:size-18" />
      <div>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <Dialog.Title className="text-3xl leading-tight font-bold tracking-[-0.055em]">
            {profile.title}
          </Dialog.Title>
          <span className="rounded-full border border-input px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {m.portfolio_profile_status()}
          </span>
        </div>
        <p className="mt-1 text-sm font-medium text-balance text-muted-foreground">
          {profile.category()}
        </p>
      </div>
    </div>
  );
}

export function ProfileStack() {
  return (
    <>
      <h3 className="mt-7 hidden border-t border-input pt-6 text-[0.9375rem] font-semibold tracking-tight sm:block">
        {m.tech_stack()}
      </h3>
      <ul className="mt-4 grid grid-cols-2 gap-1.5 min-[22.5rem]:max-sm:flex min-[22.5rem]:max-sm:flex-wrap sm:grid-cols-[minmax(max-content,1fr)_1fr] sm:gap-3.5">
        {profile.stack.map(({ name, icon }) => (
          <li
            key={name}
            className="flex items-center justify-center gap-2.5 rounded-full bg-muted px-2 py-1.5 text-xs font-medium sm:justify-start sm:bg-transparent sm:p-0 sm:text-sm"
          >
            <img
              className="hidden size-5 object-contain sm:block"
              src={`/logos/${icon}.svg`}
              alt=""
            />
            {name}
          </li>
        ))}
      </ul>
    </>
  );
}

export function FreelanceTimeline() {
  return (
    <section className="freelance-timeline">
      <div className="flex flex-wrap items-center gap-2.5 sm:pr-10">
        <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight sm:max-md:text-base">
          <GitBranch className="size-[1.125rem] text-muted-foreground" />
          {m.portfolio_profile_timeline()}
        </h3>
        <span
          title={m.portfolio_profile_sample_details()}
          className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
        >
          {m.portfolio_profile_sample()}
        </span>
      </div>
      <ol className="mt-4 md:mt-6">
        <FreelanceMissions />
        <li className="relative flex items-center justify-between gap-2 pl-6 md:pl-7">
          <span
            aria-hidden="true"
            className="absolute top-1 left-0.5 size-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15 dark:bg-emerald-400"
          />
          <div>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {m.portfolio_profile_today()}
            </p>
            <p className="mt-1.5 text-base leading-tight font-semibold tracking-tight text-balance md:text-lg">
              {m.portfolio_profile_available()}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="aspect-12/7 w-[30%] max-w-24 shrink-0 bg-emerald-500 mask-[url(/portfolio/availability.svg)] mask-contain mask-no-repeat"
          />
        </li>
      </ol>
    </section>
  );
}
