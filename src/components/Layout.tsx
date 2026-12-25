import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="OsloUtvikler"
          navItems={[
            {
              name: "Hjem",
              href: "#home"
            },
            {
              name: "Om oss",
              href: "#stars"
            },
            {
              name: "Tjenester",
              href: "#services"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Ta kontakt",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="OsloUtvikler"
          note="Vi bygger digitale løsninger som skaper ekte resultater. Ytelsessterke nettsider, moderne design og skreddersydde løsninger for din bedrift."
          columns={[
            {
              title: "Navigasjon",
              links: [
                {
                  text: "Hjem",
                  href: "#home"
                },
                {
                  text: "Om oss",
                  href: "#stars"
                },
                {
                  text: "Tjenester",
                  href: "#services"
                },
                {
                  text: "Resultater",
                  href: "#galaxy"
                }
              ]
            },
            {
              title: "Utforsk",
              links: [
                {
                  text: "Omtaler",
                  href: "#testimonial"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Kontakt oss",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Kontakt",
              links: [
                {
                  text: "Instagram",
                  href: "https://instagram.com/lagernettsider.oslo"
                },
                {
                  text: "405 53 725",
                  href: "tel:40553725"
                },
                {
                  text: "Send e-post",
                  href: "mailto:omer.bajrami11@icloud.com"
                }
              ]
            }
          ]}
          copyright="© 2026 OsloUtvikler. Alle rettigheter reservert."
        />
      </footer>
    </div>
  );
}
