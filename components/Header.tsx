import Link from 'next/link';

export default function Header() {
  return (
    <header className="header">
      <div className="nav-container">
        <Link href="#" className="logo-small">
          SK Cleaning Co
        </Link>
        <nav>
          <ul className="nav-menu">
            <li><Link href="#home">Home</Link></li>
            <li><Link href="#services">Services</Link></li>
            <li><Link href="#about">About</Link></li>
            <li><Link href="#contact">Contact</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
