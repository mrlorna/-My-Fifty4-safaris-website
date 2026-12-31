import React, { useState, useEffect, useMemo } from 'react';
import { TourPackage, TOURS_DATA } from '../data/toursData';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { PageView } from '../types';
import {
  ChevronDown,
  ChevronUp,
  Star,
  ArrowRight,
  Users
} from 'lucide-react';

interface DestinationsPageProps {
  tours: TourPackage[];
  onSelectTour: (tourId: string) => void;
  onOpenTailorTrip: () => void;
  initialSelectedId?: string;
}

export const DestinationsPage: React.FC<DestinationsPageProps> = ({
  tours,
  onSelectTour,
  onOpenTailorTrip,
  initialSelectedId
}) => {
  const [selectedCountry, setSelectedCountry] = useState<string>(initialSelectedId || 'all');
  const [selectedTripTypes, setSelectedTripTypes] = useState<string[]>([]);
  const [expandedReviews, setExpandedReviews] = useState<Record<number, boolean>>({});

  // Accordion toggle states
  const [destOpen, setDestOpen] = useState(true);
  const [tripTypeOpen, setTripTypeOpen] = useState(true);

  // Sync initialSelectedId from external navigation clicks (e.g. nav dropdown or home page grid)
  useEffect(() => {
    if (initialSelectedId) {
      setSelectedCountry(initialSelectedId);
    }
  }, [initialSelectedId]);

  // Comprehensive destinations package list
  const DESTINATION_PACKAGES = [
    {
      id: 'gorillas-savannah-uganda',
      title: 'Classic Gorillas & Savannah',
      duration: '10 Days 9 Nights',
      durationDays: 10,
      route: 'Entebbe ~ Bwindi ~ Queen Elizabeth ~ Kibale',
      isBestSeller: true,
      countryKey: 'uganda',
      countryName: 'Uganda',
      tripType: 'Private Tour',
      image: '/assets/aistudio/UgandaKPF_8920_bewerkt-Kim-Paffen_4ef9734a.jpg',
      objectPosition: 'object-[center_80%]'
    },
    {
      id: 'serengeti-mara-migration',
      title: 'Serengeti & Mara Migration',
      duration: '12 Days 11 Nights',
      durationDays: 12,
      route: 'Nairobi ~ Masai Mara ~ Serengeti ~ Ngorongoro',
      isBestSeller: true,
      countryKey: 'tanzania',
      countryName: 'Tanzania',
      tripType: 'Private Tour',
      image: '/assets/aistudio/9a2d2407dc4d91c97dc4b811f89834d8_1026e28f.jpg',
      objectPosition: 'object-[center_65%]'
    },
    {
      id: 'queen-elizabeth-wildlife',
      title: 'Queen Elizabeth & Kazinga Safari',
      duration: '8 Days 7 Nights',
      durationDays: 8,
      route: 'Kampala ~ Queen Elizabeth ~ Ishasha ~ Kazinga',
      isBestSeller: false,
      countryKey: 'uganda',
      countryName: 'Uganda',
      tripType: 'Group Tour',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.24_b621a8a6.jpeg'
    },
    {
      id: 'rwanda-primate-sanctuary',
      title: 'Rwanda Volcanoes & Canopy',
      duration: '7 Days 6 Nights',
      durationDays: 7,
      route: 'Kigali ~ Volcanoes ~ Nyungwe ~ Lake Kivu',
      isBestSeller: true,
      countryKey: 'rwanda',
      countryName: 'Rwanda',
      tripType: 'Private Tour',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.28_4acce011.jpeg'
    },
    {
      id: 'kenya-iconic-savannah',
      title: 'Masai Mara & Amboseli Horizons',
      duration: '9 Days 8 Nights',
      durationDays: 9,
      route: 'Nairobi ~ Amboseli ~ Lake Nakuru ~ Masai Mara',
      isBestSeller: true,
      countryKey: 'kenya',
      countryName: 'Kenya',
      tripType: 'Private Tour',
      image: '/assets/aistudio/82989eb333f5ba23e4fb026527b2cbe7_12656682.jpg',
      objectPosition: 'object-[center_18%]'
    },
    {
      id: 'murchison-nile-falls',
      title: 'Murchison Falls Explorer',
      duration: '6 Days 5 Nights',
      durationDays: 6,
      route: 'Kampala ~ Ziwa Rhinos ~ Nile Falls ~ Albert Delta',
      isBestSeller: false,
      countryKey: 'uganda',
      countryName: 'Uganda',
      tripType: 'Group Tour',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.44_d27ead9b.jpeg'
    },
    {
      id: 'zanzibar-bush-beach',
      title: 'Serengeti Wildlife & Zanzibar Coast',
      duration: '11 Days 10 Nights',
      durationDays: 11,
      route: 'Arusha ~ Serengeti ~ Ngorongoro ~ Zanzibar Sands',
      isBestSeller: true,
      countryKey: 'zanzibar',
      countryName: 'Zanzibar & Coast',
      tripType: 'Private Tour',
      image: '/src/assets/images/zanzibar_swimming_snorkeling_1794315665581.jpg'
    },
    {
      id: 'nepal-khopra-dada-trek',
      title: 'Khopra Dada Trek & Himalayan Ridges',
      duration: '9 Days 8 Nights',
      durationDays: 9,
      route: 'Kathmandu ~ Pokhara ~ 4x4 Ridge Trail ~ Khopra Dada (3,660m)',
      isBestSeller: true,
      countryKey: 'nepal',
      countryName: 'Nepal',
      tripType: 'Group Tour',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_16.24.49__2__fbc6640b.jpeg'
    },
    {
      id: 'nepal-kathmandu-cultural-exchange',
      title: 'Kathmandu Cultural Exchange & Temples',
      duration: '6 Days 5 Nights',
      durationDays: 6,
      route: 'Kathmandu ~ Sacred Shrines ~ Cultural Night ~ Pokhara Hilltops',
      isBestSeller: false,
      countryKey: 'nepal',
      countryName: 'Nepal',
      tripType: 'Private Tour',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_16.24.47__2__efaf4915.jpeg'
    }
  ];

  const handleTripTypeToggle = (type: string) => {
    setSelectedTripTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleClearAll = () => {
    setSelectedCountry('all');
    setSelectedTripTypes([]);
  };

  const filteredPackages = useMemo(() => {
    let result = [...DESTINATION_PACKAGES];

    if (selectedCountry !== 'all') {
      if (selectedCountry === 'group-tours') {
        result = result.filter(p => p.tripType === 'Group Tour');
      } else {
        result = result.filter(p => p.countryKey.toLowerCase().includes(selectedCountry.toLowerCase()));
      }
    }

    if (selectedTripTypes.length > 0) {
      result = result.filter(p => selectedTripTypes.includes(p.tripType));
    }

    // Default order: best sellers first
    result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));

    return result;
  }, [selectedCountry, selectedTripTypes]);

  const DESTINATION_HERO_CONFIG: Record<string, { title: string; image: string; alt: string; objectPosition?: string }> = {
    all: {
      title: 'Destinations',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_16.24.51__2__004f2338.jpeg',
      alt: 'Silhouette overlooking golden sunrise above morning clouds',
      objectPosition: 'object-[center_45%]'
    },
    uganda: {
      title: 'Uganda',
      image: '/assets/aistudio/IMG_7856_85140021.JPG',
      alt: 'Uganda rolling hills and national flag',
      objectPosition: 'object-[center_35%]'
    },
    kenya: {
      title: 'Kenya',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_16.24.47__1__72af1487.jpeg',
      alt: 'Traditional sailboats drifting across golden sunset waters in Kenya',
      objectPosition: 'object-center'
    },
    tanzania: {
      title: 'Tanzania',
      image: '/assets/aistudio/9a2d2407dc4d91c97dc4b811f89834d8_1026e28f.jpg',
      alt: 'Safari 4x4 jeep surrounded by migrating zebras and wildebeest in Tanzania',
      objectPosition: 'object-[center_68%]'
    },
    rwanda: {
      title: 'Rwanda',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_16.24.37__2__82c14b3c.jpeg',
      alt: 'Meeting a royal Inyambo long-horned cow with traditional herder in Rwanda',
      objectPosition: 'object-[center_30%]'
    },
    nepal: {
      title: 'Nepal',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_16.24.52__1__b25b97ac.jpeg',
      alt: 'Morning coffee facing snow-capped Himalayan peaks above the clouds in Nepal',
      objectPosition: 'object-[center_28%]'
    },
    zanzibar: {
      title: 'Zanzibar & Coast',
      image: '/src/assets/images/zanzibar_swimming_snorkeling_1794315665581.jpg',
      alt: 'Zanzibar turquoise coral reef and snorkeling waters',
      objectPosition: 'object-center'
    },
    'group-tours': {
      title: 'Group Tours',
      image: '/src/assets/images/luxury_safari_lodge_view_1792866692401.jpg',
      alt: 'Safari lodge veranda overlooking misty mountain hills',
      objectPosition: 'object-center'
    }
  };

  const NEPAL_STORIES = [
    {
      title: 'Khopra Dada Summit — 3,660m Above the Clouds',
      location: 'Myagdi District, Annapurna Region',
      story: 'After days of climbing quiet forest trails past fluttering prayer flags, reaching the Khopra Dada sign feels pure magic. Crisp mountain air, endless snow-capped ridges, and a silence that stays with you long after you descend.',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_16.24.49__2__fbc6640b.jpeg',
      objectPosition: 'object-[center_25%]'
    },
    {
      title: 'An Evening of Cultural Exchange in Kathmandu',
      location: 'Kathmandu Valley',
      story: 'Travel is deepest when it brings people together. Dressing in traditional Nepali colors, sharing laughter beneath festival lights, and swapping stories between East Africa and the Himalayas turned strangers into lifelong friends.',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_16.24.47__2__efaf4915.jpeg',
      objectPosition: 'object-[center_20%]'
    },
    {
      title: 'Stories Beside the Sadhus',
      location: 'Kathmandu Temple Courtyards',
      story: 'Inside Kathmandu’s ancient courtyards, incense drifts through century-old carvings as saffron-robed Sadhus offer warm blessings and share glimpses into Nepal’s timeless spiritual traditions.',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_16.24.51__3__db6242ed.jpeg',
      objectPosition: 'object-[center_25%]'
    },
    {
      title: 'Mountain 4x4 Overland to the Trailhead',
      location: 'Hillside Roads to Myagdi',
      story: 'Getting there is half the adventure. Perched atop a rugged mountain jeep with dramatic valley cliffs behind us, every hairpin turn opened up another postcard view of rural Nepal.',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_16.24.52_c504ba08.jpeg',
      objectPosition: 'object-[center_25%]'
    },
    {
      title: 'Hilltop Serenity at Pumdikot Shiva Statue',
      location: 'Pokhara, Nepal',
      story: 'Rising above the hills of Pokhara, the monumental blue statue of Lord Shiva watches over the valley—a peaceful pause between Kathmandu’s busy temple streets and the high Himalayan trekking routes.',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_16.24.51__1__cab572da.jpeg',
      objectPosition: 'object-[center_20%]'
    },
    {
      title: 'Friendships Forged on Misty Ridges',
      location: 'Annapurna Foothills',
      story: 'From travelers gathered at the misty overlook beneath prayer flags to waving beside red-and-white banners above the clouds, Nepal turns every shared climb into a joyful memory.',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_16.24.49__3__9101f02d.jpeg',
      objectPosition: 'object-[center_25%]'
    }
  ];

  const activeHero = DESTINATION_HERO_CONFIG[selectedCountry] || DESTINATION_HERO_CONFIG.all;

  return (
    <div className="bg-white text-[#151713] min-h-screen">
      {/* 1. HERO BANNER (Dynamic background image and serif title based on selected country) */}
      <div className="relative h-[280px] sm:h-[380px] w-full overflow-hidden flex items-center justify-center bg-neutral-900">
        <img
          key={activeHero.image}
          src={activeHero.image}
          alt={activeHero.alt}
          className={`absolute inset-0 w-full h-full object-cover ${activeHero.objectPosition || 'object-center'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/45" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight drop-shadow-md">
            {activeHero.title}
          </h1>
        </div>
      </div>

      {/* 2. BODY CONTAINER: SIDEBAR + MAIN CONTENT GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT SIDEBAR: FILTERS */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <span className="font-bold text-sm text-neutral-900">Filter:</span>
              <button
                onClick={handleClearAll}
                className="text-xs text-[#16422b] hover:underline font-semibold cursor-pointer"
              >
                Clear all
              </button>
            </div>

            {/* Filter Group: African Destinations with Checkboxes matching screenshot */}
            <div className="border-b border-neutral-200 pb-5">
              <button
                onClick={() => setDestOpen(!destOpen)}
                className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-800 mb-3 cursor-pointer"
              >
                <span>Countries</span>
                {destOpen ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
              </button>

              {destOpen && (
                <div className="space-y-2.5 text-xs">
                  {[
                    { id: 'uganda', label: 'Uganda' },
                    { id: 'kenya', label: 'Kenya' },
                    { id: 'tanzania', label: 'Tanzania' },
                    { id: 'rwanda', label: 'Rwanda' },
                    { id: 'zanzibar', label: 'Zanzibar & Coast' },
                    { id: 'nepal', label: 'Nepal' }
                  ].map(dest => {
                    const isChecked = selectedCountry === dest.id;
                    return (
                      <label key={dest.id} className="flex items-center gap-2.5 cursor-pointer text-neutral-700 hover:text-black">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => setSelectedCountry(isChecked ? 'all' : dest.id)}
                          className="w-4 h-4 rounded text-[#16422b] focus:ring-[#16422b] border-neutral-300 cursor-pointer"
                        />
                        <span className={isChecked ? 'font-bold text-[#16422b]' : ''}>{dest.label}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Filter Group: Trip Types */}
            <div className="border-b border-neutral-200 pb-5">
              <button
                onClick={() => setTripTypeOpen(!tripTypeOpen)}
                className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-800 mb-3 cursor-pointer"
              >
                <span>Trip Types</span>
                {tripTypeOpen ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
              </button>

              {tripTypeOpen && (
                <div className="space-y-2.5 text-xs">
                  {['Private Tour', 'Group Tour'].map(type => (
                    <label key={type} className="flex items-center gap-2.5 cursor-pointer text-neutral-700 hover:text-black">
                      <input
                        type="checkbox"
                        checked={selectedTripTypes.includes(type)}
                        onChange={() => handleTripTypeToggle(type)}
                        className="w-4 h-4 rounded text-[#16422b] focus:ring-[#16422b] border-neutral-300 cursor-pointer"
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* RIGHT MAIN AREA: PACKAGES GRID */}
          <main className="lg:col-span-9">
            {/* Top Bar: Showing count */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-200">
              <span className="text-xs text-neutral-600 font-medium">
                Showing 1-{filteredPackages.length} of {filteredPackages.length} Safaris
              </span>
            </div>

            {/* 2-Column Package Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {filteredPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  onClick={() => onSelectTour(pkg.id)}
                  className="bg-white rounded-lg border border-neutral-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between group"
                >
                  {/* Photo Container */}
                  <div className="relative h-60 sm:h-64 overflow-hidden bg-neutral-900">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className={`w-full h-full object-cover ${('objectPosition' in pkg && pkg.objectPosition) || 'object-center'} filter brightness-105 contrast-105 saturate-115 group-hover:scale-105 transition-transform duration-700`}
                    />

                    {/* Best Seller Stamp */}
                    {pkg.isBestSeller && (
                      <div className="absolute top-3 left-3 w-16 h-16 rounded-full bg-white text-[#151713] shadow-md border-2 border-dashed border-[#151713] flex flex-col items-center justify-center text-center p-1 transform -rotate-6 z-10">
                        <span className="font-serif-luxury font-black text-[10px] uppercase leading-none">
                          Best
                        </span>
                        <span className="font-serif-luxury font-black text-[10px] uppercase leading-none mt-0.5">
                          Seller
                        </span>
                      </div>
                    )}

                    {/* Trip Type Badge */}
                    <span className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-xs text-white text-[11px] font-bold px-3 py-1 rounded shadow-xs">
                      {pkg.tripType}
                    </span>
                  </div>

                  {/* Card Details Below Photo */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      {/* Title */}
                      <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#151713] leading-snug group-hover:text-[#16422b] transition-colors mb-1.5">
                        {pkg.title}
                      </h3>

                      {/* Duration */}
                      <span className="text-xs font-semibold text-neutral-700 block mb-1">
                        {pkg.duration}
                      </span>

                      {/* Route */}
                      <p className="text-xs text-neutral-500 font-light line-clamp-1">
                        {pkg.route}
                      </p>
                    </div>

                    {/* Action Bar (Book Group Tour / Book a Trip + View Itinerary) */}
                    <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                      {pkg.tripType === 'Group Tour' ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenTailorTrip();
                          }}
                          className="px-3.5 py-1.5 bg-[#16422b] hover:bg-[#103321] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
                        >
                          <Users className="w-3.5 h-3.5" />
                          <span>Book Group Tour</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenTailorTrip();
                          }}
                          className="px-3.5 py-1.5 bg-[#16422b] hover:bg-[#103321] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
                        >
                          <span>Book a Trip</span>
                        </button>
                      )}

                      <span className="text-xs font-bold text-[#16422b] group-hover:underline flex items-center gap-1">
                        <span>View Itinerary</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom count indicator */}
            <div className="text-right text-xs text-neutral-500 pt-6">
              Showing 1-{filteredPackages.length} of {filteredPackages.length} Trips
            </div>
          </main>
        </div>
      </div>

      {/* Stories & Moments from Nepal */}
      {selectedCountry === 'nepal' && (
        <section className="py-14 sm:py-20 bg-[#EDF5F0] border-t border-neutral-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#16422b] block mb-2">
                Field Journal
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#151713] mb-3">
                Stories &amp; Moments from Nepal
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Real moments from our journey through Kathmandu’s sacred courtyards, joyful evenings of cultural exchange, and the unforgettable ridge hike up to Khopra Dada (3,660 m).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {NEPAL_STORIES.map((story, idx) => (
                <article
                  key={idx}
                  className="bg-white rounded-xl overflow-hidden border border-neutral-200/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
                >
                  <div className="h-56 sm:h-60 overflow-hidden bg-neutral-900">
                    <img
                      src={story.image}
                      alt={story.title}
                      className={`w-full h-full object-cover ${story.objectPosition || 'object-center'} hover:scale-105 transition-transform duration-700`}
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#16422b] mb-1.5">
                      {story.location}
                    </span>
                    <h3 className="font-serif-luxury text-xl font-bold text-[#151713] leading-snug mb-2">
                      {story.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {story.story}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. "What our customers think" (Reviews section matching Screenshot 1/3) */}
      <section className="py-16 sm:py-20 bg-white border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-8">
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#151713] mb-2">
              What our customers think
            </h2>
            <button
              onClick={() => onOpenTailorTrip()}
              className="text-xs text-[#16422b] hover:underline font-semibold cursor-pointer"
            >
              View all reviews
            </button>
          </div>

          {/* Aggregate Rating Badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 pb-8 border-b border-neutral-200 mb-8 text-xs font-semibold">
            <div className="flex items-center gap-2">
              <span className="text-blue-600 font-bold text-sm">G</span>
              <span className="font-bold text-neutral-800">Google Reviews</span>
              <span className="text-neutral-900 font-bold">4.9</span>
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-emerald-600 font-bold text-sm">★</span>
              <span className="font-bold text-neutral-800">TrustPilot Reviews</span>
              <span className="text-neutral-900 font-bold">4.9</span>
              <div className="flex text-emerald-600">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </div>
          </div>

          {/* 3 Review Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Montgomery',
                time: '27 days ago',
                text: 'We enjoyed our safari in Kenya and Uganda so much. Traveling across both countries with Fifty4 Safaris felt like traveling with family from day one. In Kenya, watching the elephant herds beneath Kilimanjaro was breathtaking, and gorilla trekking in Bwindi was arranged with such care and warmth.',
                photo: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.13_c6b09cce.jpeg'
              },
              {
                name: 'Rasheem',
                time: '3 months ago',
                text: 'We enjoyed hiking the hills and exploring the lush green with our tour guide Lorna—she is such a lovely, caring soul. She kept our spirits high on every trail, sharing local stories and making every moment feel so authentic and joyful.',
                photo: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.31__1__4b878806.jpeg'
              },
              {
                name: 'Irene',
                time: '4 months ago',
                text: 'We truly enjoyed every moment, had so much fun, and surely recommend Fifty4 Safaris! Reaching Murchison Falls and the sunset game drives gave us memories we will cherish forever. The team welcomed us warmly like close friends.',
                photo: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.38__1__741c8dd3.jpeg'
              }
            ].map((rev, i) => (
              <div key={i} className="bg-[#EDF5F0] p-5 rounded-lg border border-neutral-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-neutral-900">{rev.name}</span>
                    <span className="text-[10px] text-neutral-400">{rev.time}</span>
                  </div>
                  <div className="flex text-amber-500 mb-2">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                  <div className="mb-4">
                    <p className={`text-xs text-neutral-600 leading-relaxed ${!expandedReviews[i] ? 'line-clamp-4' : ''}`}>
                      {rev.text}
                    </p>
                    <button
                      type="button"
                      onClick={() => setExpandedReviews((prev) => ({ ...prev, [i]: !prev[i] }))}
                      className="text-neutral-500 hover:text-[#16422b] font-semibold text-[11px] underline cursor-pointer mt-1"
                    >
                      {expandedReviews[i] ? 'Read less' : 'Read more'}
                    </button>
                  </div>
                </div>
                <div className="h-40 rounded overflow-hidden">
                  <img src={rev.photo} alt={rev.name} className="w-full h-full object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
