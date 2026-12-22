import { profile } from "../data/content";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

const links = [
  { label: "GitHub", href: profile.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
];

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-x-6">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-muted transition-colors hover:text-text"
          >
            <Icon />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
