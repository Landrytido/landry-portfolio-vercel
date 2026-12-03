import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";
import { navItems, Locale } from "./content";

interface NavbarProps {
  locale: Locale;
  changeLanguage: (locale: Locale) => void;
}

const Navbar = ({ locale, changeLanguage }: NavbarProps) => {
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const fr = locale === "fr";

  useEffect(() => setMounted(true), []);

  const links = navItems.map((item) => (
    <a key={item.id} href={`#${item.id}`} onClick={() => setIsMenuOpen(false)} className="py-1 hover:text-primary">
      {item.label[locale]}
    </a>
  ));
  const isDark = !mounted || theme === "dark";

  return (
    <header className="fixed top-0 left-0 w-full z-40 border-b border-gray-200 dark:border-gray-800 bg-lightBg dark:bg-darkBg">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex justify-between items-center gap-4">
          <a href="#top" className="font-bold text-xl" aria-label={fr ? "LT, haut de page" : "LT, back to top"}>LT</a>
          <nav className="hidden md:flex gap-6">{links}</nav>
          <div className="flex items-center gap-3">
            <div className="flex gap-2 text-sm">
              {(["fr", "en"] as const).map((code) => (
                <button key={code} onClick={() => changeLanguage(code)} aria-pressed={locale === code} className={locale === code ? "font-bold text-primary" : "text-gray-600 dark:text-gray-400"}>
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <button onClick={() => setTheme(isDark ? "light" : "dark")} className="p-2" aria-label={fr ? "Changer de thème" : "Toggle theme"}>
              {isDark ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
            </button>
            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-expanded={isMenuOpen} aria-label="Menu">
              {isMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {isMenuOpen && <nav className="md:hidden flex flex-col gap-3 pt-4 pb-2">{links}</nav>}
      </div>
    </header>
  );
};

export default Navbar;
