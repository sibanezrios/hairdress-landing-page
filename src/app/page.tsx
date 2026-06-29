import SmoothScroll from '@/components/shared/SmoothScroll'
import HairdressNav from '@/components/barber/HairdressNav'
import HairdressHero from '@/components/barber/HairdressHero'
import HairdressReel from '@/components/barber/HairdressReel'
import HairdressServices from '@/components/barber/HairdressServices'
import HairdressBeforeAfter from '@/components/barber/HairdressBeforeAfter'
import HairdressGallery from '@/components/barber/HairdressGallery'
import HairdressTestimonials from '@/components/barber/HairdressTestimonials'
import HairdressBooking from '@/components/barber/HairdressBooking'
import HairdressFooter from '@/components/barber/HairdressFooter'

export default function SiadStudiosPage() {
  return (
    <>
      <HairdressNav />
      <SmoothScroll>
        <main style={{ background: '#FAFAF8' }} className="overflow-hidden">
          <HairdressHero />
          <HairdressReel />
          <HairdressServices />
          <HairdressBeforeAfter />
          <HairdressGallery />
          <HairdressTestimonials />
          <HairdressBooking />
          <HairdressFooter />
        </main>
      </SmoothScroll>
    </>
  )
}
