import { Hero } from '../components/sections/Hero';
import { Expertise } from '../components/sections/Expertise';
import { CTA } from '../components/sections/CTA';

export function Home() {
  const sections = [
    <Hero key="hero" />,
    <Expertise key="expertise" />,
    <CTA key="cta" />,
  ];

  return (
    <>
      {sections}
    </>
  );
}

