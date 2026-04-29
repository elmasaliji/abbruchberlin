import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import {
  Heart,
  Users,
  Leaf,
  Handshake,
  GraduationCap,
  Home,
  CheckCircle
} from 'lucide-react';

const Soziales = () => {
  const initiatives = [
    {
      icon: Users,
      title: 'Lokale Gemeinschaft',
      description: 'Wir unterstützen lokale Vereine und Initiativen in Berlin und Brandenburg',
      items: [
        'Sponsoring von Sportv ereinen',
        'Unterstützung sozialer Projekte',
        'Beteiligung an Stadtteilfesten'
      ]
    },
    {
      icon: GraduationCap,
      title: 'Ausbildung & Integration',
      description: 'Wir bieten Perspektiven für junge Menschen und Quereinsteiger',
      items: [
        'Ausbildungsplätze für Baumaschinenführer',
        'Praktika für Schüler und Studenten',
        'Integration von Quereinsteigern'
      ]
    },
    {
      icon: Leaf,
      title: 'Umweltschutz',
      description: 'Nachhaltigkeit und Umweltschutz sind fester Bestandteil unserer Arbeit',
      items: [
        'Recyclingquote von über 85%',
        'Fachgerechte Entsorgung',
        'Energieeffiziente Maschinen'
      ]
    },
    {
      icon: Home,
      title: 'Wohnraum schaffen',
      description: 'Durch professionellen Rückbau schaffen wir Platz für neuen Wohnraum',
      items: [
        'Beitrag zur Wohnraumschaffung',
        'Revitalisierung von Brachflächen',
        'Nachhaltige Stadtentwicklung'
      ]
    }
  ];

  const values = [
    {
      title: 'Faire Arbeitsbedingungen',
      description: 'Wir bieten unseren Mitarbeitern sichere Arbeitsplätze mit fairer Bezahlung und geregelten Arbeitszeiten'
    },
    {
      title: 'Sicherheit first',
      description: 'Regelmäßige Sicherheitsschulungen und modernste Schutzausrüstung für alle Mitarbeiter'
    },
    {
      title: 'Weiterbildung',
      description: 'Kontinuierliche Weiterbildungsmöglichkeiten und Förderung der persönlichen Entwicklung'
    },
    {
      title: 'Diversität',
      description: 'Ein vielfältiges Team aus verschiedenen Kulturen und Hintergründen'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        <div className="relative container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Soziales Engagement</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Verantwortung für Menschen, Umwelt und Gesellschaft
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={40} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Mehr als nur Geschäft
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed">
              Bei MMG Facility Management sehen wir uns nicht nur als Dienstleister, sondern als Teil der Gesellschaft. 
              Soziale Verantwortung, Umweltschutz und die Förderung junger Menschen sind für uns keine leeren Worte, 
              sondern gelebte Werte. Wir möchten einen positiven Beitrag für die Gemeinschaft leisten und 
              nachhaltig wirtschaften - für eine bessere Zukunft.
            </p>
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Unsere Initiativen</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Wo wir uns engagieren
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {initiatives.map((initiative, index) => {
              const Icon = initiative.icon;
              return (
                <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mb-6">
                      <Icon size={32} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{initiative.title}</h3>
                    <p className="text-gray-600 mb-6">{initiative.description}</p>
                    <ul className="space-y-3">
                      {initiative.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={18} />
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Environmental Commitment */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Umweltverantwortung</span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">
                  Nachhaltiger Rückbau
                </h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Umweltschutz ist für uns kein Trend, sondern eine Verpflichtung. Bei jedem Projekt achten wir 
                  auf maximales Recycling und fachgerechte Entsorgung. Durch moderne Verfahren und sorgfältige 
                  Materialtrennung erreichen wir eine Recyclingquote von über 85%.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Selektiver Rückbau</h4>
                      <p className="text-gray-600">Sorgfältige Trennung wiederverwertbarer Materialien</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Umweltgerechte Entsorgung</h4>
                      <p className="text-gray-600">Zertifizierte Entsorgung nach neuesten Standards</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Moderne Technik</h4>
                      <p className="text-gray-600">Energieeffiziente Maschinen mit geringen Emissionen</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?w=800&q=80"
                  alt="Nachhaltiger Rückbau"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Employee Welfare */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Mitarbeiter im Fokus</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
                Soziale Verantwortung gegenüber unseren Mitarbeitern
              </h2>
              <p className="text-xl text-gray-600">
                Unser Erfolg basiert auf zufriedenen und motivierten Mitarbeitern
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="border-l-4 border-l-orange-600">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-2xl p-12 text-white text-center">
              <Handshake size={60} className="mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Gemeinsam für eine bessere Zukunft
              </h2>
              <p className="text-xl mb-8 max-w-3xl mx-auto">
                Wir glauben daran, dass Unternehmen eine Verantwortung gegenüber der Gesellschaft haben. 
                Deshalb engagieren wir uns aktiv in unserer Region und unterstützen Projekte, die einen 
                positiven Unterschied machen.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div>
                  <div className="text-5xl font-bold mb-2">15+</div>
                  <div className="text-gray-100">Unterstützte Vereine</div>
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2">30+</div>
                  <div className="text-gray-100">Ausgebildete Fachkräfte</div>
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2">85%</div>
                  <div className="text-gray-100">Recyclingquote</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Werden Sie Teil unserer Vision
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Möchten Sie mehr über unser soziales Engagement erfahren oder selbst Teil unseres Teams werden?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700 text-white">
              <Link to="/kontakt">Kontakt aufnehmen</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-2 border-orange-600 text-orange-600 hover:bg-orange-50">
              <Link to="/karriere">Karriere</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Soziales;