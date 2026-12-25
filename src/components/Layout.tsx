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
              name: "Home",
              href: "#home"
            },
            {
              name: "About",
              href: "#stars"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Get in Touch",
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
          note="We build digital solutions that create real results. High-performance websites, modern creative design, and tailored solutions for your business."
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "About Us",
                  href: "#stars"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Results",
                  href: "#galaxy"
                }
              ]
            },
            {
              title: "Explore",
              links: [
                {
                  text: "Testimonials",
                  href: "#testimonial"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Contact Us",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Connect",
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
                  text: "Email Us",
                  href: "mailto:omer.bajrami11@icloud.com"
                }
              ]
            }
          ]}
          copyright="© 2026 OsloUtvikler. All rights reserved."
        />
      </footer>
    </div>
  );
}
