import { useState } from 'react'
import { ClockIcon, CurrencyDollarIcon, SparklesIcon } from '@heroicons/react/24/outline'

const categories = [
  { id: 'umum', name: 'Perawatan Umum' },
  { id: 'estetika', name: 'Estetika' },
  { id: 'ortodonti', name: 'Ortodonti' },
  { id: 'bedah', name: 'Bedah' },
  { id: 'anak', name: 'Anak' },
]

const services = {
  umum: [
    {
      name: 'Scaling & Pembersihan Karang Gigi',
      description: 'Bersihkan karang gigi dan plak membandel dengan ultrasonic scaler generasi terbaru. Prosedur nyaman 30-45 menit yang membuat gigi Anda terasa seperti baru dan nafas lebih segar.',
      duration: '30-45 menit',
      price: 'Rp 250.000 - Rp 400.000',
      recommendation: 'Setiap 6 bulan sekali',
    },
    {
      name: 'Tambal Gigi Estetik',
      description: 'Perbaiki gigi berlubang dengan bahan composite resin yang warnanya 100% menyerupai gigi asli. Hasilnya sangat natural, tidak ada yang tahu Anda punya tambalan.',
      duration: '30-60 menit per gigi',
      price: 'Rp 300.000 - Rp 800.000',
      technology: 'Light-cured composite resin',
    },
    {
      name: 'Perawatan Saluran Akar (Root Canal)',
      description: 'Selamatkan gigi yang terinfeksi parah tanpa harus dicabut. Dengan teknologi rotary files generasi terbaru, prosedur jadi lebih cepat, lebih nyaman, dan tingkat keberhasilan lebih tinggi.',
      duration: '2-3 kali kunjungan',
      price: 'Rp 1.500.000 - Rp 3.000.000',
    },
  ],
  estetika: [
    {
      name: 'Veneer Gigi',
      description: 'Transformasi instan untuk senyum impian Anda. Veneer porcelain ultra-tipis yang dipasang di permukaan gigi untuk menutupi gigi kuning, patah, atau tidak rata. Hasil sangat natural dan tahan lama.',
      duration: '2 kali kunjungan (1 minggu)',
      price: 'Rp 3.500.000 - Rp 7.000.000 per gigi',
      warranty: '5 tahun dengan perawatan yang tepat',
    },
    {
      name: 'Bleaching/Whitening',
      description: 'Gigi putih cemerlang hingga 8 shade lebih cerah dalam satu sesi saja. Menggunakan Zoom WhiteSpeed dengan LED accelerator untuk hasil maksimal dan aman untuk email gigi.',
      duration: '60-90 menit (1 kali kunjungan)',
      price: 'Rp 2.500.000 - Rp 4.000.000',
      technology: 'Zoom WhiteSpeed LED accelerator',
    },
    {
      name: 'Gum Contouring',
      description: 'Perbaiki gummy smile atau garis gusi yang tidak rata dengan pembentukan gusi menggunakan dental laser. Presisi tinggi, minimal bleeding, penyembuhan super cepat.',
      duration: '30-60 menit',
      price: 'Rp 2.000.000 - Rp 5.000.000',
    },
  ],
  ortodonti: [
    {
      name: 'Behel Konvensional',
      description: 'Solusi proven yang sudah terbukti selama puluhan tahun untuk merapikan gigi. Pilihan bracket metal yang kuat atau ceramic bracket yang lebih estetik dan tidak terlalu terlihat.',
      duration: '18-24 bulan',
      price: 'Rp 8.000.000 - Rp 15.000.000',
      includes: 'Sudah termasuk kontrol bulanan',
    },
    {
      name: 'Invisalign Clear Aligner',
      description: 'Rapikan gigi tanpa kawat yang terlihat! Aligner transparan yang hampir tidak visible. Bisa dilepas saat makan dan sikat gigi, jadi lebih higienis dan nyaman.',
      duration: '12-18 bulan',
      price: 'Rp 25.000.000 - Rp 50.000.000',
      certification: 'Certified Invisalign Diamond Provider',
      featured: true,
    },
  ],
  bedah: [
    {
      name: 'Cabut Gigi Bungsu',
      description: 'Prosedur pencabutan gigi wisdom yang impacted atau tumbuh miring. Dengan opsi sedasi, Anda tidak akan merasakan apa-apa dan prosedur selesai tanpa trauma.',
      duration: '30-60 menit per gigi',
      price: 'Rp 1.500.000 - Rp 4.000.000',
    },
    {
      name: 'Implan Gigi',
      description: 'Solusi permanen dan terbaik untuk mengganti gigi yang hilang. Implan titanium grade medis yang menyatu sempurna dengan tulang rahang untuk hasil seumur hidup.',
      duration: '3-6 bulan proses lengkap',
      price: 'Rp 15.000.000 - Rp 30.000.000',
      warranty: 'Seumur hidup untuk implan fixture',
      featured: true,
    },
  ],
  anak: [
    {
      name: 'Pemeriksaan Gigi Anak',
      description: 'Pemeriksaan rutin dengan pendekatan ramah anak yang membuat si kecil tidak takut ke dokter gigi. Dokter gigi kami terlatih untuk menangani pasien anak dengan sabar.',
      duration: '15-30 menit',
      price: 'Rp 150.000 - Rp 250.000',
    },
    {
      name: 'Fluoride Treatment',
      description: 'Aplikasi fluoride untuk memperkuat email gigi anak dan mencegah gigi berlubang. Prosedur cepat, tidak sakit, dan anak-anak menyukainya!',
      duration: '15 menit',
      price: 'Rp 200.000 - Rp 350.000',
      recommendation: 'Setiap 6 bulan sekali',
    },
    {
      name: 'Sealant Gigi',
      description: 'Lapisan pelindung pada gigi geraham anak untuk mencegah bakteri masuk ke celah gigi. Pencegahan terbaik sebelum gigi berlubang terjadi.',
      duration: '20-30 menit',
      price: 'Rp 250.000 - Rp 400.000 per gigi',
    },
  ],
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('umum')

  return (
    <section id="layanan" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="section-title">
            Layanan Lengkap untuk <span className="gradient-text">Kesehatan Gigi Anda</span>
          </h2>
          <p className="section-subtitle">
            Dari perawatan rutin hingga transformasi senyum total
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeCategory === category.id
                  ? 'bg-primary-600 text-white shadow-soft'
                  : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services[activeCategory].map((service, index) => (
            <div
              key={index}
              className={`card relative ${service.featured ? 'ring-2 ring-primary-500' : ''}`}
            >
              {service.featured && (
                <div className="absolute -top-3 left-4">
                  <span className="bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Populer
                  </span>
                </div>
              )}

              <h3 className="text-lg font-heading font-bold text-secondary-900 mb-3">
                {service.name}
              </h3>

              <p className="text-secondary-600 text-sm leading-relaxed mb-4">
                {service.description}
              </p>

              <div className="space-y-2 pt-4 border-t border-secondary-100">
                <div className="flex items-center gap-2 text-sm">
                  <ClockIcon className="w-4 h-4 text-secondary-400" />
                  <span className="text-secondary-600">{service.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CurrencyDollarIcon className="w-4 h-4 text-secondary-400" />
                  <span className="text-secondary-900 font-semibold">{service.price}</span>
                </div>
                {(service.warranty || service.technology || service.recommendation || service.certification) && (
                  <div className="flex items-center gap-2 text-sm">
                    <SparklesIcon className="w-4 h-4 text-accent-500" />
                    <span className="text-accent-600">
                      {service.warranty || service.technology || service.recommendation || service.certification}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <a href="#booking" className="btn-primary">
            Konsultasi Gratis Sekarang
          </a>
        </div>
      </div>
    </section>
  )
}
