import React from 'react';

const Impressum = () => {
  return (
    <div className="min-h-screen py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Impressum</h1>
        
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Angaben gemäß § 5 TMG</h2>
          <p className="text-gray-700 mb-4">
            MMG Facility Management GmbH<br />
            Musterstraße 123<br />
            10115 Berlin
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Vertreten durch</h2>
          <p className="text-gray-700 mb-4">
            Geschäftsführerin: Mirjana Marinkovic
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Kontakt</h2>
          <p className="text-gray-700 mb-4">
            Telefon: +49 30 1234 5678<br />
            E-Mail: info@abbruchberlin.de
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Registereintrag</h2>
          <p className="text-gray-700 mb-4">
            Eintragung im Handelsregister<br />
            Registergericht: Amtsgericht Berlin<br />
            Registernummer: HRB 123456 B
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Umsatzsteuer-ID</h2>
          <p className="text-gray-700 mb-4">
            Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
            DE123456789
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
          <p className="text-gray-700 mb-4">
            Mirjana Marinkovic<br />
            Musterstraße 123<br />
            10115 Berlin
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Haftungsausschluss</h2>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Haftung für Inhalte</h3>
          <p className="text-gray-700 mb-4">
            Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Haftung für Links</h3>
          <p className="text-gray-700 mb-4">
            Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Impressum;