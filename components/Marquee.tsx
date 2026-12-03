import React from "react";

const words = ["Analyse fonctionnelle", "UML", "Java", "Spring Boot", "React", "TypeScript", "MySQL", "API REST", "JWT", "Git"];

const Marquee = () => (
  <div className="overflow-hidden py-10" aria-hidden="true">
    <div className="-rotate-2 scale-105 bg-primary py-4 text-zinc-950">
      <div className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex">
            {words.map((word) => (
              <li key={word} className="flex items-center whitespace-nowrap text-2xl md:text-3xl font-black uppercase tracking-tight">
                <span className="px-6">{word}</span>/
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  </div>
);

export default Marquee;
