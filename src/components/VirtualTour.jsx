import { PlayIcon } from '@heroicons/react/24/solid'

const highlights = [
  { name: 'Ruang Tunggu', description: 'Nyaman dengan AC, WiFi, dan welcome drink' },
  { name: 'Ruang Perawatan', description: 'Modern dengan teknologi terkini' },
  { name: 'Sterilization Center', description: 'Standar sterilisasi rumah sakit' },
  { name: 'Kids Zone', description: 'Area bermain seru untuk anak-anak' },
  { name: 'Ruang Konsultasi', description: 'Private dan nyaman untuk diskusi' },
]

export default function VirtualTour() {
  return (
    <section className="section-padding bg-gradient-to-b from-white to-primary-50/50">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="section-title">
            Intip <span className="gradient-text">Fasilitas</span> Kami
          </h2>
          <p className="section-subtitle">
            Ruangan modern, nyaman, dan steril
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Video/Virtual Tour Preview */}
          <div className="relative aspect-video rounded-3xl overflow-hidden group cursor-pointer shadow-elevated">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80"
              alt="Virtual tour klinik"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 bg-white/95 rounded-full flex items-center justify-center shadow-elevated group-hover:scale-110 transition-transform">
                <PlayIcon className="w-10 h-10 text-primary-600 ml-1" />
              </div>
            </div>

            {/* 360 Badge */}
            <div className="absolute top-4 left-4">
              <span className="bg-white/90 text-secondary-800 text-sm font-semibold px-4 py-2 rounded-full flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                360° Virtual Tour
              </span>
            </div>

            {/* Duration */}
            <div className="absolute bottom-4 right-4">
              <span className="bg-black/70 text-white text-sm font-medium px-3 py-1.5 rounded-lg">
                2:30
              </span>
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-4">
            <h3 className="text-xl font-heading font-bold text-secondary-900 mb-6">
              Apa yang Akan Anda Lihat
            </h3>

            {highlights.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-soft hover:shadow-card transition-shadow"
              >
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-700 font-bold">{index + 1}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-secondary-900">{item.name}</h4>
                  <p className="text-sm text-secondary-600">{item.description}</p>
                </div>
              </div>
            ))}

            <div className="pt-4">
              <a href="#booking" className="btn-secondary w-full sm:w-auto text-center">
                Ingin lihat langsung? Jadwalkan kunjungan
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
