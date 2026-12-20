import * as simpleIcons from "simple-icons";

type SI = { path: string; title: string };

/** Monochrome technology logo (server component — no client bundle cost). */
export function TechLogo({ icon, name, size = 26 }: { icon?: string; name: string; size?: number }) {
  const data = icon ? ((simpleIcons as unknown as Record<string, SI | undefined>)[icon] ?? null) : null;
  if (!data)
    return (
      <span
        aria-hidden
        style={{ width: size, height: size }}
        className="grid place-items-center rounded-md border border-current text-[0.6rem] font-semibold"
      >
        {name.slice(0, 2)}
      </span>
    );
  return (
    <svg role="img" aria-label={name} viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d={data.path} />
    </svg>
  );
}
