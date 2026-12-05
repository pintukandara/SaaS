import { CalendarDays, CircleCheck, UserRound } from "lucide-react";

const workflow = [
  {
    Icon: UserRound,
    title: "Assign an owner",
    description: "Give each task a clear owner so everyone knows who’s moving it forward.",
  },
  {
    Icon: CalendarDays,
    title: "Set a clear deadline",
    description: "Add a due date and a priority. Make the work that needs attention easy to find.",
  },
  {
    Icon: CircleCheck,
    title: "Track the next step",
    description: "See what’s to do, in progress, in review, or complete, without chasing an update.",
  },
];

export function Features() {
  return (
    <section
      className="scroll-mt-[100px] py-[68px] max-[641px]:py-11"
      id="features"
      aria-labelledby="home-workflow-title"
    >
      <div className="mx-auto w-full max-w-[1344px] px-10 max-[1151px]:px-8 max-[641px]:px-5 max-[351px]:px-4">
        <div className="mb-[37px] flex items-baseline justify-between gap-6 max-[981px]:flex-col max-[981px]:items-start
          max-[981px]:gap-3 max-[641px]:mb-7">
          <h2
            id="home-workflow-title"
            className="text-[clamp(1.65rem,2.5vw,2rem)] font-bold leading-[1.25] tracking-[-0.035em] text-balance"
          >
            From assignment to completion.
          </h2>
          <p className="text-[15px] text-[#5d6574]">A little clarity at every step.</p>
        </div>
        <div className="grid grid-cols-3 gap-12 max-[1151px]:gap-[30px] max-[981px]:gap-6 max-[641px]:grid-cols-1
          max-[641px]:gap-7">
          {workflow.map((step) => {
            const { Icon, title, description } = step;

            return (
              <article
                className="flex items-start gap-4 max-[981px]:flex-col max-[981px]:gap-3.5 max-[641px]:flex-row
                  max-[641px]:gap-4"
                key={title}
              >
                <Icon className="mt-[3px] shrink-0" size={25} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <h3 className="text-[18px] font-semibold leading-[1.4] tracking-[-0.3px] text-balance">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-[16px] leading-[1.75] text-[#5d6574] max-[641px]:mt-[7px]">
                    {description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
