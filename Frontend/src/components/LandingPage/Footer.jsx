import { Link } from "react-router-dom";
import Brand from "./Brand";

export function Footer() {
  return (
    <footer className="bg-white py-8 max-[641px]:py-7">
      <div className="mx-auto flex w-full max-w-[1344px] items-center gap-12 px-10 max-[1151px]:px-8 max-[981px]:flex-wrap
        max-[981px]:gap-[30px] max-[641px]:flex-col max-[641px]:items-start max-[641px]:gap-[23px]
        max-[641px]:px-5 max-[351px]:px-4">
        <Brand size="small" />
        <nav className="flex flex-wrap gap-6" aria-label="Footer">
          <a className="touch-manipulation text-[13px] font-medium transition-colors duration-[160ms] hover:text-[#6d28d9]
            focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]
            motion-reduce:transition-none" href="#product">
            Product
          </a>
          <a className="touch-manipulation text-[13px] font-medium transition-colors duration-[160ms] hover:text-[#6d28d9]
            focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]
            motion-reduce:transition-none" href="#features">
            Features
          </a>
          <a className="touch-manipulation text-[13px] font-medium transition-colors duration-[160ms] hover:text-[#6d28d9]
            focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]
            motion-reduce:transition-none" href="#pricing">
            Pricing
          </a>
          <Link className="touch-manipulation text-[13px] font-medium transition-colors duration-[160ms] hover:text-[#6d28d9]
            focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]
            motion-reduce:transition-none" to="/login">
            Sign in
          </Link>
        </nav>
        <p className="ml-auto text-[12px] text-[#5d6574] max-[981px]:ml-0 max-[641px]:text-[11px]">
          © {new Date().getFullYear()} Prodly. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
