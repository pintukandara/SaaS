import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import Brand from "./Brand";

const navigation = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
];

export default function HomeNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  function handleKeyDown(event) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className="sticky top-0 z-30 bg-white" onKeyDown={handleKeyDown}>
      <div className="mx-auto flex min-h-[82px] w-full max-w-[1344px] items-center justify-between gap-8 px-10
        max-[1151px]:px-8 max-[641px]:min-h-[70px] max-[641px]:px-5 max-[351px]:px-4">
        <Brand />
        <nav
          className="ml-[100px] flex gap-[34px] max-[1151px]:ml-0 max-[1151px]:gap-[25px] max-[641px]:hidden"
          aria-label="Primary"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="touch-manipulation text-[14px] font-medium transition-colors duration-[160ms] hover:text-[#6d28d9]
                focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]
                motion-reduce:transition-none"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-[26px] max-[641px]:hidden">
          <Link
            className="touch-manipulation text-[14px] font-medium transition-colors duration-[160ms] hover:text-[#6d28d9]
              focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]
              motion-reduce:transition-none"
            to="/login"
          >
            Sign in
          </Link>
          <Link
            className="inline-flex min-h-[42px] touch-manipulation items-center justify-center gap-3.5 rounded-[7px]
              bg-[#6d28d9] px-[19px] py-2.5 text-center text-[14px] font-semibold leading-[1.4] text-white
              transition duration-[160ms] hover:-translate-y-px hover:bg-[#5620b0] active:translate-y-0
              focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]
              motion-reduce:transition-none"
            to="/register"
          >
            Get started
          </Link>
        </div>
        <button
          ref={menuButton}
          className="hidden min-h-11 touch-manipulation cursor-pointer items-center gap-2 rounded-md border
            border-[#e3e5ed] bg-white px-3 py-2 text-[16px] focus-visible:outline-3
            focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9] max-[641px]:inline-flex"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="home-mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          <span>{menuOpen ? "Close" : "Menu"}</span>
        </button>
      </div>
      <nav
        id="home-mobile-navigation"
        className="hidden border-b border-[#e3e5ed] bg-white max-[641px]:block"
        aria-label="Mobile"
        hidden={!menuOpen}
      >
        <div className="mx-auto grid w-full max-w-[1344px] gap-0.5 px-5 pb-5 max-[351px]:px-4">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex min-h-11 touch-manipulation items-center py-2 text-[15px] focus-visible:outline-3
                focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/login"
            className="flex min-h-11 touch-manipulation items-center py-2 text-[15px] focus-visible:outline-3
              focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]"
            onClick={() => setMenuOpen(false)}
          >
            Sign in
          </Link>
          <Link
            className="mt-2.5 inline-flex min-h-[50px] touch-manipulation items-center justify-center gap-3.5 rounded-[7px]
              bg-[#6d28d9] px-[22px] py-3 text-center text-[15px] font-semibold leading-[1.4] text-white
              transition duration-[160ms] hover:-translate-y-px hover:bg-[#5620b0] active:translate-y-0
              focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-[#6d28d9]
              motion-reduce:transition-none"
            to="/register"
            onClick={() => setMenuOpen(false)}
          >
            Get started
          </Link>
        </div>
      </nav>
    </header>
  );
}
