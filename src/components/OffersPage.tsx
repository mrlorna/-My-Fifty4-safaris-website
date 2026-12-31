import React, { useState, useMemo, useEffect } from 'react';
import { TourPackage, TOURS_DATA } from '../data/toursData';
import { PageView } from '../types';
import {
  Star,
  ArrowRight,
  Check,
  X,
  MapPin,
  Calendar,
  ShieldCheck,
  Clock,
  Compass
} from 'lucide-react';

interface OffersPageProps {
  onSelectTour: (tourId: string) => void;
  onOpenTailorTrip: (preselectedTitle?: string) => void;
  onNavigate: (page: PageView) => void;
}

export const OffersPage: React.FC<OffersPageProps> = ({
  onSelectTour,
  onOpenTailorTrip,
  onNavigate
}) => {
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'duration'>('price-asc');

  // Currently open offer modal (when user clicks a card)
  const [activeModalOffer, setActiveModalOffer] = useState<(typeof OFFER_PACKAGES)[0] | null>(null);
  const [expandedReviews, setExpandedReviews] = useState<Record<number, boolean>>({});

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModalOffer(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scroll when modal is active and reset expanded reviews
  useEffect(() => {
    setExpandedReviews({});
    if (activeModalOffer) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeModalOffer]);

  // Offers packages with researched market pricing (mid-range, USD per person, 2 sharing unless noted)
  const OFFER_PACKAGES = [
    {
      id: 'gorillas-savannah-uganda',
      code: 'UG-GOR',
      title: 'Classic Gorillas & Savannah',
      duration: '10 Days 9 Nights',
      durationDays: 10,
      route: 'Entebbe ~ Bwindi ~ Queen Elizabeth ~ Kibale',
      price: 3950,
      priceLabel: 'per person (2 sharing)',
      savings: 'INCLUDES $800 GORILLA PERMIT',
      isBestSeller: true,
      isNewTrip: false,
      region: 'Uganda',
      tripType: 'Private Tour',
      image: '/assets/aistudio/Carson_-_adult_female_with_infant_77cb8f71.jpg',
      overview: 'An unforgettable 10-day expedition through Uganda’s premier wildlife sanctuaries. Track endangered mountain gorillas deep in Bwindi Impenetrable Forest, cruise the Kazinga Channel among elephants and hippo pods, and trek wild chimpanzees in Kibale Forest.',
      highlights: [
        'Guaranteed $800 UWA mountain gorilla tracking permit in Bwindi',
        'Scenic boat safari along Kazinga Channel with massive hippo pods',
        'Chimpanzee tracking in Kibale Forest with veteran primatologists',
        'Morning & evening savannah game drives in Queen Elizabeth National Park'
      ],
      inclusions: [
        'Custom 4WD Land Cruiser with pop-up roof, fuel & driver-guide',
        'Official UWA gorilla ($800) & Kibale chimp ($250) permits',
        '9 nights mid-range full-board safari lodges & eco-camps',
        'All national park fees, boat cruises & airport transfers'
      ],
      costBreakdown: [
        { item: 'UWA Mountain Gorilla trekking permit (Bwindi)', amount: 800, note: '$600 in Apr/May/Nov low season' },
        { item: '9 nights mid-range lodges (full board)', amount: 1440, note: '~$160/night per person sharing' },
        { item: '4x4 Land Cruiser, fuel & driver-guide (10 days)', amount: 1050 },
        { item: 'Kibale Forest chimpanzee trekking permit', amount: 250 },
        { item: 'Park entry fees & Kazinga Channel boat cruise', amount: 310 },
        { item: 'Community walks, bottled water & airport transfers', amount: 100 }
      ],
      pricingNote: 'Estimate based on 2 travelers sharing mid-range lodges. Travel in April, May, or November to save $200 on the gorilla permit.',
      exclusions: 'International flights, Uganda visa, tips, alcoholic/soft drinks, and personal travel insurance.'
    },
    {
      id: 'queen-elizabeth-wildlife',
      code: 'UG-QEL',
      title: 'Queen Elizabeth, Kazinga Channel & Lake Mburo',
      duration: '6 Days 5 Nights',
      durationDays: 6,
      route: 'Kampala ~ Lake Mburo ~ Queen Elizabeth ~ Kazinga Channel',
      price: 1690,
      priceLabel: 'per person (2 sharing)',
      savings: 'SAVE $150 ON 2027 DATES',
      isBestSeller: false,
      isNewTrip: true,
      region: 'Uganda',
      tripType: 'Private Tour',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.24_b621a8a6.jpeg',
      overview: 'A rich 6-day western Uganda savannah safari combining Queen Elizabeth National Park’s famous plains, a scenic wildlife cruise along the Kazinga Channel, and walking safaris among zebras and giraffes in Lake Mburo National Park.',
      highlights: [
        'Two-hour Kazinga Channel boat cruise past elephants, hippos & crocodiles',
        'Morning & evening game drives across Kasenyi Plains and Ishasha sector',
        'Guided walking safari among zebras, impalas & elands in Lake Mburo',
        'Stopover at the Uganda Equator monument for photos and lunch'
      ],
      inclusions: [
        'Custom 4WD safari Land Cruiser with pop-up roof & driver-guide',
        '5 nights mid-range full-board lodges near both parks',
        'All Queen Elizabeth & Lake Mburo park entry and ranger fees',
        'Kazinga Channel boat cruise & bottled mineral water throughout'
      ],
      costBreakdown: [
        { item: '5 nights mid-range wilderness lodges (full board)', amount: 800, note: '~$160/night per person sharing' },
        { item: '4x4 safari Land Cruiser, fuel & driver-guide (6 days)', amount: 540 },
        { item: 'Queen Elizabeth & Lake Mburo park entry fees', amount: 200 },
        { item: 'Kazinga Channel boat cruise & ranger escort', amount: 60 },
        { item: 'Lake Mburo guided walking safari', amount: 50 },
        { item: 'Bottled water, snacks & trip logistics', amount: 40 }
      ],
      pricingNote: 'Estimate based on 2 travelers sharing. Group departures of 4+ travelers reduce transport cost per person.',
      exclusions: 'International flights, visa, tips, drinks, and personal expenses.'
    },
    {
      id: 'murchison-nile-falls',
      code: 'UG-MUR',
      title: 'Murchison Falls & Ziwa Rhino Sanctuary',
      duration: '3 Days 2 Nights',
      durationDays: 3,
      route: 'Kampala ~ Ziwa Rhino Sanctuary ~ Murchison Falls',
      price: 980,
      priceLabel: 'per person (2 sharing)',
      savings: 'WEEKEND SAFARI ESCAPE',
      isBestSeller: true,
      isNewTrip: false,
      region: 'Uganda',
      tripType: 'Group Tour',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.45_9309957c.jpeg',
      overview: 'Feel the ground shake where the mighty Nile squeezes through a 7-meter gorge at Murchison Falls. Stop at Ziwa Rhino Sanctuary for on-foot white rhino tracking plus a relaxed safari walk where you can see zebras up close and towering giraffes.',
      highlights: [
        'Ziwa Rhino Sanctuary on-foot white rhino tracking with rangers',
        'Safari walk at Ziwa to spot zebras up close and giraffes',
        'Boat cruise to the thunderous base of Murchison Falls & top-of-falls hike',
        'Savannah game drive for lions, elephants, buffaloes & Rothschild giraffes'
      ],
      inclusions: [
        '4x4 pop-up roof safari vehicle, fuel & experienced guide (3 days)',
        '2 nights mid-range full-board safari lodge accommodation',
        'Murchison Falls park entry, vehicle fee & Nile boat cruise',
        'Ziwa Rhino Sanctuary permit, ranger walk & bottled drinking water'
      ],
      costBreakdown: [
        { item: '2 nights mid-range safari lodge (full board)', amount: 320, note: '~$160/night per person sharing' },
        { item: '4x4 safari vehicle, fuel & certified guide (3 days)', amount: 340 },
        { item: 'Murchison park entry, Nile boat cruise & top of falls hike', amount: 190 },
        { item: 'Ziwa Rhino tracking & safari walk (zebras & giraffes)', amount: 70 },
        { item: 'Meals en route & bottled water', amount: 60 }
      ],
      pricingNote: '2 travelers sharing ≈ $980 per person. Joining a group of 4 typically brings the rate down to ~$700–$820 per person.',
      exclusions: 'Tips, drinks, personal gear, and travel insurance.'
    },
    {
      id: 'kampala-city-walk',
      code: 'UG-WLK',
      title: 'Kampala City Walk & Local Markets',
      duration: '1 Day',
      durationDays: 1,
      route: 'Downtown Kampala ~ Nakasero Market ~ Owino Market',
      price: 55,
      priceLabel: 'per person',
      savings: 'AUTHENTIC LOCAL EXPERIENCE',
      isBestSeller: false,
      isNewTrip: true,
      region: 'Uganda',
      tripType: 'Day Tour',
      image: '/assets/aistudio/IMG_6960_fc966c79.JPG',
      overview: 'Step into the energetic heart of Kampala on foot. Walk through bustling downtown streets, explore vibrant Nakasero and Owino markets, taste fresh tropical fruits and street snacks, and connect directly with friendly local vendors and artisans.',
      highlights: [
        'Guided walking route through lively downtown Kampala streets',
        'Explore colorful stalls inside Nakasero Fresh Market & Owino Market',
        'Sample fresh local fruits, Rolex street wraps & roasted coffee',
        'Meaningful conversations and cultural exchange with local artisans'
      ],
      inclusions: [
        'Knowledgeable local Kampala walking guide',
        'Market tastings (seasonal tropical fruit & Ugandan snack)',
        'Bottled mineral water during the walk',
        'Central Kampala hotel pickup and drop-off'
      ],
      costBreakdown: [
        { item: 'Local city walking guide & storytelling', amount: 25 },
        { item: 'Local market food & fresh fruit tastings', amount: 15 },
        { item: 'Bottled water & central hotel transfers', amount: 15 }
      ],
      pricingNote: 'Half-day or full-day pace can be tailored to your schedule. Private solo walks may carry a small guide supplement.',
      exclusions: 'Souvenirs, personal shopping, lunch restaurant meals, and optional tips.'
    },
    {
      id: 'kampala-double-decker-bus',
      code: 'UG-BUS',
      title: 'Kampala Double-Decker Bus Tour (7 Hills)',
      duration: '1 Day',
      durationDays: 1,
      route: '7 Hills ~ Kabaka’s Palace ~ Amin Chambers ~ Gaddafi Mosque',
      price: 85,
      priceLabel: 'per person',
      savings: 'ALL-INCLUSIVE LANDMARK PASS',
      isBestSeller: false,
      isNewTrip: true,
      region: 'Uganda',
      tripType: 'Day Tour',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_15.28.20_f36c2666.jpeg',
      overview: 'Discover Kampala’s panoramic skyline from the top deck of a sightseeing double-decker bus winding across the city’s historic 7 hills. Step inside Buganda’s Kabaka’s Palace, learn Uganda’s sobering history at Idi Amin’s torture chambers, and climb the minaret of Gaddafi National Mosque.',
      highlights: [
        'Open-view double-decker bus ride spanning Kampala’s famous 7 hills',
        'Guided visit to the royal grounds of Kabaka’s Palace (Lubiri)',
        'Historical tour of Idi Amin’s former underground torture chambers',
        'Gaddafi National Mosque interior tour & 360° city view from the minaret'
      ],
      inclusions: [
        'Double-decker sightseeing bus ticket with live commentary',
        'Entry fees for Kabaka’s Palace & Amin’s torture chambers',
        'Gaddafi National Mosque admission & mosque guide',
        'Onboard refreshments & tour coordination'
      ],
      costBreakdown: [
        { item: 'Double-decker sightseeing bus seat & commentary', amount: 35 },
        { item: 'Kabaka’s Palace & Idi Amin torture chambers entry', amount: 20 },
        { item: 'Gaddafi National Mosque guided tour & minaret climb', amount: 15 },
        { item: 'Onboard refreshments & tour guide coordination', amount: 15 }
      ],
      pricingNote: 'Standard bus-only sightseeing tickets cost around $35 per person; this $85 rate bundles all landmark entries and guided tours.',
      exclusions: 'Lunch, personal souvenirs, and tips for site guides.'
    },
    {
      id: 'ndere-cultural-night',
      code: 'UG-NDR',
      title: 'Cultural Night at Ndere Cultural Centre',
      duration: '1 Evening',
      durationDays: 0.5,
      route: 'Kampala ~ Ndere Cultural Centre Amphitheatre',
      price: 65,
      priceLabel: 'per person',
      savings: 'DINNER, SHOW & TRANSFER',
      isBestSeller: false,
      isNewTrip: true,
      region: 'Uganda',
      tripType: 'Cultural Experience',
      image: '/assets/aistudio/jhvvkjbk_ecffbfc4.PNG',
      overview: 'Spend an unforgettable evening of rhythm, storytelling, and heritage at Kampala’s iconic Ndere Cultural Centre. Watch the celebrated Ndere Troupe perform vibrant traditional dances from across East African tribes while enjoying a hearty Ugandan buffet dinner.',
      highlights: [
        'Live evening performance by Uganda’s renowned Ndere Troupe',
        'Traditional dances & drumming from diverse East African tribes',
        'Authentic Ugandan cultural storytelling under the stars',
        'Generous traditional Ugandan buffet dinner before the show'
      ],
      inclusions: [
        'Reserved amphitheatre admission ticket to Ndere Cultural Show',
        'Traditional Ugandan buffet dinner',
        'Round-trip transfer from central Kampala hotels',
        'Dedicated driver waiting throughout the evening'
      ],
      costBreakdown: [
        { item: 'Ndere Troupe live cultural dance show admission', amount: 30 },
        { item: 'Traditional Ugandan buffet dinner', amount: 15 },
        { item: 'Round-trip Kampala hotel pickup & drop-off', amount: 20 }
      ],
      pricingNote: 'Direct arrival without hotel transfer is approximately $45 per person (show + dinner). Shows run Wednesdays, Fridays, and Sundays.',
      exclusions: 'Alcoholic/soft drinks ordered separately and tips.'
    },
    {
      id: 'rwanda-kigali-nyungwe',
      code: 'RW-NYU',
      title: 'Rwanda: Kigali City, Akagera & Nyungwe',
      duration: '6 Days 5 Nights',
      durationDays: 6,
      route: 'Kigali ~ Akagera National Park ~ Nyungwe Forest',
      price: 2650,
      priceLabel: 'per person (2 sharing)',
      savings: 'CANOPY WALK & BIG FIVE',
      isBestSeller: false,
      isNewTrip: true,
      region: 'Rwanda',
      tripType: 'Private Tour',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.28_4acce011.jpeg',
      overview: 'Discover Rwanda’s remarkable blend of vibrant city life, savannah wildlife, and ancient montane rainforest. Tour Kigali’s Genocide Memorial and lively markets, spot the Big Five in Akagera, and walk the iconic 70m-high canopy walkway while tracking chimpanzees in Nyungwe National Park.',
      highlights: [
        'Thrilling suspended canopy walkway 70 meters above Nyungwe rainforest',
        'Chimpanzee tracking inside Nyungwe National Park’s ancient jungle',
        'Kigali City Tour including the Genocide Memorial & Kimironko Market',
        'Big Five game drives & Lake Ihema boat safari in Akagera National Park'
      ],
      inclusions: [
        '5 nights mid-range hotels & forest lodges on full board',
        'Private 4x4 safari cruiser, fuel & English-speaking driver-guide',
        'Nyungwe park entry, canopy walkway & chimpanzee tracking permit',
        'Akagera entry fees, Lake Ihema boat safari & Kigali city tour'
      ],
      costBreakdown: [
        { item: '5 nights mid-range hotels & lodges (full board)', amount: 900, note: '~$180/night per person sharing' },
        { item: 'Private 4x4 safari cruiser, fuel & driver-guide (6 days)', amount: 850 },
        { item: 'Nyungwe entry, canopy walkway & chimp permit', amount: 450 },
        { item: 'Akagera park entry & Lake Ihema boat safari', amount: 220 },
        { item: 'Kigali city tour, Genocide Memorial & markets', amount: 80 },
        { item: 'Meals en route, water & Kigali airport transfers', amount: 150 }
      ],
      pricingNote: 'Optional add-on: Volcanoes National Park mountain gorilla trekking can be added (+$1,500 USD official RDB permit per person, plus extra night).',
      exclusions: 'International flights, Rwanda visa, optional gorilla permit ($1,500), drinks, and tips.'
    }
  ];

  // Specific reviews tied directly to each individual tour offer
  const OFFER_REVIEWS: Record<string, Array<{
    name: string;
    location: string;
    time: string;
    rating: number;
    highlight: string;
    text: string;
    photo: string;
  }>> = {
    'gorillas-savannah-uganda': [
      {
        name: 'Montgomery',
        location: 'London, UK',
        time: '2 weeks ago',
        rating: 5,
        highlight: 'Silverback Encounter in Bwindi',
        text: 'Gorilla tracking in Bwindi Impenetrable Forest was beyond words. Standing just meters from the Nkuringo silverback and his family is an emotional memory that will stay with us forever. Kazinga Channel boat safari and Kibale chimps were equally seamless.',
        photo: '/assets/aistudio/Carson_-_adult_female_with_infant_77cb8f71.jpg'
      },
      {
        name: 'Dr. David Evans',
        location: 'Melbourne, Australia',
        time: '1 month ago',
        rating: 5,
        highlight: 'Transparent Permit Pricing',
        text: 'Having the full cost breakdown including the $800 gorilla permit and $250 chimp permit made budgeting effortless. Our driver-guide Ronald spotted lions within two hours in Queen Elizabeth! Every lodge overlooked peaceful misty valleys.',
        photo: '/src/assets/images/queen_elizabeth_savannah_lions_1792866692167.jpg'
      },
      {
        name: 'Elena Rostova & Family',
        location: 'Zurich, Switzerland',
        time: '2 months ago',
        rating: 5,
        highlight: 'Flawless 2027 Booking & Permits',
        text: 'Fifty4 Safaris secured our high-demand gorilla permits and made the entire Uganda journey feel safe, comfortable, and deeply authentic. The custom pop-up roof 4x4 Land Cruiser was spacious throughout all 10 days.',
        photo: '/src/assets/images/luxury_safari_lodge_view_1792866692401.jpg'
      }
    ],
    'queen-elizabeth-wildlife': [
      {
        name: 'Brian O’Connor',
        location: 'Dublin, Ireland',
        time: '10 days ago',
        rating: 5,
        highlight: 'Kazinga Boat Safari Elephants',
        text: 'The 2-hour boat cruise along the Kazinga Channel brought us right alongside swimming elephants, buffaloes, and giant Nile crocodiles. Six days hit Lake Mburo, Queen Elizabeth, and Kazinga with zero wasted driving time.',
        photo: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.24_b621a8a6.jpeg'
      },
      {
        name: 'Hannah Schmidt',
        location: 'Munich, Germany',
        time: '1 month ago',
        rating: 5,
        highlight: 'Kasenyi Plains Predators',
        text: 'Spotting lions on the Kasenyi plains right at sunrise and relaxing by the lodge with hippos grunting in the distance was unforgettable. Our guide knew every animal track and bird call in the park.',
        photo: '/src/assets/images/queen_elizabeth_savannah_lions_1792866692167.jpg'
      },
      {
        name: 'Priya Patel',
        location: 'Nairobi, Kenya',
        time: '3 months ago',
        rating: 5,
        highlight: 'Lake Mburo Walking Safari',
        text: 'Stepping out on foot in Lake Mburo alongside zebras and elands gave us a close connection to nature you simply cannot get from a vehicle. Warm hospitality and great mid-range lodges.',
        photo: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.29_353dfbe4.jpeg'
      }
    ],
    'murchison-nile-falls': [
      {
        name: 'Kenneth Wright',
        location: 'Chicago, USA',
        time: '2 weeks ago',
        rating: 5,
        highlight: 'Murchison Falls Top Hike',
        text: 'Standing at the top of Murchison Falls where the entire Nile squeezes through a narrow rocky gorge with thunderous power is awe-inspiring. Packing it into 3 days and 2 nights worked perfectly with our work trip to Kampala.',
        photo: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.45_9309957c.jpeg'
      },
      {
        name: 'Melanie Foster',
        location: 'Sydney, Australia',
        time: '1 month ago',
        rating: 5,
        highlight: 'Ziwa Rhinos, Zebras & Giraffes',
        text: 'Tracking wild Southern White Rhinos on foot at Ziwa Rhino Sanctuary was a dream, and we loved the safari walk seeing zebras right up close and giraffes grazing peacefully nearby.',
        photo: 'https://images.unsplash.com/photo-1598755257130-c2aaca1f061c?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Tobias Meier',
        location: 'Vienna, Austria',
        time: '2 months ago',
        rating: 5,
        highlight: 'Great 3-Day Value',
        text: 'From the early morning savannah drive packed with Rothschild giraffes and elephants to the afternoon boat ride facing the roaring falls, every hour of our 3-day trip was brilliantly organized.',
        photo: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.44_d27ead9b.jpeg'
      }
    ],
    'kampala-city-walk': [
      {
        name: 'Claire Bennett',
        location: 'Bristol, UK',
        time: '1 week ago',
        rating: 5,
        highlight: 'Vibrant Markets & Street Food',
        text: 'Walking through Nakasero and Owino markets with our local guide opened up a side of Kampala we never would have found alone. Trying fresh jackfruit, warm Rolex wraps, and chatting with vendors made our day.',
        photo: '/assets/aistudio/IMG_6960_fc966c79.JPG'
      },
      {
        name: 'Jonas Lindqvist',
        location: 'Stockholm, Sweden',
        time: '3 weeks ago',
        rating: 5,
        highlight: 'Warm Local Connections',
        text: 'Everyone we met downtown was welcoming and full of humor. Our guide navigated the lively alleys smoothly and shared fascinating stories about daily life in Kampala.',
        photo: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.13_c6b09cce.jpeg'
      },
      {
        name: 'Amara Osei',
        location: 'Accra, Ghana',
        time: '1 month ago',
        rating: 5,
        highlight: 'Best First Day in Uganda',
        text: 'Such an affordable and authentic introduction before heading out on safari. Highly recommend wearing comfortable shoes and bringing an appetite for fresh Ugandan fruit!',
        photo: '/assets/aistudio/IMG_6960_fc966c79.JPG'
      }
    ],
    'kampala-double-decker-bus': [
      {
        name: 'Samuel Boateng',
        location: 'Toronto, Canada',
        time: '2 weeks ago',
        rating: 5,
        highlight: 'Panoramic 7 Hills Views',
        text: 'Riding the double-decker bus over Kampala’s rolling hills gives you such a fun perspective of the city. Climbing the minaret at Gaddafi Mosque at the end gave us a full 360-degree view across all seven hills.',
        photo: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_15.28.20_f36c2666.jpeg'
      },
      {
        name: 'Rachel Greenhalgh',
        location: 'Manchester, UK',
        time: '1 month ago',
        rating: 5,
        highlight: 'Kabaka’s Palace & Moving History',
        text: 'Visiting Kabaka’s Palace and hearing the guides explain Uganda’s history inside Idi Amin’s former torture chambers was deeply moving and educational. Bundling all entry tickets made the day super easy.',
        photo: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.28__1__5403221c.jpeg'
      },
      {
        name: 'Martin Hofstetter',
        location: 'Basel, Switzerland',
        time: '2 months ago',
        rating: 5,
        highlight: 'Great City Overview',
        text: 'If you only have one day in Kampala, this bus tour checks off all the iconic historical landmarks comfortably without stressing over traffic.',
        photo: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_15.28.20_f36c2666.jpeg'
      }
    ],
    'ndere-cultural-night': [
      {
        name: 'Grace & Peter Mwangi',
        location: 'Nairobi, Kenya',
        time: '5 days ago',
        rating: 5,
        highlight: 'Electric East African Dances',
        text: 'Pure joy from start to finish! Seeing dancers represent so many different Ugandan and East African tribes with incredible drumming, laughter, and storytelling made it the highlight of our Kampala weekend.',
        photo: '/assets/aistudio/jhvvkjbk_ecffbfc4.PNG'
      },
      {
        name: 'Sofia Morales',
        location: 'Madrid, Spain',
        time: '3 weeks ago',
        rating: 5,
        highlight: 'Delicious Buffet & Easy Pickup',
        text: 'The traditional Ugandan buffet dinner was delicious and our Fifty4 Safaris driver waited patiently until the final encore ended so we got back to our hotel comfortably.',
        photo: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.13_c6b09cce.jpeg'
      },
      {
        name: 'Daniel Harper',
        location: 'Austin, USA',
        time: '1 month ago',
        rating: 5,
        highlight: 'Unforgettable Night of Culture',
        text: 'Before leaving Uganda, do yourself a favor and spend an evening at Ndere. Everyone in the crowd ends up clapping and smiling all night long.',
        photo: '/assets/aistudio/jhvvkjbk_ecffbfc4.PNG'
      }
    ],
    'rwanda-kigali-nyungwe': [
      {
        name: 'Caroline Dupont',
        location: 'Paris, France',
        time: '2 weeks ago',
        rating: 5,
        highlight: 'Nyungwe Canopy Walk High Above the Mist',
        text: 'Walking the suspended canopy bridge 70 meters above Nyungwe rainforest while colobus monkeys jumped nearby was thrilling! Chimpanzee tracking at dawn the next morning was equally memorable.',
        photo: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.28_4acce011.jpeg'
      },
      {
        name: 'James & Claire Thorne',
        location: 'Boston, USA',
        time: '1 month ago',
        rating: 5,
        highlight: 'Kigali City Tour & Clean Beauty',
        text: 'The Kigali Genocide Memorial was profoundly moving and our guide helped us understand Rwanda’s inspiring story of renewal. Exploring local markets and Akagera savannah rounded out a perfect 6 days.',
        photo: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.33__2__7ea993f5.jpeg'
      },
      {
        name: 'Sophia Rossi',
        location: 'Milan, Italy',
        time: '2 months ago',
        rating: 5,
        highlight: 'Akagera Safari & Lake Ihema',
        text: 'We loved that this itinerary gave us Rwanda’s rainforests, city heritage, AND Big Five savannah without requiring the steep $1,500 gorilla permit. Transparent pricing and wonderful lodges!',
        photo: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_12.51.27__2__3de81b61.jpeg'
      }
    ]
  };

  // Sorted Tours
  const filteredPackages = useMemo(() => {
    const result = [...OFFER_PACKAGES];

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'duration') {
      result.sort((a, b) => a.durationDays - b.durationDays);
    }

    return result;
  }, [sortBy]);

  return (
    <div className="bg-white text-[#151713] min-h-screen">
      {/* 1. HERO BANNER (Full-bleed scenic photo with centered serif title "Offers") */}
      <div className="relative h-[280px] sm:h-[360px] w-full overflow-hidden flex items-center justify-center bg-neutral-900">
        <img
          src="/assets/aistudio/WhatsApp_Image_2026-12-31_at_15.40.17__1__dfb88501.jpeg"
          alt="African safari offers landscape"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight drop-shadow-md">
            Offers
          </h1>
        </div>
      </div>

      {/* 2. BODY CONTAINER: FULL-WIDTH TRIPS GRID */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-16">
        <main>
            {/* Top Bar: Showing count + Sort dropdown */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-neutral-200 gap-3">
              <span className="text-xs text-neutral-600 font-medium">
                Showing 1-{filteredPackages.length} of {filteredPackages.length} Trips
              </span>

              <div className="flex items-center gap-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="text-xs border border-neutral-300 rounded px-3 py-1.5 bg-white text-neutral-800 focus:outline-none cursor-pointer"
                >
                  <option value="price-asc">Price - low to high</option>
                  <option value="price-desc">Price - high to low</option>
                  <option value="duration">Duration</option>
                </select>
              </div>
            </div>

            {/* 2-Column Package Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {filteredPackages.map((pkg) => {
                return (
                  <div
                    key={pkg.id}
                    onClick={() => setActiveModalOffer(pkg)}
                    className="bg-white rounded-lg border border-neutral-200 shadow-xs hover:shadow-2xl hover:border-[#16422b]/50 transition-all duration-300 cursor-pointer flex flex-col justify-between group relative overflow-hidden"
                  >
                    {/* Photo Container with Emerald Banner & Round Badge */}
                    <div className="relative h-60 sm:h-64 overflow-hidden bg-neutral-900">
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />

                      {/* Scalloped Circle Stamp on Top Right: "Best Seller" or "New Trip" */}
                      {pkg.isBestSeller && (
                        <div className="absolute top-3 right-3 w-16 h-16 rounded-full bg-white text-[#16422b] shadow-lg border-2 border-dashed border-[#16422b] flex flex-col items-center justify-center text-center p-1 transform rotate-6">
                          <span className="font-serif-luxury font-black text-[10px] uppercase leading-none">
                            Best
                          </span>
                          <span className="font-serif-luxury font-black text-[10px] uppercase leading-none mt-0.5">
                            Seller
                          </span>
                        </div>
                      )}

                      {pkg.isNewTrip && (
                        <div className="absolute top-3 right-3 w-16 h-16 rounded-full bg-[#16422b] text-white shadow-lg border-2 border-dashed border-white flex flex-col items-center justify-center text-center p-1 transform -rotate-6">
                          <span className="font-serif-luxury font-black text-[10px] uppercase leading-none">
                            New
                          </span>
                          <span className="font-serif-luxury font-black text-[10px] uppercase leading-none mt-0.5">
                            Trip
                          </span>
                        </div>
                      )}

                      {/* Green Ribbon Across Bottom of Photo */}
                      <div className="absolute bottom-0 left-0 right-0 bg-[#16422b] text-white text-[11px] font-extrabold uppercase tracking-wider py-1.5 px-4 shadow-sm flex items-center justify-between">
                        <span>{pkg.savings}</span>
                      </div>
                    </div>

                    {/* Card Details Below Photo */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        {/* Code & Trip Type */}
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-mono text-neutral-400">
                            Code: {pkg.code}
                          </span>
                          <span className="text-[10px] font-bold uppercase text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            {pkg.tripType}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#151713] leading-snug group-hover:text-[#16422b] transition-colors mb-1.5">
                          {pkg.title}
                        </h3>

                        {/* Duration */}
                        <span className="text-xs font-semibold text-neutral-700 block mb-1">
                          {pkg.duration}
                        </span>

                        {/* Route */}
                        <p className="text-xs text-neutral-500 font-light line-clamp-1 mb-2">
                          {pkg.route}
                        </p>

                        {/* Short preview snippet */}
                        <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                          {pkg.overview}
                        </p>
                      </div>

                      {/* Price & Actions (Click opens the Information & Reviews) */}
                      <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
                        <span className="text-xs sm:text-sm font-bold text-neutral-900">
                          From <strong className="font-serif-luxury text-base sm:text-lg text-[#16422b]">${pkg.price.toLocaleString()}</strong> per person
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveModalOffer(pkg);
                            }}
                            className="text-xs font-bold text-[#16422b] bg-emerald-50 hover:bg-[#16422b] hover:text-white px-3 py-1.5 rounded-lg border border-emerald-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                          >
                            <span>Info & Reviews</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom count indicator */}
            <div className="text-right text-xs text-neutral-500 pt-6">
              Showing 1-{filteredPackages.length} of {filteredPackages.length} Trips
            </div>
        </main>
      </div>

      {/* MODAL: TRIP INFORMATION & CUSTOMER REVIEWS (Opens when any offer card is clicked) */}
      {activeModalOffer && (() => {
        const reviewsForActive = OFFER_REVIEWS[activeModalOffer.id] || [];
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto animate-fade-in"
            onClick={() => setActiveModalOffer(null)}
          >
            <div
              className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col border border-neutral-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-[#16422b] text-white px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-200 bg-emerald-900/60 px-2 py-0.5 rounded">
                        {activeModalOffer.code}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                        {activeModalOffer.region} · {activeModalOffer.tripType}
                      </span>
                    </div>
                    <h2 className="font-serif-luxury text-xl sm:text-2xl font-bold text-white mt-0.5">
                      {activeModalOffer.title}
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveModalOffer(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  title="Close (Esc)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content: Information & Reviews */}
              <div className="overflow-y-auto flex-1 p-5 sm:p-8 space-y-8 bg-[#EDF5F0]/40">
                {/* Hero Banner with Route & Price */}
                <div className="relative rounded-xl overflow-hidden shadow-md bg-neutral-900">
                  <img
                    src={activeModalOffer.image}
                    alt={activeModalOffer.title}
                    className="w-full h-56 sm:h-72 object-cover filter brightness-105 contrast-105"
                  />

                  {/* Savings banner */}
                  <div className="absolute top-4 left-4 bg-[#16422b] text-[#EDF5F0] text-xs font-black uppercase tracking-wider py-1.5 px-3.5 rounded shadow-lg border border-emerald-400/40">
                    {activeModalOffer.savings}
                  </div>

                  {activeModalOffer.isBestSeller && (
                    <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white text-[#16422b] shadow-xl border-2 border-dashed border-[#16422b] flex flex-col items-center justify-center text-center p-1 transform rotate-6">
                      <span className="font-serif-luxury font-black text-[10px] uppercase leading-none">
                        Best
                      </span>
                      <span className="font-serif-luxury font-black text-[10px] uppercase leading-none mt-0.5">
                        Seller
                      </span>
                    </div>
                  )}

                  {/* Bottom gradient caption with duration and route */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 sm:p-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-300 block mb-1">
                        {activeModalOffer.duration}
                      </span>
                      <p className="text-xs sm:text-sm font-medium text-neutral-200">
                        {activeModalOffer.route}
                      </p>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <span className="text-[11px] text-neutral-300 block">Offer Price:</span>
                      <span className="font-serif-luxury text-2xl sm:text-3xl font-black text-amber-400">
                        ${activeModalOffer.price.toLocaleString()}
                      </span>
                      <span className="text-[11px] text-neutral-300 ml-1">per person</span>
                    </div>
                  </div>
                </div>

                {/* SECTION 1: TRIP INFORMATION */}
                <div className="bg-white rounded-xl p-5 sm:p-7 border border-neutral-200 shadow-xs space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#16422b] mb-2 flex items-center gap-2">
                      <Compass className="w-4 h-4" />
                      <span>Trip Information & Overview</span>
                    </h3>
                    <p className="text-sm text-neutral-700 leading-relaxed font-normal">
                      {activeModalOffer.overview}
                    </p>
                  </div>

                  {/* Highlights Grid */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800 mb-3 flex items-center gap-2">
                      <span>Key Destination Highlights</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeModalOffer.highlights.map((highlight, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-3 rounded-lg bg-[#EDF5F0] border border-neutral-200/80 text-xs text-neutral-800"
                        >
                          <div className="w-4 h-4 rounded-full bg-[#16422b] text-white flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                            ✓
                          </div>
                          <span className="font-medium">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Inclusions */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800 mb-3 flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#16422b]" />
                      <span>Included In This Offer</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeModalOffer.inclusions.map((inc, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-xs text-neutral-600"
                        >
                          <span className="text-emerald-700 font-bold">•</span>
                          <span>{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Estimated Cost Breakdown */}
                  <div className="pt-4 border-t border-neutral-200">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#16422b] flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Estimated Cost Breakdown (Per Person)</span>
                      </h4>
                      <span className="text-[11px] text-neutral-500">
                        All figures in USD · {activeModalOffer.priceLabel}
                      </span>
                    </div>

                    <div className="rounded-lg border border-neutral-200 overflow-hidden bg-white">
                      <div className="divide-y divide-neutral-100">
                        {activeModalOffer.costBreakdown.map((row, idx) => (
                          <div
                            key={idx}
                            className="flex items-start justify-between gap-4 px-4 py-2.5 text-xs hover:bg-[#EDF5F0]/50 transition-colors"
                          >
                            <div>
                              <span className="font-medium text-neutral-800 block">
                                {row.item}
                              </span>
                              {row.note && (
                                <span className="text-[11px] text-neutral-500">
                                  {row.note}
                                </span>
                              )}
                            </div>
                            <span className="font-mono font-semibold text-neutral-900 shrink-0">
                              ${row.amount.toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between px-4 py-3 bg-[#EDF5F0] border-t border-[#16422b]/20 text-xs sm:text-sm">
                        <span className="font-bold text-[#16422b]">
                          Total Estimated Price (Per Person)
                        </span>
                        <span className="font-serif-luxury text-lg font-black text-[#16422b]">
                          ${activeModalOffer.price.toLocaleString()} USD
                        </span>
                      </div>
                    </div>

                    {activeModalOffer.pricingNote && (
                      <p className="text-[11px] text-neutral-600 bg-[#EDF5F0]/70 border border-emerald-200/70 rounded-lg px-3.5 py-2.5 mt-3 leading-relaxed">
                        <strong className="text-[#16422b]">Pricing note:</strong> {activeModalOffer.pricingNote}
                      </p>
                    )}

                    <p className="text-[11px] text-neutral-500 mt-2 leading-relaxed">
                      <strong className="text-neutral-700">Not included:</strong> {activeModalOffer.exclusions}
                    </p>
                  </div>
                </div>

                {/* SECTION 2: CUSTOMER REVIEWS FOR THIS TRIP */}
                <div className="bg-white rounded-xl p-5 sm:p-7 border border-neutral-200 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-neutral-100 gap-3">
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#16422b] text-[10px] font-bold uppercase tracking-wider mb-1.5 border border-emerald-200">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>Verified Traveler Reviews</span>
                      </div>
                      <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#151713]">
                        Reviews for {activeModalOffer.title}
                      </h3>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Real feedback from guests who completed this exact {activeModalOffer.duration} safari.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 bg-[#EDF5F0] px-4 py-2 rounded-lg border border-neutral-200 shrink-0">
                      <div className="flex text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="text-xs font-black text-neutral-900">4.9 / 5.0</span>
                      <span className="text-[10px] text-neutral-500 font-medium">(Verified)</span>
                    </div>
                  </div>

                  {/* Reviews Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {reviewsForActive.map((rev, i) => (
                      <div
                        key={i}
                        className="bg-[#EDF5F0] p-4 sm:p-5 rounded-xl border border-neutral-200 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <span className="text-xs font-bold text-neutral-900 block truncate">
                                {rev.name}
                              </span>
                              <span className="text-[10px] text-neutral-500">{rev.location}</span>
                            </div>
                            <span className="text-[10px] text-neutral-400">{rev.time}</span>
                          </div>

                          <div className="flex items-center gap-1.5 mb-2.5">
                            <div className="flex text-amber-500">
                              {[...Array(rev.rating)].map((_, idx) => (
                                <Star key={idx} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                            <span className="text-[9px] font-bold text-[#16422b] bg-emerald-100/70 px-1.5 py-0.5 rounded border border-emerald-200 line-clamp-1">
                              {rev.highlight}
                            </span>
                          </div>

                          <div className="mb-4">
                            <p className={`text-xs text-neutral-700 leading-relaxed italic ${!expandedReviews[i] ? 'line-clamp-4' : ''}`}>
                              "{rev.text}"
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

                        <div className="h-36 rounded-lg overflow-hidden border border-neutral-200/80 bg-neutral-900">
                          <img
                            src={rev.photo}
                            alt={`${rev.name} review photo`}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Sticky Bottom Actions */}
              <div className="bg-[#EDF5F0] border-t border-neutral-200 p-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                <div className="text-xs text-neutral-600 hidden sm:block">
                  <span className="font-bold text-neutral-900">From ${activeModalOffer.price.toLocaleString()}</span> / person · Best Price Guarantee
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeModalOffer.title;
                      setActiveModalOffer(null);
                      onOpenTailorTrip(title);
                    }}
                    className="flex-1 sm:flex-initial px-5 py-2.5 bg-[#16422b] hover:bg-[#103321] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer shadow-sm text-center"
                  >
                    Customise This Offer
                  </button>

                  {TOURS_DATA.some((t) => t.id === activeModalOffer.id) && (
                    <button
                      type="button"
                      onClick={() => {
                        const tourId = activeModalOffer.id;
                        setActiveModalOffer(null);
                        onSelectTour(tourId);
                      }}
                      className="flex-1 sm:flex-initial px-5 py-2.5 bg-white hover:bg-neutral-100 text-[#16422b] border border-[#16422b] text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer text-center"
                    >
                      Full Details Page
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveModalOffer(null)}
                    className="px-4 py-2.5 bg-neutral-200 hover:bg-neutral-300 text-neutral-700 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
