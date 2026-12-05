import { ChevronDown, CodeXml, Settings2, UsersRound } from "lucide-react";
import { previewTasks } from "./previewData";

const teams = [
  { name: "Product", label: "Product team", Icon: UsersRound },
  { name: "Engineering", label: "Engineering", Icon: CodeXml },
  { name: "Operations", label: "Operations", Icon: Settings2 },
];

export default function TeamSection() {
  return (
    <section
      className="scroll-mt-[100px] bg-[#f6f7fa] py-[68px] max-[641px]:py-11"
      aria-labelledby="home-teams-title"
    >
      <div className="mx-auto grid w-full max-w-[1344px] grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] items-center
        gap-[100px] px-10 max-[1151px]:gap-[60px] max-[1151px]:px-8 max-[981px]:gap-9
        max-[641px]:grid-cols-1 max-[641px]:gap-7 max-[641px]:px-5 max-[351px]:px-4">
        <div>
          <h2
            id="home-teams-title"
            className="text-[clamp(1.65rem,2.5vw,2rem)] font-bold leading-[1.25] tracking-[-0.035em] text-balance"
          >
            One view across your teams.
          </h2>
          <p className="mt-4 max-w-[420px] text-[16px] leading-[1.75] text-[#5d6574] max-[641px]:text-[15px]">
            Keep projects, departments, and daily work connected. Give admins the full picture and each team a view of what’s theirs.
          </p>
          <a
            className="mt-[15px] inline-flex min-h-10 w-fit touch-manipulation items-center gap-2 text-left text-[14px]
              font-semibold text-[#6d28d9] underline-offset-4 hover:underline focus-visible:outline-3
              focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]"
            href="#product-preview"
          >
            Explore the workspace <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="min-w-0 rounded-lg border border-[#e3e5ed] bg-white px-[22px] py-2 max-[641px]:px-4" data-ui>
          <div className="flex justify-between gap-4 py-3.5 text-[12px] text-[#5d6574] max-[641px]:gap-2
            max-[641px]:text-[11px]">
            <span>Teams in this sample workspace</span>
            <span className="whitespace-nowrap">{teams.length} teams</span>
          </div>
          {teams.map((team) => {
            const { name, label, Icon } = team;
            const tasks = previewTasks.filter((task) => task.team === name);

            return (
              <details className="group border-t border-[#eceef3]" key={name}>
                <summary className="flex touch-manipulation cursor-pointer list-none items-center gap-3 py-4 focus-visible:outline-3
                  focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9] max-[641px]:gap-[9px]
                  [&::-webkit-details-marker]:hidden">
                  <Icon className="shrink-0 text-[#6a7281]" size={19} aria-hidden="true" />
                  <strong className="text-[14px] font-semibold max-[641px]:text-[13px]">{label}</strong>
                  <span className="ml-auto text-[13px] whitespace-nowrap text-[#5d6574] max-[641px]:text-[12px]">
                    {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
                  </span>
                  <ChevronDown
                    className="shrink-0 text-[#737a88] transition-transform duration-[160ms] group-open:rotate-180
                      motion-reduce:transition-none"
                    size={16}
                    aria-hidden="true"
                  />
                </summary>
                <ul className="pb-3.5 pl-[31px] max-[641px]:pl-0">
                  {tasks.map((task) => (
                    <li className="flex items-baseline justify-between gap-[15px] py-[7px] text-[12px] max-[641px]:items-start" key={task.id}>
                      <span>{task.title}</span>
                      <span className="text-[11px] whitespace-nowrap text-[#5d6574] max-[641px]:text-[10px]">
                        {task.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
          <p className="pt-2 pb-3 text-[12px] text-[#5d6574]">Select a team to see its tasks.</p>
        </div>
      </div>
    </section>
  );
}
