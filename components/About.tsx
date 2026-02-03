import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="about-content">
        <div className="about-text">
          <h2>About SK Cleaning Co</h2>
          <p>
            SK Cleaning Co was built on experience, discipline, and a deep respect for the spaces people live and work in.
          </p>
          <p>
            Our founder, Konah Nana Sargbah, brings over 8 years of hands-on experience working in accommodation and hospitality environments where cleanliness, attention to detail, and consistency are non-negotiable.
          </p>
          <p>
            That background shaped how we work today.
          </p>
          <p>
            We understand what it means to prepare spaces for guests, residents, families, and professionals — and we carry that same standard into every job, whether it's a home, office, or rental property.
          </p>
          <p>
            Although we operate as a growing team, leadership is never distant. Konah remains actively involved, working alongside the team when needed and ensuring every cleaning job is done thoroughly, professionally, and with pride.
          </p>
          <p>
            At SK Cleaning Co, we don't rush jobs — we do them right.
          </p>
          <h3>Our Values</h3>
          <ul className="values-list">
            <li><strong>Sparkle:</strong> We believe cleanliness should be visible, felt, and long-lasting — not rushed or surface-level.</li>
            <li><strong>Kindness:</strong> We treat every client's space with care, respect, and professionalism, just as we would in a hospitality environment.</li>
            <li><strong>Discipline:</strong> Our work ethic is shaped by years in accommodation and service industries where standards matter every single day.</li>
            <li><strong>Trust:</strong> We show up, we follow through, and we take responsibility — because trust is earned through consistency.</li>
          </ul>
        </div>
        <div className="about-image-container">
          <Image
            src="/img/about-img.jpg"
            alt="SK Cleaning Co Services"
            width={400}
            height={400}
            className="about-image"
          />
        </div>
      </div>
    </section>
  );
}
