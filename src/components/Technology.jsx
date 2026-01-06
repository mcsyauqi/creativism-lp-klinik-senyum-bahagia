const technologies = [
  {
    name: 'iTero Element 5D Scanner',
    description: 'Cetak gigi digital tanpa bahan cetak tradisional yang sering bikin mual. Hasil 10x lebih akurat, prosedur 5x lebih cepat, dan Anda bisa langsung lihat simulasi 3D hasil treatment di layar.',
    benefit: 'Tidak ada lagi bahan cetak yang tidak nyaman di mulut',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Digital Panoramic X-Ray',
    description: 'Radiasi 90% lebih rendah dibanding x-ray konvensional. Hasil muncul instan dalam hitungan detik di layar, bukan menit menunggu film dikembangkan.',
    benefit: 'Lebih aman, hasil lebih cepat, gambar lebih detail',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Waterlase Dental Laser',
    description: 'Prosedur soft tissue tanpa pisau bedah konvensional. Minimal bleeding, faster healing, dan seringkali bahkan tanpa perlu anestesi sama sekali.',
    benefit: 'Lebih nyaman, penyembuhan lebih cepat',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'CEREC CAD/CAM System',
    description: 'Crown, veneer, dan inlay dibuat langsung di tempat dalam satu kunjungan. Tidak perlu lagi pakai mahkota sementara yang tidak nyaman selama berminggu-minggu.',
    benefit: 'Selesai dalam 1 hari, bukan 2 minggu bolak-balik',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Class B Autoclave Sterilization',
    description: 'Standar sterilisasi setara rumah sakit untuk semua instrumen. Setiap alat dikemas individual dalam pouch steril dan hanya dibuka di depan mata Anda.',
    benefit: 'Jaminan kebersihan dan keamanan 100%',
    image: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=600&q=80',
  },
]

export default function Technology() {
  return (
    <section id="teknologi" className="section-padding bg-gradient-to-b from-primary-50/50 to-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title">
            Teknologi Terdepan untuk <span className="gradient-text">Kenyamanan Anda</span>
          </h2>
          <p className="section-subtitle">
            Investasi kami pada teknologi adalah investasi untuk pengalaman Anda yang lebih baik
          </p>
        </div>

        {/* Technology Cards - Horizontal Scroll on Mobile */}
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-80 md:w-auto snap-center card group"
            >
              {/* Image */}
              <div className="relative h-48 -mx-6 -mt-6 mb-6 overflow-hidden rounded-t-2xl">
                <img
                  src={tech.image}
                  alt={tech.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-heading font-bold text-secondary-900 mb-2">
                {tech.name}
              </h3>
              <p className="text-secondary-600 text-sm leading-relaxed mb-4">
                {tech.description}
              </p>

              {/* Benefit Badge */}
              <div className="bg-primary-50 rounded-xl px-4 py-3">
                <p className="text-sm font-medium text-primary-700">
                  {tech.benefit}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
