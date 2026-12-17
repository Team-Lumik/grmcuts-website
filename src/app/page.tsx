import { Hero } from "@/components/sections/Hero";
import { pageMetadata, BusinessGraph } from '@/lib/discovery'

import { Gallery } from "@/components/sections/Gallery";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { Location } from "@/components/sections/Location";

export const metadata = pageMetadata('', 'GRMCUTS', 'Book your next haircut with GrmCutz. Expert fades, tapers, and grooming inside JazCutz, Manassas. Sharp cuts, chill atmosphere.')

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-grow">
        <BusinessGraph />
        <Hero />
        <Testimonials />
        <Gallery />
        <Services />
        <BookingCTA />
        <Location />
      </div>
    </div>
  );
}
