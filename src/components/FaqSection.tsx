import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { ChevronDown } from "./ui/icons";
import { FAQS } from "@/lib/faq";
import { CONTACT_EMAIL } from "@/lib/site";

export function FaqSection({
  items = FAQS,
  title = "Common questions.",
}: {
  /** Pass the same array to the page's FAQPage structured data. */
  items?: { q: string; a: string }[];
  title?: string;
} = {}) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 border-t border-line py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeading
            id="faq-title"
            eyebrow="FAQ"
            title={title}
            intro={
              <p className="text-base">
                Something else on your mind? Email{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-action-ink underline decoration-action/30 underline-offset-4 hover:decoration-action"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            }
          />
        </div>

        <Reveal delay={0.1} className="lg:col-span-8">
          <div className="divide-y divide-line border-y border-line">
            {items.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-left text-base font-semibold text-ink transition-colors hover:text-action-ink sm:text-lg">
                  {item.q}
                  <ChevronDown
                    aria-hidden="true"
                    className="size-5 shrink-0 text-ink-3 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="-mt-1 max-w-2xl pb-6 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
