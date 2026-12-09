import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { ContactIntro } from "@/features/contact/components/ContactIntro";
import { ContactTerminal } from "@/features/contact/components/ContactTerminal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch for professional opportunities, software development and collaboration.",

  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <Container className="flex flex-1 flex-col justify-center gap-10 py-section-mobile md:gap-12 md:py-section-tablet lg:py-section-desktop">
      <ContactIntro />
      <ContactTerminal />
    </Container>
  );
}
