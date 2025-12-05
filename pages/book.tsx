import Head from 'next/head';
import Layout from '../components/Layout';
import { useState } from 'react';

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  pickup: '',
  dropoff: '',
  date: '',
  time: '',
  passengers: '',
  wheelchair: '',
  notes: '',
  returnPickup: '',
  returnDropoff: '',
  returnDate: '',
  returnTime: '',
};

export default function Contact() {
  const [tab, setTab] = useState<'oneway' | 'return'>('oneway');
  const [form, setForm] = useState(initialForm);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleTab = (t: 'oneway' | 'return') => {
    setTab(t);
    setForm(initialForm);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Integrate with Windsurf backend form → email action
    setSuccess(true);
    setTimeout(() => setSuccess(false), 5000);
    setForm(initialForm);
  };

  return (
    <Layout>
      <Head>
        <title>Book Your Ride | Perth Maxi Taxi</title>
        <meta name="description" content="Book your Perth Maxi Taxi online. Wheelchair and group maxi taxi bookings, airport transfers, and more. 24/7 Perth service." />
      </Head>
      <main className="bg-light-grey min-h-[60vh]">
        <section className="max-w-xl mx-auto px-4 py-10 md:py-14">
          <h1 className="font-heading font-bold text-3xl md:text-5xl text-black mb-2 text-center">Book Your Ride</h1>
          <div className="text-lg md:text-xl text-dark-grey mb-8 text-center">Fill in your details and we will confirm your booking shortly.</div>
          <div className="flex justify-center mb-8 gap-2">
            <button
              className={`px-4 py-2 font-semibold rounded-btn border-2 transition focus:outline-none focus:ring-2 focus:ring-primary ${tab === 'oneway' ? 'bg-primary text-black border-primary' : 'bg-white text-black border-primary'}`}
              onClick={() => handleTab('oneway')}
              aria-selected={tab === 'oneway'}
              type="button"
            >
              One Way
            </button>
            <button
              className={`px-4 py-2 font-semibold rounded-btn border-2 transition focus:outline-none focus:ring-2 focus:ring-primary ${tab === 'return' ? 'bg-primary text-black border-primary' : 'bg-white text-black border-primary'}`}
              onClick={() => handleTab('return')}
              aria-selected={tab === 'return'}
              type="button"
            >
              Return
            </button>
          </div>
          <form className="bg-white rounded-card shadow-soft p-6 flex flex-col gap-5" onSubmit={handleSubmit} autoComplete="off">
            <div className="flex flex-col gap-2">
              <label htmlFor="fullName" className="font-medium text-black">Full Name*</label>
              <input required type="text" name="fullName" id="fullName" value={form.fullName} onChange={handleChange} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="font-medium text-black">Phone Number*</label>
              <input required type="tel" name="phone" id="phone" value={form.phone} onChange={handleChange} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-medium text-black">Email (optional)</label>
              <input type="email" name="email" id="email" value={form.email} onChange={handleChange} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="pickup" className="font-medium text-black">Pickup Location*</label>
              <input required type="text" name="pickup" id="pickup" value={form.pickup} onChange={handleChange} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="dropoff" className="font-medium text-black">Drop-off Location*</label>
              <input required type="text" name="dropoff" id="dropoff" value={form.dropoff} onChange={handleChange} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div className="flex flex-col gap-2 md:flex-row gap-4">
              <div className="flex flex-col gap-2 flex-1">
                <label htmlFor="date" className="font-medium text-black">Date*</label>
                <input required type="date" name="date" id="date" value={form.date} onChange={handleChange} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <label htmlFor="time" className="font-medium text-black">Time*</label>
                <input required type="time" name="time" id="time" value={form.time} onChange={handleChange} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
            </div>
            <div className="flex flex-col gap-2 md:flex-row gap-4">
              <div className="flex flex-col gap-2 flex-1">
                <label htmlFor="passengers" className="font-medium text-black">Number of Passengers*</label>
                <input required type="number" name="passengers" id="passengers" min="1" max="10" value={form.passengers} onChange={handleChange} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <label htmlFor="wheelchair" className="font-medium text-black">Wheelchair Required?</label>
                <select name="wheelchair" id="wheelchair" value={form.wheelchair} onChange={handleChange} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="">Select</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
            </div>
            {tab === 'return' && (
              <>
                <div className="flex flex-col gap-2">
                  <label htmlFor="returnPickup" className="font-medium text-black">Return Pickup Location*</label>
                  <input required type="text" name="returnPickup" id="returnPickup" value={form.returnPickup} onChange={handleChange} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="returnDropoff" className="font-medium text-black">Return Drop-off Location*</label>
                  <input required type="text" name="returnDropoff" id="returnDropoff" value={form.returnDropoff} onChange={handleChange} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="flex flex-col gap-2 md:flex-row gap-4">
                  <div className="flex flex-col gap-2 flex-1">
                    <label htmlFor="returnDate" className="font-medium text-black">Return Date*</label>
                    <input required type="date" name="returnDate" id="returnDate" value={form.returnDate} onChange={handleChange} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
                  </div>
                  <div className="flex flex-col gap-2 flex-1">
                    <label htmlFor="returnTime" className="font-medium text-black">Return Time*</label>
                    <input required type="time" name="returnTime" id="returnTime" value={form.returnTime} onChange={handleChange} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
                  </div>
                </div>
              </>
            )}
            <div className="flex flex-col gap-2">
              <label htmlFor="notes" className="font-medium text-black">Additional Notes</label>
              <textarea name="notes" id="notes" value={form.notes} onChange={handleChange} rows={3} className="rounded-btn border border-light-grey px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <button type="submit" className="bg-primary text-black px-6 py-3 rounded-btn font-semibold shadow-soft hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary transition">Submit Booking</button>
          </form>
          {success && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
              <div className="bg-white rounded-card shadow-soft p-8 max-w-sm w-full text-center">
                <div className="font-heading font-bold text-xl mb-2 text-black">Thank you for choosing Perth Maxi Taxi!</div>
                <div className="text-dark-grey mb-4">Our team will contact you shortly to confirm your booking.</div>
                <button onClick={() => setSuccess(false)} className="mt-2 bg-primary text-black px-6 py-2 rounded-btn font-semibold shadow-soft hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary transition">Close</button>
              </div>
            </div>
          )}
          <div className="mt-8 flex flex-col gap-3 items-center">
            <a href="tel:+61XXXXXXXXX" className="font-semibold text-black hover:text-primary transition">Call Us: +61 XXX XXX XXX</a>
            <a href="https://wa.me/61XXXXXXXXX" target="_blank" rel="noopener" className="font-semibold text-black hover:text-primary transition">WhatsApp: +61 XXX XXX XXX</a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
