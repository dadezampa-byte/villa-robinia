import React, { useState, useEffect } from 'react';
import './App.css';
import { villaData, apartments, services, attractions, reviews } from './mock';
import { translations, languages } from './translations';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './components/ui/carousel';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './components/ui/dropdown-menu';
import { ChevronDown, Star, Menu, X, Mail } from 'lucide-react';

const WhatsAppIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

function App() {
  const [selectedApartment, setSelectedApartment] = useState(apartments[0]);
  const [language, setLanguage] = useState('it');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const t = translations[language];
  const currentLanguage = languages.find(l => l.code === language);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleApartmentChange = (apartmentId) => {
    const apartment = apartments.find(apt => apt.id === apartmentId);
    if (apartment) setSelectedApartment(apartment);
  };

  const getApartmentDescription = (aptId) => {
    const keyMap = { girasole: 'girasoleDescription', orchidea: 'orchideaDescription', tulipano: 'tulipanoDescription', iris: 'irisDescription' };
    return t[keyMap[aptId]];
  };

  const getServiceTranslation = (serviceId) => {
    const nameMap = {
      piscina: { name: t.poolName, description: t.poolDescription },
      garage: { name: t.garageName, description: t.garageDescription },
      bbq: { name: t.bbqName, description: t.bbqDescription },
      vista: { name: t.viewName, description: t.viewDescription }
    };
    return nameMap[serviceId] || { name: '', description: '' };
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { id: 'home', label: t.navHome },
    { id: 'apartments', label: t.navApartments },
    { id: 'services', label: t.navServices },
    { id: 'info', label: t.navInfo },
    { id: 'attractions', label: t.navAttractions },
    { id: 'reviews', label: t.navReviews },
    { id: 'location', label: t.navLocation }
  ];

  return (
    <div className="villa-app">
      {/* Navigation Bar */}
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`} data-testid="navbar">
        <div className="navbar-container">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="navbar-logo playfair">
            VillaRobinia
          </a>
          
          <div className="navbar-links desktop-only">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="navbar-link"
                data-testid={`nav-link-${link.id}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="navbar-right">
            <DropdownMenu>
              <DropdownMenuTrigger className="language-trigger" data-testid="language-trigger">
                <span className="language-flag">{currentLanguage.flag}</span>
                <span className="language-name desktop-only-inline">{currentLanguage.name}</span>
                <ChevronDown size={16} className="language-chevron" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="language-menu">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`language-item ${language === lang.code ? 'active' : ''}`}
                    data-testid={`language-option-${lang.code}`}
                  >
                    <span className="language-flag">{lang.flag}</span>
                    <span>{lang.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <button
              className="mobile-menu-toggle mobile-only"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-menu" data-testid="mobile-menu">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="mobile-menu-link"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title playfair">{villaData.name}</h1>
          <p className="hero-description">{t.heroDescription}</p>
          <div className="hero-buttons">
            <a 
              href={villaData.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-button"
              data-testid="hero-whatsapp-button"
            >
              <WhatsAppIcon size={24} />
              {t.contactWhatsApp}
            </a>
            <a 
              href={villaData.emailLink}
              className="email-button"
              data-testid="hero-email-button"
            >
              <Mail size={22} />
              {villaData.email}
            </a>
          </div>
        </div>
      </section>

      {/* Apartments Section */}
      <section id="apartments" className="apartments-section">
        <h2 className="section-title playfair">{t.apartmentsTitle}</h2>
        <p className="section-subtitle">{t.apartmentsSubtitle}</p>
        
        <div className="apartment-selector">
          <Select onValueChange={handleApartmentChange} defaultValue={apartments[0].id}>
            <SelectTrigger className="w-full h-14 text-lg" data-testid="apartment-selector-trigger">
              <SelectValue placeholder={t.selectApartment} />
            </SelectTrigger>
            <SelectContent>
              {apartments.map((apt) => (
                <SelectItem key={apt.id} value={apt.id} className="text-lg py-3" data-testid={`apartment-option-${apt.id}`}>
                  <span className="apartment-option-content">
                    <span className="flower-emoji">{apt.flower}</span>
                    {apt.name}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="apartment-details">
          <h3 className="apartment-name playfair">
            <span className="flower-emoji-large">{selectedApartment.flower}</span>
            {selectedApartment.name}
          </h3>
          <p className="apartment-description">{getApartmentDescription(selectedApartment.id)}</p>

          <div className="apartment-gallery-carousel">
            <Carousel className="w-full max-w-5xl mx-auto">
              <CarouselContent>
                {selectedApartment.images.map((image, index) => (
                  <CarouselItem key={index}>
                    <img src={image} alt={`${selectedApartment.name} - ${index + 1}`} className="gallery-image-carousel" />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <h2 className="section-title playfair">{t.servicesTitle}</h2>
        <p className="section-subtitle">{t.servicesSubtitle}</p>
        
        <div className="services-grid">
          {services.map((service) => {
            const serviceText = getServiceTranslation(service.id);
            return (
              <div key={service.id} className="service-card" data-testid={`service-card-${service.id}`}>
                {service.gallery ? (
                  <Carousel className="w-full">
                    <CarouselContent>
                      {service.gallery.map((img, index) => (
                        <CarouselItem key={index}>
                          <img src={img} alt={`${serviceText.name} - ${index + 1}`} className="service-image" />
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-4" />
                    <CarouselNext className="right-4" />
                  </Carousel>
                ) : (
                  <img src={service.image} alt={serviceText.name} className="service-image" />
                )}
                <div className="service-content">
                  <h3 className="service-name playfair">
                    <span className="service-emoji">{service.emoji}</span>
                    {serviceText.name}
                  </h3>
                  <p className="service-description">{serviceText.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Info Section */}
      <section id="info" className="info-section" data-testid="info-section">
        <h2 className="section-title playfair">{t.infoTitle}</h2>
        <p className="section-subtitle">{t.infoSubtitle}</p>
        
        <div className="info-grid">
          <div className="info-item" data-testid="info-checkin">
            <span className="info-emoji">🕐</span>
            <span className="info-text">{t.infoCheckIn}</span>
          </div>
          <div className="info-item" data-testid="info-pets">
            <span className="info-emoji">🐾</span>
            <span className="info-text">{t.infoPets}</span>
          </div>
          <div className="info-item" data-testid="info-wifi">
            <span className="info-emoji">📶</span>
            <span className="info-text">{t.infoWifi}</span>
          </div>
          <div className="info-item" data-testid="info-ac">
            <span className="info-emoji">❄️</span>
            <span className="info-text">{t.infoAC}</span>
          </div>
          <div className="info-item" data-testid="info-garage">
            <span className="info-emoji">🚗</span>
            <span className="info-text">{t.infoGarage}</span>
          </div>
          <div className="info-item" data-testid="info-pool">
            <span className="info-emoji">🏊</span>
            <span className="info-text">{t.infoPool}</span>
          </div>
          <div className="info-item info-item-wide" data-testid="info-linen">
            <span className="info-emoji">🛏️</span>
            <span className="info-text">{t.infoLinen}</span>
          </div>
        </div>
      </section>

      {/* Attractions Section */}
      <section id="attractions" className="attractions-section" data-testid="attractions-section">
        <h2 className="section-title playfair">{t.attractionsTitle}</h2>
        <p className="section-subtitle">{t.attractionsSubtitle}</p>
        
        <div className="attractions-grid">
          {attractions.map((attraction) => {
            const attData = t[attraction.translationKey];
            return (
              <div key={attraction.id} className="attraction-card" data-testid={`attraction-${attraction.id}`}>
                <div className="attraction-image-wrapper">
                  <img src={attraction.image} alt={attData.name} className="attraction-image" />
                  <div className="attraction-icon">{attraction.icon}</div>
                </div>
                <div className="attraction-content">
                  <h3 className="attraction-name playfair">{attData.name}</h3>
                  <p className="attraction-description">{attData.description}</p>
                  <span className="attraction-distance">📍 {attData.distance}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="reviews-section" data-testid="reviews-section">
        <h2 className="section-title playfair">{t.reviewsTitle}</h2>
        <p className="section-subtitle">{t.reviewsSubtitle}</p>
        
        <div className="reviews-rating-summary">
          <div className="rating-stars">
            {[1,2,3,4,5].map(i => <Star key={i} size={28} fill="#d4a64a" color="#d4a64a" />)}
          </div>
          <div className="rating-number">5.0</div>
          <div className="rating-source">Google Reviews</div>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <div key={review.id} className="review-card" data-testid={`review-card-${review.id}`}>
              <div className="review-header">
                <div className="review-author">
                  <span className="review-flag">{review.country}</span>
                  <div>
                    <h4 className="review-name">{review.name}</h4>
                    <span className="review-date">{review.date}</span>
                  </div>
                </div>
                <div className="review-stars">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#d4a64a" color="#d4a64a" />
                  ))}
                </div>
              </div>
              <p className="review-text">"{review.text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="location-section" data-testid="location-section">
        <h2 className="section-title playfair">{t.locationTitle}</h2>
        <p className="section-subtitle">{t.locationSubtitle}</p>
        
        <div className="map-container">
          <iframe
            title="VillaRobinia Location"
            src="https://maps.google.com/maps?q=Villarobinia,Lazise&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="500"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            data-testid="google-map-iframe"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="villa-footer">
        <div className="footer-content">
          <h2 className="footer-villa-name playfair">{villaData.name}</h2>
          <p className="footer-contact">{t.footerContact}</p>
          <div className="footer-whatsapp">
            <a 
              href={villaData.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-button"
              data-testid="footer-whatsapp-button"
            >
              <WhatsAppIcon size={22} />
              {villaData.whatsappNumber}
            </a>
          </div>
          <div className="footer-copyright">
            <p>&copy; {new Date().getFullYear()} VillaRobinia. {t.footerRights}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={villaData.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        data-testid="whatsapp-float-button"
        aria-label="Contatta su WhatsApp"
      >
        <WhatsAppIcon size={32} />
        <span className="whatsapp-float-pulse"></span>
      </a>
    </div>
  );
}

export default App;
