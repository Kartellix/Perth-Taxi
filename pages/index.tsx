import Head from 'next/head';
import Layout from '../components/Layout';
import HeroSlideshow from '../components/HeroSlideshow';

export default function Home() {
  return (
    <Layout>
      <Head>
        <title>Perth Maxi Taxi | Wheelchair & Maxi Taxi Services in Perth</title>
        <meta name="description" content="Safe and reliable wheelchair-accessible taxis, 10-seater maxi taxis, airport transfers and group transport across Perth. Available 24/7." />
      </Head>
      <main className="bg-light-grey">
        {/* HERO SECTION */}
        <section className="w-full pt-8 pb-12 px-4 md:pt-16 md:pb-16 bg-light-grey flex flex-col md:flex-row items-center justify-between gap-10 max-w-7xl mx-auto">
          <div className="w-full md:w-1/2 flex flex-col items-start justify-center">
            <h1 className="font-heading font-bold text-black text-4xl sm:text-5xl md:text-6xl leading-tight mb-4">PERTH MAXI TAXI</h1>
            <h2 className="font-heading font-semibold text-2xl md:text-3xl text-dark-grey mb-2">Your Ride, Your Comfort, Our Priority</h2>
            <div className="text-lg text-dark-grey mb-2">Perth’s Most Reliable Wheelchair & Maxi Taxi Service</div>
            <div className="flex gap-3 flex-wrap mb-6">
              <span className="inline-flex items-center bg-primary text-black font-semibold px-4 py-2 rounded-btn text-sm shadow-soft">Wheelchair Accessible</span>
              <span className="inline-flex items-center bg-primary text-black font-semibold px-4 py-2 rounded-btn text-sm shadow-soft">Trained Drivers</span>
              <span className="inline-flex items-center bg-primary text-black font-semibold px-4 py-2 rounded-btn text-sm shadow-soft">24/7 Service</span>
              <span className="inline-flex items-center bg-primary text-black font-semibold px-4 py-2 rounded-btn text-sm shadow-soft">Airport & Group Travel</span>
            </div>
            <div className="flex flex-wrap gap-4 mb-2">
              <a href="/book" className="bg-primary text-black px-6 py-3 rounded-btn font-semibold shadow-soft hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary transition">Book Now</a>
              <a href="tel:+61XXXXXXXXX" className="bg-white border-2 border-primary text-black px-6 py-3 rounded-btn font-semibold shadow-soft hover:bg-primary/20 focus:outline-none focus:ring-2 focus:ring-primary transition">Call Us</a>
              <a href="https://wa.me/61XXXXXXXXX" target="_blank" rel="noopener" className="bg-whatsapp text-white px-6 py-3 rounded-btn font-semibold shadow-soft hover:bg-whatsapp/80 focus:outline-none focus:ring-2 focus:ring-whatsapp transition">WhatsApp Us</a>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex justify-end items-center min-h-[220px] md:min-h-[400px] lg:min-h-[480px]">
            <div className="w-full aspect-[16/9] flex items-center">
              <HeroSlideshow />
            </div>
          </div>
        </section>

        {/* ABOUT US SHORT */}
        <section className="max-w-4xl mx-auto px-4 py-10 md:py-14 text-center">
          <h3 className="font-heading font-semibold text-2xl md:text-3xl text-black mb-4">About Us</h3>
          <p className="text-lg md:text-xl text-dark-grey">Perth Maxi Taxi provides safe, caring and reliable wheelchair-accessible and maxi taxi services across Perth. We make travel easy and comfortable for wheelchair users, families, groups and everyday riders.</p>
        </section>

        {/* WHY CHOOSE US */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-14">
          <h3 className="font-heading font-semibold text-2xl md:text-3xl text-black text-center mb-8">Why Choose Us</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col items-center text-center">
              <span className="mb-3"><svg width="40" height="40" fill="none"><circle cx="20" cy="20" r="20" fill="#FECF32"/><path d="M13 27v-7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v7" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M20 17v-2a3 3 0 1 0-6 0v2" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
              <div className="font-heading font-semibold text-lg mb-2">Wheelchair-friendly vehicles</div>
              <div className="text-dark-grey text-base">All taxis are fully accessible and equipped for wheelchair users.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col items-center text-center">
              <span className="mb-3"><svg width="40" height="40" fill="none"><circle cx="20" cy="20" r="20" fill="#FECF32"/><path d="M20 27c-4 0-7-3-7-7s3-7 7-7 7 3 7 7-3 7-7 7Z" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M20 17v3l2 2" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
              <div className="font-heading font-semibold text-lg mb-2">Caring & trained drivers</div>
              <div className="text-dark-grey text-base">Professional, friendly, and experienced drivers for every journey.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col items-center text-center">
              <span className="mb-3"><svg width="40" height="40" fill="none"><circle cx="20" cy="20" r="20" fill="#FECF32"/><path d="M20 13v7l5 3" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
              <div className="font-heading font-semibold text-lg mb-2">24/7 Perth-wide service</div>
              <div className="text-dark-grey text-base">Always available — day or night, anywhere in Perth.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col items-center text-center">
              <span className="mb-3"><svg width="40" height="40" fill="none"><circle cx="20" cy="20" r="20" fill="#FECF32"/><rect x="13" y="17" width="14" height="8" rx="3" stroke="#1A1A1A" strokeWidth="2"/><path d="M16 17v-2a4 4 0 0 1 8 0v2" stroke="#1A1A1A" strokeWidth="2"/></svg></span>
              <div className="font-heading font-semibold text-lg mb-2">Spacious 10-seater maxi taxis</div>
              <div className="text-dark-grey text-base">Roomy vehicles for families, groups, and special events.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col items-center text-center">
              <span className="mb-3"><svg width="40" height="40" fill="none"><circle cx="20" cy="20" r="20" fill="#FECF32"/><path d="M12 20h16M20 12v16" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round"/></svg></span>
              <div className="font-heading font-semibold text-lg mb-2">On-time pickups</div>
              <div className="text-dark-grey text-base">Punctual service so you’re never left waiting.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col items-center text-center">
              <span className="mb-3"><svg width="40" height="40" fill="none"><circle cx="20" cy="20" r="20" fill="#FECF32"/><rect x="14" y="16" width="12" height="8" rx="4" stroke="#1A1A1A" strokeWidth="2"/><path d="M18 20v-2a2 2 0 1 1 4 0v2" stroke="#1A1A1A" strokeWidth="2"/></svg></span>
              <div className="font-heading font-semibold text-lg mb-2">Clean, safe & comfortable rides</div>
              <div className="text-dark-grey text-base">Vehicles are regularly cleaned and safety checked.</div>
            </div>
          </div>
        </section>

        {/* OUR SERVICES PREVIEW */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-14">
          <h3 className="font-heading font-semibold text-2xl md:text-3xl text-black text-center mb-8">Our Services</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col gap-2">
              <div className="font-heading font-semibold text-lg mb-1 text-black">Wheelchair Accessible Taxis</div>
              <div className="text-dark-grey text-base">Fully equipped vehicles for wheelchair users — safe, easy, and dignified travel.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col gap-2">
              <div className="font-heading font-semibold text-lg mb-1 text-black">MaxiCare Group Taxis (10-seater)</div>
              <div className="text-dark-grey text-base">Spacious maxi taxis for families, groups, and outings.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col gap-2">
              <div className="font-heading font-semibold text-lg mb-1 text-black">Airport Transfers</div>
              <div className="text-dark-grey text-base">Reliable pickups and drop-offs to all Perth airports, any time of day.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col gap-2">
              <div className="font-heading font-semibold text-lg mb-1 text-black">Daily Local Rides</div>
              <div className="text-dark-grey text-base">Convenient daily travel for appointments, shopping, or visiting friends.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col gap-2">
              <div className="font-heading font-semibold text-lg mb-1 text-black">Event Transport</div>
              <div className="text-dark-grey text-base">Group transport for events, functions, and celebrations.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col gap-2">
              <div className="font-heading font-semibold text-lg mb-1 text-black">Medical & Hospital Appointments</div>
              <div className="text-dark-grey text-base">Safe, caring transport for medical visits and hospital appointments.</div>
            </div>
          </div>
          <div className="flex justify-center">
            <a href="/our-services" className="bg-primary text-black px-6 py-3 rounded-btn font-semibold shadow-soft hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary transition">View All Services</a>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="max-w-4xl mx-auto px-4 py-10 md:py-14 text-center">
          <h3 className="font-heading font-semibold text-2xl md:text-3xl text-black mb-6">Ready to Book Your Ride?</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/book" className="bg-primary text-black px-6 py-3 rounded-btn font-semibold shadow-soft hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary transition">Book Online</a>
            <a href="tel:+61XXXXXXXXX" className="bg-white border-2 border-primary text-black px-6 py-3 rounded-btn font-semibold shadow-soft hover:bg-primary/20 focus:outline-none focus:ring-2 focus:ring-primary transition">Call Us</a>
            <a href="https://wa.me/61XXXXXXXXX" target="_blank" rel="noopener" className="bg-whatsapp text-white px-6 py-3 rounded-btn font-semibold shadow-soft hover:bg-whatsapp/80 focus:outline-none focus:ring-2 focus:ring-whatsapp transition">WhatsApp Us</a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
