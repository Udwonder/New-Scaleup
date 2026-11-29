import { Hero } from '../components/Hero';
import { MissionVision } from '../components/MissionVision';
import { Impact } from '../components/Impact';
import { SDG } from '../components/SDG';
import { Testimonials } from '../components/Testimonials';

export function Home() {
  return (
    <>
      <Hero />
      <MissionVision />
      <Impact />
      <SDG />
      <Testimonials />
    </>
  );
}
