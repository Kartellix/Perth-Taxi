import Link from 'next/link';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Why Choose Us', href: '/why-choose-us' },
  { name: 'Our Services', href: '/our-services' },
  { name: 'Book / Contact', href: '/book' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-soft">
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-4 py-3">
        <Link href="/" className="font-heading font-bold text-2xl md:text-3xl text-black tracking-tight">PERTH MAXI TAXI</Link>
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map(link => (
            <Link key={link.name} href={link.href} className="font-medium text-black hover:text-primary transition-colors">{link.name}</Link>
          ))}
          <a href="tel:+61XXXXXXXXX" className="ml-4 px-4 py-2 bg-primary text-black font-semibold rounded-btn shadow-soft hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary">Call Now</a>
        </div>
        <div className="md:hidden flex items-center">
          {/* Mobile menu button will go here (future) */}
        </div>
      </nav>
    </header>
  );
}
