import { useEffect, useState } from "react";
import { ArrowDown, Check, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});
const count = new Intl.NumberFormat();

function PlanComparison() {
  const [result, setResult] = useState({ status: "loading", plans: [] });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    api.get("/subscription/plans/", { signal: controller.signal, timeout: 10000 })
      .then(({ data }) => {
        const plans = Array.isArray(data) ? data : data.results;

        if (!Array.isArray(plans)) {
          throw new Error("Plans unavailable");
        }

        if (!controller.signal.aborted) {
          setResult({
            status: "ready",
            plans: plans.filter((plan) => plan.is_active !== false),
          });
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setResult({ status: "error", plans: [] });
        }
      });

    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setResult({ status: "loading", plans: [] });
    setAttempt((value) => value + 1);
  }

  if (result.status === "loading") {
    return (
      <p className="mt-8 rounded-lg bg-[#f6f7fa] p-6 text-[15px] text-[#5d6574]" role="status">
        Loading current plans…
      </p>
    );
  }

  if (result.status === "error") {
    return (
      <div className="mt-8 rounded-lg bg-[#f6f7fa] p-6 text-[15px] text-[#5d6574]" role="alert">
        <p>We couldn’t load the plans. Please try again.</p>
        <button
          className="mt-2 inline-flex min-h-10 w-fit touch-manipulation cursor-pointer items-center gap-2 bg-transparent
            p-0 text-left text-[15px] font-normal text-[#6d28d9] underline-offset-4 hover:underline
            focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]"
          type="button"
          onClick={retry}
        >
          <RotateCcw size={15} aria-hidden="true" />
          Try again
        </button>
      </div>
    );
  }

  if (!result.plans.length) {
    return (
      <p className="mt-8 rounded-lg bg-[#f6f7fa] p-6 text-[15px] text-[#5d6574]" role="status">
        Plans are currently unavailable. Please check back soon.
      </p>
    );
  }

  return (
    <div className="mt-8">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-4">
        {result.plans.map((plan) => {
          const limits = [
            `${count.format(plan.max_users)} members`,
            `${count.format(plan.max_projects)} projects`,
            `${count.format(plan.max_tasks_per_month)} tasks per month`,
          ];

          let period = plan.billing_period;
          if (period === "yearly") {
            period = "year";
          } else if (period === "monthly") {
            period = "month";
          }

          return (
            <article className="flex flex-col rounded-lg border border-[#e3e5ed] p-6" key={plan.id}>
              <h3 className="text-[18px] font-semibold text-balance">{plan.display_name}</h3>
              <p className="mt-3.5 text-[27px] font-semibold tabular-nums">
                {currency.format(Number(plan.price))}
                <span className="text-[13px] font-normal text-[#5d6574]">
                  {period ? ` / ${period}` : ""}
                </span>
              </p>
              <ul className="mt-5 mb-6 grid gap-[9px]">
                {limits.map((limit) => (
                  <li className="flex items-center gap-2 text-[14px] text-[#5d6574]" key={limit}>
                    <Check className="shrink-0 text-[#6d28d9]" size={15} aria-hidden="true" />
                    {limit}
                  </li>
                ))}
              </ul>
              <Link
                className="mt-auto flex min-h-[38px] touch-manipulation items-center justify-between gap-2.5 text-[14px]
                  font-semibold text-[#6d28d9] underline-offset-4 hover:underline focus-visible:outline-3
                  focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]"
                to="/register"
              >
                Create workspace <span aria-hidden="true">↗</span>
              </Link>
            </article>
          );
        })}
      </div>
      <p className="mt-4 text-[13px] text-[#5d6574]">
        Prices shown in INR. You can choose or change your plan after creating your workspace.
      </p>
    </div>
  );
}

export function PriceSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      className="scroll-mt-[100px] py-[68px] max-[641px]:py-11"
      id="pricing"
      aria-labelledby="home-pricing-title"
    >
      <div className="mx-auto w-full max-w-[1344px] px-10 max-[1151px]:px-8 max-[641px]:px-5 max-[351px]:px-4">
        <div className="grid grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] items-center gap-[100px] max-[1151px]:gap-[60px]
          max-[981px]:gap-9 max-[641px]:grid-cols-1 max-[641px]:gap-7">
          <div>
            <h2
              id="home-pricing-title"
              className="text-[clamp(1.65rem,2.5vw,2rem)] font-bold leading-[1.25] tracking-[-0.035em] text-balance"
            >
              Start small.<br />
              Add room as you grow.
            </h2>
            <p className="mt-4 max-w-[420px] text-[16px] leading-[1.75] text-[#5d6574] max-[641px]:text-[15px]">
              Compare plans by team size, projects, and monthly task allowance.
            </p>
          </div>
          <div className="flex flex-col items-start gap-[19px] max-[641px]:gap-3">
            <ul className="flex flex-wrap items-center gap-6 text-[15px] font-semibold max-[641px]:gap-x-[22px]
              max-[641px]:gap-y-3.5 max-[641px]:text-[14px]" aria-label="Available plan tiers">
              <li>Free</li>
              <li>Starter</li>
              <li>Professional</li>
              <li>Enterprise</li>
            </ul>
            <button
              className="inline-flex min-h-10 w-fit touch-manipulation cursor-pointer items-center gap-2 bg-transparent p-0
                text-left text-[16px] font-normal text-[#6d28d9] underline-offset-4 hover:underline
                focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]"
              type="button"
              aria-expanded={expanded}
              aria-controls="home-plan-details"
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? "Close comparison" : "Compare current plans"}
              <ArrowDown
                size={16}
                className={`transition-transform duration-[160ms] motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
        <div id="home-plan-details" hidden={!expanded}>
          {expanded && <PlanComparison />}
        </div>
      </div>
    </section>
  );
}
