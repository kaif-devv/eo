import { FeaturedDishes } from '../components/sections/FeaturedDishes';
import { Gallery } from '../components/sections/Gallery';
import { Hero } from '../components/sections/Hero';
import { IngredientMarquee } from '../components/sections/IngredientMarquee';
import { MenuPreview } from '../components/sections/MenuPreview';
import { Philosophy } from '../components/sections/Philosophy';
import { ReservationCTA } from '../components/sections/ReservationCTA';
import { Reviews } from '../components/sections/Reviews';
import { Story } from '../components/sections/Story';
import { Visit } from '../components/sections/Visit';
import { VisualInterlude } from '../components/sections/VisualInterlude';

export function HomePage() {
  return (
    <>
      <Hero />
      <Philosophy />
      <FeaturedDishes />
      <MenuPreview />
      <VisualInterlude />
      <Story />
      <IngredientMarquee />
      <Gallery />
      <Reviews />
      <ReservationCTA />
      <Visit />
    </>
  );
}
