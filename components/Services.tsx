'use client';

import { useState } from 'react';

interface Service {
  icon: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  idealFor?: string[];
  includes?: string[];
  bestFor?: string[];
}

const services: Service[] = [
  {
    icon: '🏠',
    title: 'Residential Home Cleaning',
    shortDescription: 'Care-focused, respectful cleaning for everyday living. Built around care, patience, and consistency.',
    fullDescription: 'Our residential cleaning is built around care, patience, and consistency. With years of experience in accommodation and service environments, we understand that every home is different — especially for seniors and individuals living with disabilities.\n\nWe take time to work carefully, avoid rushing, and ensure spaces are not just clean, but safe, comfortable, and dignified.',
    idealFor: [
      'Seniors & elderly clients',
      'Individuals with disabilities',
      'Busy families who value consistency'
    ],
    includes: [
      'Kitchens & bathrooms',
      'Dusting & vacuuming',
      'Floor care',
      'Light organizing (on request)'
    ]
  },
  {
    icon: '♿',
    title: 'Senior & Disability-Friendly Cleaning',
    shortDescription: 'Gentle, reliable cleaning with extra attention to detail. Service with dignity, not rushed.',
    fullDescription: 'This service is designed specifically for clients who need a calm, respectful, and reliable cleaner they can trust in their space.\n\nOur team follows clear routines, communicates patiently, and works with extra care around mobility aids, medical equipment, and personal belongings.\n\nThis is not rushed cleaning — it\'s service with dignity.',
    idealFor: [
      'Elderly clients living independently',
      'Clients with mobility or health challenges',
      'Families seeking dependable support for loved ones'
    ]
  },
  {
    icon: '🏡',
    title: 'Airbnb & Short-Term Rental Cleaning',
    shortDescription: 'Hospitality-level cleaning that guests notice. Better reviews, repeat bookings.',
    fullDescription: 'With over 8 years of experience in accommodation and hospitality, we understand exactly what guests expect when they walk in.\n\nOur Airbnb cleaning focuses on presentation, freshness, and consistency — the details that lead to better reviews and repeat bookings.\n\nWe clean as if new guests are arriving every time.',
    includes: [
      'Full turnover cleaning',
      'Bathroom & kitchen sanitation',
      'Bed changes (if provided)',
      'Trash removal',
      'Visual checks for host readiness'
    ]
  },
  {
    icon: '✨',
    title: 'Deep Cleaning',
    shortDescription: 'Thorough cleaning when a space needs a reset. Room by room, done properly.',
    fullDescription: 'Deep cleaning goes beyond surface work. This service is ideal for homes or rentals that haven\'t been professionally cleaned in a while or need extra attention.\n\nWe work room by room, taking the time needed to restore cleanliness properly — not rushed, not skipped.',
    bestFor: [
      'First-time clients',
      'Seasonal refresh',
      'Before or after guests',
      'Homes needing extra care'
    ]
  },
  {
    icon: '🚪',
    title: 'Move-In / Move-Out Cleaning',
    shortDescription: 'Clean starts and clean goodbyes. Spaces left fresh and ready.',
    fullDescription: 'Whether someone is moving in or handing over keys, we ensure the space is left clean, fresh, and ready.\n\nWe focus on details that are often overlooked — inside cabinets, appliances, corners, and baseboards.',
    idealFor: [
      'Renters',
      'Property managers',
      'Airbnb hosts preparing a unit'
    ]
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const openModal = (service: Service) => {
    setSelectedService(service);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedService(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="services" className="section">
      <h2 className="section-title">Our Services</h2>
      <p className="services-intro">
        At SK Cleaning Co, we don't just clean — we restore order, freshness, and peace of mind.
        Our services are carried out by trained professionals under hands-on supervision, ensuring every job meets the standards we're known for.
      </p>
      <div className="services-grid">
        {services.map((service, index) => (
          <div
            key={index}
            className="service-card"
            onClick={() => openModal(service)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && openModal(service)}
          >
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.shortDescription}</p>
            <span className="service-learn-more">Learn More →</span>
          </div>
        ))}
      </div>

      {selectedService && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal} aria-label="Close modal">
              ×
            </button>
            <div className="modal-icon">{selectedService.icon}</div>
            <h2 className="modal-title">{selectedService.title}</h2>
            <div className="modal-description">
              {selectedService.fullDescription.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {selectedService.idealFor && (
              <div className="modal-list-section">
                <h4>Ideal for:</h4>
                <ul>
                  {selectedService.idealFor.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {selectedService.includes && (
              <div className="modal-list-section">
                <h4>Includes:</h4>
                <ul>
                  {selectedService.includes.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {selectedService.bestFor && (
              <div className="modal-list-section">
                <h4>Best for:</h4>
                <ul>
                  {selectedService.bestFor.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
