import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  Building2,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  MessageSquare,
  Mail,
  ChevronLeft,
  ChevronRight,
  Send,
  Loader2,
  Play,
  X,
  ChevronDown,
  Maximize2,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { submitLead } from '../../services/leadService'

type MediaSlide = {
  type: 'image' | 'video'
  src: string
  title: string
  tag: string
  desc: string
  poster?: string
}

export const Commercial: React.FC = () => {
  // Carousel State for Property 1: Mansarovar Office Space
  const [mansarovarIdx, setMansarovarIdx] = useState(0)
  const [showMansarovarDetails, setShowMansarovarDetails] = useState(false)

  // Carousel State for Property 2: Malviya Nagar Commercial Space
  const [malviyaIdx, setMalviyaIdx] = useState(0)
  const [showMalviyaDetails, setShowMalviyaDetails] = useState(false)
  const [isMuted, setIsMuted] = useState(true)

  // Fullscreen Lightbox Modal State
  const [lightbox, setLightbox] = useState<{
    isOpen: boolean
    property: 'mansarovar' | 'malviya'
    index: number
  }>({
    isOpen: false,
    property: 'mansarovar',
    index: 0,
  })

  // Direct Inquiry Form State
  const [formOpen, setFormOpen] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState<'mansarovar' | 'malviya'>('mansarovar')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    visitDate: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  // =========================================================================
  // PROPERTY 1: MANSAROVAR OFFICE IMAGES (6 PHOTOS)
  // =========================================================================
  const mansarovarImages: MediaSlide[] = [
    {
      type: 'image',
      src: '/properties/mansarovar-office/boss-cabin.jpg',
      title: 'Private Boss Cabin (10 Seater)',
      tag: 'Executive Suite',
      desc: 'Spacious executive room with executive desk, iMac, 3-seater sofa lounge, and wooden slat acoustic ceiling.',
    },
    {
      type: 'image',
      src: '/properties/mansarovar-office/conference-room.jpg',
      title: 'Conference & Meeting Room',
      tag: 'Collaborative Hub',
      desc: 'Modern oval conference table with ergonomic mesh chairs, glass partition, and split air-conditioning.',
    },
    {
      type: 'image',
      src: '/properties/mansarovar-office/reception.jpg',
      title: 'Grand Reception & Waiting Lounge',
      tag: 'Welcome Lobby',
      desc: 'Designer front desk, branding wall, award display shelf, and comfortable sofa seating for visiting clients.',
    },
    {
      type: 'image',
      src: '/properties/mansarovar-office/open-workspace.jpg',
      title: 'Open Collaborative Workspace (50–60 Seats)',
      tag: 'Workstations',
      desc: 'Extensive modular workstations with wooden desks, acoustic fabric privacy dividers, and ergonomic swivel chairs.',
    },
    {
      type: 'image',
      src: '/properties/mansarovar-office/vip-cabin.jpg',
      title: '5 VIP Team Cabins (5–6 Seater Each)',
      tag: 'Managerial Cabins',
      desc: 'Private glass-enclosed cabins equipped for team leads, consultation, and focused discussions.',
    },
    {
      type: 'image',
      src: '/properties/mansarovar-office/entrance.jpg',
      title: 'Entrance & Breakout Zone',
      tag: 'Interior Aesthetics',
      desc: 'Geometric architectural divider with decorative lighting, ceiling louvers, and modern professional vibes.',
    },
  ]

  // =========================================================================
  // PROPERTY 2: MALVIYA NAGAR COMMERCIAL MEDIA (8 PHOTOS + 2 INTEGRATED VIDEOS)
  // =========================================================================
  const malviyaMedia: MediaSlide[] = [
    {
      type: 'image',
      src: '/properties/malviya-nagar-commercial/glass-entrance.jpg',
      title: 'Ground Floor Toughened Glass Frontage',
      tag: 'Main Entrance',
      desc: 'Wide commercial glass sliding doors with warm wooden panel ceiling and recessed spotlights for premium visibility.',
    },
    {
      type: 'video',
      src: '/properties/malviya-nagar-commercial/video-1.mp4',
      poster: '/properties/malviya-nagar-commercial/glass-entrance.jpg',
      title: 'Walkthrough Video Tour 1 — Commercial Frontage',
      tag: 'Video Tour 1',
      desc: 'Live walkthrough showing prime 60-foot road commercial facade, parking approach, and ground floor glass entryway.',
    },
    {
      type: 'image',
      src: '/properties/malviya-nagar-commercial/executive-cabin.jpg',
      title: 'Executive Director Office Suite',
      tag: 'Management Suite',
      desc: 'Spacious management cabin featuring an executive wooden desk, client visitor seating, console cabinet, and AC provision.',
    },
    {
      type: 'video',
      src: '/properties/malviya-nagar-commercial/video-2.mp4',
      poster: '/properties/malviya-nagar-commercial/interior-layout.jpg',
      title: 'Walkthrough Video Tour 2 — Central Hall & Cabins',
      tag: 'Video Tour 2',
      desc: 'Live interior walkthrough showing expansive open-floor layout, high ceiling clearance, and private work chambers.',
    },
    {
      type: 'image',
      src: '/properties/malviya-nagar-commercial/exterior-facade.jpg',
      title: 'Prime 60 Ft. Road Modern Facade',
      tag: 'Building Exterior',
      desc: 'Multi-story contemporary commercial architecture with architectural wood cladding, glass balconies, and gated access.',
    },
    {
      type: 'image',
      src: '/properties/malviya-nagar-commercial/open-hall.jpg',
      title: '1,300 Sq. Ft. Open Column-Free Hall',
      tag: 'Commercial Floorplate',
      desc: 'Large open-plan commercial floorplate ideal for retail showroom racks, bank customer counters, or corporate bays.',
    },
    {
      type: 'image',
      src: '/properties/malviya-nagar-commercial/building-view.jpg',
      title: 'Street Elevation & Parking Approach',
      tag: 'Road Elevation',
      desc: 'Broad 60-foot road facing frontage with easy customer vehicle accessibility and high commercial footfall in Malviya Nagar.',
    },
    {
      type: 'image',
      src: '/properties/malviya-nagar-commercial/front-doors.jpg',
      title: 'Commercial Double Glass Access',
      tag: 'Storefront Entrance',
      desc: 'Heavy-duty commercial glass doors with stainless steel pull handles designed for corporate branches and retail outlets.',
    },
    {
      type: 'image',
      src: '/properties/malviya-nagar-commercial/interior-layout.jpg',
      title: 'Naturally Lit Central Floor Layout',
      tag: 'Floor Layout',
      desc: 'Well-ventilated internal commercial layout with high ceiling clearance, natural light channels, and partition-ready walls.',
    },
    {
      type: 'image',
      src: '/properties/malviya-nagar-commercial/corridor.jpg',
      title: 'Internal Passage & Restrooms',
      tag: 'Rear Corridor',
      desc: 'Internal hallway leading to executive cabins, conference spaces, utility storage, and dedicated commercial washrooms.',
    },
  ]

  // Slide Navigation Handlers for In-Card Carousels
  const nextMansarovar = () => setMansarovarIdx((prev) => (prev + 1) % mansarovarImages.length)
  const prevMansarovar = () => setMansarovarIdx((prev) => (prev - 1 + mansarovarImages.length) % mansarovarImages.length)

  const nextMalviya = () => setMalviyaIdx((prev) => (prev + 1) % malviyaMedia.length)
  const prevMalviya = () => setMalviyaIdx((prev) => (prev - 1 + malviyaMedia.length) % malviyaMedia.length)

  // Fullscreen Lightbox Open & Navigation Handlers
  const openLightbox = (prop: 'mansarovar' | 'malviya', idx: number) => {
    setLightbox({ isOpen: true, property: prop, index: idx })
  }

  const closeLightbox = () => {
    setLightbox((prev) => ({ ...prev, isOpen: false }))
  }

  const nextLightbox = () => {
    const list = lightbox.property === 'mansarovar' ? mansarovarImages : malviyaMedia
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index + 1) % list.length,
    }))
  }

  const prevLightbox = () => {
    const list = lightbox.property === 'mansarovar' ? mansarovarImages : malviyaMedia
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index - 1 + list.length) % list.length,
    }))
  }

  // Keyboard Navigation & Scroll-lock for Lightbox
  useEffect(() => {
    if (!lightbox.isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') nextLightbox()
      if (e.key === 'ArrowLeft') prevLightbox()
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [lightbox.isOpen, lightbox.property])

  // Active Lightbox Item Helpers
  const activeLightboxList = lightbox.property === 'mansarovar' ? mansarovarImages : malviyaMedia
  const activeLightboxSlide = activeLightboxList[lightbox.index] || activeLightboxList[0]

  // WhatsApp Message URLs
  const whatsappMansarovar = encodeURIComponent(
    'Hello Bhawana Enterprises, I Am Interested In The Premium Office Space At Patel Marg, Shipra Path, Mansarovar, Jaipur (2,200 Sq. Ft., 100 Seats). Please Share Commercial Terms And Arrange A Site Visit.'
  )
  const whatsappMalviya = encodeURIComponent(
    'Hello Bhawana Enterprises, I Am Interested In The Commercial Property At Malviya Nagar, Jaipur (1,300 Sq. Ft., Ground Floor, 60 Ft. Road, ₹90,000/Month). Please Share Commercial Details And Arrange A Site Visit.'
  )

  // Open Form Handler
  const openInquiry = (prop: 'mansarovar' | 'malviya') => {
    setSelectedProperty(prop)
    setFormOpen(true)
    setTimeout(() => {
      const el = document.getElementById('commercial-inquiry-form')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  // Handle Form Submission
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const propName =
      selectedProperty === 'mansarovar'
        ? 'Mansarovar Office Space (2,200 Sq. Ft., 100 Seats, Patel Marg)'
        : 'Malviya Nagar Commercial Property (1,300 Sq. Ft., Ground Floor, ₹90,000/Mo)'

    try {
      await submitLead({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: `Commercial Inquiry: ${propName}`,
        property: propName,
        preferred_visit_date: formData.visitDate || 'As Soon As Possible',
        message: formData.message || 'Interested In Scheduling A Site Visit And Discussing Commercial Terms.',
        source: 'Commercial Property Page',
      })
      setSubmitted(true)
    } catch (err) {
      console.error('Commercial Form Submission Error:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full min-h-screen bg-brand-dark text-brand-light font-sans font-light relative z-40">
      
      {/* Hero Banner Section */}
      <div className="relative w-full h-[60vh] min-h-[450px] overflow-hidden flex items-center justify-center">
        <img
          src="/service-commercial.png"
          alt="Jaipur Commercial Skyscrapers & Retail Towers"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-brand-dark/40" />
        
        <div className="relative z-10 max-w-5xl mx-auto text-center px-6 pt-20">
          <span className="text-brand-stone font-light capitalize block mb-2 font-mono text-xs tracking-widest">
            Consultancy Category 02
          </span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-light tracking-wide text-brand-white leading-tight mb-4 capitalize">
            Commercial Real Estate & Office Towers
          </h1>
          <p className="text-stone-600 dark:text-brand-stone text-xs md:text-sm max-w-2xl mx-auto leading-relaxed font-light capitalize">
            Acquire Corporate Offices, High-Footfall Shopping Plazas, Operational Hotel Resorts, And Hospital Assets Across Jaipur's Key Business Corridors.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        {/* ============================================================== */}
        {/* FEATURED COMMERCIAL PROPERTIES (SIDE-BY-SIDE IN SAME ROW)       */}
        {/* ============================================================== */}
        <section className="mb-24 scroll-mt-28" id="featured-commercial-listings">
          
          {/* Section Heading Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="inline-flex items-center gap-2 font-mono font-light text-xs capitalize text-brand-bronze mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Verified Commercial Portfolio • Jaipur
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-brand-white tracking-tight leading-snug capitalize">
              Prime Commercial Properties In Jaipur
            </h2>
            <p className="text-stone-600 dark:text-brand-stone mt-3 leading-relaxed text-sm font-light capitalize">
              Discover High-Footfall Commercial Opportunities In Jaipur's Most Accessible Corridors — Mansarovar & Malviya Nagar.
            </p>
          </div>

          {/* SIDE BY SIDE GRID (2 CARDS IN THE SAME ROW ON DESKTOP) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            
            {/* ========================================================== */}
            {/* PROPERTY 1: MANSAROVAR OFFICE SPACE (2,200 SQ. FT.)        */}
            {/* ========================================================== */}
            <div className="bg-brand-charcoal rounded-[32px] p-6 sm:p-8 border border-stone-200/80 dark:border-brand-stone/15 shadow-xl flex flex-col justify-between transition-all hover:border-brand-bronze/40">
              
              <div>
                {/* Header Pills & Title */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                  <span className="bg-brand-bronze/15 text-brand-bronze border border-brand-bronze/30 px-3.5 py-1 rounded-full font-mono font-light text-xs capitalize">
                    Patel Marg, Mansarovar
                  </span>
                  <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 px-3.5 py-1 rounded-full font-mono font-light text-xs capitalize">
                    Ready To Move In
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif font-light text-brand-white tracking-tight leading-snug capitalize mb-1">
                  2,200 Sq. Ft. Office Space
                </h3>
                <p className="text-xs text-stone-600 dark:text-brand-stone mb-5 font-light capitalize">
                  Patel Marg, Shipra Path • 80 Ft. Wide Main Road Facing
                </p>

                {/* Photo Carousel with Click-To-Expand */}
                <div
                  onClick={() => openLightbox('mansarovar', mansarovarIdx)}
                  className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-black shadow-lg border border-stone-200/50 dark:border-white/10 group mb-4 cursor-pointer"
                  title="Click To Expand Fullscreen"
                >
                  <img
                    src={mansarovarImages[mansarovarIdx].src}
                    alt={mansarovarImages[mansarovarIdx].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 pointer-events-none" />

                  {/* Top Bar Badges */}
                  <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-10 pointer-events-none">
                    <span className="bg-black/70 backdrop-blur-md text-white text-[10px] font-mono font-light px-2.5 py-1 rounded-full border border-white/15 capitalize">
                      {mansarovarImages[mansarovarIdx].tag}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="bg-black/70 backdrop-blur-md text-white text-[10px] font-mono font-light px-2.5 py-1 rounded-full border border-white/15">
                        {mansarovarIdx + 1} / {mansarovarImages.length}
                      </span>
                      <span className="bg-black/70 backdrop-blur-md text-white p-1 rounded-full border border-white/15">
                        <Maximize2 size={12} />
                      </span>
                    </div>
                  </div>

                  {/* Caption */}
                  <div className="absolute bottom-3 left-4 right-4 z-10 pointer-events-none">
                    <h4 className="font-serif text-sm sm:text-base font-light text-white drop-shadow capitalize">
                      {mansarovarImages[mansarovarIdx].title}
                    </h4>
                  </div>

                  {/* Carousel Arrows */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      prevMansarovar()
                    }}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 backdrop-blur-md transition-all shadow-md z-20"
                    title="Previous Slide"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      nextMansarovar()
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 backdrop-blur-md transition-all shadow-md z-20"
                    title="Next Slide"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                {/* Thumbnails Row */}
                <div className="grid grid-cols-6 gap-2 mb-6">
                  {mansarovarImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMansarovarIdx(idx)}
                      className={`relative rounded-lg overflow-hidden aspect-[16/10] border transition-all ${
                        mansarovarIdx === idx
                          ? 'border-brand-bronze ring-2 ring-brand-bronze/40 scale-105'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>

                {/* 4 Bento Mini-Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-stone-50 dark:bg-brand-dark/70 p-3.5 rounded-2xl border border-stone-200/80 dark:border-brand-stone/10">
                    <span className="text-[10px] font-mono capitalize text-brand-bronze font-light block mb-0.5">Area</span>
                    <span className="text-base font-light text-stone-900 dark:text-brand-white block capitalize">2,200 Sq. Ft.</span>
                    <span className="text-[10px] text-stone-600 dark:text-brand-stone font-light capitalize">Spacious Carpet Area</span>
                  </div>

                  <div className="bg-stone-50 dark:bg-brand-dark/70 p-3.5 rounded-2xl border border-stone-200/80 dark:border-brand-stone/10">
                    <span className="text-[10px] font-mono capitalize text-brand-bronze font-light block mb-0.5">Frontage</span>
                    <span className="text-base font-light text-stone-900 dark:text-brand-white block capitalize">80 Ft. Road</span>
                    <span className="text-[10px] text-stone-600 dark:text-brand-stone font-light capitalize">Main Road Facing</span>
                  </div>

                  <div className="bg-stone-50 dark:bg-brand-dark/70 p-3.5 rounded-2xl border border-stone-200/80 dark:border-brand-stone/10">
                    <span className="text-[10px] font-mono capitalize text-brand-bronze font-light block mb-0.5">Capacity</span>
                    <span className="text-base font-light text-stone-900 dark:text-brand-white block capitalize">~100 Seats</span>
                    <span className="text-[10px] text-stone-600 dark:text-brand-stone font-light capitalize">Boss + 5 VIP + Open</span>
                  </div>

                  <div className="bg-stone-50 dark:bg-brand-dark/70 p-3.5 rounded-2xl border border-stone-200/80 dark:border-brand-stone/10">
                    <span className="text-[10px] font-mono capitalize text-brand-bronze font-light block mb-0.5">Leasing</span>
                    <span className="text-base font-light text-stone-900 dark:text-brand-white block capitalize">Furnished</span>
                    <span className="text-[10px] text-stone-600 dark:text-brand-stone font-light capitalize">Or Custom Setup</span>
                  </div>
                </div>

                {/* Key Amenity Tags */}
                <div className="mb-6">
                  <span className="text-[10px] capitalize font-mono tracking-wider text-brand-bronze font-light block mb-2">
                    Key Features & Setup
                  </span>
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                      Private Boss Cabin (10 Seater)
                    </span>
                    <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                      5 VIP Cabins (5–6 Seater)
                    </span>
                    <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                      Open Bay (50–60 Seats)
                    </span>
                    <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                      Conference Room
                    </span>
                    <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                      Power Backup (Inverter)
                    </span>
                    <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                      Air Conditioning
                    </span>
                    <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                      Equipped Pantry
                    </span>
                  </div>
                </div>

                {/* Expandable Details Accordion */}
                {showMansarovarDetails && (
                  <div className="mt-4 pt-4 border-t border-stone-200 dark:border-brand-stone/10 mb-6 text-xs text-stone-600 dark:text-brand-stone leading-relaxed animate-fade-in font-light capitalize">
                    <p className="mb-2">
                      <strong className="text-stone-900 dark:text-white font-normal capitalize">Office Configuration:</strong> Thoughtfully Architected Space Including An Executive Director Suite With IMac Lounge, 5 Glass-Partitioned Management Cabins, And High-Density Modular Workstations With Acoustic Privacy Dividers.
                    </p>
                    <p>
                      <strong className="text-stone-900 dark:text-white font-normal capitalize">Facilities:</strong> Inverter Power Backup, Refrigerator, Coffee Machine, Split ACs, High-Speed Wi-Fi, And Fully Equipped Pantry On A Prime 80-Foot Road In Mansarovar.
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons Row */}
              <div className="pt-4 border-t border-stone-200/80 dark:border-brand-stone/15 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowMansarovarDetails(!showMansarovarDetails)}
                  className="text-xs text-brand-bronze hover:underline font-light capitalize flex items-center gap-1"
                >
                  <span>{showMansarovarDetails ? 'Hide Full Specs' : 'View Full Specs'}</span>
                  <ChevronDown size={14} className={`transition-transform ${showMansarovarDetails ? 'rotate-180' : ''}`} />
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/917599912345?text=${whatsappMansarovar}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-full text-xs font-light capitalize tracking-wider transition-all shadow-md"
                  >
                    <MessageSquare size={14} />
                    <span>WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => openInquiry('mansarovar')}
                    className="inline-flex items-center gap-1.5 bg-stone-900 dark:bg-white text-white dark:text-stone-950 hover:bg-brand-bronze dark:hover:bg-amber-400 px-4 py-2.5 rounded-full text-xs font-light capitalize tracking-wider transition-all shadow-md"
                  >
                    <Mail size={14} />
                    <span>Enquire</span>
                  </button>
                </div>
              </div>

            </div>

            {/* ========================================================== */}
            {/* PROPERTY 2: MALVIYA NAGAR COMMERCIAL SPACE (1,300 SQ. FT.) */}
            {/* ========================================================== */}
            <div className="bg-brand-charcoal rounded-[32px] p-6 sm:p-8 border border-stone-200/80 dark:border-brand-stone/15 shadow-xl flex flex-col justify-between transition-all hover:border-brand-bronze/40 relative">
              
              <div>
                {/* Header Pills & Title */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                  <span className="bg-brand-bronze/15 text-brand-bronze border border-brand-bronze/30 px-3.5 py-1 rounded-full font-mono font-light text-xs capitalize">
                    Malviya Nagar, Jaipur
                  </span>
                  <span className="bg-amber-500/15 border border-amber-500/40 text-amber-800 dark:text-amber-300 px-3.5 py-1 rounded-full font-mono font-light text-xs capitalize">
                    ₹90,000 / Month
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif font-light text-brand-white tracking-tight leading-snug capitalize mb-1">
                  1,300 Sq. Ft. Commercial Space
                </h3>
                <p className="text-xs text-stone-600 dark:text-brand-stone mb-5 font-light capitalize">
                  Prime Business Corridor • 60 Ft. Wide Road Facing • Ground Floor
                </p>

                {/* Media Carousel (Photos & Auto-Playing Walkthrough Videos Integrated) */}
                <div
                  className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-black shadow-lg border border-stone-200/50 dark:border-white/10 group mb-4"
                >
                  {malviyaMedia[malviyaIdx].type === 'video' ? (
                    <div className="relative w-full h-full bg-black">
                      <video
                        key={malviyaMedia[malviyaIdx].src}
                        src={malviyaMedia[malviyaIdx].src}
                        poster={malviyaMedia[malviyaIdx].poster}
                        autoPlay
                        playsInline
                        muted={isMuted}
                        loop
                        controls
                        className="w-full h-full object-cover"
                      />
                      {/* Audio Mute / Unmute Toggle Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setIsMuted(!isMuted)
                        }}
                        className="absolute bottom-3 left-4 z-20 bg-black/75 hover:bg-black text-white p-2 rounded-full border border-white/20 backdrop-blur-md transition-all shadow-md"
                        title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                      >
                        {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                      </button>
                    </div>
                  ) : (
                    <div
                      onClick={() => openLightbox('malviya', malviyaIdx)}
                      className="w-full h-full cursor-pointer"
                      title="Click To Expand Fullscreen"
                    >
                      <img
                        src={malviyaMedia[malviyaIdx].src}
                        alt={malviyaMedia[malviyaIdx].title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 pointer-events-none" />
                    </div>
                  )}

                  {/* Top Bar Badges */}
                  <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-10 pointer-events-none">
                    <span className="bg-black/70 backdrop-blur-md text-white text-[10px] font-mono font-light px-2.5 py-1 rounded-full border border-white/15 capitalize flex items-center gap-1.5">
                      {malviyaMedia[malviyaIdx].type === 'video' && (
                        <Play size={10} className="fill-amber-400 text-amber-400" />
                      )}
                      <span>{malviyaMedia[malviyaIdx].tag}</span>
                    </span>

                    <div className="flex items-center gap-2 pointer-events-auto">
                      <span className="bg-black/70 backdrop-blur-md text-white text-[10px] font-mono font-light px-2.5 py-1 rounded-full border border-white/15">
                        {malviyaIdx + 1} / {malviyaMedia.length}
                      </span>
                      {/* Expand Button */}
                      <button
                        type="button"
                        onClick={() => openLightbox('malviya', malviyaIdx)}
                        className="bg-black/70 hover:bg-black text-white p-1.5 rounded-full border border-white/20 backdrop-blur-md transition-all shadow-md hover:scale-110"
                        title="Expand Image / Video"
                      >
                        <Maximize2 size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Caption (Visible when not actively obscuring video controls) */}
                  {malviyaMedia[malviyaIdx].type === 'image' && (
                    <div className="absolute bottom-3 left-4 right-4 z-10 pointer-events-none">
                      <h4 className="font-serif text-sm sm:text-base font-light text-white drop-shadow capitalize">
                        {malviyaMedia[malviyaIdx].title}
                      </h4>
                    </div>
                  )}

                  {/* Carousel Arrows */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      prevMalviya()
                    }}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 backdrop-blur-md transition-all shadow-md z-20"
                    title="Previous Slide"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      nextMalviya()
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 backdrop-blur-md transition-all shadow-md z-20"
                    title="Next Slide"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                {/* Thumbnails Row (All 10 Slides: 8 Images + 2 Videos with Indicator) */}
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 mb-6">
                  {malviyaMedia.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMalviyaIdx(idx)}
                      className={`relative rounded-md overflow-hidden aspect-[16/10] border transition-all ${
                        malviyaIdx === idx
                          ? 'border-brand-bronze ring-2 ring-brand-bronze/40 scale-105 opacity-100'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                      title={item.title}
                    >
                      {item.type === 'video' ? (
                        <div className="w-full h-full bg-stone-900 relative">
                          {item.poster && (
                            <img src={item.poster} alt={item.title} className="w-full h-full object-cover" />
                          )}
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <Play size={10} className="fill-amber-400 text-amber-400" />
                          </div>
                        </div>
                      ) : (
                        <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
                      )}
                    </button>
                  ))}
                </div>

                {/* 4 Bento Mini-Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-stone-50 dark:bg-brand-dark/70 p-3.5 rounded-2xl border border-stone-200/80 dark:border-brand-stone/10">
                    <span className="text-[10px] font-mono capitalize text-brand-bronze font-light block mb-0.5">Area</span>
                    <span className="text-base font-light text-stone-900 dark:text-brand-white block capitalize">1,300 Sq. Ft.</span>
                    <span className="text-[10px] text-stone-600 dark:text-brand-stone font-light capitalize">Spacious Floorplate</span>
                  </div>

                  <div className="bg-stone-50 dark:bg-brand-dark/70 p-3.5 rounded-2xl border border-stone-200/80 dark:border-brand-stone/10">
                    <span className="text-[10px] font-mono capitalize text-brand-bronze font-light block mb-0.5">Monthly Rent</span>
                    <span className="text-base font-light text-amber-700 dark:text-amber-400 block capitalize">₹90,000 / Mo</span>
                    <span className="text-[10px] text-stone-600 dark:text-brand-stone font-light capitalize">Competitive Lease</span>
                  </div>

                  <div className="bg-stone-50 dark:bg-brand-dark/70 p-3.5 rounded-2xl border border-stone-200/80 dark:border-brand-stone/10">
                    <span className="text-[10px] font-mono capitalize text-brand-bronze font-light block mb-0.5">Floor Level</span>
                    <span className="text-base font-light text-stone-900 dark:text-brand-white block capitalize">Ground Floor</span>
                    <span className="text-[10px] text-stone-600 dark:text-brand-stone font-light capitalize">Maximum Footfall</span>
                  </div>

                  <div className="bg-stone-50 dark:bg-brand-dark/70 p-3.5 rounded-2xl border border-stone-200/80 dark:border-brand-stone/10">
                    <span className="text-[10px] font-mono capitalize text-brand-bronze font-light block mb-0.5">Road Width</span>
                    <span className="text-base font-light text-stone-900 dark:text-brand-white block capitalize">60 Ft. Road</span>
                    <span className="text-[10px] text-stone-600 dark:text-brand-stone font-light capitalize">High Visibility Road</span>
                  </div>
                </div>

                {/* Ideal For Badges */}
                <div className="mb-6">
                  <span className="text-[10px] capitalize font-mono tracking-wider text-brand-bronze font-light block mb-2">
                    Ideal For Businesses
                  </span>
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                      Banks & Financial Institutions
                    </span>
                    <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                      Corporate Offices
                    </span>
                    <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                      Retail Showrooms
                    </span>
                    <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                      Premium Brand Outlets
                    </span>
                    <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                      Clinics & Healthcare
                    </span>
                    <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                      Commercial Establishments
                    </span>
                  </div>
                </div>

                {/* Expandable Details Accordion */}
                {showMalviyaDetails && (
                  <div className="mt-4 pt-4 border-t border-stone-200 dark:border-brand-stone/10 mb-6 text-xs text-stone-600 dark:text-brand-stone leading-relaxed animate-fade-in font-light capitalize">
                    <p className="mb-2">
                      <strong className="text-stone-900 dark:text-white font-normal capitalize">Commercial Highlights:</strong> An Exceptional Commercial Space Situated In The Prestigious Business Hub Of Malviya Nagar, Jaipur. Offers Unbeatable 60-Foot Road Frontage, Premium Toughened Double Glass Doors, Executive Cabin, Open Hall Area, And Customer Parking Approach.
                    </p>
                    <p>
                      <strong className="text-stone-900 dark:text-white font-normal capitalize">Lease Parameters:</strong> Monthly Rent Of ₹90,000 On Structured Long-Term Commercial Lease With Transparent Registration Terms And Minimal Handover Turnaround.
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons Row */}
              <div className="pt-4 border-t border-stone-200/80 dark:border-brand-stone/15 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowMalviyaDetails(!showMalviyaDetails)}
                  className="text-xs text-brand-bronze hover:underline font-light capitalize flex items-center gap-1"
                >
                  <span>{showMalviyaDetails ? 'Hide Full Specs' : 'View Full Specs'}</span>
                  <ChevronDown size={14} className={`transition-transform ${showMalviyaDetails ? 'rotate-180' : ''}`} />
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/917599912345?text=${whatsappMalviya}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-full text-xs font-light capitalize tracking-wider transition-all shadow-md"
                  >
                    <MessageSquare size={14} />
                    <span>WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => openInquiry('malviya')}
                    className="inline-flex items-center gap-1.5 bg-stone-900 dark:bg-white text-white dark:text-stone-950 hover:bg-brand-bronze dark:hover:bg-amber-400 px-4 py-2.5 rounded-full text-xs font-light capitalize tracking-wider transition-all shadow-md"
                  >
                    <Mail size={14} />
                    <span>Enquire</span>
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* ========================================================== */}
          {/* DIRECT COMMERCIAL INQUIRY FORM MODAL / DRAWER              */}
          {/* ========================================================== */}
          {formOpen && (
            <div className="mt-12 pt-10 border-t border-brand-bronze/30 scroll-mt-24" id="commercial-inquiry-form">
              <div className="max-w-2xl mx-auto bg-brand-charcoal p-6 sm:p-8 md:p-10 rounded-[28px] border border-brand-bronze/40 shadow-2xl">
                
                {/* Property Selector Pills inside Form */}
                <div className="flex justify-center mb-6">
                  <div className="inline-flex p-1 bg-stone-100 dark:bg-brand-dark rounded-full border border-stone-200 dark:border-brand-stone/20">
                    <button
                      type="button"
                      onClick={() => setSelectedProperty('mansarovar')}
                      className={`px-4 py-1.5 rounded-full text-xs font-light capitalize transition-all ${
                        selectedProperty === 'mansarovar'
                          ? 'bg-brand-bronze text-white shadow-sm'
                          : 'text-stone-600 dark:text-brand-stone hover:text-stone-900'
                      }`}
                    >
                      Mansarovar (2,200 Sq. Ft.)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedProperty('malviya')}
                      className={`px-4 py-1.5 rounded-full text-xs font-light capitalize transition-all ${
                        selectedProperty === 'malviya'
                          ? 'bg-brand-bronze text-white shadow-sm'
                          : 'text-stone-600 dark:text-brand-stone hover:text-stone-900'
                      }`}
                    >
                      Malviya Nagar (1,300 Sq. Ft.)
                    </button>
                  </div>
                </div>

                <div className="text-center mb-6">
                  <span className="text-[10px] tracking-[3px] font-mono capitalize text-brand-bronze font-light block mb-1">
                    Direct Commercial Desk
                  </span>
                  <h4 className="font-serif text-2xl md:text-3xl font-light text-brand-white capitalize">
                    Inquire & Schedule Commercial Visit
                  </h4>
                  <p className="text-xs text-stone-600 dark:text-brand-stone mt-1 font-light capitalize">
                    {selectedProperty === 'mansarovar'
                      ? 'Patel Marg, Shipra Path, Mansarovar (2,200 Sq. Ft. Commercial Office • ~100 Seats)'
                      : 'Malviya Nagar Ground Floor Commercial (1,300 Sq. Ft. • 60 Ft. Road • ₹90,000/Mo)'}
                  </p>
                </div>

                {submitted ? (
                  <div className="text-center py-8">
                    <CheckCircle2 size={48} className="text-emerald-500 mx-auto mb-3" />
                    <h5 className="font-serif text-xl font-light text-brand-white mb-2 capitalize">
                      Inquiry Dispatched!
                    </h5>
                    <p className="text-xs text-stone-600 dark:text-brand-stone max-w-md mx-auto mb-6 font-light capitalize">
                      Thank You For Your Interest. Our Commercial Real Estate Desk Has Received Your Request And Will Contact You Directly To Schedule Your Site Visit.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setFormOpen(false)
                      }}
                      className="bg-brand-bronze hover:bg-amber-700 text-white px-6 py-2.5 rounded-xl text-xs font-light capitalize tracking-wider transition-all"
                    >
                      Close Form
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] capitalize font-mono tracking-widest text-stone-600 dark:text-brand-stone font-light block mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rajesh Sharma"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-stone-50 dark:bg-brand-dark border border-stone-200 dark:border-brand-stone/20 rounded-xl px-4 py-2.5 text-xs text-stone-900 dark:text-brand-white placeholder-stone-400 focus:outline-none focus:border-brand-bronze transition-colors font-light"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] capitalize font-mono tracking-widest text-stone-600 dark:text-brand-stone font-light block mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 98290 12345"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-stone-50 dark:bg-brand-dark border border-stone-200 dark:border-brand-stone/20 rounded-xl px-4 py-2.5 text-xs text-stone-900 dark:text-brand-white placeholder-stone-400 focus:outline-none focus:border-brand-bronze transition-colors font-light"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] capitalize font-mono tracking-widest text-stone-600 dark:text-brand-stone font-light block mb-1.5">
                          Corporate Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. name@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-stone-50 dark:bg-brand-dark border border-stone-200 dark:border-brand-stone/20 rounded-xl px-4 py-2.5 text-xs text-stone-900 dark:text-brand-white placeholder-stone-400 focus:outline-none focus:border-brand-bronze transition-colors font-light"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] capitalize font-mono tracking-widest text-stone-600 dark:text-brand-stone font-light block mb-1.5">
                          Preferred Visit Date
                        </label>
                        <input
                          type="date"
                          value={formData.visitDate}
                          onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                          className="w-full bg-stone-50 dark:bg-brand-dark border border-stone-200 dark:border-brand-stone/20 rounded-xl px-4 py-2.5 text-xs text-stone-900 dark:text-brand-white placeholder-stone-400 focus:outline-none focus:border-brand-bronze transition-colors font-light"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] capitalize font-mono tracking-widest text-stone-600 dark:text-brand-stone font-light block mb-1.5">
                        Specific Requirements / Questions
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Mention business type, team size, target move-in timeline, or setup preferences..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-stone-50 dark:bg-brand-dark border border-stone-200 dark:border-brand-stone/20 rounded-xl px-4 py-2.5 text-xs text-stone-900 dark:text-brand-white placeholder-stone-400 focus:outline-none focus:border-brand-bronze transition-colors resize-none font-light"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => setFormOpen(false)}
                        className="text-xs text-stone-500 hover:text-stone-800 dark:hover:text-white transition-colors font-light capitalize"
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-bronze hover:bg-amber-700 text-white px-8 py-3 rounded-xl text-xs font-light capitalize tracking-widest transition-all shadow-md hover:scale-105 disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={14} className="animate-spin" />
                            <span>Sending Inquiry...</span>
                          </>
                        ) : (
                          <>
                            <Send size={14} />
                            <span>Submit Inquiry</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}

        </section>

        {/* ============================================================== */}
        {/* FULLSCREEN LIGHTBOX MODAL (WITH PREV / NEXT & AUTOPLAY VIDEO)   */}
        {/* ============================================================== */}
        {lightbox.isOpen && (
          <div
            className="fixed inset-0 z-[500] bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-fade-in select-none"
            onClick={closeLightbox}
          >
            {/* Lightbox Top Navigation Bar */}
            <div
              className="flex items-center justify-between z-30 pb-3 border-b border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="bg-brand-bronze/25 text-brand-bronze border border-brand-bronze/40 px-3 py-1 rounded-full font-mono text-xs capitalize">
                  {lightbox.property === 'mansarovar' ? 'Patel Marg, Mansarovar' : 'Malviya Nagar, Jaipur'}
                </span>
                <span className="bg-white/10 text-white/90 text-xs px-3 py-1 rounded-full font-mono capitalize">
                  {activeLightboxSlide.tag}
                </span>
              </div>

              <div className="flex items-center gap-3 sm:gap-4">
                <span className="text-white/70 font-mono text-xs">
                  {lightbox.index + 1} / {activeLightboxList.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                  title="Close Fullscreen (Esc)"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Lightbox Center Media Stage */}
            <div
              className="relative flex-1 flex items-center justify-center my-2 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Prev Button */}
              <button
                type="button"
                onClick={prevLightbox}
                className="absolute left-2 sm:left-6 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/60 hover:bg-white text-white hover:text-black flex items-center justify-center border border-white/20 transition-all shadow-2xl backdrop-blur-md"
                title="Previous (Left Arrow)"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Media Display (Auto-Starts Video or High-Res Image) */}
              <div className="max-w-5xl max-h-[72vh] w-full flex items-center justify-center p-2">
                {activeLightboxSlide.type === 'video' ? (
                  <video
                    key={activeLightboxSlide.src}
                    src={activeLightboxSlide.src}
                    poster={activeLightboxSlide.poster}
                    autoPlay
                    controls
                    playsInline
                    className="max-h-[72vh] max-w-full rounded-2xl shadow-2xl object-contain border border-white/15"
                  />
                ) : (
                  <img
                    key={activeLightboxSlide.src}
                    src={activeLightboxSlide.src}
                    alt={activeLightboxSlide.title}
                    className="max-h-[72vh] max-w-full rounded-2xl shadow-2xl object-contain border border-white/15 animate-fade-in"
                  />
                )}
              </div>

              {/* Next Button */}
              <button
                type="button"
                onClick={nextLightbox}
                className="absolute right-2 sm:right-6 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/60 hover:bg-white text-white hover:text-black flex items-center justify-center border border-white/20 transition-all shadow-2xl backdrop-blur-md"
                title="Next (Right Arrow)"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Lightbox Bottom Caption & Thumbnails Strip */}
            <div
              className="z-30 pt-3 border-t border-white/10 flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center max-w-2xl px-4">
                <h4 className="font-serif text-base sm:text-lg font-light text-white capitalize">
                  {activeLightboxSlide.title}
                </h4>
                <p className="text-xs text-stone-400 mt-1 line-clamp-2 font-light capitalize">
                  {activeLightboxSlide.desc}
                </p>
              </div>

              {/* Thumbnails Navigation */}
              <div className="flex items-center gap-2 overflow-x-auto max-w-full py-1 px-4">
                {activeLightboxList.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightbox((prev) => ({ ...prev, index: idx }))}
                    className={`relative shrink-0 w-14 h-10 rounded-lg overflow-hidden border transition-all ${
                      lightbox.index === idx
                        ? 'border-brand-bronze ring-2 ring-brand-bronze/50 scale-105 opacity-100'
                        : 'border-white/10 opacity-50 hover:opacity-100'
                    }`}
                    title={item.title}
                  >
                    {item.type === 'video' ? (
                      <div className="w-full h-full bg-stone-900 flex items-center justify-center relative">
                        {item.poster && <img src={item.poster} alt={item.title} className="w-full h-full object-cover" />}
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <Play size={10} className="fill-amber-400 text-amber-400" />
                        </div>
                      </div>
                    ) : (
                      <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Metric Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 border-y border-stone-200 dark:border-brand-stone/15 py-8">
          <div className="text-center p-3">
            <Building2 className="mx-auto text-brand-bronze mb-2" size={24} />
            <span className="block font-serif text-2xl font-light text-brand-white capitalize">150+</span>
            <span className="text-[10px] capitalize tracking-wider text-stone-600 dark:text-brand-stone font-mono block mt-1 font-light">Commercial Assets Managed</span>
          </div>
          <div className="text-center p-3">
            <TrendingUp className="mx-auto text-brand-bronze mb-2" size={24} />
            <span className="block font-serif text-2xl font-light text-brand-white capitalize">9.5%+</span>
            <span className="text-[10px] capitalize tracking-wider text-stone-600 dark:text-brand-stone font-mono block mt-1 font-light">Avg Rental Yield</span>
          </div>
          <div className="text-center p-3">
            <ShieldCheck className="mx-auto text-brand-bronze mb-2" size={24} />
            <span className="block font-serif text-2xl font-light text-brand-white capitalize">100%</span>
            <span className="text-[10px] capitalize tracking-wider text-stone-600 dark:text-brand-stone font-mono block mt-1 font-light">JDA Commercial Zoning</span>
          </div>
          <div className="text-center p-3">
            <CheckCircle2 className="mx-auto text-brand-bronze mb-2" size={24} />
            <span className="block font-serif text-2xl font-light text-brand-white capitalize">Off-Market</span>
            <span className="text-[10px] capitalize tracking-wider text-stone-600 dark:text-brand-stone font-mono block mt-1 font-light">Private Developer Pools</span>
          </div>
        </div>

        {/* Feature Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-xs tracking-[2px] text-brand-bronze font-light capitalize font-mono">
              Strategic Asset Acquisitions
            </span>
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-light text-brand-white leading-snug capitalize">
              High-Yield Commercial & Hospitality Towers
            </h2>
            <p className="text-sm text-stone-600 dark:text-brand-stone leading-relaxed font-light capitalize">
              Commercial Acquisitions Require Rigorous Structural Reviews, Footfall Metrics, Parking Allocations, And Clear Commercial Zoning Permissions. We Sourcing High-Performing Retail Fronts, Office Plazas, And Operational Hotels.
            </p>
            <p className="text-sm text-stone-600 dark:text-brand-stone leading-relaxed font-light capitalize">
              Our Confidential Off-Market Desk Gives Institutional Buyers Direct Access To Off-Market Commercial Buildings, Pre-Rented Bank Premises, And Prime Roadside Plots In Jaipur.
            </p>

            <div className="flex flex-wrap gap-3 mt-2">
              <a
                href={`https://wa.me/917599912345?text=${whatsappMalviya}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-full text-xs font-light capitalize tracking-wider transition-all shadow-md"
              >
                <MessageSquare size={15} /> WhatsApp Commercial Desk
              </a>
              <Link
                to="/contact.html"
                className="inline-flex items-center gap-2 border border-brand-stone/30 hover:border-brand-bronze text-brand-white px-5 py-2.5 rounded-full text-xs font-light capitalize tracking-wider transition-all"
              >
                Inquire Commercial <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden border border-brand-stone/20 shadow-xl relative aspect-[4/3]">
              <img
                src="/gallery-hotel.png"
                alt="Jaipur Luxury Grand Hotel Resort"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-6 flex flex-col justify-end">
                <span className="text-[10px] capitalize tracking-widest text-amber-400 font-mono font-light">Commercial Asset</span>
                <span className="text-base sm:text-lg font-serif font-light text-white capitalize">Luxury Grand Hotel & Resort Sector</span>
              </div>
            </div>
          </div>
        </div>

        {/* Protocols Card Grid */}
        <div className="bg-brand-charcoal rounded-3xl p-6 sm:p-8 md:p-10 border border-brand-stone/10 mb-16 shadow-lg">
          <div className="text-center mb-8">
            <span className="text-xs tracking-[3px] text-brand-bronze font-light capitalize font-mono block mb-1">Commercial Matrix</span>
            <h3 className="font-serif text-2xl md:text-3xl font-light text-brand-white capitalize">Commercial Services Matrix</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: "Corporate Office Towers & Workspaces",
                desc: "Sourcing modern multi-tenant IT parks, corporate towers, and executive office spaces in Jaipur."
              },
              {
                title: "High-Footfall Retail Plazas",
                desc: "Prime corner retail showrooms, food court blocks, and high-street shopping arcades."
              },
              {
                title: "Operating Hotel Resorts & Heritage Assets",
                desc: "5-star luxury resorts, heritage hotel structures, and boutique hospitality properties in Rajasthan."
              },
              {
                title: "Pre-Rented Institutional Leases",
                desc: "Stable income-generating commercial properties pre-leased to national banks and multinational brands."
              }
            ].map((card, idx) => (
              <div key={idx} className="bg-stone-50 dark:bg-brand-dark/60 border border-stone-200/80 dark:border-brand-stone/10 rounded-2xl p-5 hover:border-brand-bronze transition-colors">
                <span className="font-serif text-xl font-light text-brand-bronze block mb-1">0{idx + 1}</span>
                <h4 className="font-serif text-base font-light text-stone-900 dark:text-brand-white mb-1.5 capitalize">{card.title}</h4>
                <p className="text-xs text-stone-600 dark:text-brand-stone leading-relaxed font-light capitalize">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Commercial
