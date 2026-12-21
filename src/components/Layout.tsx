import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="deep" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Ingco"
          navItems={[
            {
              name: "Features",
              href: "#platform"
            },
            {
              name: "Specifications",
              href: "#pricing"
            },
            {
              name: "Performance",
              href: "#work"
            },
            {
              name: "FAQ",
              href: "#faq-lime-accordion-1"
            }
          ]}
          primaryButton={{
            text: "Contact Sales",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View Specs",
            href: "#pricing"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="deep" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Ingco"
          note="Industrial precision power tools engineered for high-performance construction and heavy-duty reliability."
          columns={[
            {
              title: "Products",
              links: [
                {
                  text: "Hammer Drills",
                  href: "#pricing"
                },
                {
                  text: "Impact Drivers",
                  href: "#pricing"
                },
                {
                  text: "Precision Bits",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "Engineering Excellence",
                  href: "#platform"
                },
                {
                  text: "Performance Metrics",
                  href: "#work"
                },
                {
                  text: "Contact Support",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "YouTube",
              href: "#"
            }
          ]}
          copyright="© 2026 Ingco Tools. All rights reserved."
          legal="Privacy Policy, Terms of Service"
        />
      </footer>
    </div>
  );
}
