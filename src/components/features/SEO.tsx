import React from 'react';
import { Helmet } from 'react-helmet-async';

export const SEO = () => {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "name": "Tiranga Ortho Care Center",
    "image": "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop",
    "@id": "https://tirangaortho.com",
    "url": "https://tirangaortho.com",
    "telephone": "+91 79056 72776",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Near Shram Bihar Nagar, Mawaiyya, Garhi Kanaura",
      "addressLocality": "Lucknow",
      "postalCode": "226004",
      "addressRegion": "UP",
      "addressCountry": "IN"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "10:00",
      "closes": "19:00"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "215"
    }
  };

  return (
    <Helmet>
      <title>Tiranga Ortho Care Center | Best Orthopedic Clinic in Lucknow</title>
      <meta name="description" content="Premium orthopedic and physiotherapy center in Lucknow. Providing advanced bone, joint, spine and rehabilitation treatment. Call +91 79056 72776 to book an appointment." />
      <meta name="keywords" content="Orthopedic Clinic Lucknow, Physiotherapy Lucknow, Best Orthopedic Doctor, Bone Specialist, Joint Pain Treatment, Spine Care, Tiranga Ortho Care Center, Fracture Care" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://tirangaortho.com/" />
      <meta property="og:title" content="Tiranga Ortho Care Center | Best Orthopedic Clinic in Lucknow" />
      <meta property="og:description" content="Premium orthopedic and physiotherapy center in Lucknow. Providing advanced bone, joint, spine and rehabilitation treatment." />
      <meta property="og:image" content="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content="https://tirangaortho.com/" />
      <meta property="twitter:title" content="Tiranga Ortho Care Center | Best Orthopedic Clinic in Lucknow" />
      <meta property="twitter:description" content="Premium orthopedic and physiotherapy center in Lucknow. Providing advanced bone, joint, spine and rehabilitation treatment." />
      <meta property="twitter:image" content="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop" />

      {/* Canonical */}
      <link rel="canonical" href="https://tirangaortho.com/" />

      {/* Schema.org */}
      <script type="application/ld+json">
        {JSON.stringify(schemaMarkup)}
      </script>
    </Helmet>
  );
};
