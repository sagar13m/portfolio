import { useEffect, useState } from "react";
import { profile } from "../data/content";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  // Starts at the build year, then corrects itself in the visitor's browser.
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-10 gap-y-4 px-5 py-8 sm:px-8">
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="text-base text-muted">{profile.title}</p>
        </div>
        <SocialLinks />
        <p className="text-base text-muted">© {year} {profile.name}</p>
      </div>
    </footer>
  );
}
