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
        label="Building your digital future"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          titleBefore="Building Your"
          titleWords={[
            "Digital Future",
            "Digital Solutions",
            "Digital Presence",
            "Digital Reality"
          ]}
          description="We build digital solutions that create results. Your idea, our development, one digital result."
          tags={[
            "Web Development",
            "Creative Design",
            "Digital Solutions"
          ]}
          primaryButton={{
            text: "Contact Us",
            href: "#contact"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="About Us"
          title="Your idea becomes a high quality digital reality."
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Our Expertise"
          title="Digital Solutions for Growth"
          items={[
            {
              title: "Web Development",
              description: "High-performance, modern websites that scale.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-working-energy-innovations-his-laptop_23-2148820170.jpg",
              imageAlt: "Man working on energy innovations on his laptop",
              href: "#contact"
            },
            {
              title: "Creative Design",
              description: "Professional, eye-catching visual identity.",
              imageSrc: "https://img.b2bpic.net/free-photo/hand-touching-invisible-screen-pixel-dispersion-style_53876-126917.jpg",
              imageAlt: "Hand touching invisible screen in pixel dispersion style",
              href: "#contact"
            },
            {
              title: "Data Metrics",
              description: "Optimization and analytics for results.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-accounting-sales-statistics-computer-display_482257-122982.jpg",
              imageAlt: "Close up of accounting sales statistics on computer display",
              href: "#contact"
            },
            {
              title: "App Design",
              description: "Custom mobile-first digital solutions.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3EBJWFoPA05TMUAidNXUSxGGXPA/uploaded-1798202884751-mk66dto5.png",
              imageAlt: "App Design",
              href: "#contact"
            }
          ]}
          linkText="Get in touch"
        />
      </div>

      <div id="galaxy" data-webild-section="MetricsLiveReadout" data-webild-section-id="MetricsLiveReadout-1" data-section="galaxy">
        <MetricsLiveReadout
          title="Delivering Results"
          description="Evidence of our commitment to excellence."
          items={[
            {
              value: "50+",
              label: "Projects completed"
            },
            {
              value: "98%",
              label: "Client satisfaction"
            },
            {
              value: "24/7",
              label: "Support available"
            },
            {
              value: "100%",
              label: "Custom digital builds"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Client Stories"
          title="What They Say"
          items={[
            {
              quote: "OsloUtvikler built our modern website in record time. Our online conversions doubled within the first month of launching.",
              name: "Megan Morales",
              role: "CEO, GrowthCo",
              imageSrc: "https://img.b2bpic.net/free-photo/headportrait-happy-beautiful-mature-female-marketing-expert-with-stylish-short-haircut-having-rest-break-while-working-office_343059-3710.jpg",
              imageAlt: "Headportrait of happy beautiful mature female marketing expert with stylish short haircut having rest during break while working at office"
            },
            {
              quote: "Their custom design and high-performance development transformed our web presence. The team is incredibly professional and skilled.",
              name: "Liam Sullivan",
              role: "CTO, TechStream",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",
              imageAlt: "Close up portrait of young handsome successful man"
            },
            {
              quote: "Working with OsloUtvikler was effortless. They turned our rough concept into a sleek, fast, and beautiful digital platform.",
              name: "Rachel Hughes",
              role: "Founder, Innov8",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-sensual-blonde-business-woman-dressed-formal-suit-blue-shirt-isolated-dark-background_613910-6341.jpg",
              imageAlt: "Portrait of a sensual blonde business woman dressed in a formal suit and blue shirt. Isolated on a dark background."
            },
            {
              quote: "Exceptional craft and smooth modern design. OsloUtvikler delivered a top-tier site that truly stands out in Oslo.",
              name: "Connor Walsh",
              role: "Product Lead, BuildLab",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-man-checking-social-media-phone_23-2148422211.jpg",
              imageAlt: "Front view man checking social media on the phone"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Common Questions"
          items={[
            {
              title: "How do I get started?",
              description: "Contact us via the form or email to book a free consultation."
            },
            {
              title: "What is the typical project timeline?",
              description: "Timeline depends on complexity, usually 4-8 weeks."
            },
            {
              title: "Do you offer maintenance?",
              description: "Yes, we provide ongoing support and optimization."
            },
            {
              title: "What tech stack do you use?",
              description: "We build high-performance web solutions using modern frameworks tailored to your business goals."
            },
            {
              title: "How can I reach OsloUtvikler?",
              description: "You can email omer.bajrami11@icloud.com or call 405 53 725."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Let's build."
          namePlaceholder="Your name"
          emailPlaceholder="Your email"
          buttonText="Get in touch"
          successText="Thanks! We will reply to your message shortly."
          errorText="Please enter a valid email address."
          sendingText="Sending..."
          sendErrorText="Error sending. Please try again."
        />
      </div>
    </>
  );
}
