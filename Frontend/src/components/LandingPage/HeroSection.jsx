import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductPreview from "./ProductPreview";

export function HeroSection() {
  return (
    <section
      className="scroll-mt-[100px] bg-[#f6f7fa] pt-[78px] pb-[68px] min-[1600px]:pt-[94px] min-[1600px]:pb-[84px]
        max-[981px]:pt-14 max-[981px]:pb-12 max-[641px]:pt-10 max-[641px]:pb-[35px]"
      id="product"
      aria-labelledby="home-title"
    >
      <div className="mx-auto grid w-full max-w-[1344px] grid-cols-[minmax(0,0.88fr)_minmax(0,1.3fr)] items-center
        gap-[50px] px-10 max-[1151px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] max-[1151px]:gap-7
        max-[1151px]:px-8 max-[981px]:grid-cols-1 max-[981px]:gap-10 max-[641px]:gap-[34px] max-[641px]:px-5
        max-[351px]:px-4">
        <div className="min-w-0 pb-[26px] max-[981px]:pb-0">
          <h1
            id="home-title"
            className="text-[clamp(2.75rem,4.4vw,3.85rem)] font-bold leading-[1.09] tracking-[-0.055em] text-balance
              max-[1151px]:text-[clamp(2.6rem,4.4vw,3.3rem)] max-[981px]:text-[clamp(3rem,7vw,3.85rem)]
              max-[641px]:text-[clamp(2rem,10.2vw,2.8rem)] max-[641px]:leading-[1.12]
              max-[641px]:tracking-[-0.045em]"
          >
            Team tasks.<br />
            Clear next steps.
          </h1>
          <p className="mt-6 max-w-[400px] text-[17px] leading-[1.75] text-[#5d6574] max-[981px]:max-w-[500px]
            max-[641px]:mt-5 max-[641px]:text-[16px] max-[641px]:leading-[1.7]">
            Assign work across teams and departments. Track owners, priorities, and deadlines from one workspace.
          </p>
          <div className="mt-[30px] flex flex-wrap items-center gap-[22px] max-[1151px]:gap-x-5 max-[1151px]:gap-y-2.5
            max-[641px]:mt-6 max-[641px]:flex-col max-[641px]:items-stretch max-[641px]:gap-3">
            <Link
              className="inline-flex min-h-[50px] touch-manipulation items-center justify-center gap-3.5 rounded-[7px]
                bg-[#6d28d9] px-[22px] py-3 text-center text-[15px] font-semibold leading-[1.4] text-white
                transition duration-[160ms] hover:-translate-y-px hover:bg-[#5620b0] active:translate-y-0
                focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]
                motion-reduce:transition-none max-[641px]:w-full"
              to="/register"
            >
              Create your workspace
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a
              className="inline-flex min-h-10 w-fit touch-manipulation items-center gap-2 text-left text-[14px] font-semibold
                text-[#6d28d9] underline-offset-4 hover:underline focus-visible:outline-3
                focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9] max-[641px]:justify-center
                max-[641px]:self-center"
              href="#features"
            >
              See how it works
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-[18px] text-[13px] text-[#5d6574] max-[641px]:mt-3 max-[641px]:text-center
            max-[641px]:text-[12px]">
            Start with the Free plan. Grow at your own pace.
          </p>
        </div>
        <ProductPreview />
      </div>
    </section>
  );
}
