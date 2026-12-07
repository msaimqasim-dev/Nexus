import { contact } from "@/content/contact";

export function SocialLinks({ className }: { className?: string }) {
  return (
    <span className={className}>
      {contact.social.map(({ href, label }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Nexus on ${label}`}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            {label === "Facebook" ? (
              <path fill="currentColor" d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8h1.9V2.4c-.4-.1-1.5-.2-2.8-.2-2.7 0-4.5 1.6-4.5 4.6v2.7H7.5V13h2.9v9z" />
            ) : (
              <g fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.6" r=".8" fill="currentColor" stroke="none" />
              </g>
            )}
          </svg>
        </a>
      ))}
    </span>
  );
}
