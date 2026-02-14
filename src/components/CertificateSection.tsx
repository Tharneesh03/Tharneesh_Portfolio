import { useState } from 'react';

const certificates = [
  {
    name: 'Oracle APEX Cloud Developer ',
    src: '/photo/certificate/java eCertificate_page-0001.jpg',
    date: 'May 2025',
  },
  {
    name: 'MongoDB: MongoDB Associate Developer ',
    src: '/photo/certificate/tharneesh mongodb certificate_page-0001.jpg',
    date: 'May 2025',
  },
];

const CertificateSection = () => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="certificates" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="font-display text-4xl md:text-5xl text-foreground mb-8">
          Certificates
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {certificates.map((cert) => (
            <div
              key={cert.name}
              className="cursor-pointer border rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              onClick={() => setSelected(cert.src)}
            >
              <img src={cert.src} alt={cert.name} className="object-cover w-full h-48" />
              <div className="p-4 text-center font-semibold bg-background">
                <span className="text-red-600">{cert.name}</span>
                <div className="text-red-500 text-sm mt-1">{cert.date}</div>
              </div>
            </div>
          ))}
        </div>
        {/* Popup Modal */}
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={() => setSelected(null)}>
            <div className="bg-background rounded-lg p-4 max-w-3xl w-full relative" onClick={e => e.stopPropagation()}>
              <button className="absolute top-2 right-2 text-2xl font-bold text-primary" onClick={() => setSelected(null)}>&times;</button>
              <img src={selected} alt="Certificate" className="w-full h-auto rounded-lg" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CertificateSection;
