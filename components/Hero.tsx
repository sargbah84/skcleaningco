import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <Image
          src="/img/logo-main.png"
          alt="SK Cleaning Co Logo"
          width={200}
          height={200}
          className="logo-hero"
          priority
        />
        <h1>Cleaning Done With Pride, Discipline, and Care</h1>
        <p className="tagline">Professional cleaning led by hands-on experience in hospitality and accommodation — where every space is treated with respect, precision, and hard work.</p>
        <Link href="#contact" className="cta-button">
          Get a Free Quote
        </Link>
      </div>
    </section>
  );
}
