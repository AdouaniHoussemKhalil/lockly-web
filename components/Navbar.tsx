"use client";

import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [lang, setLang] = useState<"FR" | "EN">("FR");

  return (
    <header className="w-full  bg-black">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        
        {/* Logo */}
        <div>
          <Image
            src="/logo.png"
            alt="Lockly Logo"
            width={150}
            height={40}
            className="rounded"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 text-white">
          {/* Theme Toggle */}
          <button
            onClick={() =>
              setTheme((prev) => (prev === "dark" ? "light" : "dark"))
            }
            className="rounded-md  px-3 py-1 text-sm hover:bg-zinc-800"
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </button>

          {/* Language Toggle */}
          <button
            onClick={() => setLang((prev) => (prev === "FR" ? "EN" : "FR"))}
            className="rounded-md  px-3 py-1 text-sm hover:bg-zinc-800"
          >
            🌐 {lang}
          </button>
        </div>
      </div>
    </header>
  );
}
