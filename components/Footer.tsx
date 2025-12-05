export default function Footer() {
  return (
    <footer className="bg-black text-white py-10 mt-16 border-t border-[#222]">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:justify-between md:items-center gap-8 md:gap-0">
        {/* Left: Logo and description */}
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-2">
          <div className="font-heading font-bold text-2xl tracking-tight mb-1">PERTH MAXI TAXI</div>
          <div className="text-base text-white/80 mb-2">Safe, caring and reliable wheelchair and maxi taxi services across Perth.</div>
        </div>
        {/* Center: Quick links */}
        <nav className="flex flex-wrap justify-center gap-5 md:gap-6 text-sm font-medium mb-2 md:mb-0">
          <a href="/" className="hover:text-primary transition-colors">Home</a>
          <a href="/why-choose-us" className="hover:text-primary transition-colors">Why Choose Us</a>
          <a href="/our-services" className="hover:text-primary transition-colors">Our Services</a>
          <a href="/book" className="hover:text-primary transition-colors">Book / Contact</a>
        </nav>
        {/* Right: Contact info */}
        <div className="flex-1 flex flex-col items-center md:items-end gap-2">
          <a href="tel:+61XXXXXXXXX" className="hover:text-primary transition-colors text-sm mb-1 md:mb-0">Call Us: +61 XXX XXX XXX</a>
          <a href="https://wa.me/61XXXXXXXXX" target="_blank" rel="noopener" className="hover:text-primary transition-colors text-sm mb-1 md:mb-0">WhatsApp: +61 XXX XXX XXX</a>
        </div>
      </div>
      <div className="w-full flex justify-center mt-4">
        <div className="text-xs text-white/60 text-center">© PERTH MAXI TAXI. All rights reserved.</div>
      </div>
    </footer>
  );
}

