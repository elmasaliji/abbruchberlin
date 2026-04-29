import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import {
  Award,
  Users,
  Target,
  TrendingUp,
  Shield,
  Heart,
  Lightbulb,
  CheckCircle
} from 'lucide-react';

const UeberUns = () => {
  const values = [
    {
      icon: Shield,
      title: 'Sicherheit',
      description: 'Sicherheit hat bei uns oberste Priorität - für unsere Mitarbeiter, unsere Kunden und die Umwelt'
    },
    {
      icon: Award,
      title: 'Qualität',
      description: 'Höchste Qualitätsstandards in allen Bereichen unserer Tätigkeit'
    },
    {
      icon: Users,
      title: 'Teamarbeit',
      description: 'Gemeinsam erreichen wir mehr - unser starkes Team ist unser Erfolgsgeheimnis'
    },
    {
      icon: Heart,
      title: 'Verantwortung',
      description: 'Verantwortungsbewusster Umgang mit Menschen, Ressourcen und Umwelt'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Modernste Technologien und innovative Lösungen für jede Herausforderung'
    },
    {
      icon: Target,
      title: 'Zuverlässigkeit',
      description: 'Termintreue und Kostentransparenz - darauf können Sie sich verlassen'
    }
  ];

  const milestones = [
    { year: '2003', event: 'Gründung von MMG Facility Management durch Mirjana Marinkovic' },
    { year: '2008', event: 'Erste Großprojekte im Berliner Gesundheitswesen' },
    { year: '2012', event: 'Erweiterung des Fuhrparks und Teams' },
    { year: '2015', event: 'Über 200 erfolgreich abgeschlossene Projekte' },
    { year: '2018', event: 'Zertifizierung für Schadstoffsanierung' },
    { year: '2020', event: 'Expansion nach Brandenburg' },
    { year: '2023', event: 'Über 500 Projekte und 20 Jahre Erfahrung' }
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Über uns</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Über 20 Jahre Erfahrung in professionellen Abbrucharbeiten und Rückbau in Berlin und Brandenburg
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Unsere Geschichte</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">
                Von der Vision zur Realität
              </h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Im Jahr 2003 wurde MMG Facility Management von Mirjana Marinkovic mit der Vision gegründet, 
                professionelle Abbrucharbeiten auf höchstem Niveau anzubieten. Was als kleines Unternehmen begann, 
                hat sich durch stetige Auftragsabwicklung und Kundenzufriedenheit zu einem der führenden 
                Abbruchunternehmen in Berlin und Brandenburg entwickelt.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Durch unsere langjährige Erfahrung und Kompetenz in der gesamten Immobilienwirtschaft konnten wir 
                unser Portfolio kontinuierlich erweitern. Heute erbringen wir umfassende Dienstleistungen von 
                Abbrucharbeiten über Entkernungen bis hin zur Schadstoffsanierung - immer mit dem Fokus auf 
                Sicherheit, Qualität und Kundenzufriedenheit.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Mit über 500 erfolgreich ausgeführten Projekten und einem erfahrenen Team sind wir heute ein 
                zuverlässiger Partner für Bauträger, Architekten und private Auftraggeber. Unser Erfolgsgeheimnis: 
                Termintreue, Kostenkontrolle und die Früherkennung von Herausforderungen bereits in der Angebotsphase.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Unsere Werte</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Wofür wir stehen
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Diese Werte leiten uns in allem, was wir tun
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon size={32} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Unsere Entwicklung</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              20 Jahre Erfolgsgeschichte
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-orange-600" />
              
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative flex items-start gap-8">
                    <div className="flex-shrink-0 w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg relative z-10">
                      {milestone.year}
                    </div>
                    <Card className="flex-1 border-none shadow-lg">
                      <CardContent className="p-6">
                        <p className="text-gray-700 text-lg">{milestone.event}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-orange-500 mb-2">500+</div>
              <div className="text-gray-300">Ausgeführte Projekte</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-orange-500 mb-2">20+</div>
              <div className="text-gray-300">Jahre Erfahrung</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-orange-500 mb-2">50+</div>
              <div className="text-gray-300">Qualifizierte Mitarbeiter</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-orange-500 mb-2">100%</div>
              <div className="text-gray-300">Kundenzufriedenheit</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Warum MMG Facility Management?
              </h2>
            </div>

            <div className="space-y-4">
              <Card className="border-l-4 border-l-orange-600">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Erfahrung und Expertise</h3>
                      <p className="text-gray-600">
                        Über 20 Jahre Erfahrung in allen Bereichen des Abbruchs und Rückbaus
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-600">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Kostentransparenz</h3>
                      <p className="text-gray-600">
                        Früherkennung von 75% möglicher Mehrkosten bereits in der Angebotsphase
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-600">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Modernste Technik</h3>
                      <p className="text-gray-600">
                        Einsatz neuester Maschinen und Verfahren für effiziente Arbeitsabläufe
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-600">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Umfassender Service</h3>
                      <p className="text-gray-600">
                        Von der Beratung über die Durchführung bis zur Entsorgung - alles aus einer Hand
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-orange-600 to-orange-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Werden Sie Teil unserer Erfolgsgeschichte
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Kontaktieren Sie uns für Ihr nächstes Projekt oder werden Sie Teil unseres Teams
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
              <Link to="/kontakt">Projekt anfragen</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-orange-600">
              <Link to="/karriere">Karriere</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UeberUns;