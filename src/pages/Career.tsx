import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Send, Loader2 } from 'lucide-react'
import { submitLead } from '../services/leadService'

export const Career: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'consultant',
    cover: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await submitLead({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        cover: formData.cover,
        subject: `Career Application: ${formData.role}`,
        source: 'Career Page Form',
      })
    } catch (err) {
      console.error('Career submission error:', err)
    } finally {
      setIsSubmitting(false)
      navigate('/thankyou.html')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const jobs = [
    {
      title: 'Senior Property Consultant',
      department: 'Sales & Strategic Acquisition',
      location: 'Malviya Nagar, Jaipur',
      type: 'Full-Time',
      desc: 'Requires 4+ years of real estate experience in the Jaipur market. Strong negotiation skills and deep understanding of residential & commercial land dynamics are essential.'
    },
    {
      title: 'Legal Counsel & Title Analyst',
      department: 'Legal Compliance & Registry',
      location: 'Jaipur Office',
      type: 'Full-Time / Consultant',
      desc: 'Expertise in Rajasthan land registry laws, JDA protocols, title verification, and drafting joint-venture frameworks between developers and landowners.'
    },
    {
      title: 'Relationship Executive',
      department: 'Client Relations & VIP Services',
      location: 'Malviya Nagar, Jaipur',
      type: 'Full-Time',
      desc: 'Managing inquiries, conducting private site tours for HNIs and builders, and coordinating with legal managers for smooth deal execution.'
    }
  ]

  return (
    <div className="w-full min-h-screen bg-brand-dark text-brand-light pt-32 pb-24 px-6 md:px-12 font-sans relative z-40">
      <div className="max-w-6xl mx-auto">
        
        {/* Page Header */}
        <div className="mb-12 text-center">
          <span className="text-brand-bronze font-semibold text-xs tracking-widest uppercase block mb-2">Grow With Us</span>
          <h1 className="text-3xl md:text-5xl font-serif leading-tight font-bold tracking-wide capitalize text-brand-white">
            Careers
          </h1>
          <p className="text-stone-600 dark:text-brand-stone text-sm mt-3">
            Join Jaipur's elite real estate consultancy network
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Job listings */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="font-serif text-xl sm:text-2xl font-bold mb-2 text-brand-bronze">Active Opportunities</h2>
            
            {jobs.map((job, idx) => (
              <div key={idx} className="bg-brand-charcoal border border-stone-200/80 dark:border-white/10 rounded-2xl p-6 hover:border-brand-bronze transition-colors shadow-sm">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-white">{job.title}</h3>
                    <span className="text-[10px] tracking-wider text-brand-bronze uppercase font-mono block mt-0.5">{job.department}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[9px] bg-stone-100 dark:bg-white/10 text-stone-700 dark:text-white rounded px-2.5 py-1 font-mono uppercase tracking-widest border border-stone-200 dark:border-white/10">{job.type}</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-brand-stone leading-relaxed mb-4">{job.desc}</p>
                <div className="flex items-center gap-1.5 text-xs text-brand-bronze font-semibold">
                  <MapPin size={12} />
                  <span>{job.location}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Application form */}
          <div className="lg:col-span-5">
            <div className="bg-brand-charcoal border border-stone-200/80 dark:border-white/10 rounded-3xl p-6 sm:p-8 sticky top-32 shadow-sm">
              <h3 className="font-serif text-xl font-bold mb-1 text-stone-900 dark:text-white">Apply Directly</h3>
              <p className="text-xs text-stone-600 dark:text-brand-stone mb-6">Complete the information below and our legal/recruitment advisor will call you within 24 hours.</p>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-stone-600 dark:text-brand-stone mb-1 font-bold">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-stone-50 dark:bg-white/5 border border-stone-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs text-stone-900 dark:text-white focus:outline-none focus:border-brand-bronze transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-stone-600 dark:text-brand-stone mb-1 font-bold">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-stone-50 dark:bg-white/5 border border-stone-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs text-stone-900 dark:text-white focus:outline-none focus:border-brand-bronze transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-stone-600 dark:text-brand-stone mb-1 font-bold">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-stone-50 dark:bg-white/5 border border-stone-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs text-stone-900 dark:text-white focus:outline-none focus:border-brand-bronze transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-stone-600 dark:text-brand-stone mb-1 font-bold">Target Position</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full bg-stone-50 dark:bg-brand-charcoal border border-stone-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs text-stone-900 dark:text-white focus:outline-none focus:border-brand-bronze transition-colors"
                  >
                    <option value="consultant" className="bg-brand-charcoal text-stone-900 dark:text-white">Senior Property Consultant</option>
                    <option value="legal" className="bg-brand-charcoal text-stone-900 dark:text-white">Legal Counsel & Title Advisor</option>
                    <option value="relationship" className="bg-brand-charcoal text-stone-900 dark:text-white">Relationship Executive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-stone-600 dark:text-brand-stone mb-1 font-bold">Cover Letter Summary</label>
                  <textarea
                    rows={4}
                    value={formData.cover}
                    onChange={(e) => setFormData({ ...formData, cover: e.target.value })}
                    placeholder="Tell us briefly about your real estate experience in Rajasthan..."
                    className="w-full bg-stone-50 dark:bg-white/5 border border-stone-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs text-stone-900 dark:text-white focus:outline-none focus:border-brand-bronze transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-bronze text-white hover:bg-amber-700 py-3 rounded-xl transition-all duration-300 font-sans text-xs tracking-widest uppercase font-bold mt-2 flex items-center justify-center gap-2 disabled:opacity-50 shadow-md"
                >
                  {isSubmitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={12} />}
                  <span>{isSubmitting ? 'Submitting Application...' : 'Submit Application'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
export default Career
