import { useState } from "react";
import { Check, CheckCheck, ChevronDown, CircleCheck, Folder, LayoutGrid, Users, X } from "lucide-react";
import { previewTasks } from "./previewData";

const navigation = [
  { name: "Overview", Icon: LayoutGrid },
  { name: "Tasks", Icon: CircleCheck },
  { name: "Projects", Icon: Folder },
  { name: "Teams", Icon: Users },
];

const statusClasses = {
  "To do": "bg-[#edf0f3] text-[#535c68]",
  "In progress": "bg-[#f0eaff] text-[#59438c]",
  "In review": "bg-[#fbf2df] text-[#82601e]",
  Done: "bg-[#e9f5ed] text-[#2c6c51]",
};

export default function ProductPreview() {
  const [showCompleted, setShowCompleted] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const openTasks = previewTasks.filter((task) => task.status !== "Done");
  const visibleTasks = showCompleted ? previewTasks : openTasks;
  const selectedTask = visibleTasks.find((task) => task.id === selectedTaskId);
  const metrics = [
    { label: "Open tasks", value: openTasks.length },
    { label: "Overdue", value: previewTasks.filter((task) => task.overdue).length },
    { label: "Completed", value: previewTasks.length - openTasks.length },
  ];

  function changeFilter(showAll) {
    setShowCompleted(showAll);
    setSelectedTaskId(null);
  }

  return (
    <figure
      className="min-w-0 scroll-mt-[100px] max-[981px]:mx-auto max-[981px]:w-full max-[981px]:max-w-[720px]"
      id="product-preview"
    >
      <div className="flex min-h-[416px] min-w-0 rounded-[10px] border border-[#dce0e9] bg-white max-[641px]:min-h-0" data-ui>
        <aside
          className="flex basis-[133px] shrink-0 grow-0 flex-col rounded-l-[10px] border-r border-[#e3e5ed] bg-[#fafbfc]
            px-2.5 pt-5 pb-4 max-[1151px]:basis-28 max-[1151px]:px-[7px] max-[981px]:basis-[150px]
            max-[981px]:px-3.5 max-[641px]:hidden"
          aria-label="Sample workspace navigation"
        >
          <div className="flex items-center gap-1.5 px-1.5 text-[18px] font-bold tracking-[-0.5px] text-[#6d28d9]">
            <Check size={17} strokeWidth={3} aria-hidden="true" />
            Prodly
          </div>
          <div className="mx-[3px] mt-[22px] mb-5 flex items-center justify-between gap-[3px] text-[11px] text-[#5d6574]
            max-[1151px]:text-[10px]">
            Studio workspace
            <ChevronDown size={12} aria-hidden="true" />
          </div>
          <div className="grid gap-[5px] text-[12px]">
            {navigation.map((item) => (
              <div
                key={item.name}
                className={`flex items-center gap-[9px] rounded-sm px-[7px] py-[9px]
                  ${item.name === "Overview" ? "bg-[#eaecef] font-semibold text-[#17212f]" : "text-[#68707d]"}`}
              >
                <item.Icon size={15} aria-hidden="true" />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
          <div className="mt-auto flex items-center gap-[7px] px-[3px] pt-[26px] text-[11px]">
            <span className="inline-flex size-[26px] shrink-0 items-center justify-center rounded-full bg-[#eee8ff] text-[9px]
              font-semibold text-[#6636ad]">
              AM
            </span>
            <span>Alex Morgan</span>
          </div>
        </aside>
        <div className="min-w-0 flex-1 px-[21px] pt-[22px] pb-[15px] max-[1151px]:px-4 max-[981px]:p-6 max-[641px]:px-4
          max-[641px]:pt-5 max-[641px]:pb-4 max-[351px]:px-3">
          <div className="mb-2 flex items-center gap-1.5 text-[11px] text-[#5d6574] max-[641px]:text-[12px]">
            <span className="size-[5px] rounded-full bg-[#6d28d9]" />
            Sample workspace
          </div>
          <h2 className="text-[21px] font-bold leading-[1.3] tracking-[-0.6px] text-balance max-[351px]:text-[20px]">
            Workspace overview
          </h2>
          <dl className="mt-[21px] mb-[25px] grid grid-cols-3 gap-4 tabular-nums max-[641px]:my-5 max-[641px]:gap-3">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-[11px] text-[#5d6574]">{metric.label}</dt>
                <dd className="mt-0.5 text-[23px] font-semibold leading-[1.2] max-[641px]:text-[24px]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[13px] font-semibold tracking-[-0.15px] text-balance">Your team’s next steps</h3>
            <CheckCheck className="text-[#87909e]" size={17} aria-hidden="true" />
          </div>
          <div className="mt-3 mb-[5px] flex flex-wrap gap-[5px]" role="group" aria-label="Filter sample tasks">
            <button
              className="flex min-h-[34px] touch-manipulation cursor-pointer items-center gap-[5px] rounded-sm bg-transparent
                px-2 py-[5px] text-[12px] text-[#5d6574] hover:bg-[#f3f2f7] focus-visible:outline-3
                focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9] aria-pressed:bg-[#f0eaff]
                aria-pressed:font-semibold aria-pressed:text-[#6d28d9] max-[641px]:min-h-10 max-[641px]:px-2.5"
              type="button"
              aria-pressed={!showCompleted}
              onClick={() => changeFilter(false)}
            >
              Open tasks <span className="text-[11px]">{openTasks.length}</span>
            </button>
            <button
              className="flex min-h-[34px] touch-manipulation cursor-pointer items-center gap-[5px] rounded-sm bg-transparent
                px-2 py-[5px] text-[12px] text-[#5d6574] hover:bg-[#f3f2f7] focus-visible:outline-3
                focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9] aria-pressed:bg-[#f0eaff]
                aria-pressed:font-semibold aria-pressed:text-[#6d28d9] max-[641px]:min-h-10 max-[641px]:px-2.5"
              type="button"
              aria-pressed={showCompleted}
              onClick={() => changeFilter(true)}
            >
              All tasks <span className="text-[11px]">{previewTasks.length}</span>
            </button>
          </div>
          <div aria-live="polite">
            {visibleTasks.map((task) => (
              <button
                className="grid w-full touch-manipulation cursor-pointer grid-cols-[minmax(0,1fr)_26px_80px] items-center
                  gap-2.5 border-b border-[#edf0f3] bg-transparent py-3 text-left hover:bg-[#f8f7fc]
                  focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]
                  aria-expanded:bg-[#f8f7fc] max-[1151px]:grid-cols-[minmax(0,1fr)_24px_74px] max-[1151px]:gap-[7px]
                  max-[981px]:grid-cols-[minmax(0,1fr)_30px_92px] max-[981px]:gap-3
                  max-[641px]:grid-cols-[minmax(0,1fr)_24px_74px] max-[641px]:gap-2 max-[641px]:py-[13px]
                  max-[351px]:grid-cols-[minmax(0,1fr)_65px]"
                key={task.id}
                type="button"
                aria-expanded={selectedTaskId === task.id}
                aria-controls="home-sample-task-detail"
                onClick={() => setSelectedTaskId((current) => current === task.id ? null : task.id)}
              >
                <span className="min-w-0 text-[13px] font-medium leading-[1.35] max-[981px]:text-[14px] max-[641px]:text-[13px]">
                  {task.title}
                  <span className={`mt-1 block text-[11px] font-normal max-[981px]:text-[12px] max-[641px]:text-[11px]
                    ${task.overdue ? "text-[#a83a3a]" : "text-[#707785]"}`}>
                    {task.due}
                  </span>
                </span>
                <span
                  className={`inline-flex size-[26px] shrink-0 items-center justify-center rounded-full
                    text-[9px] font-semibold max-[1151px]:size-6 max-[981px]:size-7 max-[641px]:size-6
                    max-[351px]:hidden
                    ${task.owner === "Priya Shah" ? "bg-[#e8f0fa] text-[#3f668f]" : "bg-[#eee8ff] text-[#6636ad]"}`}
                  aria-label={task.owner}
                >
                  {task.initials}
                </span>
                <span className={`inline-flex items-center justify-center rounded-sm px-[5px] py-[3px]
                  text-[11px] leading-[1.4] whitespace-nowrap max-[981px]:text-[12px] max-[641px]:px-1
                  max-[641px]:text-[11px] ${statusClasses[task.status]}`}>
                  {task.status}
                </span>
              </button>
            ))}
          </div>
          <div id="home-sample-task-detail" hidden={!selectedTask}>
            {selectedTask && (
              <div className="mt-3 rounded-[5px] bg-[#f5f3fa] p-3 text-[12px]">
                <div className="flex items-start justify-between gap-2">
                  <strong>{selectedTask.title}</strong>
                  <button
                    className="grid min-h-7 min-w-7 touch-manipulation cursor-pointer place-items-center rounded-sm bg-white
                      focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]"
                    type="button"
                    aria-label="Close task details"
                    onClick={() => setSelectedTaskId(null)}
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>
                <p className="my-1.5 text-[#5d6574]">{selectedTask.description}</p>
                <span className="text-[11px] text-[#5d6574]">
                  {selectedTask.owner} · {selectedTask.team} · {selectedTask.priority} priority
                </span>
              </div>
            )}
          </div>
          <div className="mt-3.5 flex items-center gap-1.5 text-[11px] text-[#5d6574]">
            <span className="size-1 rounded-full bg-[#7e8794]" />
            Everything has a next step.
          </div>
        </div>
      </div>
      <figcaption className="mt-[13px] text-center text-[12px] text-[#6a7181] max-[641px]:mt-3 max-[641px]:text-[11px]">
        Try the filters or select a task. This is a sample workspace.
      </figcaption>
    </figure>
  );
}
