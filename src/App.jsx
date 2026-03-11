export default function IceMachineBookingWebsite() {
  const securityFeatures = [
    'Email verification required',
    'Phone confirmation before approval',
    'Bot protection and spam filtering',
    'Slots held only after manual approval',
  ];
  const timeSlots = [
    { day: 'Monday', date: 'Mar 11', slots: ['8:00 AM', '10:00 AM', '1:00 PM', '3:00 PM'] },
    { day: 'Tuesday', date: 'Mar 12', slots: ['9:00 AM', '11:00 AM', '2:00 PM'] },
    { day: 'Wednesday', date: 'Mar 13', slots: ['8:00 AM', '12:00 PM', '4:00 PM'] },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-bold text-lg text-blue-800">Ice Machine Cleaning Service</div>
          <div className="flex gap-6 text-sm font-medium text-slate-700">
            <a href="#about" className="hover:text-blue-700">About</a>
            <a href="#services" className="hover:text-blue-700">Services</a>
            <a href="#booking" className="hover:text-blue-700">Book</a>
            <a href="tel:7606603145" className="text-blue-800 font-semibold">Call</a>
          </div>
        </div>
      </nav>

      {/* Floating call button for mobile users */}
      <a
        href="tel:7606603145"
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-3 rounded-full shadow-lg z-20"
      >
        Call 760‑660‑3145
      </a>
      <section className="bg-gradient-to-r from-cyan-700 to-blue-800 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="uppercase tracking-[0.3em] text-sm text-cyan-100 mb-3">Commercial Ice Machine Cleaning</p>
              <h1 className="text-4xl md:text-6xl font-black leading-tight">Book Your Ice Machine Cleaning Online</h1>
              <p className="mt-5 text-lg text-cyan-50 max-w-xl">
                Fast scheduling for restaurants, hotels, bars, and coffee shops. Pick an open time slot and request service in minutes.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#booking" className="bg-white text-blue-800 px-6 py-3 rounded-2xl font-bold shadow-lg">Book Now</a>
                <a href="#services" className="border border-white/50 px-6 py-3 rounded-2xl font-semibold">View Services</a>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-3xl p-6 shadow-2xl border border-white/20">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-white/10 rounded-2xl p-4">
                  <div className="text-3xl font-black">24/7</div>
                  <div className="text-cyan-100 mt-1">Emergency availability</div>
                </div>
                <div className="bg-white/10 rounded-2xl p-4">
                  <div className="text-3xl font-black">$100</div>
                  <div className="text-cyan-100 mt-1">Off first cleaning</div>
                </div>
                <div className="bg-white/10 rounded-2xl p-4">
                  <div className="text-3xl font-black">1–2 hrs</div>
                  <div className="text-cyan-100 mt-1">Typical service time</div>
                </div>
                <div className="bg-white/10 rounded-2xl p-4">
                  <div className="text-3xl font-black">Safe</div>
                  <div className="text-cyan-100 mt-1">Sanitizing process</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-10 text-center">
        <p className="text-lg font-semibold text-slate-700">Scan to Book Service Instantly</p>
        <div className="flex justify-center mt-4">
          <img src="/qr-booking.png" alt="Scan to book ice machine cleaning" className="w-40 h-40 border rounded-lg shadow" />
        </div>
        <p className="text-sm text-slate-500 mt-3">Restaurant managers can scan this code to open the booking page.</p>

        
        <p className="text-lg font-semibold text-slate-700">Call or Text to Schedule Service</p>
        <p className="text-3xl font-bold text-blue-800 mt-2">760‑660‑3145</p>
      </section>

      <section id="about" className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-3xl font-bold mb-6">About Us</h2>
        <p className="text-slate-600 leading-7 max-w-3xl">
          We specialize in commercial ice machine cleaning and sanitation for restaurants, bars, hotels, and coffee shops. Ice machines often develop hidden mold, slime, and mineral scale that can contaminate ice and reduce machine performance. Our service focuses on deep cleaning, sanitizing, and inspecting the machine so businesses can maintain safe ice production and avoid health inspection issues.
        </p>
        <p className="text-slate-600 leading-7 max-w-3xl mt-4">
          With years of refrigeration and mechanical experience, we understand how these machines work and how to properly clean and maintain them. Our goal is simple: keep your ice clean, your machine running efficiently, and your business ready for inspections.
        </p>
      </section>

      <section id="risk" className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-3xl font-bold mb-6">Why Ice Machine Cleaning Matters</h2>
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 max-w-3xl">
          <p className="text-slate-700 leading-7">
            Health inspectors frequently check ice machines for mold, slime, and mineral buildup. Dirty ice machines can lead to health code violations because the ice served to customers is considered a food product.
          </p>
          <p className="text-slate-700 leading-7 mt-4">
            Regular professional cleaning helps remove hidden contamination inside the evaporator plate, water system, and storage bin. Keeping the machine clean protects your customers, improves ice quality, and helps ensure your business is prepared for inspections.
          </p>
        </div>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-3xl font-bold mb-8">What Customers Get</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Deep Cleaning',
              text: 'Remove slime, scale, and visible contamination from key machine surfaces.',
            },
            {
              title: 'Sanitizing',
              text: 'Food-safe sanitizing treatment for ice-contact areas and storage bin surfaces.',
            },
            {
              title: 'Performance Check',
              text: 'Basic inspection for water flow, ice production issues, and visible wear.',
            },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-7">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="booking" className="max-w-6xl mx-auto px-6 pb-16">
        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="p-6 md:p-8 border-b border-slate-200">
            <h2 className="text-3xl font-bold">Choose an Open Time Slot</h2>
            <p className="text-slate-600 mt-2">Customers can see your available times and submit a booking request. To prevent fake bookings, requests are screened before a slot is confirmed.</p>
          </div>

          <div className="bg-amber-50 border-b border-amber-200 px-6 md:px-8 py-4">
            <div className="flex flex-wrap gap-2">
              {securityFeatures.map((feature) => (
                <span key={feature} className="text-sm bg-white border border-amber-300 text-amber-900 px-3 py-1 rounded-full font-medium">
                  {feature}
                </span>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-0">
            <div className="lg:col-span-2 p-6 md:p-8 border-r border-slate-200">
              <div className="space-y-6">
                {timeSlots.map((group) => (
                  <div key={group.day} className="border border-slate-200 rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold">{group.day}</h3>
                        <p className="text-slate-500">{group.date}</p>
                      </div>
                      <span className="text-sm bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full font-semibold">
                        {group.slots.length} openings
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {group.slots.map((slot) => (
                        <button
                          key={slot}
                          className="px-4 py-2 rounded-xl border border-slate-300 hover:border-blue-600 hover:bg-blue-50 transition font-medium"
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 md:p-8 bg-slate-50">
              <h3 className="text-2xl font-bold">Secure Booking Request</h3>
              <div className="mt-5 space-y-4">
                <input className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Business name" />
                <input className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Contact name" />
                <input className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Phone number" />
                <input className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Business address" />
                <input className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Email address" />
                <input className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Machine brand / model (optional)" />
                <input className="hidden" tabIndex={-1} autoComplete="off" placeholder="Leave this field empty" />
                <textarea className="w-full rounded-xl border border-slate-300 px-4 py-3 min-h-[120px]" placeholder="Notes: location, machine condition, best time, access instructions"></textarea>
                <div className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-600">
                  Bot protection, email verification, and phone confirmation will be used before any slot is finalized.
                </div>
                <label className="flex items-start gap-3 text-sm text-slate-700">
                  <input type="checkbox" className="mt-1" />
                  <span>I confirm this is a real service request from an authorized representative of the business.</span>
                </label>
                <button className="w-full bg-blue-800 text-white py-3 rounded-2xl font-bold shadow">Submit Secure Booking Request</button>
              </div>
              <p className="text-sm text-slate-500 mt-4">
                This starter version now shows the right anti-fake-booking flow. The next step is connecting it to a real backend that uses CAPTCHA, OTP verification, fraud scoring, and manual approval rules.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white mt-10">
        <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-bold mb-2">Ice Machine Cleaning Service</h4>
            <p className="text-sm text-slate-300">Professional commercial ice machine cleaning and sanitation for restaurants, hotels, and bars.</p>
          </div>
          <div>
            <h4 className="font-bold mb-2">Contact</h4>
            <p className="text-sm">Phone: 760‑660‑3145</p>
            <p className="text-sm">Email: service@example.com</p>
          </div>
          <div>
            <h4 className="font-bold mb-2">Service Area</h4>
            <p className="text-sm text-slate-300">Palm Desert • Indio • La Quinta • Coachella Valley</p>
          </div>
        </div>
        <div className="text-center text-xs text-slate-400 pb-6">© {new Date().getFullYear()} Ice Machine Cleaning Service</div>
      </footer>

    </div>
  );
}
