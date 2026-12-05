import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function CtaSection() {
  return (
    <section
      className="scroll-mt-[100px] bg-[#f6f7fa] py-[68px] max-[641px]:py-11"
      aria-labelledby="home-cta-title"
    >
      <div className="mx-auto flex w-full max-w-[1344px] items-center justify-between gap-8 px-10 max-[1151px]:px-8
        max-[641px]:flex-col max-[641px]:items-stretch max-[641px]:gap-6 max-[641px]:px-5 max-[351px]:px-4">
        <div>
          <h2
            id="home-cta-title"
            className="text-[clamp(1.65rem,2.5vw,2rem)] font-bold leading-[1.25] tracking-[-0.035em] text-balance"
          >
            Make the next step clear.
          </h2>
          <p className="mt-3 text-[16px] text-[#5d6574] max-[641px]:text-[15px]">
            Give your team one place to move work forward.
          </p>
        </div>
        <Link
          className="inline-flex min-h-[50px] shrink-0 touch-manipulation items-center justify-center gap-3.5
            rounded-[7px] bg-[#6d28d9] px-[22px] py-3 text-center text-[15px] font-semibold leading-[1.4]
            text-white transition duration-[160ms] hover:-translate-y-px hover:bg-[#5620b0] active:translate-y-0
            focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]
            motion-reduce:transition-none max-[641px]:self-start"
          to="/register"
        >
          Create your workspace
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
