import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { TopUtilityBar } from "./top-utility-bar";
import { WhatsAppFloat } from "./whatsapp-float";

type SiteShellProps = {
  children: React.ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <>
      <TopUtilityBar />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}