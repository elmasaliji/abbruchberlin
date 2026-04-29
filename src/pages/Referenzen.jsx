import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { projects } from '../data/mockData';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';

const Referenzen = () => {
  const [filter, setFilter] = useState('alle');

  const categories = ['alle', 'Gesundheitswesen', 'Gewerbe', 'Wohnbau', 'Industrie', 'Infrastruktur'];

  const filteredProjects = filter === 'alle' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80)' }}
        />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Unsere Referenzen</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Über 500 erfolgreich ausgeführte Projekte in Berlin und Brandenburg
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setFilter(category)}
                variant={filter === category ? 'default' : 'outline'}
                className={filter === category ? 'bg-orange-600 hover:bg-orange-700' : 'border-gray-300 hover:border-orange-600 hover:text-orange-600'}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="bg-orange-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-200">
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <Button asChild variant="link" className="p-0 h-auto text-orange-600 hover:text-orange-700">
                    <Link to={`/projekt/${project.slug}`} className="flex items-center gap-2">
                      Projekt Details <ArrowRight size={16} />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">Keine Projekte in dieser Kategorie gefunden.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ihr Projekt könnte das nächste sein
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Kontaktieren Sie uns für eine kostenlose Beratung und lassen Sie uns gemeinsam Ihr Projekt realisieren
          </p>
          <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700 text-white">
            <Link to="/kontakt">Jetzt Kontakt aufnehmen</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Referenzen;