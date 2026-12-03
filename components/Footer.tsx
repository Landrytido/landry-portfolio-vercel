import React from "react";
import { Locale } from "./content";

const Footer = ({ locale }: { locale: Locale }) => (
  <footer className="border-t border-gray-200 dark:border-gray-800">
    <div className="mx-auto max-w-6xl px-4 py-6 flex justify-between text-sm text-gray-600 dark:text-gray-400">
      <span>&copy; {new Date().getFullYear()} Landry Tido</span>
      <a href="#top" className="underline underline-offset-4 hover:text-primary">
        {locale === "fr" ? "Haut de page" : "Back to top"}
      </a>
    </div>
  </footer>
);

export default Footer;
