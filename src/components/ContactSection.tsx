import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { ContactForm } from "./ContactForm";
import { ArrowUpRight } from "./ui/icons";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow text-blue">Get in touch</span>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
                What would you automate?
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-ink-2">
                Every business has workflows that take more time than they should. Tell us what&rsquo;s slowing 
                you down, and we&rsquo;ll explore what an AI agent could handle.
              </p>
            </Reveal>
            {/* <Reveal delay={0.16}>
              <div className="mt-8">
                <Button href="#contact-form" variant="primary">
                  Let&rsquo;s explore it
                </Button>
              </div>
            </Reveal> */}

            <Reveal delay={0.18}>
              <div className="mt-10 border-t border-line pt-8">
                <p className="eyebrow text-ink-4">Or, email directly</p>
                <a
                  href="mailto:jesh.negi@gmail.com"
                  className="group mt-3 inline-flex items-center gap-2 font-display text-2xl font-semibold text-ink transition-colors duration-200 hover:text-blue"
                >
                  contact@negiflow.com
                  <ArrowUpRight className="size-4 text-ink-3 transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1} y={16}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
