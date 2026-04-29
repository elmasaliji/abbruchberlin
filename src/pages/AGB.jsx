import React from 'react';

const AGB = () => {
  return (
    <div className="min-h-screen py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Allgemeine Geschäftsbedingungen</h1>
        
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Geltungsbereich</h2>
          <p className="text-gray-700 mb-4">
            Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge zwischen MMG Facility Management GmbH (nachfolgend „Auftragnehmer“) und ihren Auftraggebern (nachfolgend „Auftraggeber“) über Abbrucharbeiten, Rückbau, Entkernungsarbeiten und damit zusammenhängende Leistungen.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Vertragsabschluss</h2>
          <p className="text-gray-700 mb-4">
            Der Vertrag kommt durch schriftliche Auftragserteilung des Auftraggebers und deren Annahme durch den Auftragnehmer zustande. Angebote des Auftragnehmers sind freibleibend, sofern nicht ausdrücklich als verbindlich gekennzeichnet.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Leistungsumfang</h2>
          <p className="text-gray-700 mb-4">
            Der Umfang der zu erbringenden Leistungen ergibt sich aus der Leistungsbeschreibung im Angebot bzw. Vertrag. Änderungen oder Ergänzungen bedürfen der schriftlichen Vereinbarung.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Preise und Zahlungsbedingungen</h2>
          <p className="text-gray-700 mb-4">
            Es gelten die im Angebot genannten Preise. Alle Preise verstehen sich zuzüglich der gesetzlichen Mehrwertsteuer. Zahlungen sind innerhalb von 14 Tagen nach Rechnungsstellung ohne Abzug fällig.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Ausführungsfristen</h2>
          <p className="text-gray-700 mb-4">
            Vereinbarte Fristen und Termine gelten nur dann als verbindlich, wenn sie vom Auftragnehmer ausdrücklich schriftlich bestätigt wurden. Der Auftragnehmer ist berechtigt, Teilleistungen zu erbringen.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Pflichten des Auftraggebers</h2>
          <p className="text-gray-700 mb-4">
            Der Auftraggeber hat dem Auftragnehmer alle für die Ausführung der Arbeiten erforderlichen Informationen rechtzeitig zur Verfügung zu stellen. Dies umfasst insbesondere:
          </p>
          <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
            <li>Vollständige Baupläne und technische Unterlagen</li>
            <li>Informationen über vorhandene Schadstoffe</li>
            <li>Zugangsmöglichkeiten zur Baustelle</li>
            <li>Notwendige Genehmigungen und Auflagen</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Haftung</h2>
          <p className="text-gray-700 mb-4">
            Der Auftragnehmer haftet für Schäden, die durch vorsätzliches oder grob fahrlässiges Verhalten verursacht wurden. Für leichte Fahrlässigkeit haftet der Auftragnehmer nur bei Verletzung wesentlicher Vertragspflichten.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Gewährleistung</h2>
          <p className="text-gray-700 mb-4">
            Für Mängel an der Leistung haftet der Auftragnehmer nach den gesetzlichen Vorschriften. Die Gewährleistungsfrist beträgt zwei Jahre ab Abnahme der Leistung.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Kündigung</h2>
          <p className="text-gray-700 mb-4">
            Beide Parteien können den Vertrag aus wichtigem Grund außerordentlich kündigen. Ein wichtiger Grund liegt insbesondere vor bei:
          </p>
          <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
            <li>Wesentlichen Vertragsverstößen der anderen Partei</li>
            <li>Zahlungsverzug des Auftraggebers von mehr als 30 Tagen</li>
            <li>Insolvenz oder drohender Insolvenz einer Vertragspartei</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. Schlussbestimmungen</h2>
          <p className="text-gray-700 mb-4">
            Es gilt das Recht der Bundesrepublik Deutschland. Erfüllungsort und Gerichtsstand ist Berlin. Sollten einzelne Bestimmungen dieser AGB unwirksam sein, berührt dies die Wirksamkeit der übrigen Bestimmungen nicht.
          </p>

          <p className="text-gray-700 mt-8">
            <strong>Stand:</strong> Januar 2025
          </p>
        </div>
      </div>
    </div>
  );
};

export default AGB;