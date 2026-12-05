"use client";

import React, { useEffect, useState } from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig, motion, useScroll } from "motion/react";
import Navbar from "../../components/Navbar";
import HeroSection from "../../components/HeroSection";
import Marquee from "../../components/Marquee";
import AnalysisFile from "../../components/AnalysisFile";
import TfeStory from "../../components/TfeStory";
import AegcShowcase from "../../components/AegcShowcase";
import OtherProjects from "../../components/OtherProjects";
import { ExperienceSection, SkillsSection, EducationSection } from "../../components/BackgroundSections";
import ContactSection from "../../components/ContactSection";
import Footer from "../../components/Footer";
import { pageTitle, Locale } from "../../components/content";

export default function Home() {
  const [locale, setLocale] = useState<Locale>("fr");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (localStorage.getItem("locale") === "en") setLocale("en");
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = pageTitle[locale];
  }, [locale]);

  const changeLanguage = (next: Locale) => {
    localStorage.setItem("locale", next);
    setLocale(next);
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen">
        <motion.div className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-primary" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
        <Navbar locale={locale} changeLanguage={changeLanguage} />
        <main className="overflow-x-clip">
          <HeroSection locale={locale} />
          <Marquee />
          <TfeStory locale={locale} />
          <AnalysisFile locale={locale} />
          <AegcShowcase locale={locale} />
          <OtherProjects locale={locale} />
          <ExperienceSection locale={locale} />
          <SkillsSection locale={locale} />
          <EducationSection locale={locale} />
          <ContactSection locale={locale} />
        </main>
        <Footer locale={locale} />
      </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
