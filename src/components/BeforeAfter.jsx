import { useState } from 'react'

const cases = [
  {
    id: 1,
    treatment: 'Smile Makeover',
    details: '8 Veneer gigi atas untuk full smile makeover',
    duration: '2 minggu (3 kunjungan)',
    testimonial: 'Selama 35 tahun saya tidak pernah pede senyum lebar di foto. Sekarang saya tidak bisa berhenti tersenyum dan selfie!',
    doctor: 'drg. Siti Nurhaliza, Sp.Pros',
    beforeImage: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=400&q=80',
    afterImage: 'https://images.unsplash.com/photo-1581391524581-71d00c8e5e72?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    treatment: 'Teeth Whitening',
    details: 'Zoom Whitening',
    duration: '1 sesi (90 menit)',
    testimonial: '6 shade lebih putih! Tidak sakit sama sekali, padahal saya kira akan ngilu banget.',
    doctor: 'drg. Amanda Putri, Sp.KG',
    beforeImage: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=400&q=80',
    afterImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    treatment: 'Invisalign',
    details: 'Invisalign Full Treatment untuk crowding parah',
    duration: '14 bulan',
    testimonial: 'Dulu malu banget gigi saya berantakan. Sekarang teman-teman tidak percaya ini gigi asli bukan veneer.',
    doctor: 'drg. Rizky Pratama, Sp.Ort',
    beforeImage: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=400&q=80',
    afterImage: 'https://images.unsplash.com/photo-1601758174114-e711c0cbaa69?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 4,
    treatment: 'Dental Implant',
    details: '1 Implan gigi depan + Crown',
    duration: '4 bulan total proses',
    testimonial: 'Kehilangan gigi depan karena kecelakaan adalah mimpi buruk. Sekarang tidak ada seorangpun yang tahu itu implan!',
    doctor: 'drg. Siti Nurhaliza, Sp.Pros',
    beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=400&q=80',
    afterImage: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=400&q=80',
  },
]

function BeforeAfterSlider({ beforeImage, afterImage, treatment }) {
  const [sliderPosition, setSliderPosition] = useState(50)

  const handleSliderChange = (e) => {
    setSliderPosition(e.target.value)
  }

  return (
    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary-100">
      {/* After Image (Background) */}
      <img
        src={afterImage}
        alt={`${treatment} - After`}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={`${treatment} - Before`}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Slider Line */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
      >
        {/* Slider Handle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-card flex items-center justify-center">
          <svg className="w-5 h-5 text-secondary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
          </svg>
        </div>
      </div>

      {/* Slider Input */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={handleSliderChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        aria-label="Compare before and after"
      />

      {/* Labels */}
      <div className="absolute bottom-4 left-4">
        <span className="bg-black/60 text-white text-xs font-medium px-3 py-1.5 rounded-full">
          Before
        </span>
      </div>
      <div className="absolute bottom-4 right-4">
        <span className="bg-primary-600 text-white text-xs font-medium px-3 py-1.5 rounded-full">
          After
        </span>
      </div>
    </div>
  )
}

export default function BeforeAfter() {
  return (
    <section className="section-padding bg-gradient-to-b from-white to-secondary-50">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title">
            Transformasi <span className="gradient-text">Senyum Nyata</span>
          </h2>
          <p className="section-subtitle">
            Hasil kerja tim kami yang berbicara lebih keras dari kata-kata
          </p>
          <p className="text-sm text-secondary-500 mt-2">
            *Hasil dapat bervariasi untuk setiap individu
          </p>
        </div>

        {/* Cases Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {cases.map((caseItem) => (
            <div key={caseItem.id} className="card-elevated">
              {/* Slider */}
              <BeforeAfterSlider
                beforeImage={caseItem.beforeImage}
                afterImage={caseItem.afterImage}
                treatment={caseItem.treatment}
              />

              {/* Info */}
              <div className="mt-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-heading font-bold text-secondary-900">
                      {caseItem.treatment}
                    </h3>
                    <p className="text-sm text-secondary-600">{caseItem.details}</p>
                  </div>
                  <span className="bg-primary-100 text-primary-700 text-xs font-medium px-3 py-1 rounded-full">
                    {caseItem.duration}
                  </span>
                </div>

                {/* Testimonial */}
                <blockquote className="text-secondary-600 italic text-sm leading-relaxed border-l-4 border-primary-400 pl-4 my-4">
                  "{caseItem.testimonial}"
                </blockquote>

                <p className="text-sm text-secondary-500">
                  Ditangani oleh: <span className="font-medium text-secondary-700">{caseItem.doctor}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
