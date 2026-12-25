import HeroDrift from "@/components/sections/hero/HeroDrift";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import MetricsLiveReadout from "@/components/sections/metrics/MetricsLiveReadout";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import StrandField from "@/components/kit/StrandField";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <StrandField />

      <LoaderParticleCount
        brand="OsloUtvikler"
        label="Bygger din digitale fremtid"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          titleBefore="Bygger din"
          titleWords={[
            "Digitale fremtid",
            "Digitale løsninger",
            "Digitale tilstedeværelse",
            "Digitale virkelighet"
          ]}
          description="Vi bygger digitale løsninger som skaper resultater. Din idé, vår utvikling, ett digitalt resultat."
          tags={[
            "Webutvikling",
            "Kreativt design",
            "Digitale løsninger"
          ]}
          primaryButton={{
            text: "Kontakt oss",
            href: "#contact"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="Om oss"
          title="Din idé blir til en digital virkelighet av høy kvalitet."
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Vår ekspertise"
          title="Digitale løsninger for vekst"
          items={[
            {
              title: "Nettsideutvikling",
              description: "Raske, moderne og skalerbare nettsider.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-working-energy-innovations-his-laptop_23-2148820170.jpg",
              imageAlt: "Mann som jobber på en bærbar datamaskin med moderne teknologi",
              href: "#contact"
            },
            {
              title: "Kreativt design",
              description: "Profesjonell og iøynefallende visuell identitet.",
              imageSrc: "https://img.b2bpic.net/free-photo/hand-touching-invisible-screen-pixel-dispersion-style_53876-126917.jpg",
              imageAlt: "Hånd som berører en digital skjerm",
              href: "#contact"
            },
            {
              title: "Data og analyse",
              description: "Optimalisering og analyse for målbare resultater.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-accounting-sales-statistics-computer-display_482257-122982.jpg",
              imageAlt: "Salgsstatistikk og dataanalyse på skjerm",
              href: "#contact"
            },
            {
              title: "App-design",
              description: "Skreddersydde, mobilfokuserte digitale løsninger.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3EBJWFoPA05TMUAidNXUSxGGXPA/uploaded-1798202884751-mk66dto5.png",
              imageAlt: "App-design og mobilgrensesnitt",
              href: "#contact"
            }
          ]}
          linkText="Ta kontakt"
        />
      </div>

      <div id="galaxy" data-webild-section="MetricsLiveReadout" data-webild-section-id="MetricsLiveReadout-1" data-section="galaxy">
        <MetricsLiveReadout
          title="Vi leverer resultater"
          description="Dokumentert kvalitet og presisjon i alt vi gjør."
          items={[
            {
              value: "50+",
              label: "Fullførte prosjekter"
            },
            {
              value: "98%",
              label: "Kundetilfredshet"
            },
            {
              value: "24/7",
              label: "Støtte tilgjengelig"
            },
            {
              value: "100%",
              label: "Skreddersydde løsninger"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Kundeopplevelser"
          title="Hva kundene våre sier"
          items={[
            {
              quote: "OsloUtvikler bygde vår moderne nettside på rekordtid. Våre konverteringer på nett ble doblet i løpet av den første måneden.",
              name: "Megan Morales",
              role: "Daglig leder, GrowthCo",
              imageSrc: "https://img.b2bpic.net/free-photo/headportrait-happy-beautiful-mature-female-marketing-expert-with-stylish-short-haircut-having-rest-break-while-working-office_343059-3710.jpg",
              imageAlt: "Portrett av Megan Morales"
            },
            {
              quote: "Deres skreddersydde design og utvikling forvandlet vår digitale tilstedeværelse. Teamet er utrolig profesjonelt og dyktig.",
              name: "Liam Sullivan",
              role: "Teknisk direktør, TechStream",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",
              imageAlt: "Portrett av Liam Sullivan"
            },
            {
              quote: "Det var sømløst å jobbe med OsloUtvikler. De forvandlet vårt enkle konsept til en rask, elegant og flott digital plattform.",
              name: "Rachel Hughes",
              role: "Grunnlegger, Innov8",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-sensual-blonde-business-woman-dressed-formal-suit-blue-shirt-isolated-dark-background_613910-6341.jpg",
              imageAlt: "Portrett av Rachel Hughes"
            },
            {
              quote: "Fremragende håndverk og moderne design. OsloUtvikler leverte en toppside som virkelig skiller seg ut i Oslo.",
              name: "Connor Walsh",
              role: "Produktleder, BuildLab",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-man-checking-social-media-phone_23-2148422211.jpg",
              imageAlt: "Portrett av Connor Walsh"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Ofte stilte spørsmål"
          items={[
            {
              title: "Hvordan kommer jeg i gang?",
              description: "Kontakt oss via skjemaet eller e-post for å avtale en uforpliktende samtale."
            },
            {
              title: "Hvor lang tid tar et typisk prosjekt?",
              description: "Tidslinjen avhenger av omfang og kompleksitet, men tar vanligvis 4 til 8 uker."
            },
            {
              title: "Tilbyr dere vedlikehold og oppfølging?",
              description: "Ja, vi tilbyr kontinuerlig støtte, oppdateringer og optimalisering."
            },
            {
              title: "Hvilke teknologier bruker dere?",
              description: "Vi bygger lynraske nettsider og løsninger ved hjelp av moderne rammeverk tilpasset dine forretningsmål."
            },
            {
              title: "Hvordan kan jeg kontakte OsloUtvikler?",
              description: "Du kan sende e-post til omer.bajrami11@icloud.com eller ringe 405 53 725."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="La oss bygge noe sammen."
          namePlaceholder="Ditt navn"
          emailPlaceholder="Din e-post"
          buttonText="Send melding"
          successText="Takk! Vi svarer deg så snart som mulig."
          errorText="Vennligst oppgi en gyldig e-postadresse."
          sendingText="Sender..."
          sendErrorText="Feil ved sending. Vennligst prøv igjen."
        />
      </div>
    </>
  );
}
