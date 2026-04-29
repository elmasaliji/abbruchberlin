import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, MapPin, Calendar, ArrowRight } from 'lucide-react';

const ProjectsCarousel = ({ projects, title = "Unsere Referenzen", showAll = false }) => {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const displayProjects = showAll ? projects : projects.slice(0, 6);

  return (
    <div className="relative">
      <div className="text-center mb-12">
        <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Unsere Erfolge</span>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
          {title}
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Über 500 erfolgreich ausgeführte Projekte in Berlin und Brandenburg
        </p>
      </div>

      <div className="relative group">
        {/* Navigation Buttons */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100 hover:scale-110"
          style={{ backgroundColor: 'rgba(10, 152, 202, 0.95)' }}
        >
          <ChevronLeft size={24} className="text-white" />
        </button>

        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100 hover:scale-110"
          style={{ backgroundColor: 'rgba(10, 152, 202, 0.95)' }}
        >
          <ChevronRight size={24} className="text-white" />
        </button>

        {/* Scrollable Container */}
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-6 pb-4 scroll-smooth hide-scrollbar snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {displayProjects.map((project) => (
            <div key={project.id} className="flex-shrink-0 w-[350px] snap-center">
              <Card className="group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="text-white text-xs font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: 'rgba(10, 152, 202, 0.95)' }}>
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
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
                  <p className="text-gray-600 mb-2 text-sm">{project.description}</p>
                  {project.area && (
                    <p className="text-sm font-semibold text-gray-700 mb-4">Fläche: {project.area}</p>
                  )}
                  <Button asChild variant="link" className="p-0 h-auto text-blue-600 hover:text-blue-700">
                    <Link to={`/projekt/${project.slug}`} className="flex items-center gap-2">
                      Details ansehen <ArrowRight size={16} />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {!showAll && (
        <div className="text-center mt-12">
          <Button asChild size="lg" style={{ backgroundColor: 'rgba(10, 152, 202, 0.95)' }} className="text-white hover:opacity-90">
            <Link to="/referenzen">Alle Referenzen ansehen</Link>
          </Button>
        </div>
      )}

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default ProjectsCarousel;
