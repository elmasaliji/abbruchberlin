import React from 'react';
import { Link } from 'react-router-dom';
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
  ArrowRight,
  CheckCircle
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

const Leistungen = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1677588508537-5106322c2d40?w=1920&q=80)' }}
        />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Unsere Leistungen</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Professionelle Abbrucharbeiten und Rückbau-Services für Berlin und Brandenburg
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Full Service</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Abbruch Full Service
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Fachliche Beratung und Planung vor Angebotsabgabe und während der gesamten Bauphase. Moderner Rückbau ist heute ein komplexer Prozess, der hohe technologische Anforderungen stellt und eine präzise Planung und Durchführung erfordert.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <Card key={service.id} className="group hover:shadow-2xl transition-all duration-300 border-none shadow-lg overflow-hidden">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="w-14 h-14 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                        <Icon size={28} className="text-white" />
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6">{service.shortDesc}</p>
                    <Button asChild className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                      <Link to={`/leistung/${service.slug}`} className="flex items-center justify-center gap-2">
                        Details ansehen <ArrowRight size={18} />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Warum MMG Facility Management?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ihre Vorteile bei der Zusammenarbeit mit uns
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <CheckCircle className="text-orange-600 mb-4" size={40} />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Über 20 Jahre Erfahrung</h3>
                <p className="text-gray-600">
                  Langjährige Expertise in Abbruch, Rückbau und Schadstoffsanierung in Berlin und Brandenburg
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <CheckCircle className="text-orange-600 mb-4" size={40} />
                <h3 className="text-xl font-bold text-gray-900 mb-3">500+ erfolgreiche Projekte</h3>
                <p className="text-gray-600">
                  Von kleinen Entkernungen bis zu Großprojekten wie Krankenhäusern und Gewerbeimmobilien
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <CheckCircle className="text-orange-600 mb-4" size={40} />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Termintreue garantiert</h3>
                <p className="text-gray-600">
                  Zuverlässige Projektabwicklung mit präziser Planung und professionellem Management
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <CheckCircle className="text-orange-600 mb-4" size={40} />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Kostentransparenz</h3>
                <p className="text-gray-600">
                  Detaillierte Angebote ohne überraschende Nachträge - Früherkennung von 75% möglicher Mehrkosten
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <CheckCircle className="text-orange-600 mb-4" size={40} />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Modernste Technik</h3>
                <p className="text-gray-600">
                  Einsatz modernster Maschinen und Geräte für effiziente und sichere Arbeitsabläufe
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <CheckCircle className="text-orange-600 mb-4" size={40} />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Umweltbewusst</h3>
                <p className="text-gray-600">
                  Fachgerechte Entsorgung und Recycling nach neuesten Umweltstandards
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-600 to-orange-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Bereit für Ihr nächstes Projekt?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Kontaktieren Sie uns für eine kostenlose Beratung und ein unverbindliches Angebot
          </p>
          <Button asChild size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
            <Link to="/kontakt">Jetzt Angebot anfragen</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Leistungen;