import Link from 'next/link';

const contactInfo = [
  {
    icon: '📞',
    label: 'Phone',
    value: '(555) 123-4567'
  },
  {
    icon: '📧',
    label: 'Email',
    value: 'skcleaningcollc@gmail.com'
  },
  {
    icon: '📍',
    label: 'Service Area',
    value: 'Atlanta & Surrounding Areas'
  }
];

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-content">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-description">
          Looking for a cleaning service that takes your space seriously?
        </p>
        <p className="contact-description">
          Whether it's your home, office, or rental property, SK Cleaning Co delivers hospitality-level cleaning with the strength, dedication, and care your space deserves.
        </p>
        <div className="contact-info">
          {contactInfo.map((item, index) => (
            <div key={index} className="contact-item">
              <div className="contact-item-icon">{item.icon}</div>
              <div>
                <strong>{item.label}</strong>
                <p>{item.value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="contact-cta">
          <Link href="#" className="cta-button">
            Request a Free Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
