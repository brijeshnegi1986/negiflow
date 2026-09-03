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
                Tell us where your team spends too much time. We&rsquo;ll help
                you explore what AI could take off your plate.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
                <Button href="#contact-form" variant="primary">
                  Let&rsquo;s talk
                </Button>
                <Button href="https://app.negiflow.com/get-started" variant="secondary" target="_blank">
                  Get started
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 border-t border-line pt-8">
                <p className="eyebrow text-ink-3">Or, email directly</p>
                <a
                  href="mailto:hello@negiflow.com"
                  className="group mt-3 inline-flex items-center gap-2 font-display text-2xl font-semibold text-ink transition-colors duration-200 hover:text-blue"
                >
                  hello@negiflow.com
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
