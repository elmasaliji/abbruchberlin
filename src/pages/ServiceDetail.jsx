import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { services } from '../data/mockData';
import {
  Construction,
  Shovel,
  Building2,
  Hammer,
  Wrench,
  HardHat,
  ShieldAlert,
  Sparkles,
  CheckCircle,
  Phone,
  ArrowLeft
} from 'lucide-react';

const iconMap = {
  Construction,
  Shovel,
  Building2,
  Hammer,
  Wrench,
  HardHat,
  ShieldAlert,
  Sparkles
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = services.find(s => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Service nicht gefunden</h1>
          <Button asChild>
            <Link to="/leistungen">Zurück zu Leistungen</Link>
          </Button>
        </div>
      </div>
    );
  }

  const Icon = iconMap[service.icon];

  const detailedContent = {
    abbrucharbeiten: {
      description: "Unsere Abbrucharbeiten umfassen die komplette Demontage und den Rückbau von Gebäuden aller Art. Mit modernster Technik und erfahrenem Personal gewährleisten wir einen sicheren und effizienten Ablauf.",
      benefits: [
        "Kompletter Gebäudeabbruch",
        "Teilabbruch nach Maß",
        "Abbruch im laufenden Betrieb möglich",
        "Staubfreie und lärmarme Verfahren",
        "Fachgerechte Entsorgung aller Materialien"
      ],
      process: [
        "Begehung und Bestandsaufnahme",
        "Erstellung eines detaillierten Abbruchplans",
        "Sicherung angrenzender Bereiche",
        "Durchführung der Abbrucharbeiten",
        "Entsorgung und Recycling der Materialien",
        "Übergabe der geräumten Fläche"
      ]
    },
    erdarbeiten: {
      description: "Von Bodenaushub bis zur Geländeangleichung führen wir alle notwendigen Erdarbeiten professionell durch. Wir bereiten Ihre Baufläche optimal für die nächste Bauphase vor.",
      benefits: [
        "Bodenaushub und -abtrag",
        "Geländeangleichungen",
        "Fundamentgrubenaushub",
        "Erdtransporte",
        "Planierung und Verdichtung"
      ],
      process: [
        "Vermessung und Planung",
        "Bodenbeschaffenheit prüfen",
        "Aushub der erforderlichen Mengen",
        "Transport und Entsorgung",
        "Planierung nach Vorgabe",
        "Verdichtung und Abnahme"
      ]
    },
    rueckbau: {
      description: "Beim Rückbau entfernen wir bestehende Bausubstanzen fachgerecht und nachhaltig. Dabei legen wir besonderen Wert auf die Wiederverwertung von Materialien und umweltgerechte Entsorgung.",
      benefits: [
        "Selektiver Rückbau",
        "Materialgerechte Trennung",
        "Hohe Recyclingquote",
        "Schonung der Bausubstanz",
        "Umweltfreundliche Verfahren"
      ],
      process: [
        "Analyse der Bausubstanz",
        "Planung des Rückbaus",
        "Demontage wiederverwendbarer Teile",
        "Selektiver Abbruch",
        "Sortierung und Recycling",
        "Dokumentation und Nachweis"
      ]
    },
    entkernungsarbeiten: {
      description: "Bei Entkernungsarbeiten entfernen wir alle nicht tragenden Bauelemente und schaffen so die perfekte Grundlage für Sanierung, Umbau oder Modernisierung - ohne die Gebäudestruktur zu beeinträchtigen.",
      benefits: [
        "Entfernung aller Innenbauteile",
        "Erhalt der tragenden Struktur",
        "Perfekte Vorbereitung für Sanierung",
        "Arbeit im laufenden Betrieb möglich",
        "Minimale Störung für Anwohner"
      ],
      process: [
        "Statische Prüfung",
        "Schutz tragender Elemente",
        "Demontage von Einbauten",
        "Entfernung von Bodenaufbauten",
        "Abtransport und Entsorgung",
        "Endreinigung"
      ]
    },
    demontage: {
      description: "Unsere Spezialisten demontieren technische Anlagen, Aufzüge, Rolltreppen und andere Einbauten sicher und umweltschonend. Wir sorgen dafür, dass der Weg für neue Installationen frei ist.",
      benefits: [
        "Demontage technischer Anlagen",
        "Aufzugs- und Rolltreppen-Rückbau",
        "Fachgerechte Entsorgung",
        "Sicherheit hat oberste Priorität",
        "Erfahrene Fachkräfte"
      ],
      process: [
        "Bestandsaufnahme der Anlagen",
        "Sicherheitsplanung",
        "Stilllegung der Systeme",
        "Fachgerechte Demontage",
        "Transport und Recycling",
        "Übergabe"
      ]
    },
    "konstruktiver-abbruch": {
      description: "Beim konstruktiven Abbruch wenden wir gezielte Verfahren an, um bestimmte Gebäudeteile selektiv zu entfernen, ohne die Stabilität angrenzender Strukturen zu beeinträchtigen. Höchste Präzision ist hier gefragt.",
      benefits: [
        "Selektiver Teilabbruch",
        "Erhalt angrenzender Strukturen",
        "Höchste Präzision",
        "Statische Sicherheit",
        "Erfahrene Statiker im Team"
      ],
      process: [
        "Statische Berechnung",
        "Detaillierte Abbruchplanung",
        "Abstützung angrenzender Bereiche",
        "Kontrollierter Teilabbruch",
        "Überwachung der Stabilität",
        "Abnahme durch Statiker"
      ]
    },
    schadstoffe: {
      description: "Wir bieten professionelle Schadstoffsanierung und entfernen gefährliche Materialien wie Asbest, Künstliche Mineralfasern (KMF) und PAK unter strikter Einhaltung aller Sicherheitsvorschriften und gesetzlichen Auflagen.",
      benefits: [
        "Asbestsanierung nach TRGS 519",
        "KMF-Sanierung",
        "PAK-Sanierung",
        "Schadstoffgutachten",
        "Zertifizierte Entsorgung"
      ],
      process: [
        "Schadstoffanalyse und Gutachten",
        "Genehmigungen einholen",
        "Einrichtung von Sicherheitsbereichen",
        "Fachgerechte Entfernung",
        "Verpackung und Transport",
        "Nachweis der ordnungsgemäßen Entsorgung"
      ]
    },
    baugrobreinigung: {
      description: "Nach Abschluss der Bauarbeiten sorgen wir für eine gründliche Grob- und Feinreinigung. Ihre Räumlichkeiten werden sauber und übergabefertig - für einen perfekten ersten Eindruck.",
      benefits: [
        "Baugrobreinigung",
        "Baufeinreinigung",
        "Glasreinigung",
        "Endreinigung",
        "Übergabebereit"
      ],
      process: [
        "Entfernung grober Verschmutzungen",
        "Reinigung aller Flächen",
        "Fenster- und Glasreinigung",
        "Feinreinigung",
        "Kontrolle und Nachbesserung",
        "Übergabe"
      ]
    }
  };

  const content = detailedContent[slug] || detailedContent.abbrucharbeiten;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${service.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        <div className="relative container mx-auto px-4">
          <Link to="/leistungen" className="inline-flex items-center gap-2 text-white mb-6 hover:text-orange-400 transition-colors">
            <ArrowLeft size={20} />
            <span>Zurück zu allen Leistungen</span>
          </Link>
          <div className="flex items-center gap-6 mb-4">
            <div className="w-20 h-20 bg-orange-600 rounded-xl flex items-center justify-center shadow-2xl">
              <Icon size={40} className="text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white">{service.title}</h1>
          </div>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl">{content.description}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Benefits */}
            <div className="lg:col-span-2">
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Unsere Leistungen im Detail</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {content.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={20} />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Unser Prozess</h2>
                <div className="space-y-4">
                  {content.process.map((step, index) => (
                    <Card key={index} className="border-l-4 border-l-orange-600">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                            {index + 1}
                          </div>
                          <span className="text-gray-800 font-medium">{step}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <Card className="sticky top-24 border-2 border-orange-600 shadow-xl">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <Phone className="text-orange-600 mx-auto mb-4" size={48} />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Kostenlose Beratung</h3>
                    <p className="text-gray-600">Wir beraten Sie gerne zu diesem Service</p>
                  </div>
                  <div className="space-y-4 mb-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-1">Rufen Sie uns an:</p>
                      <a href="tel:+493012345678" className="text-2xl font-bold text-orange-600 hover:text-orange-700">
                        +49 30 1234 5678
                      </a>
                    </div>
                    <div className="border-t pt-4 text-center">
                      <p className="text-sm text-gray-600 mb-1">Oder schreiben Sie uns:</p>
                      <a href="mailto:info@abbruchberlin.de" className="text-orange-600 hover:text-orange-700">
                        info@abbruchberlin.de
                      </a>
                    </div>
                  </div>
                  <Button asChild className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                    <Link to="/kontakt">Angebot anfragen</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Additional Info */}
              <Card className="mt-6 bg-gradient-to-br from-gray-50 to-white">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-4">Weitere Informationen</h3>
                  <ul className="space-y-3 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={16} />
                      <span>Über 20 Jahre Erfahrung</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={16} />
                      <span>Zertifizierte Fachkräfte</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={16} />
                      <span>Modernste Technik</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={16} />
                      <span>Umweltfreundliche Entsorgung</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={16} />
                      <span>Termintreue garantiert</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Weitere Leistungen</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services
              .filter(s => s.slug !== slug)
              .slice(0, 3)
              .map((relatedService) => {
                const RelatedIcon = iconMap[relatedService.icon];
                return (
                  <Card key={relatedService.id} className="group hover:shadow-xl transition-all">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={relatedService.image}
                        alt={relatedService.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center">
                          <RelatedIcon size={24} className="text-white" />
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{relatedService.title}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{relatedService.shortDesc}</p>
                      <Button asChild variant="link" className="p-0 h-auto text-orange-600">
                        <Link to={`/leistung/${relatedService.slug}`}>Mehr erfahren</Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;