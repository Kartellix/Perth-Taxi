import { useState, useEffect } from 'react';
import Image from 'next/image';

const images = [
  '/images/hero-taxi-1.jpg',
  '/images/hero-taxi-2.jpg',
  '/images/hero-taxi-3.jpg'
];

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(i => (i + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="relative w-full h-64 md:h-[360px] lg:h-[420px] rounded-card overflow-hidden shadow-soft bg-white flex items-center justify-center">
      <Image
        src={images[index]}
        alt="Wheelchair accessible taxi in Perth"
        fill
        className="object-cover transition-all duration-500"
        priority
      />
    </div>
  );
}
