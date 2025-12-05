import Head from 'next/head';
import Layout from '../components/Layout';

export default function Services() {
  return (
    <Layout>
      <Head>
        <title>Our Taxi Services | Perth Maxi Taxi</title>
        <meta name="description" content="Choose the service that suits your travel needs. Wheelchair accessible taxis, maxi group rides, airport transfers, events, and more. 24/7 Perth-wide." />
      </Head>
      <main className="bg-light-grey">
        <section className="max-w-4xl mx-auto px-4 py-10 md:py-14 text-center">
          <h1 className="font-heading font-bold text-3xl md:text-5xl text-black mb-4">Our Taxi Services</h1>
          <p className="text-lg md:text-xl text-dark-grey mb-8">Choose the service that suits your travel needs. Available 24/7 across Perth.</p>
        </section>
        <section className="max-w-7xl mx-auto px-4 pb-10 md:pb-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col gap-4">
              <div className="font-heading font-semibold text-lg mb-1 text-black">Wheelchair Accessible Taxis</div>
              <div className="text-dark-grey text-base">Fully equipped vehicles for wheelchair users — safe, easy, and dignified travel.</div>
              <a href="/book" className="mt-auto bg-primary text-black px-4 py-2 rounded-btn font-semibold shadow-soft hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary transition">Book Now</a>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col gap-4">
              <div className="font-heading font-semibold text-lg mb-1 text-black">MaxiCare Group Taxis (10-seater)</div>
              <div className="text-dark-grey text-base">Spacious maxi taxis for families, groups, and outings.</div>
              <a href="/book" className="mt-auto bg-primary text-black px-4 py-2 rounded-btn font-semibold shadow-soft hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary transition">Book Now</a>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col gap-4">
              <div className="font-heading font-semibold text-lg mb-1 text-black">Airport Transfers</div>
              <div className="text-dark-grey text-base">Reliable pickups and drop-offs to all Perth airports, any time of day.</div>
              <a href="/book" className="mt-auto bg-primary text-black px-4 py-2 rounded-btn font-semibold shadow-soft hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary transition">Book Now</a>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col gap-4">
              <div className="font-heading font-semibold text-lg mb-1 text-black">Daily Local Rides</div>
              <div className="text-dark-grey text-base">Convenient daily travel for appointments, shopping, or visiting friends.</div>
              <a href="/book" className="mt-auto bg-primary text-black px-4 py-2 rounded-btn font-semibold shadow-soft hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary transition">Book Now</a>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col gap-4">
              <div className="font-heading font-semibold text-lg mb-1 text-black">Event Transport</div>
              <div className="text-dark-grey text-base">Group transport for events, functions, and celebrations.</div>
              <a href="/book" className="mt-auto bg-primary text-black px-4 py-2 rounded-btn font-semibold shadow-soft hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary transition">Book Now</a>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6 flex flex-col gap-4">
              <div className="font-heading font-semibold text-lg mb-1 text-black">Medical & Hospital Appointments</div>
              <div className="text-dark-grey text-base">Safe, caring transport for medical visits and hospital appointments.</div>
              <a href="/book" className="mt-auto bg-primary text-black px-4 py-2 rounded-btn font-semibold shadow-soft hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary transition">Book Now</a>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
