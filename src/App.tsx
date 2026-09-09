import { About } from '@/components/About'
import { Contact } from '@/components/Contact'
import { Discover } from '@/components/Discover'
import { FacebookCTA } from '@/components/FacebookCTA'
import { Footer } from '@/components/Footer'
import { Gallery } from '@/components/Gallery'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Location } from '@/components/Location'
import { ReservationCTA } from '@/components/ReservationCTA'
import { Rooms } from '@/components/Rooms'
import { Services } from '@/components/Services'
import { WhatsAppFloat } from '@/components/WhatsAppFloat'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Services />
        <Discover />
        <Gallery />
        <ReservationCTA />
        <Location />
        <FacebookCTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}

export default App