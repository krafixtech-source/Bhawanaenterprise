import React, { useState } from 'react'
import { X } from 'lucide-react'

export const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [activeFilter, setActiveFilter] = useState('ALL')

  const galleryItems = [
    {
      title: 'Serenity Condo Suite',
      category: 'RESIDENTIAL',
      image: '/gallery-condo.png',
      desc: 'Jaipur upscale modern apartment flat concept.'
    },
    {
      title: 'Luxury Grand Hotel',
      category: 'COMMERCIAL',
      image: '/gallery-hotel.png',
      desc: 'Premium commercial resort model in Jaipur.'
    },
    {
      title: 'Industrial Warehouse',
      category: 'INDUSTRIAL',
      image: '/gallery-warehouse.png',
      desc: 'Logistic storage layout structure.'
    },
    {
      title: 'Premium Agricultural Land',
      category: 'AGRICULTURAL',
      image: '/gallery-agri.png',
      desc: 'Fertile agricultural fields in Rajasthan.'
    },
    {
      title: 'Luxury Farmhouse Retreat',
      category: 'RESIDENTIAL',
      image: '/gallery-farmhouse.png',
      desc: 'Private green getaway property.'
    },
    {
      title: 'Modern Business Office',
      category: 'COMMERCIAL',
      image: '/gallery-office.png',
      desc: 'Jaipur corporate office workspace layout.'
    }
  ]

  const categories = ['ALL', 'RESIDENTIAL', 'COMMERCIAL', 'INDUSTRIAL', 'AGRICULTURAL']

  const filteredItems = activeFilter === 'ALL'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter)

  return (
    <div className="w-full min-h-screen bg-brand-dark text-brand-light pt-32 pb-24 px-6 md:px-12 font-sans relative z-40">
      <div className="max-w-6xl mx-auto">
        
        {/* Page Header */}
        <div className="mb-12 text-center">
          <span className="text-brand-bronze font-semibold text-xs tracking-widest uppercase block mb-2">Visual Portfolio</span>
          <h1 className="text-3xl md:text-5xl font-serif leading-tight font-bold tracking-wide capitalize text-brand-white">
            Property Gallery
          </h1>
          <p className="text-stone-600 dark:text-brand-stone text-sm mt-3">
            Curated architectural renderings and strategic site images
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider capitalize border transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-brand-bronze text-white border-brand-bronze shadow-md'
                  : 'bg-brand-charcoal border-stone-200 dark:border-white/10 hover:border-brand-bronze text-stone-700 dark:text-stone-300 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedImage(item.image)}
              className="group bg-brand-charcoal border border-stone-200/80 dark:border-white/10 rounded-2xl overflow-hidden hover:border-brand-bronze transition-colors duration-300 flex flex-col justify-between h-full shadow-sm hover:shadow-md cursor-pointer"
            >
              {/* Image box - Taller height */}
              <div className="overflow-hidden h-72 sm:h-80 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-xs uppercase tracking-widest text-white border border-white/30 px-4 py-2 rounded-full bg-black/50 backdrop-blur-sm">
                    Enlarge Image
                  </span>
                </div>
              </div>

              {/* Text box */}
              <div className="p-6">
                <span className="text-[10px] text-brand-bronze font-bold tracking-widest block uppercase mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg font-bold text-brand-white mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-brand-stone font-sans leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Image Modal Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/95 z-[300] flex items-center justify-center p-4">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-stone-400 hover:text-white flex items-center gap-2 text-xs uppercase tracking-widest font-bold"
            >
              <X size={20} />
              <span>Close</span>
            </button>
            <img
              src={selectedImage}
              alt="Enlarged property view"
              className="max-w-full max-h-[85vh] object-contain rounded-lg border border-white/15 shadow-2xl"
            />
          </div>
        )}

      </div>
    </div>
  )
}
export default Gallery
