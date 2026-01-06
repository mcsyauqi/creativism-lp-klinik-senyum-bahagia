import { SparklesIcon, CheckIcon } from '@heroicons/react/24/outline'

const promos = [
  {
    title: 'Paket Senyum Cerah',
    includes: ['Scaling', 'Polishing', 'Whitening'],
    normalPrice: 'Rp 3.200.000',
    promoPrice: 'Rp 2.499.000',
    savings: 'Rp 701.000',
    validUntil: '31 Januari 2024',
    featured: false,
  },
  {
    title: 'New Patient Welcome Package',
    badge: 'BEST VALUE',
    includes: ['Konsultasi', 'X-Ray Panoramic', 'Scaling dasar'],
    normalPrice: 'Rp 850.000',
    promoPrice: 'Rp 399.000',
    savings: 'Rp 451.000',
    note: 'Khusus untuk kunjungan pertama',
    featured: true,
  },
]

export default function Promo() {
  return (
    <section id="promo" className="section-padding bg-gradient-to-br from-accent-50 via-accent-100/50 to-accent-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-accent-200/50 rounded-full blur-2xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-accent-200/50 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-accent-400 rounded-full opacity-50" />
      <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-accent-500 rounded-full opacity-40" />

      <div className="mx-auto max-w-7xl relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-accent-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <SparklesIcon className="w-5 h-5" />
            Promo Spesial Bulan Ini
          </div>
          <h2 className="section-title text-secondary-900">
            Hemat Lebih Banyak untuk <span className="text-accent-600">Senyum Lebih Cerah</span>
          </h2>
        </div>

        {/* Promo Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {promos.map((promo, index) => (
            <div
              key={index}
              className={`bg-white rounded-3xl p-8 shadow-card relative ${
                promo.featured ? 'ring-2 ring-accent-500' : ''
              }`}
            >
              {/* Badge */}
              {promo.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-accent-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-soft">
                    {promo.badge}
                  </span>
                </div>
              )}

              {/* Title */}
              <h3 className="text-xl font-heading font-bold text-secondary-900 mb-4 text-center">
                {promo.title}
              </h3>

              {/* Includes */}
              <div className="space-y-2 mb-6">
                {promo.includes.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckIcon className="w-3 h-3 text-primary-600" />
                    </div>
                    <span className="text-secondary-700">{item}</span>
                  </div>
                ))}
              </div>

              {/* Pricing */}
              <div className="text-center py-6 border-t border-b border-secondary-100 mb-6">
                <p className="text-secondary-400 line-through text-lg mb-1">
                  {promo.normalPrice}
                </p>
                <p className="text-3xl font-heading font-bold text-secondary-900 mb-2">
                  {promo.promoPrice}
                </p>
                <div className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                  <span>Hemat {promo.savings}</span>
                </div>
              </div>

              {/* Note/Validity */}
              {promo.note && (
                <p className="text-sm text-secondary-500 text-center mb-4">
                  *{promo.note}
                </p>
              )}
              {promo.validUntil && (
                <p className="text-sm text-secondary-500 text-center mb-4">
                  Berlaku hingga {promo.validUntil}
                </p>
              )}

              {/* CTA */}
              <button className={`w-full py-3 rounded-xl font-semibold transition-all ${
                promo.featured
                  ? 'bg-accent-500 text-white hover:bg-accent-600 shadow-soft'
                  : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
              }`}>
                Klaim Promo
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
