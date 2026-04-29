import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';
import {
  Briefcase,
  Users,
  TrendingUp,
  Award,
  Heart,
  GraduationCap,
  DollarSign,
  Clock,
  CheckCircle
} from 'lucide-react';

const Karriere = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    toast({
      title: 'Bewerbung gesendet!',
      description: 'Vielen Dank für Ihre Bewerbung. Wir melden uns in Kürze bei Ihnen.'
    });
    setFormData({ name: '', email: '', phone: '', position: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const benefits = [
    {
      icon: DollarSign,
      title: 'Attraktive Vergütung',
      description: 'Leistungsgerechte Bezahlung und zusätzliche Prämien'
    },
    {
      icon: TrendingUp,
      title: 'Karriereentwicklung',
      description: 'Individuelle Förderung und Weiterbildungsmöglichkeiten'
    },
    {
      icon: Users,
      title: 'Starkes Team',
      description: 'Arbeiten in einem motivierten und kollegialen Team'
    },
    {
      icon: Award,
      title: 'Moderne Ausstattung',
      description: 'Arbeit mit neuester Technik und modernstem Equipment'
    },
    {
      icon: Clock,
      title: 'Geregelte Arbeitszeiten',
      description: 'Planbare Arbeitszeiten und faire Überstundenregelung'
    },
    {
      icon: Heart,
      title: 'Sozialleistungen',
      description: 'Betriebliche Altersvorsorge und Gesundheitsangebote'
    }
  ];

  const openPositions = [
    {
      title: 'Baumaschinenführer (m/w/d)',
      type: 'Vollzeit',
      location: 'Berlin',
      description: 'Für den Einsatz unserer Abbruchbagger und Radlader suchen wir erfahrene Maschinenführer'
    },
    {
      title: 'Bauleiter Abbruch (m/w/d)',
      type: 'Vollzeit',
      location: 'Berlin / Brandenburg',
      description: 'Erfahrener Bauleiter zur Leitung und Koordination unserer Abbruchprojekte'
    },
    {
      title: 'Bauhelfer / Abbruchhelfer (m/w/d)',
      type: 'Vollzeit',
      location: 'Berlin',
      description: 'Unterstützung bei Abbruch- und Rückbauarbeiten, Quereinsteiger willkommen'
    },
    {
      title: 'LKW-Fahrer (m/w/d)',
      type: 'Vollzeit',
      location: 'Berlin / Brandenburg',
      description: 'Für den Transport von Baumaterialien und Abfällen'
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Karriere bei MMG</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Werden Sie Teil unseres erfolgreichen Teams und gestalten Sie Ihre Zukunft mit uns
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Arbeiten bei MMG</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Ihre Vorteile bei uns
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Wir bieten mehr als nur einen Job - wir bieten eine Karriere mit Perspektive
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon size={32} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Offene Stellen</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Aktuelle Stellenangebote
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Finden Sie die passende Position für Ihre Karriere
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {openPositions.map((position, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{position.title}</h3>
                      <div className="flex flex-wrap gap-3 mb-3">
                        <span className="bg-orange-100 text-orange-600 text-sm font-medium px-3 py-1 rounded-full">
                          {position.type}
                        </span>
                        <span className="bg-gray-100 text-gray-600 text-sm font-medium px-3 py-1 rounded-full">
                          {position.location}
                        </span>
                      </div>
                      <p className="text-gray-600">{position.description}</p>
                    </div>
                    <div className="flex-shrink-0">
                      <Button className="bg-orange-600 hover:bg-orange-700 text-white w-full md:w-auto">
                        Jetzt bewerben
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Initiativbewerbung</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
                Keine passende Stelle gefunden?
              </h2>
              <p className="text-xl text-gray-600">
                Senden Sie uns Ihre Initiativbewerbung - wir freuen uns auf Sie!
              </p>
            </div>

            <Card className="border-2 border-gray-200 shadow-xl">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">E-Mail *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone">Telefon</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="position">Gewünschte Position</Label>
                      <Input
                        id="position"
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Ihre Nachricht *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="mt-2"
                      placeholder="Erzählen Sie uns etwas über sich und Ihre Motivation..."
                    />
                  </div>

                  <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white text-lg py-6">
                    Bewerbung absenden
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What We Look For */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Das zeichnet Sie aus
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-l-4 border-l-orange-600">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Einsatzbereitschaft</h3>
                      <p className="text-gray-600 text-sm">Sie sind motiviert und bringen sich aktiv ein</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-600">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Teamfähigkeit</h3>
                      <p className="text-gray-600 text-sm">Sie arbeiten gerne im Team und unterstützen Kollegen</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-600">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Zuverlässigkeit</h3>
                      <p className="text-gray-600 text-sm">Auf Sie kann man sich verlassen</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-600">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Lernbereitschaft</h3>
                      <p className="text-gray-600 text-sm">Sie möchten sich weiterentwickeln und Neues lernen</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Karriere;