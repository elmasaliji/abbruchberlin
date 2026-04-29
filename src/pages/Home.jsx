import React from 'react';
import { Link } from 'react-router-dom';
import HeroCarousel from '../components/HeroCarousel';
import ProjectsCarousel from '../components/ProjectsCarousel';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { services, projects, stats, equipmentImages } from '../data/mockData';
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
  Award,
  ThumbsUp,
  Clock,
  ArrowRight,
  Phone
} from 'lucide-react';

const iconMap = {
  Construction,
  Shovel,
  Building2,
  Hammer,
  Wrench,
  HardHat,
  ShieldAlert,
  Sparkles,
  CheckCircle,
  Award,
  ThumbsUp,
  Clock
};

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroCarousel />

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Unser Wachstum durch Vertrauen und Erfahrung
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Durch unsere stetige Auftragsabwicklung und Kundenzufriedenheit konnten wir uns im Laufe der Zeit zu einem professionellen Abbruchunternehmen heranwachsen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const Icon = iconMap[stat.icon];
              return (
                <Card key={stat.id} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon size={32} className="text-white" />
                    </div>
                    <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                    <div className="text-gray-600">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Unsere Dienstleistungen</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Abbruch Full Service
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Fachliche Beratung und Planung vor Angebotsabgabe und während der gesamten Bauphase. Moderner Rückbau ist heute ein komplexer Prozess, der hohe technologische Anforderungen stellt.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 border-none shadow-md overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center">
                        <Icon size={24} className="text-white" />
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{service.shortDesc}</p>
                    <Button asChild variant="link" className="p-0 h-auto text-orange-600 hover:text-orange-700">
                      <Link to={`/leistung/${service.slug}`} className="flex items-center gap-2">
                        Mehr erfahren <ArrowRight size={16} />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700 text-white">
              <Link to="/leistungen">Alle Leistungen ansehen</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Projects Carousel */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <ProjectsCarousel projects={projects} />
        </div>
      </section>

      {/* Equipment Gallery */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Unser Fuhrpark</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Moderne Technik für beste Ergebnisse
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mit modernsten Maschinen und Equipment für jede Herausforderung
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {equipmentImages.map((image, index) => (
              <div key={index} className="relative h-64 overflow-hidden rounded-lg group">
                <img
                  src={image}
                  alt={`Equipment ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planning & Optimization */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Wir bieten unseren Kunden Termintreue, Kostenkontrolle und Budgethaltung
            </h2>
            <p className="text-xl text-gray-300 mb-12">
              durch rechtzeitige Planung + Optimierung
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-12">
              <Card className="bg-white/10 backdrop-blur-sm border-none">
                <CardContent className="p-6">
                  <CheckCircle className="text-orange-500 mb-4" size={32} />
                  <h3 className="text-xl font-bold mb-2">Beratung und Einschätzung</h3>
                  <p className="text-gray-300 text-sm">
                    Umfassende Beratung und realistische Einschätzung Ihres Projekts von Anfang an
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-none">
                <CardContent className="p-6">
                  <CheckCircle className="text-orange-500 mb-4" size={32} />
                  <h3 className="text-xl font-bold mb-2">Früherkennung von Mehrkosten</h3>
                  <p className="text-gray-300 text-sm">
                    Bereits 75% in der Angebotsphase erkennen wir mögliche Mehrkosten und machen Sie darauf aufmerksam
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-none">
                <CardContent className="p-6">
                  <CheckCircle className="text-orange-500 mb-4" size={32} />
                  <h3 className="text-xl font-bold mb-2">Schadstoff-Früherkennung</h3>
                  <p className="text-gray-300 text-sm">
                    Früherkennung von Schadstoffen und Konzept zur Aufnahme und Entsorgung
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-none">
                <CardContent className="p-6">
                  <CheckCircle className="text-orange-500 mb-4" size={32} />
                  <h3 className="text-xl font-bold mb-2">Schnittstellen-Management</h3>
                  <p className="text-gray-300 text-sm">
                    Früherkennung von Schnittstellen mit anderen Gewerken für reibungslosen Ablauf
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-orange-600/20 border-2 border-orange-500 rounded-lg p-8 mb-8">
              <p className="text-lg leading-relaxed">
                Die Kundenzufriedenheit und Termintreue steht für uns an erster Stelle und hat oberste Priorität. Wir achten darauf, dass der Kunde im Budgetrahmen bleibt und machen auf Kosten aufmerksam, die durch die Planer/Ausschreiber nicht vorher ersichtlich waren.
              </p>
            </div>

            <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700 text-white">
              <Link to="/kontakt">Jetzt Beratungstermin vereinbaren</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-2 border-orange-600 hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Soziales Engagement</h3>
                <p className="text-gray-600 mb-6">
                  Erfahren Sie mehr über unser soziales Engagement und unsere Verantwortung
                </p>
                <Button asChild variant="outline" className="border-orange-600 text-orange-600 hover:bg-orange-50">
                  <Link to="/soziales">Mehr erfahren</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-orange-600 hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Karriere bei MMG</h3>
                <p className="text-gray-600 mb-6">
                  Werden Sie Teil unseres erfolgreichen Teams und wachsen Sie mit uns
                </p>
                <Button asChild variant="outline" className="border-orange-600 text-orange-600 hover:bg-orange-50">
                  <Link to="/karriere">Stellenangebote</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-orange-600 hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Kontakt aufnehmen</h3>
                <p className="text-gray-600 mb-6">
                  Haben Sie Fragen? Kontaktieren Sie uns für ein unverbindliches Angebot
                </p>
                <Button asChild className="bg-orange-600 hover:bg-orange-700 text-white">
                  <Link to="/kontakt">Jetzt kontaktieren</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;