import { Check } from "lucide-react";
import { Link } from "react-router-dom";

export default function Brand({ size = "default" }) {
  const isSmall = size === "small";

  return (
    <Link
      className={`inline-flex touch-manipulation items-center gap-2.5 font-bold leading-none
        tracking-[-0.8px] whitespace-nowrap text-[#6d28d9] focus-visible:outline-3
        focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]
        ${isSmall ? "text-[21px]" : "text-[25px] max-[641px]:text-[24px]"}`}
      to="/"
      aria-label="Prodly home"
    >
      <span
        className={`grid place-items-center bg-[#6d28d9] text-white
          ${isSmall ? "size-[29px] rounded-[7px]" : "size-[34px] rounded-[9px]"}`}
        aria-hidden="true"
      >
        <Check size={21} strokeWidth={3} />
      </span>
      <span>Prodly</span>
    </Link>
  );
}
