import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  ShieldCheck,
  Home as HomeIcon,
  Award,
  ArrowRight,
  MessageSquare,
  Mail,
  ChevronLeft,
  ChevronRight,
  Send,
  Loader2,
  X,
  ChevronDown,
  Maximize2,
  Coins,
  MapPin,
  Plane,
} from 'lucide-react'
import { submitLead } from '../../services/leadService'

type MediaSlide = {
  type: 'image' | 'video'
  src: string
  title: string
  tag: string
  desc: string
}

export const Residential: React.FC = () => {
  // Carousel State for Siddharth Nagar Property
  const [siddharthIdx, setSiddharthIdx] = useState(0)
  const [showSiddharthDetails, setShowSiddharthDetails] = useState(false)

  // Fullscreen Lightbox Modal State
  const [lightbox, setLightbox] = useState<{
    isOpen: boolean
    index: number
  }>({
    isOpen: false,
    index: 0,
  })

  // Direct Inquiry Form State
  const [formOpen, setFormOpen] = useState(false)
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
  // SIDDHARTH NAGAR BUILDER FLOOR APARTMENT MEDIA (2 PHOTOS)
  // =========================================================================
  const siddharthMedia: MediaSlide[] = [
    {
      type: 'image',
      src: '/properties/siddharth-nagar-apartment/building-exterior.jpg',
      title: 'Contemporary Multi-Story Gated Complex',
      tag: 'Building Exterior',
      desc: 'Architectural residential tower with open balconies, internal courtyard, and 24/7 gated colony security in Siddharth Nagar.',
    },
    {
      type: 'image',
      src: '/properties/siddharth-nagar-apartment/living-room.jpg',
      title: 'Spacious 1st Floor Living & Lounge Hall',
      tag: 'Living Space',
      desc: 'Naturally lit central hall with polished flooring, wooden door entry, and versatile layout for family living or short-term guests.',
    },
  ]

  // Slide Navigation Handlers
  const nextSiddharth = () => setSiddharthIdx((prev) => (prev + 1) % siddharthMedia.length)
  const prevSiddharth = () => setSiddharthIdx((prev) => (prev - 1 + siddharthMedia.length) % siddharthMedia.length)

  // Lightbox Handlers
  const openLightbox = (idx: number) => {
    setLightbox({ isOpen: true, index: idx })
  }

  const closeLightbox = () => {
    setLightbox((prev) => ({ ...prev, isOpen: false }))
  }

  const nextLightbox = () => {
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index + 1) % siddharthMedia.length,
    }))
  }

  const prevLightbox = () => {
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index - 1 + siddharthMedia.length) % siddharthMedia.length,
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
  }, [lightbox.isOpen])

  const activeLightboxSlide = siddharthMedia[lightbox.index] || siddharthMedia[0]

  // WhatsApp Message URL
  const whatsappSiddharth = encodeURIComponent(
    'Hello Bhawana Enterprises, I Am Interested In The Builder Floor Apartment For Sale At Siddharth Nagar, Malviya Nagar, Jaipur (1,300 Sq. Ft., 1st Floor, ₹65 Lakhs). Please Share Details And Arrange A Site Visit.'
  )

  // Open Form Handler
  const openInquiry = () => {
    setFormOpen(true)
    setTimeout(() => {
      const el = document.getElementById('residential-inquiry-form')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  // Handle Form Submission
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const propName = 'Builder Floor Apartment in Siddharth Nagar, Malviya Nagar (1,300 Sq. Ft., 1st Floor, ₹65 Lakhs)'

    try {
      await submitLead({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: `Residential Sale Inquiry: ${propName}`,
        property: propName,
        preferred_visit_date: formData.visitDate || 'As Soon As Possible',
        message: formData.message || 'Interested In Scheduling A Site Visit And Discussing Purchase Terms.',
        source: 'Residential Property Page',
      })
      setSubmitted(true)
    } catch (err) {
      console.error('Residential Form Submission Error:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full min-h-screen bg-brand-dark text-brand-light font-sans font-light relative z-40">
      
      {/* Hero Banner Section with Background Image */}
      <div className="relative w-full h-[60vh] min-h-[450px] overflow-hidden flex items-center justify-center">
        <img
          src="/service-residential.png"
          alt="Luxury Residential Villa Jaipur"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-brand-dark/40" />
        
        <div className="relative z-10 max-w-5xl mx-auto text-center px-6 pt-20">
          <span className="text-brand-stone font-light capitalize block mb-2 font-mono text-xs tracking-widest">
            Consultancy Category 01
          </span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-light tracking-wide text-brand-white leading-tight mb-4 capitalize">
            Residential Land & Properties
          </h1>
          <p className="text-stone-600 dark:text-brand-stone text-xs md:text-sm max-w-2xl mx-auto leading-relaxed font-light capitalize">
            Discover Prime Residential Plots, Luxury Flats, And Custom Villas In Jaipur's Prestigious Gated Communities With Absolute Title Clearance.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        {/* ============================================================== */}
        {/* FEATURED RESIDENTIAL PROPERTY FOR SALE                          */}
        {/* ============================================================== */}
        <section className="mb-24 scroll-mt-28" id="featured-residential-listings">
          
          {/* Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="inline-flex items-center gap-2 font-mono font-light text-xs capitalize text-brand-bronze mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Verified Residential Portfolio • Jaipur
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-brand-white tracking-tight leading-snug capitalize">
              Featured Property For Sale
            </h2>
            <p className="text-stone-600 dark:text-brand-stone mt-3 leading-relaxed text-sm font-light capitalize">
              Prime Builder Floor Apartment In Siddharth Nagar, Malviya Nagar, Jaipur — Ideal For Homebuyers & High-Yield Investors.
            </p>
          </div>

          {/* SINGLE FEATURED PROPERTY CARD */}
          <div className="max-w-3xl mx-auto bg-brand-charcoal rounded-[32px] p-6 sm:p-8 md:p-10 border border-stone-200/80 dark:border-brand-stone/15 shadow-xl flex flex-col justify-between transition-all hover:border-brand-bronze/40 relative">
            
            <div>
              {/* Header Pills & Title */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                <span className="bg-brand-bronze/15 text-brand-bronze border border-brand-bronze/30 px-3.5 py-1 rounded-full font-mono font-light text-xs capitalize flex items-center gap-1.5">
                  <MapPin size={12} />
                  <span>Siddharth Nagar, Malviya Nagar</span>
                </span>
                <span className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-800 dark:text-emerald-300 px-3.5 py-1 rounded-full font-mono font-light text-xs capitalize flex items-center gap-1.5">
                  <Coins size={12} />
                  <span>₹65,00,000 (₹65 Lakhs)</span>
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-light text-brand-white tracking-tight leading-snug capitalize mb-1">
                Builder Floor Apartment For Sale
              </h3>
              <p className="text-xs text-stone-600 dark:text-brand-stone mb-5 font-light capitalize">
                Siddharth Nagar, Malviya Nagar, Jaipur • 1st Floor • Well-Gated Residential Colony
              </p>

              {/* Photo Carousel with Click-To-Expand */}
              <div
                onClick={() => openLightbox(siddharthIdx)}
                className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-black shadow-lg border border-stone-200/50 dark:border-white/10 group mb-4 cursor-pointer"
                title="Click To Expand Fullscreen"
              >
                <img
                  src={siddharthMedia[siddharthIdx].src}
                  alt={siddharthMedia[siddharthIdx].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 pointer-events-none" />

                {/* Top Bar Badges */}
                <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-10 pointer-events-none">
                  <span className="bg-black/70 backdrop-blur-md text-white text-[10px] font-mono font-light px-2.5 py-1 rounded-full border border-white/15 capitalize">
                    {siddharthMedia[siddharthIdx].tag}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="bg-black/70 backdrop-blur-md text-white text-[10px] font-mono font-light px-2.5 py-1 rounded-full border border-white/15">
                      {siddharthIdx + 1} / {siddharthMedia.length}
                    </span>
                    <span className="bg-black/70 backdrop-blur-md text-white p-1 rounded-full border border-white/15">
                      <Maximize2 size={12} />
                    </span>
                  </div>
                </div>

                {/* Caption */}
                <div className="absolute bottom-3 left-4 right-4 z-10 pointer-events-none">
                  <h4 className="font-serif text-sm sm:text-base font-light text-white drop-shadow capitalize">
                    {siddharthMedia[siddharthIdx].title}
                  </h4>
                </div>

                {/* Carousel Arrows */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    prevSiddharth()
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
                    nextSiddharth()
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 backdrop-blur-md transition-all shadow-md z-20"
                  title="Next Slide"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Thumbnails Row */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                {siddharthMedia.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSiddharthIdx(idx)}
                    className={`relative rounded-lg overflow-hidden aspect-[16/10] border transition-all ${
                      siddharthIdx === idx
                        ? 'border-brand-bronze ring-2 ring-brand-bronze/40 scale-102'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* 4 Bento Mini-Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div className="bg-stone-50 dark:bg-brand-dark/70 p-3.5 rounded-2xl border border-stone-200/80 dark:border-brand-stone/10">
                  <span className="text-[10px] font-mono capitalize text-brand-bronze font-light block mb-0.5">Area</span>
                  <span className="text-base font-light text-stone-900 dark:text-brand-white block capitalize">1,300 Sq. Ft.</span>
                  <span className="text-[10px] text-stone-600 dark:text-brand-stone font-light capitalize">Spacious Floorplate</span>
                </div>

                <div className="bg-stone-50 dark:bg-brand-dark/70 p-3.5 rounded-2xl border border-stone-200/80 dark:border-brand-stone/10">
                  <span className="text-[10px] font-mono capitalize text-brand-bronze font-light block mb-0.5">Price</span>
                  <span className="text-base font-light text-emerald-700 dark:text-emerald-400 block capitalize">₹65 Lakhs</span>
                  <span className="text-[10px] text-stone-600 dark:text-brand-stone font-light capitalize">Attractive Value</span>
                </div>

                <div className="bg-stone-50 dark:bg-brand-dark/70 p-3.5 rounded-2xl border border-stone-200/80 dark:border-brand-stone/10">
                  <span className="text-[10px] font-mono capitalize text-brand-bronze font-light block mb-0.5">Floor</span>
                  <span className="text-base font-light text-stone-900 dark:text-brand-white block capitalize">1st Floor</span>
                  <span className="text-[10px] text-stone-600 dark:text-brand-stone font-light capitalize">Easy Access</span>
                </div>

                <div className="bg-stone-50 dark:bg-brand-dark/70 p-3.5 rounded-2xl border border-stone-200/80 dark:border-brand-stone/10">
                  <span className="text-[10px] font-mono capitalize text-brand-bronze font-light block mb-0.5">Est. Rent</span>
                  <span className="text-base font-light text-amber-700 dark:text-amber-400 block capitalize">~₹25,000 / Mo</span>
                  <span className="text-[10px] text-stone-600 dark:text-brand-stone font-light capitalize">Rental Potential</span>
                </div>
              </div>

              {/* Key Features Tags */}
              <div className="mb-6">
                <span className="text-[10px] capitalize font-mono tracking-wider text-brand-bronze font-light block mb-2">
                  Key Features & Highlights
                </span>
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize flex items-center gap-1">
                    <ShieldCheck size={12} className="text-emerald-500" />
                    Well-Gated & Secure Colony
                  </span>
                  <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize flex items-center gap-1">
                    <Plane size={12} className="text-amber-500" />
                    Near Jaipur International Airport
                  </span>
                  <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                    Prime Malviya Nagar Locality
                  </span>
                  <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                    Airbnb & Short-Term Rental Potential
                  </span>
                  <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                    Residential & Investment Ready
                  </span>
                  <span className="bg-stone-100 dark:bg-brand-dark px-2.5 py-1 rounded-lg text-stone-700 dark:text-brand-stone border border-stone-200 dark:border-brand-stone/10 capitalize">
                    1st Floor Placement
                  </span>
                </div>
              </div>

              {/* Expandable Details Accordion */}
              {showSiddharthDetails && (
                <div className="mt-4 pt-4 border-t border-stone-200 dark:border-brand-stone/10 mb-6 text-xs text-stone-600 dark:text-brand-stone leading-relaxed animate-fade-in font-light capitalize">
                  <p className="mb-2">
                    <strong className="text-stone-900 dark:text-white font-normal capitalize">Investment Highlights:</strong> An Attractive Investment Opportunity For Buyers Looking To Generate Consistent Rental Income. The Property Has An Estimated Rental Potential Of Approximately ₹25,000 Per Month, Subject To Rental Terms And Market Demand. Its Strategic Location Near Jaipur International Airport Also Makes It Worth Considering For Short-Term Rental And Airbnb-Style Accommodation.
                  </p>
                  <p className="mb-2">
                    <strong className="text-stone-900 dark:text-white font-normal capitalize">Location Advantage:</strong> Situated In Siddharth Nagar, Malviya Nagar, Offering Convenient Access To Jaipur International Airport, Jawahar Circle, World Trade Park, And Key Destinations Across The City.
                  </p>
                  <p>
                    <strong className="text-stone-900 dark:text-white font-normal capitalize">Ideal Choice:</strong> An Ideal Choice For Homebuyers And Real Estate Investors Looking For A High-Quality Property With Immediate Rental Income Potential.
                  </p>
                </div>
              )}
            </div>

            {/* Action Buttons Row */}
            <div className="pt-4 border-t border-stone-200/80 dark:border-brand-stone/15 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowSiddharthDetails(!showSiddharthDetails)}
                className="text-xs text-brand-bronze hover:underline font-light capitalize flex items-center gap-1"
              >
                <span>{showSiddharthDetails ? 'Hide Full Specs' : 'View Full Specs & Investment Details'}</span>
                <ChevronDown size={14} className={`transition-transform ${showSiddharthDetails ? 'rotate-180' : ''}`} />
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={`https://wa.me/917599912345?text=${whatsappSiddharth}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-full text-xs font-light capitalize tracking-wider transition-all shadow-md"
                >
                  <MessageSquare size={14} />
                  <span>WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={openInquiry}
                  className="inline-flex items-center gap-1.5 bg-stone-900 dark:bg-white text-white dark:text-stone-950 hover:bg-brand-bronze dark:hover:bg-amber-400 px-4 py-2.5 rounded-full text-xs font-light capitalize tracking-wider transition-all shadow-md"
                >
                  <Mail size={14} />
                  <span>Enquire</span>
                </button>
              </div>
            </div>

          </div>

          {/* ========================================================== */}
          {/* DIRECT RESIDENTIAL INQUIRY FORM MODAL / DRAWER             */}
          {/* ========================================================== */}
          {formOpen && (
            <div className="mt-12 pt-10 border-t border-brand-bronze/30 scroll-mt-24" id="residential-inquiry-form">
              <div className="max-w-2xl mx-auto bg-brand-charcoal p-6 sm:p-8 md:p-10 rounded-[28px] border border-brand-bronze/40 shadow-2xl">
                <div className="text-center mb-6">
                  <span className="text-[10px] tracking-[3px] font-mono capitalize text-brand-bronze font-light block mb-1">
                    Direct Residential Desk
                  </span>
                  <h4 className="font-serif text-2xl md:text-3xl font-light text-brand-white capitalize">
                    Inquire & Schedule Site Visit
                  </h4>
                  <p className="text-xs text-stone-600 dark:text-brand-stone mt-1 font-light capitalize">
                    Builder Floor Apartment in Siddharth Nagar, Malviya Nagar (1,300 Sq. Ft. • 1st Floor • ₹65 Lakhs)
                  </p>
                </div>

                {submitted ? (
                  <div className="text-center py-8">
                    <CheckCircle2 size={48} className="text-emerald-500 mx-auto mb-3" />
                    <h5 className="font-serif text-xl font-light text-brand-white mb-2 capitalize">
                      Inquiry Dispatched!
                    </h5>
                    <p className="text-xs text-stone-600 dark:text-brand-stone max-w-md mx-auto mb-6 font-light capitalize">
                      Thank You For Your Interest. Our Residential Advisory Desk Has Received Your Request And Will Contact You Directly To Schedule Your Site Visit.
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
                          Corporate / Personal Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. name@domain.com"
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
                        Specific Questions / Requirements
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Mention your purchase timeline, loan requirements, or investment goals..."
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
        {/* FULLSCREEN LIGHTBOX MODAL                                       */}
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
                  Siddharth Nagar, Malviya Nagar
                </span>
                <span className="bg-white/10 text-white/90 text-xs px-3 py-1 rounded-full font-mono capitalize">
                  {activeLightboxSlide.tag}
                </span>
              </div>

              <div className="flex items-center gap-3 sm:gap-4">
                <span className="text-white/70 font-mono text-xs">
                  {lightbox.index + 1} / {siddharthMedia.length}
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

              {/* Media Display */}
              <div className="max-w-5xl max-h-[72vh] w-full flex items-center justify-center p-2">
                <img
                  key={activeLightboxSlide.src}
                  src={activeLightboxSlide.src}
                  alt={activeLightboxSlide.title}
                  className="max-h-[72vh] max-w-full rounded-2xl shadow-2xl object-contain border border-white/15 animate-fade-in"
                />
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
                {siddharthMedia.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightbox((prev) => ({ ...prev, index: idx }))}
                    className={`relative shrink-0 w-16 h-11 rounded-lg overflow-hidden border transition-all ${
                      lightbox.index === idx
                        ? 'border-brand-bronze ring-2 ring-brand-bronze/50 scale-105 opacity-100'
                        : 'border-white/10 opacity-50 hover:opacity-100'
                    }`}
                    title={item.title}
                  >
                    <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Metric Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24 border-y border-stone-200 dark:border-brand-stone/15 py-10">
          <div className="text-center p-4">
            <ShieldCheck className="mx-auto text-brand-bronze mb-2" size={28} />
            <span className="block font-serif text-2xl font-light text-brand-white capitalize">100%</span>
            <span className="text-[9px] capitalize tracking-widest text-stone-600 dark:text-brand-stone font-mono font-light">JDA / RERA Verified</span>
          </div>
          <div className="text-center p-4">
            <HomeIcon className="mx-auto text-brand-bronze mb-2" size={28} />
            <span className="block font-serif text-2xl font-light text-brand-white capitalize">500+</span>
            <span className="text-[9px] capitalize tracking-widest text-stone-600 dark:text-brand-stone font-mono font-light">Villas & Plots Closed</span>
          </div>
          <div className="text-center p-4">
            <Award className="mx-auto text-brand-bronze mb-2" size={28} />
            <span className="block font-serif text-2xl font-light text-brand-white capitalize">20+ Yrs</span>
            <span className="text-[9px] capitalize tracking-widest text-stone-600 dark:text-brand-stone font-mono font-light">Jaipur Local Domain</span>
          </div>
          <div className="text-center p-4">
            <CheckCircle2 className="mx-auto text-brand-bronze mb-2" size={28} />
            <span className="block font-serif text-2xl font-light text-brand-white capitalize">Zero</span>
            <span className="text-[9px] capitalize tracking-widest text-stone-600 dark:text-brand-stone font-mono font-light">Broker Bloat Guarantee</span>
          </div>
        </div>

        {/* Story & Image Feature Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="text-[10px] tracking-[3px] text-brand-bronze font-light capitalize font-mono">
              Unmatched Living Standards
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-brand-white leading-snug capitalize">
              Luxury Gated Communities & Custom Villa Holdings
            </h2>
            <p className="text-xs md:text-sm text-stone-600 dark:text-brand-stone leading-relaxed font-light capitalize">
              Finding The Right Plot Or Flat In Jaipur Can Be Complex Without Verified Registries. We Filter Properties By JDA Approvals, RERA Compliance, Title Safety, And Clear Zoning Registries.
            </p>
            <p className="text-xs md:text-sm text-stone-600 dark:text-brand-stone leading-relaxed font-light capitalize">
              We Guide Home Buyers Through Property Selection, Private Site Walkthroughs, Structural Assessment Coordination, Registry File Audit, And Official Deed Transfers.
            </p>

            <div className="flex gap-4 mt-2">
              <a
                href={`https://wa.me/917599912345?text=${whatsappSiddharth}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full text-xs font-light capitalize tracking-wider transition-all shadow-lg"
              >
                <MessageSquare size={16} /> WhatsApp Inquiry
              </a>
              <Link
                to="/contact.html"
                className="inline-flex items-center gap-2 border border-brand-stone/30 hover:border-brand-bronze text-brand-white px-6 py-3 rounded-full text-xs font-light capitalize tracking-wider transition-all"
              >
                Book Viewing <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden border border-brand-stone/20 shadow-2xl relative aspect-[4/3]">
              <img
                src="/gallery-condo.png"
                alt="Jaipur Luxury Flat Layout"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 flex flex-col justify-end">
                <span className="text-[9px] capitalize tracking-widest text-amber-400 font-mono font-light">Featured Jaipur Sector</span>
                <span className="text-lg font-serif font-light text-white capitalize">Serenity Residential Condos & Plots</span>
              </div>
            </div>
          </div>
        </div>

        {/* Protocols Card Grid */}
        <div className="bg-brand-charcoal rounded-3xl p-8 md:p-12 border border-brand-stone/10 mb-20">
          <div className="text-center mb-12">
            <span className="text-[10px] tracking-[4px] text-brand-bronze font-light capitalize font-mono block mb-2">Service Standards</span>
            <h3 className="font-serif text-2xl md:text-3xl font-light text-brand-white capitalize">Residential Acquisition Protocols</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Target Property Profile Matching",
                desc: "Custom matching based on your budget, family space requirements, and preferred Jaipur locality (C-Scheme, Vaishali Nagar, Jagatpura, Mansarovar)."
              },
              {
                title: "JDA & RERA Title Audit",
                desc: "Complete documentation audit to verify 99-year lease deeds, free-hold titles, conversion charges, and layout plan approvals."
              },
              {
                title: "Direct Negotiation & Fair Valuation",
                desc: "Transparent price negotiation directly with verified property owners to eliminate artificial broker margin markups."
              },
              {
                title: "Deed Transfer & Legal Closing",
                desc: "End-to-end stamp duty calculation, registry appointment coordination, and official power of attorney/deed transfers."
              }
            ].map((card, idx) => (
              <div key={idx} className="bg-stone-50 dark:bg-brand-dark/60 border border-stone-200/80 dark:border-brand-stone/10 rounded-2xl p-6 hover:border-brand-bronze transition-colors">
                <span className="font-serif text-2xl font-light text-brand-bronze block mb-2">0{idx + 1}</span>
                <h4 className="font-serif text-lg font-light text-stone-900 dark:text-brand-white mb-2 capitalize">{card.title}</h4>
                <p className="text-xs text-stone-600 dark:text-brand-stone leading-relaxed font-light capitalize">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Residential
