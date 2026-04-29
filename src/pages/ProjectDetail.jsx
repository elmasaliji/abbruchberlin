import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { projects } from '../data/mockData';
import { MapPin, Calendar, Building2, CheckCircle, ArrowLeft } from 'lucide-react';

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Projekt nicht gefunden</h1>
          <Button asChild>
            <Link to="/referenzen">Zurück zu Referenzen</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Mock detailed project information
  const projectDetails = {
    client: project.category === 'Gesundheitswesen' ? 'Vivantes Netzwerk für Gesundheit' : 'Privater Bauträger',
    duration: '6 Monate',
    area: '5.000 m²',
    challenges: [
      'Abbruch während des laufenden Betriebs',
      'Schadstoffsanierung notwendig',
      'Enge Terminvorgaben',
      'Beschädigte angrenzende Strukturen vermeiden'
    ],
    services: [
      'Komplette Entkernungsarbeiten',
      'Asbestsanierung nach TRGS 519',
      'Selektiver Rückbau',
      'Entsorgung und Recycling',
      'Baugrobreinigung',
      'Abschließende Baufeinreinigung'
    ],
    results: [
      'Termingerechte Fertigstellung',
      'Einhaltung aller Sicherheitsstandards',
      'Keine Störung des laufenden Betriebs',
      'Recyclingquote von über 85%',
      'Vollständige Kundenzufriedenheit'
    ]
  };

  const relatedProjects = projects
    .filter(p => p.id !== project.id && p.category === project.category)
    .slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${project.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
        </div>
        <div className="relative container mx-auto px-4 pb-12">
          <Link to="/referenzen" className="inline-flex items-center gap-2 text-white mb-6 hover:text-orange-400 transition-colors">
            <ArrowLeft size={20} />
            <span>Zurück zu allen Projekten</span>
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-full">
              {project.category}
            </span>
            <span className="bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-4 py-2 rounded-full">
              {project.year}
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">{project.title}</h1>
          <div className="flex items-center gap-6 text-white text-lg">
            <div className="flex items-center gap-2">
              <MapPin size={20} />
              <span>{project.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={20} />
              <span>{project.year}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Info */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Projektübersicht</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {project.description} Dieses Projekt stellte besondere Anforderungen an unsere Expertise und Erfahrung. 
                  Mit modernster Technik und einem erfahrenen Team konnten wir alle Herausforderungen erfolgreich meistern 
                  und das Projekt termingerecht sowie im Budgetrahmen abschließen.
                </p>
              </div>

              {/* Challenges */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Herausforderungen</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projectDetails.challenges.map((challenge, index) => (
                    <Card key={index} className="border-l-4 border-l-orange-600">
                      <CardContent className="p-4">
                        <p className="text-gray-700">{challenge}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Services */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Erbrachte Leistungen</h2>
                <div className="space-y-3">
                  {projectDetails.services.map((service, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={20} />
                      <span className="text-gray-700">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Results */}
              <div className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-xl">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Projektergebnis</h2>
                <div className="space-y-3">
                  {projectDetails.results.map((result, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={20} />
                      <span className="text-gray-700 font-medium">{result}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <Card className="sticky top-24 border-2 border-orange-600 shadow-xl">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Projekt-Details</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Auftraggeber</p>
                      <p className="text-lg font-semibold text-gray-900">{projectDetails.client}</p>
                    </div>
                    <div className="border-t pt-4">
                      <p className="text-sm text-gray-600 mb-1">Projektdauer</p>
                      <p className="text-lg font-semibold text-gray-900">{projectDetails.duration}</p>
                    </div>
                    <div className="border-t pt-4">
                      <p className="text-sm text-gray-600 mb-1">Projektfläche</p>
                      <p className="text-lg font-semibold text-gray-900">{projectDetails.area}</p>
                    </div>
                    <div className="border-t pt-4">
                      <p className="text-sm text-gray-600 mb-1">Standort</p>
                      <p className="text-lg font-semibold text-gray-900">{project.location}</p>
                    </div>
                    <div className="border-t pt-4">
                      <p className="text-sm text-gray-600 mb-1">Fertigstellung</p>
                      <p className="text-lg font-semibold text-gray-900">{project.year}</p>
                    </div>
                  </div>
                  <div className="mt-8 pt-8 border-t">
                    <Button asChild className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                      <Link to="/kontakt">Ähnliches Projekt planen</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Ähnliche Projekte</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((relatedProject) => (
                <Card key={relatedProject.id} className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={relatedProject.image}
                      alt={relatedProject.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-xl font-bold">{relatedProject.title}</h3>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-gray-600 text-sm mb-4">{relatedProject.description}</p>
                    <Button asChild variant="link" className="p-0 h-auto text-orange-600">
                      <Link to={`/projekt/${relatedProject.slug}`}>Details ansehen</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProjectDetail;