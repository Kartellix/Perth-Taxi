import Head from 'next/head';
import Layout from '../components/Layout';

export default function WhyChooseUs() {
  return (
    <Layout>
      <Head>
        <title>Why Choose Perth Maxi Taxi</title>
        <meta name="description" content="Accessible, caring and reliable wheelchair and maxi taxi services across Perth. Specialising in wheelchair transport and 10-seater group taxis." />
      </Head>
      <main className="bg-light-grey">
        {/* ABOUT US SECTION */}
        <section className="max-w-4xl mx-auto px-4 py-10 md:py-14 text-center">
          <h1 className="font-heading font-bold text-3xl md:text-5xl text-black mb-4">Why Choose Perth Maxi Taxi</h1>
          <p className="text-lg md:text-xl text-dark-grey mb-8">Perth Maxi Taxi provides accessible, caring and reliable taxi services across Perth. We specialise in wheelchair transport and spacious 10-seater maxi taxis for families, groups and airport travel.</p>
        </section>
        {/* WHY CHOOSE US CARDS */}
        <section className="max-w-7xl mx-auto px-4 pb-10 md:pb-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col items-center text-center">
              <span className="mb-3"><svg width="40" height="40" fill="none"><circle cx="20" cy="20" r="20" fill="#FECF32"/><path d="M13 27v-7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v7" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M20 17v-2a3 3 0 1 0-6 0v2" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
              <div className="font-heading font-semibold text-lg mb-2">Wheelchair-Friendly Vehicles</div>
              <div className="text-dark-grey text-base">All taxis are fully accessible and equipped for wheelchair users.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col items-center text-center">
              <span className="mb-3"><svg width="40" height="40" fill="none"><circle cx="20" cy="20" r="20" fill="#FECF32"/><path d="M20 27c-4 0-7-3-7-7s3-7 7-7 7 3 7 7-3 7-7 7Z" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M20 17v3l2 2" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
              <div className="font-heading font-semibold text-lg mb-2">Caring Drivers</div>
              <div className="text-dark-grey text-base">Professional, friendly, and experienced drivers for every journey.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col items-center text-center">
              <span className="mb-3"><svg width="40" height="40" fill="none"><circle cx="20" cy="20" r="20" fill="#FECF32"/><path d="M20 13v7l5 3" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
              <div className="font-heading font-semibold text-lg mb-2">Available 24/7</div>
              <div className="text-dark-grey text-base">Always available — day or night, anywhere in Perth.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col items-center text-center">
              <span className="mb-3"><svg width="40" height="40" fill="none"><circle cx="20" cy="20" r="20" fill="#FECF32"/><rect x="13" y="17" width="14" height="8" rx="3" stroke="#1A1A1A" strokeWidth="2"/><path d="M16 17v-2a4 4 0 0 1 8 0v2" stroke="#1A1A1A" strokeWidth="2"/></svg></span>
              <div className="font-heading font-semibold text-lg mb-2">10-Seater Maxi Taxis</div>
              <div className="text-dark-grey text-base">Roomy vehicles for families, groups, and special events.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col items-center text-center">
              <span className="mb-3"><svg width="40" height="40" fill="none"><circle cx="20" cy="20" r="20" fill="#FECF32"/><path d="M12 20h16M20 12v16" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round"/></svg></span>
              <div className="font-heading font-semibold text-lg mb-2">On-Time Service</div>
              <div className="text-dark-grey text-base">Punctual service so you’re never left waiting.</div>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col items-center text-center">
              <span className="mb-3"><svg width="40" height="40" fill="none"><circle cx="20" cy="20" r="20" fill="#FECF32"/><rect x="14" y="16" width="12" height="8" rx="4" stroke="#1A1A1A" strokeWidth="2"/><path d="M18 20v-2a2 2 0 1 1 4 0v2" stroke="#1A1A1A" strokeWidth="2"/></svg></span>
              <div className="font-heading font-semibold text-lg mb-2">Safe & Clean Rides</div>
              <div className="text-dark-grey text-base">Vehicles are regularly cleaned and safety checked.</div>
            </div>
          </div>
          <div className="flex justify-center mt-10">
            <a href="/book" className="bg-primary text-black px-6 py-3 rounded-btn font-semibold shadow-soft hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary transition">Book Your Ride Now</a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
