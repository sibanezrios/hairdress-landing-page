import SmoothScroll from '@/components/shared/SmoothScroll'
import HairdressNav from '@/components/hairdress/HairdressNav'
import HairdressHero from '@/components/hairdress/HairdressHero'
import HairdressReel from '@/components/hairdress/HairdressReel'
import HairdressServices from '@/components/hairdress/HairdressServices'
import HairdressBeforeAfter from '@/components/hairdress/HairdressBeforeAfter'
import HairdressGallery from '@/components/hairdress/HairdressGallery'
import HairdressTestimonials from '@/components/hairdress/HairdressTestimonials'
import HairdressBooking from '@/components/hairdress/HairdressBooking'
import HairdressFooter from '@/components/hairdress/HairdressFooter'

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
