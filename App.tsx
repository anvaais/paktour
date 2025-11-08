import React, { useState, useRef, useEffect } from 'react';
import type { Page, Tour, Event as EventType, GalleryImage } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import { TOURS, EVENTS, GALLERY_IMAGES, ICONS } from './constants';

type DurationFilter = 'All' | 'Short' | 'Medium' | 'Long';

const difficultyStyles: Record<Tour['difficulty'], string> = {
    'Moderate': 'bg-teal-600 text-white',
    'Difficult': 'bg-orange-500 text-white',
    'Strenuous': 'bg-red-600 text-white',
};

const Section: React.FC<{title: string; subtitle?: string; children: React.ReactNode; className?: string}> = ({ title, subtitle, children, className = 'py-16 md:py-24' }) => (
    <section className={`container mx-auto px-6 ${className}`}>
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">{title}</h2>
            {subtitle && <p className="mt-2 text-lg text-gray-600">{subtitle}</p>}
        </div>
        {children}
    </section>
);

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating - fullStars >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    const starIcon = (key: string | number, className: string) => (
        <svg key={key} className={`w-5 h-5 ${className}`} fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
    );

    const halfStarIcon = (key: string | number) => (
        <div key={key} className="relative">
            {starIcon('bg', 'text-gray-300')}
            <div className="absolute top-0 left-0 h-full w-1/2 overflow-hidden">
                {starIcon('fg', 'text-yellow-400')}
            </div>
        </div>
    );

    return (
        <div className="flex items-center">
            {[...Array(fullStars)].map((_, i) => starIcon(`full-${i}`, 'text-yellow-400'))}
            {hasHalfStar && halfStarIcon('half')}
            {[...Array(emptyStars)].map((_, i) => starIcon(`empty-${i}`, 'text-gray-300'))}
        </div>
    );
};

const TourCard: React.FC<{ tour: Tour, onViewDetails: (tour: Tour) => void }> = ({ tour, onViewDetails }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex(prev => (prev === 0 ? tour.imageUrls.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex(prev => (prev === tour.imageUrls.length - 1 ? 0 : prev + 1));
  };
    
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
      <div className="relative group h-56">
        <img src={tour.imageUrls[activeImageIndex]} alt={tour.title} className="w-full h-full object-cover" />

        {tour.imageUrls.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 hover:bg-opacity-60"
              aria-label="Previous image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 hover:bg-opacity-60"
              aria-label="Next image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </>
        )}

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-2">
          {tour.imageUrls.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full shadow-md transition-all duration-300 ${activeImageIndex === index ? 'bg-white scale-125' : 'bg-white/60'}`}
              aria-current={activeImageIndex === index}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{tour.title}</h3>
        <p className="text-gray-600 mb-4 flex-grow">{tour.description}</p>
        <div className="mt-auto">
          <div className="flex justify-between items-center mb-3">
              <div className="flex items-center">
                  <StarRating rating={tour.rating} />
                  <span className="text-sm text-gray-600 ml-2">{tour.rating.toFixed(1)}</span>
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${difficultyStyles[tour.difficulty]}`}>{tour.difficulty}</span>
          </div>
          <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-teal-600 bg-teal-100 px-3 py-1 rounded-full">{tour.duration}</span>
              <button onClick={() => onViewDetails(tour)} className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">View Details</button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface PackingList {
    [category: string]: string[];
}

const TourDetailModal: React.FC<{ tour: Tour; onClose: () => void; allTours: Tour[]; onSelectRelatedTour: (tour: Tour) => void; }> = ({ tour, onClose, allTours, onSelectRelatedTour }) => {
    const [bookingInfo, setBookingInfo] = useState({
        name: '',
        email: '',
        phone: '',
        travelers: '1',
    });
    const modalContentRef = useRef<HTMLDivElement>(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    // Scroll to top and reset image when tour changes
    useEffect(() => {
        if (modalContentRef.current) {
            modalContentRef.current.scrollTop = 0;
        }
        setActiveImageIndex(0);
    }, [tour]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setBookingInfo(prevState => ({ ...prevState, [name]: value }));
    };

    const handleBookingSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Booking Submitted:", { tour: tour.title, ...bookingInfo });
        alert("Thank you for your booking! We will contact you shortly.");
        onClose();
    };

    const getPackingList = (tour: Tour): PackingList => {
        const duration = parseInt(tour.duration);
        
        // Base list for all tours
        let packingList: PackingList = {
            'Essentials': [
                'Sunscreen, sunglasses, and a sun hat',
                'Personal first-aid kit (with moleskin for blisters)',
                'Water bottle or hydration bladder (at least 1.5L)',
                'Headlamp or flashlight with extra batteries',
                'Personal toiletries and medications',
                'Power bank for charging devices',
            ],
            'Clothing & Footwear': [
                'Broken-in, waterproof hiking boots with good ankle support',
                'Comfortable shoes or sandals for evenings',
                'Moisture-wicking base layers (wool or synthetic)',
                'Trekking shirts/t-shirts',
                'Fleece or mid-layer jacket',
                'Waterproof and windproof outer jacket',
                'Convertible trekking pants',
                'Several pairs of wool or synthetic hiking socks',
                'Warm hat (beanie) and gloves',
            ],
            'Gear & Optional': [
                'Daypack (25-35L) for daily essentials',
                'Camera, extra batteries, and memory cards',
                'Book or e-reader',
                'Journal and pen',
                'Snacks (energy bars, nuts)',
            ],
        };

        if (duration <= 15) { // Shorter cultural tours (e.g., Hunza)
            packingList['Clothing & Footwear'] = [
                'Comfortable walking shoes or trainers',
                'Sandals for relaxing',
                'Light layers (t-shirts, long sleeves)',
                'A light fleece or jacket for evenings',
                'Comfortable trousers or pants',
                'A couple of pairs of walking socks',
                'Waterproof jacket (just in case)',
            ];
            packingList['Gear & Optional'][0] = 'Small backpack for day trips';
        } else { // Longer treks & expeditions
            packingList['Gear & Optional'].unshift('Trekking poles');
            packingList['Gear & Optional'].unshift('Gaiters to keep snow/debris out of boots');
            packingList['Clothing & Footwear'].push('Down or synthetic insulated jacket for cold nights');
            packingList['Gear & Optional'].push('Sleeping bag rated for cold temperatures (0°C to -10°C)');
        }

        if (duration > 30) { // Expeditions (G1/G2)
            packingList['Gear & Optional'] = packingList['Gear & Optional'].filter(item => !item.startsWith('Sleeping bag'));
            packingList['Gear & Optional'].push('4-season expedition-grade sleeping bag (-20°C or lower)');
            packingList['Clothing & Footwear'].push('High-altitude mountaineering boots');
            packingList['Gear & Optional'].push('Crampons and ice axe (rentals often available)');
            packingList['Gear & Optional'].push('Climbing harness, helmet, and essential hardware');
            packingList['Clothing & Footwear'].push('Down suit or very heavy down jacket and pants for summit days');
        }

        return packingList;
    };
    
    const packingList = getPackingList(tour);
    
    const currentDuration = parseInt(tour.duration);
    const relatedTours = allTours
        .filter(t => t.id !== tour.id)
        .sort((a, b) => {
            const durationA = parseInt(a.duration);
            const durationB = parseInt(b.duration);
            const diffA = Math.abs(durationA - currentDuration);
            const diffB = Math.abs(durationB - currentDuration);
            return diffA - diffB;
        })
        .slice(0, 3);
        
    const handlePrevImage = () => {
        setActiveImageIndex(prev => (prev === 0 ? tour.imageUrls.length - 1 : prev - 1));
    };

    const handleNextImage = () => {
        setActiveImageIndex(prev => (prev === tour.imageUrls.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 transition-opacity duration-300" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
                <header className="p-4 border-b flex justify-between items-center sticky top-0 bg-white z-10">
                    <h3 className="text-2xl font-bold text-gray-800">{tour.title}</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-3xl font-light">&times;</button>
                </header>
                <div ref={modalContentRef} className="overflow-y-auto scrollbar-hide">
                    <div className="relative group">
                      <img src={tour.imageUrls[activeImageIndex]} alt={`${tour.title} - image ${activeImageIndex + 1}`} className="w-full h-72 object-cover" />
                      <button onClick={handlePrevImage} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 focus:outline-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                      </button>
                      <button onClick={handleNextImage} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 focus:outline-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      </button>
                    </div>
                    <div className="flex space-x-2 p-2 bg-gray-100 overflow-x-auto scrollbar-hide">
                        {tour.imageUrls.map((url, index) => (
                            <img 
                                key={index} 
                                src={url} 
                                alt={`thumbnail ${index + 1}`}
                                onClick={() => setActiveImageIndex(index)}
                                className={`w-24 h-16 object-cover rounded-md cursor-pointer border-2 flex-shrink-0 ${activeImageIndex === index ? 'border-teal-600' : 'border-transparent'} transition-all`}
                            />
                        ))}
                    </div>

                    <div className="p-6">
                        <p className="text-gray-700 mb-6 text-lg">{tour.description}</p>
                        
                        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mb-8 p-4 bg-gray-50 rounded-lg border">
                            <div className="flex items-center gap-2" title="Rating">
                                <StarRating rating={tour.rating} />
                                <span className="font-medium text-gray-700">{tour.rating.toFixed(1)} / 5.0</span>
                            </div>
                            <div className="flex items-center gap-2" title="Duration">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.414L11 10.586V6z" clipRule="evenodd" />
                                </svg>
                                <span className="font-semibold text-gray-700">{tour.duration}</span>
                            </div>
                            <div className="flex items-center" title="Difficulty">
                                <span className={`font-bold px-3 py-1 rounded-full text-sm ${difficultyStyles[tour.difficulty]}`}>
                                    {tour.difficulty}
                                </span>
                            </div>
                        </div>

                        <h4 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Day-by-Day Itinerary</h4>
                        <div className="space-y-4 mb-8">
                            {tour.itinerary.map(item => (
                                <div key={item.day} className="flex items-start">
                                    <div className="bg-teal-600 text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center font-bold mr-4">{item.day}</div>
                                    <p className="text-gray-700 flex-1">{item.description}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mb-8">
                            <h4 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">What to Pack</h4>
                            <p className="text-gray-600 mb-6">
                                Packing for Northern Pakistan requires preparation for a range of conditions. Weather in the mountains can change quickly, with warm sunny days and cold nights. Layering is key. Here’s a suggested list based on your tour:
                            </p>
                            <div className="space-y-6">
                                {Object.entries(packingList).map(([category, items]) => (
                                    items.length > 0 && <div key={category}>
                                        <h5 className="font-bold text-lg text-gray-800 mb-2">{category}</h5>
                                        <ul className="list-disc list-inside space-y-1 text-gray-700 pl-2 columns-1 md:columns-2">
                                            {items.map(item => <li key={item}>{item}</li>)}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <h4 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Book This Tour</h4>
                        <form onSubmit={handleBookingSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                    <input type="text" name="name" id="name" required value={bookingInfo.name} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"/>
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                    <input type="email" name="email" id="email" required value={bookingInfo.email} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"/>
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                                    <input type="tel" name="phone" id="phone" required value={bookingInfo.phone} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"/>
                                </div>
                                <div>
                                    <label htmlFor="travelers" className="block text-sm font-medium text-gray-700">Number of Travelers</label>
                                    <input type="number" name="travelers" id="travelers" min="1" required value={bookingInfo.travelers} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"/>
                                </div>
                            </div>
                            <button type="submit" className="w-full bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition-colors">Submit Booking</button>
                        </form>
                        
                        <div className="mt-10">
                            <h4 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Related Tours</h4>
                             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {relatedTours.map(rt => (
                                    <div key={rt.id} onClick={() => onSelectRelatedTour(rt)} className="cursor-pointer group">
                                        <img src={rt.imageUrls[0]} alt={rt.title} className="w-full h-32 object-cover rounded-lg mb-2 group-hover:opacity-80 transition-opacity duration-300" />
                                        <h5 className="font-semibold text-gray-800 group-hover:text-teal-600 transition-colors">{rt.title}</h5>
                                        <p className="text-sm text-gray-500">{rt.duration}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const EventCard: React.FC<{ event: EventType }> = ({ event }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <img src={event.imageUrl} alt={event.title} className="w-full h-64 object-cover" />
        <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{event.title}</h3>
            <p className="text-gray-600">{event.description}</p>
        </div>
    </div>
);

const HomePage: React.FC<{ onViewDetails: (tour: Tour) => void }> = ({ onViewDetails }) => (
  <>
    <div className="relative h-[70vh] text-white">
      <img src="https://images.unsplash.com/photo-1596238295802-4e5b310d32c0?q=80&w=1920&auto=format&fit=crop" alt="The iconic Passu Cones in Hunza Valley" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">Discover the Majestic North</h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl">Your adventure into the heart of Pakistan's breathtaking landscapes begins with Paktour.</p>
          <a href="#tours" className="mt-8 inline-block bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform duration-300 transform hover:scale-105">
            Explore Tours
          </a>
        </div>
      </div>
    </div>
    <Section title="Why Paktour?">
      <div className="grid md:grid-cols-3 gap-8 text-center">
        <div>
          <h3 className="text-xl font-bold mb-2">Expert Local Guides</h3>
          <p>Our guides are passionate locals who know the mountains, culture, and stories like the back of their hand.</p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2">Unforgettable Adventures</h3>
          <p>From challenging treks to serene cultural tours, we craft experiences that create memories for a lifetime.</p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2">Safety First</h3>
          <p>Your safety is our top priority. We use top-notch equipment and follow stringent safety protocols.</p>
        </div>
      </div>
    </Section>
    <Section title="Featured Expeditions" className="bg-gray-50">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TOURS.slice(0, 3).map(tour => <TourCard key={tour.id} tour={tour} onViewDetails={onViewDetails} />)}
        </div>
    </Section>
  </>
);

const ToursPage: React.FC<{
    onViewDetails: (tour: Tour) => void;
    durationFilter: DurationFilter;
    onFilterChange: (filter: DurationFilter) => void;
}> = ({ onViewDetails, durationFilter, onFilterChange }) => {
    const filters: { key: DurationFilter; label: string }[] = [
        { key: 'All', label: 'All' },
        { key: 'Short', label: 'Short (1-7 Days)' },
        { key: 'Medium', label: 'Medium (8-15 Days)' },
        { key: 'Long', label: 'Long (16+ Days)' },
    ];

    const filteredTours = TOURS.filter(tour => {
        if (durationFilter === 'All') return true;
        const duration = parseInt(tour.duration);
        if (isNaN(duration)) return false;

        switch (durationFilter) {
            case 'Short':
                return duration >= 1 && duration <= 7;
            case 'Medium':
                return duration >= 8 && duration <= 15;
            case 'Long':
                return duration >= 16;
            default:
                return true;
        }
    });

    return (
        <Section title="Tours & Expeditions" subtitle="Choose your next great adventure.">
            <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12">
                {filters.map(filter => (
                    <button
                        key={filter.key}
                        onClick={() => onFilterChange(filter.key)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm ${
                            durationFilter === filter.key
                                ? 'bg-teal-600 text-white scale-105 shadow-lg'
                                : 'bg-white text-gray-700 hover:bg-gray-100 hover:scale-105'
                        }`}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>

            {filteredTours.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredTours.map(tour => <TourCard key={tour.id} tour={tour} onViewDetails={onViewDetails} />)}
                </div>
            ) : (
                <div className="text-center py-10">
                    <p className="text-gray-600 text-lg">No tours match the selected filter.</p>
                </div>
            )}
        </Section>
    );
};

const EventsPage: React.FC = () => (
    <Section title="Cultural Festivals & Events" subtitle="Experience the vibrant traditions of Northern Pakistan.">
        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {EVENTS.map(event => <EventCard key={event.id} event={event} />)}
        </div>
    </Section>
);

const GalleryPage: React.FC = () => (
    <Section title="Gallery" subtitle="A glimpse into the beauty that awaits.">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {GALLERY_IMAGES.map((img: GalleryImage) => (
                <figure key={img.id} className="break-inside-avoid relative group overflow-hidden rounded-lg shadow-lg cursor-pointer">
                    <img 
                        src={img.src} 
                        alt={img.alt} 
                        className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    <figcaption className="absolute bottom-0 left-0 p-4 text-white text-sm font-medium w-full">
                        {img.alt}
                    </figcaption>
                </figure>
            ))}
        </div>
    </Section>
);

const ContactPage: React.FC = () => (
    <Section title="Get in Touch" subtitle="We'd love to hear from you. Plan your trip today!">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 bg-white p-8 rounded-lg shadow-lg">
            <div>
                <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
                <p className="mb-2"><strong>Email:</strong> contact@paktour.com</p>
                <p className="mb-2"><strong>Phone:</strong> +92 123 4567890</p>
                <p className="mb-2"><strong>Address:</strong> Skardu, Gilgit-Baltistan, Pakistan</p>
            </div>
            <form>
                <div className="mb-4">
                    <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Name</label>
                    <input type="text" id="name" className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500" />
                </div>
                <div className="mb-4">
                    <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email</label>
                    <input type="email" id="email" className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500" />
                </div>
                <div className="mb-4">
                    <label htmlFor="message" className="block text-gray-700 font-bold mb-2">Message</label>
                    <textarea id="message" rows={4} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"></textarea>
                </div>
                <button type="submit" className="w-full bg-teal-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-700 transition-colors">Send Message</button>
            </form>
        </div>
    </Section>
);


function App() {
  const [activeSection, setActiveSection] = useState<Page>('Home');
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('All');
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  
  const sections: Record<Page, React.RefObject<HTMLDivElement>> = {
    Home: useRef<HTMLDivElement>(null),
    Tours: useRef<HTMLDivElement>(null),
    Events: useRef<HTMLDivElement>(null),
    Gallery: useRef<HTMLDivElement>(null),
    Contact: useRef<HTMLDivElement>(null),
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.4,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const pageName = entry.target.id.charAt(0).toUpperCase() + entry.target.id.slice(1);
          setActiveSection(pageName as Page);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    Object.values(sections).forEach(ref => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      Object.values(sections).forEach(ref => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);
  
  useEffect(() => {
    if (selectedTour) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedTour]);

  const handleViewDetails = (tour: Tour) => setSelectedTour(tour);
  const handleCloseModal = () => setSelectedTour(null);

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col font-sans">
      <Header activeSection={activeSection} />
      <main className="flex-grow">
        <div id="home" ref={sections.Home}>
            <HomePage onViewDetails={handleViewDetails} />
        </div>
        <div id="tours" ref={sections.Tours}>
            <ToursPage 
              onViewDetails={handleViewDetails} 
              durationFilter={durationFilter}
              onFilterChange={setDurationFilter}
            />
        </div>
        <div id="events" ref={sections.Events}>
            <EventsPage />
        </div>
        <div id="gallery" ref={sections.Gallery}>
            <GalleryPage />
        </div>
        <div id="contact" ref={sections.Contact}>
            <ContactPage />
        </div>
      </main>
      <a
        href="https://wa.me/923555121898"
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-24 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 ease-in-out transform hover:scale-110 z-50 ${isChatbotOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        aria-label="Contact us on WhatsApp"
      >
        {ICONS.whatsapp}
      </a>
      <Chatbot isOpen={isChatbotOpen} setIsOpen={setIsChatbotOpen} />
      <Footer />
      {selectedTour && <TourDetailModal tour={selectedTour} onClose={handleCloseModal} allTours={TOURS} onSelectRelatedTour={handleViewDetails} />}
    </div>
  );
}

export default App;
