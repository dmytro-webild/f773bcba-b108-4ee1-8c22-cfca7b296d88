import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import PricingTierCards from "@/components/sections/pricing/PricingTierCards";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="logistics"
      />

      <LoaderNotchSplit
        brand="Ingco"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Ingco Industrial Power"
          title="Unleash Industrial Power"
          description="The new Ingco 3D-engineered drill machine combines high-torque performance with an ergonomic, durable design for the toughest construction jobs."
          primaryButton={{
            text: "Explore Features",
            href: "#platform"
          }}
          secondaryButton={{
            text: "Contact Sales",
            href: "#contact"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Key Highlights"
          title="Engineered for Excellence"
          description="Experience professional-grade performance and reliability in every drill operation."
          items={[
            {
              label: "High Torque",
              title: "High-Torque Motor",
              description: "Powerful performance for drilling through heavy-duty industrial materials with ease.",
              imageSrc: "https://img.b2bpic.net/free-photo/process-creating-metal-fence-with-special-tools_7502-9144.jpg",
              imageAlt: "Process creating metal and fence with special tools",
              cta: {
                text: "Learn more",
                href: "#pricing"
              }
            },
            {
              label: "Durability",
              title: "Durable Build",
              description: "Built to last with impact-resistant materials and robust internal components.",
              imageSrc: "https://img.b2bpic.net/free-photo/carpenter-works-with-tree_1157-18923.jpg",
              imageAlt: "The carpenter works with a tree",
              cta: {
                text: "Learn more",
                href: "#pricing"
              }
            },
            {
              label: "Ergonomics",
              title: "Ergonomic Grip",
              description: "Designed for maximum control and comfort during long construction hours.",
              imageSrc: "https://img.b2bpic.net/free-photo/boy-child-holding-hand-tools-electric-screwdriver_1150-12591.jpg",
              imageAlt: "Boy child holding hand tools electric screwdriver.",
              cta: {
                text: "Learn more",
                href: "#pricing"
              }
            },
            {
              label: "Precision",
              title: "Exact Precision",
              description: "Delivers exact depth control and smooth torque output for engineering projects.",
              imageSrc: "https://img.b2bpic.net/free-photo/carpenter-process-making-wooden-table_181624-47163.jpg",
              imageAlt: "Carpenter in the process of making a wooden table",
              cta: {
                text: "Learn more",
                href: "#pricing"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTierCards" data-webild-section-id="PricingTierCards-1" data-section="pricing" data-gallery>
        <PricingTierCards
          title="Precision in Every Detail"
          items={[
            {
              label: "Core Motor",
              title: "High Efficiency Motor",
              description: "Engineered with 600W sustained output and variable speed trigger control for professional performance.",
              features: [
                "600W sustained power output",
                "Variable speed precision trigger",
                "Integrated thermal cooling system"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/woman-with-electric-drill-yellow-background_1303-27251.jpg",
              imageAlt: "Woman with electric drill on yellow background",
              cta: {
                text: "Inquire Now",
                href: "#contact"
              }
            },
            {
              label: "Chassis Tech",
              title: "Impact Resistant Body",
              description: "Features hardened shell construction and universal chuck mechanism built for rugged construction environments.",
              features: [
                "Hardened protective shell casing",
                "Universal keyless chuck mechanism",
                "Ergonomic shock absorbing handle"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/young-man-overalls-protective-helmet-hard-hat-hold-electric-drill_169016-18197.jpg",
              imageAlt: "A young man in overalls protective helmet hard hat hold electric drill",
              cta: {
                text: "Inquire Now",
                href: "#contact"
              }
            },
            {
              label: "Power Cell",
              title: "Fast Charge Battery",
              description: "Provides extended runtime cycles with integrated thermal management to keep job sites operating efficiently.",
              features: [
                "Extended runtime lithium cycle",
                "Rapid fast charge energy module",
                "Compact lightweight slim factor"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/repairing-tools_1417-1803.jpg",
              imageAlt: "rotary tool accessories on wood",
              cta: {
                text: "Inquire Now",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Client Feedback"
          quote="The Ingco drill changed how I work. Power and reliability."
          name="Jacob Webb"
          role="Contractor"
          company="Apex Contracting"
          avatarSrc="https://img.b2bpic.net/free-photo/smiling-woman-black-blazer-portrait_23-2152009548.jpg"
        />
      </div>

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="Our Impact"
          title="Performance at Scale"
          description="Numbers that define our industrial success."
          items={[
            {
              value: 50,
              suffix: "k+",
              label: "Units Sold"
            },
            {
              value: 99.9,
              suffix: "%",
              label: "Customer Satisfaction"
            },
            {
              value: 15,
              suffix: "+",
              label: "Global Patents"
            },
            {
              value: 100,
              suffix: "%",
              label: "Industrial Precision"
            }
          ]}
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Support"
          title="Frequently Asked Questions"
          description="Get quick answers to common questions about our products."
          contactLabel="Need more help?"
          contactTitle="Contact our technical support team today."
          contactButton={{
            text: "Contact us",
            href: "#contact"
          }}
          items={[
            {
              title: "What is the warranty period?",
              description: "All Ingco power tools come with a 2-year manufacturer warranty."
            },
            {
              title: "How do I replace drill bits?",
              description: "The universal chuck allows for tool-free, quick bit changes."
            },
            {
              title: "Is the drill waterproof?",
              description: "The device is resistant to dust and light moisture but should be kept away from heavy water."
            },
            {
              title: "How often should I service the motor?",
              description: "Regular maintenance every 6 months is recommended for heavy-duty industrial use."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Get in touch"
          title="Equip Your Job Site with Ingco"
          description="Ready to equip your job site? Contact our sales team today."
          itemsTitle="What happens next"
          items={[
            "We review your site tool requirements",
            "A technical specialist provides a custom proposal",
            "Your order ships directly from warehouse"
          ]}
          note="Direct factory warranty included"
          topics={[
            "Bulk drill orders",
            "Dealer inquiries",
            "Technical specs",
            "Warranty support"
          ]}
          submitText="Request Quote"
          labels={{
            name: "Full name",
            role: "Job position",
            phone: "Phone number",
            email: "Work email",
            company: "Company name",
            topic: "Inquiry type"
          }}
          placeholders={{
            name: "Alex Morgan",
            role: "Site Supervisor",
            phone: "+00 000 000 000",
            email: "alex@construction.com",
            company: "Apex Builders",
            topic: "Select an inquiry type"
          }}
          successText="Thank you. Our sales team will get back to you shortly."
          sendingText="Sending request..."
          errorText="Submission failed. Please try again."
        />
      </div>
    </>
  );
}
