export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-brand-blue text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="text-lg font-bold tracking-tight">
            Chin Hoe Hup Kee
          </span>
          <div className="hidden sm:flex gap-6 text-sm">
            <a href="#about" className="hover:text-brand-orange-light transition-colors">About</a>
            <a href="#services" className="hover:text-brand-orange-light transition-colors">Services</a>
            <a href="#hours" className="hover:text-brand-orange-light transition-colors">Hours</a>
            <a href="#contact" className="hover:text-brand-orange-light transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-blue to-brand-blue-light text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            Chin Hoe Hup Kee Hardware
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100 mb-8">
            Your Trusted Neighbourhood Hardware Shop in Tampines
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+6567851910"
              className="inline-block bg-brand-orange hover:bg-brand-orange-light text-white font-semibold px-8 py-3 rounded-lg transition-colors text-lg"
            >
              Call Us: 6785 1910
            </a>
            <a
              href="#contact"
              className="inline-block border-2 border-white hover:bg-white hover:text-brand-blue text-white font-semibold px-8 py-3 rounded-lg transition-colors text-lg"
            >
              Find Us
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 px-4 bg-brand-cream">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-blue mb-6 text-center">
            About Us
          </h2>
          <div className="bg-white rounded-xl shadow-sm p-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Chin Hoe Hup Kee Hardware has been proudly serving the Tampines HDB
              community for years. Located at Block 139 Tampines Street 11, we are
              your one-stop shop for all hardware, paint, and home improvement
              needs.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Whether you&apos;re a homeowner tackling a DIY project, a contractor
              looking for reliable supplies, or a business needing wholesale
              quantities &mdash; we&apos;ve got you covered with quality products at
              competitive prices and friendly, knowledgeable service.
            </p>
          </div>
        </div>
      </section>

      {/* Products & Services */}
      <section id="services" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-blue mb-10 text-center">
            Products &amp; Services
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { name: "Paint", icon: "🎨", color: "bg-red-50 border-red-200" },
              { name: "Hardware", icon: "🔧", color: "bg-blue-50 border-blue-200" },
              { name: "Sealant", icon: "🧴", color: "bg-green-50 border-green-200" },
              { name: "Coating", icon: "🖌️", color: "bg-yellow-50 border-yellow-200" },
              { name: "Wall Coatings", icon: "🏠", color: "bg-purple-50 border-purple-200" },
              { name: "Storage", icon: "📦", color: "bg-orange-50 border-orange-200" },
              { name: "Wholesale", icon: "🏪", color: "bg-teal-50 border-teal-200" },
            ].map((service) => (
              <div
                key={service.name}
                className={`${service.color} border rounded-xl p-6 text-center hover:shadow-md transition-shadow`}
              >
                {/* TODO: Replace emoji icons with real product photos */}
                <div className="text-4xl mb-3">{service.icon}</div>
                <h3 className="font-semibold text-gray-800">{service.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opening Hours */}
      <section id="hours" className="py-16 px-4 bg-brand-cream">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-blue mb-8 text-center">
            Opening Hours
          </h2>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <tbody>
                {[
                  { day: "Monday", hours: "08:00 – 17:45" },
                  { day: "Tuesday", hours: "08:00 – 17:45" },
                  { day: "Wednesday", hours: "08:00 – 17:45" },
                  { day: "Thursday", hours: "08:00 – 17:45" },
                  { day: "Friday", hours: "08:00 – 17:45" },
                  { day: "Saturday", hours: "08:00 – 17:45" },
                  { day: "Sunday", hours: "08:00 – 12:30" },
                ].map((row, i) => (
                  <tr
                    key={row.day}
                    className={`${i % 2 === 0 ? "bg-gray-50" : "bg-white"} ${
                      row.day === "Sunday" ? "text-brand-orange font-semibold" : ""
                    }`}
                  >
                    <td className="px-6 py-3 text-left">{row.day}</td>
                    <td className="px-6 py-3 text-right">{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section id="contact" className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-blue mb-8 text-center">
            Location &amp; Contact
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg text-gray-800 mb-1">Address</h3>
                <p className="text-gray-600">
                  139 Tampines Street 11<br />
                  #01-26, Singapore 521139
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-800 mb-1">Phone</h3>
                <a
                  href="tel:+6567851910"
                  className="text-brand-orange hover:text-brand-orange-light text-lg font-medium transition-colors"
                >
                  +65 6785 1910
                </a>
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-800 mb-1">
                  Getting Here
                </h3>
                <p className="text-gray-600">
                  Located at Block 139 Tampines Street 11, easily accessible from
                  Tampines MRT. Look for us at the ground floor, unit #01-26.
                </p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-sm h-64 md:h-auto">
              <iframe
                title="Chin Hoe Hup Kee Hardware Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.6894!2d103.9456!3d1.3536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da3cd0e8f5d9c7%3A0x123456789!2s139+Tampines+St+11%2C+Singapore+521139!5e0!3m2!1sen!2ssg!4v1700000000000!5m2!1sen!2ssg"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "256px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-blue text-white py-8 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-2">
          <p className="font-bold text-lg">Chin Hoe Hup Kee Hardware</p>
          <p className="text-blue-200 text-sm">
            139 Tampines Street 11, #01-26, Singapore 521139
          </p>
          <p className="text-blue-200 text-sm">
            Tel:{" "}
            <a href="tel:+6567851910" className="hover:text-white transition-colors">
              +65 6785 1910
            </a>
          </p>
          <p className="text-blue-300 text-xs mt-4">
            &copy; {new Date().getFullYear()} Chin Hoe Hup Kee Hardware. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
