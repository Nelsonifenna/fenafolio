import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { FocusAreas } from "@/components/home/focus-areas";
import { SelectedWriting } from "@/components/home/selected-writing";
import { AboutPreview } from "@/components/home/about-preview";
import { ContactCta } from "@/components/home/contact-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <FocusAreas />
      <SelectedWriting />
      <AboutPreview />
      <ContactCta />
    </>
  );
}
