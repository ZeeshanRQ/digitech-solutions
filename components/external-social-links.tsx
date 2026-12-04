import { utilitySocialLinks } from "@/lib/social-links";
import { UtilitySocialIcon } from "@/components/top-utility-bar";

type ExternalSocialLinksProps = {
  className?: string;
  linkClassName?: string;
  iconClassName?: string;
};

/** Renders configured social profiles without duplicating the utility bar icons. */
export function ExternalSocialLinks({
  className,
  linkClassName,
  iconClassName = "h-4 w-4",
}: ExternalSocialLinksProps) {
  const links = utilitySocialLinks().filter((item) => item.id !== "whatsapp");
  if (links.length === 0) return null;

  return (
    <div className={className}>
      {links.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          className={linkClassName}
        >
          <UtilitySocialIcon id={item.id} className={iconClassName} />
        </a>
      ))}
    </div>
  );
}
