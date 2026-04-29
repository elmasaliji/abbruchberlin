import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle
} from 'lucide-react';

export const companyInfo = {
  name: "MMG Facility Management GmbH",
  tagline: "Abbruch Berlin – Professionelle Abbrucharbeiten | Über 20 Jahre Erfahrung",
  phone: "+49 30 218 025 82",
  email: "info@abbruchberlin.de",
  address: "Straußstraße 6, 12307 Berlin",
  hours: "Mo-Fr: 07:00 - 18:00 Uhr",
  logo: "https://cdn-ildkhdd.nitrocdn.com/tEBVUunlYjxwwBYteCMxDtviPivizkpl/assets/images/optimized/rev-d006b39/abbruchberlin.de/wp-content/uploads/2024/10/MMG-Facility-Abbruchberlin.png",
  motto: "Vertrauen durch Verlässlichkeit"
};

const Kontakt = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: 'Nachricht gesendet!',
      description: 'Vielen Dank für Ihre Anfrage. Wir melden uns in Kürze bei Ihnen.'
    });
    setFormData({ name: '', email: '', phone: '', company: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Adresse',
      content: companyInfo.address
    },
    {
      icon: Phone,
      title: 'Telefon',
      content: companyInfo.phone,
      link: `tel:${companyInfo.phone.replace(/\s/g, '')}`
    },
    {
      icon: Mail,
      title: 'E-Mail',
      content: companyInfo.email,
      link: `mailto:${companyInfo.email}`
    },
    {
      icon: Clock,
      title: 'Öffnungszeiten',
      content: companyInfo.hours
    }
  ];

  const reasons = [
    'Schnelle Reaktionszeit - Antwort innerhalb von 24 Stunden',
    'Kostenlose und unverbindliche Erstberatung',
    'Individuelle Lösungen für Ihr Projekt',
    'Transparente Angebote ohne versteckte Kosten'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${companyInfo.logo})` }}
        />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Kontakt</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            {companyInfo.tagline}
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon size={28} className="text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{info.title}</h3>
                    {info.link ? (
                      <a href={info.link} className="text-orange-600 hover:text-orange-700 font-medium">
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-gray-600 whitespace-pre-line">{info.content}</p>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Schreiben Sie uns</span>
                <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">
                  Anfrage senden
                </h2>
                <p className="text-gray-600 text-lg">
                  Füllen Sie das Formular aus und wir melden uns innerhalb von 24 Stunden bei Ihnen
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
                          placeholder="Ihr Name"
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
                          placeholder="ihre@email.de"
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
                          placeholder={companyInfo.phone}
                        />
                      </div>
                      <div>
                        <Label htmlFor="company">Firma</Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="mt-2"
                          placeholder="Firmenname (optional)"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="subject">Betreff *</Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="mt-2"
                        placeholder="Worum geht es?"
                      />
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
                        placeholder="Beschreiben Sie Ihr Anliegen oder Projekt..."
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-orange-600 hover:bg-orange-700 text-white text-lg py-6"
                    >
                      <Send size={20} className="mr-2" />
                      Nachricht senden
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Contact */}
              <Card className="border-2 border-orange-600 shadow-xl">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Direkter Kontakt</h3>
                  <p className="text-gray-600 mb-6">
                    Bevorzugen Sie den direkten Kontakt? Rufen Sie uns an!
                  </p>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Telefon:</p>
                      <a href={`tel:${companyInfo.phone.replace(/\s/g, '')}`} className="text-2xl font-bold text-orange-600 hover:text-orange-700">
                        {companyInfo.phone}
                      </a>
                    </div>
                    <div className="border-t pt-4">
                      <p className="text-sm text-gray-600 mb-1">E-Mail:</p>
                      <a href={`mailto:${companyInfo.email}`} className="text-orange-600 hover:text-orange-700 font-medium">
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Why Contact Us */}
              <Card className="bg-gradient-to-br from-gray-50 to-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Warum uns kontaktieren?</h3>
                  <ul className="space-y-3">
                    {reasons.map((reason, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={18} />
                        <span className="text-gray-700 text-sm">{reason}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Emergency Contact */}
              <Card className="bg-gradient-to-br from-orange-600 to-orange-700 text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">Notfall?</h3>
                  <p className="text-gray-100 mb-4">
                    Bei dringenden Anliegen erreichen Sie uns auch außerhalb der Geschäftszeiten
                  </p>
                  <a href={`tel:${companyInfo.phone.replace(/\s/g, '')}`} className="inline-block bg-white text-orange-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                    Notfall-Hotline
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">So finden Sie uns</h2>
            <p className="text-gray-600 text-lg">
              {companyInfo.name} - Ihr Partner in Berlin und Brandenburg
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <Card className="border-none shadow-2xl overflow-hidden">
              <div className="h-96 bg-gray-200 flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <MapPin size={48} className="mx-auto mb-4 text-orange-600" />
                  <p className="text-lg font-semibold">{companyInfo.address.split(',')[0]}</p>
                  <p className="text-lg">{companyInfo.address.split(',')[1]}</p>
                  <p className="mt-4 text-sm">(Google Maps Integration würde hier eingefügt)</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Kontakt;