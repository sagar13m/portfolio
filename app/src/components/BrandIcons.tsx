import { siGithub } from "simple-icons";

const LINKEDIN_PATH =
  "M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.500 22h17a1.500 1.500 0 001.500-1.500v-17A1.500 1.500 0 0020.500 2zM8 19H5V8h3v11zM6.500 6.732A1.990 1.990 0 118.500 4.730a1.990 1.990 0 01-2 1.999zM20 19h-3v-5.434c0-1.303-.02-2.980-1.800-2.980-1.800 0-2.080 1.400-2.080 2.860V19h-3V8h2.900v1.560h.04c.4-.75 1.400-1.550 2.900-1.550 3.100 0 3.700 2.040 3.700 4.700V19z";

type Props = { className?: string };

export function GlyphIcon({ path, className = "size-5", color }: Props & { path: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={color ?? "currentColor"} aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={path} />
    </svg>
  );
}

export const GitHubIcon = (props: Props) => <GlyphIcon path={siGithub.path} {...props} />;
export const LinkedInIcon = (props: Props) => <GlyphIcon path={LINKEDIN_PATH} {...props} />;
