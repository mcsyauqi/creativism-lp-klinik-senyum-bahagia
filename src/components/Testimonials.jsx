import { PlayIcon, StarIcon } from '@heroicons/react/24/solid'

const featuredTestimonial = {
  quote: 'Dulu saya trauma ke dokter gigi sejak kecil karena pengalaman buruk. Di Klinik Senyum Sehat, untuk pertama kalinya saya tidak merasa takut. Dokter Amanda sangat sabar menjelaskan setiap langkah.',
  name: 'Ibu Ratna Dewi',
  age: '42 tahun',
  treatment: 'Root Canal + Crown',
  duration: '2 menit 15 detik',
  videoThumbnail: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
}

const testimonials = [
  {
    quote: 'Anak saya yang tadinya selalu nangis histeris setiap mau ke dokter gigi, sekarang malah excited karena ada kids zone yang seru dan dokternya ramah banget. Game changer untuk parenting saya!',
    name: 'Bapak Hendro Kusuma',
    treatment: 'Perawatan Gigi Anak rutin',
    rating: 5,
  },
  {
    quote: 'Invisalign saya selesai 2 bulan lebih cepat dari estimasi awal. Dokter Rizky sangat teliti dan hasilnya sempurna. Worth every rupiah yang saya keluarkan!',
    name: 'Dinda Amelia',
    age: '28 tahun',
    treatment: 'Invisalign',
    rating: 5,
  },
  {
    quote: 'Scaling di sini cepat dan tidak sakit sama sekali. Ruang tunggunya nyaman, wifinya kenceng. Beda jauh dengan klinik gigi lain yang pernah saya datangi.',
    name: 'Andi Pratama',
    age: '35 tahun',
    treatment: 'Scaling & Pembersihan',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimoni" className="section-padding bg-gradient-to-b from-secondary-50 to-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title">
            Cerita Nyata dari <span className="gradient-text">Pasien Kami</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Video Testimonial */}
          <div className="card-elevated lg:row-span-2">
            {/* Video Thumbnail */}
            <div className="relative aspect-video rounded-xl overflow-hidden mb-6 group cursor-pointer">
              <img
                src={featuredTestimonial.videoThumbnail}
                alt={featuredTestimonial.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/95 rounded-full flex items-center justify-center shadow-elevated group-hover:scale-110 transition-transform">
                  <PlayIcon className="w-8 h-8 text-primary-600 ml-1" />
                </div>
              </div>

              {/* Duration Badge */}
              <div className="absolute bottom-4 right-4">
                <span className="bg-black/70 text-white text-xs font-medium px-2 py-1 rounded">
                  {featuredTestimonial.duration}
                </span>
              </div>
            </div>

            {/* Quote */}
            <blockquote className="text-lg text-secondary-700 leading-relaxed mb-6">
              "{featuredTestimonial.quote}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-primary-700 font-semibold">
                  {featuredTestimonial.name.charAt(0)}
                </span>
              </div>
              <div>
                <p className="font-semibold text-secondary-900">
                  {featuredTestimonial.name}, {featuredTestimonial.age}
                </p>
                <p className="text-sm text-secondary-500">
                  Treatment: {featuredTestimonial.treatment}
                </p>
              </div>
            </div>
          </div>

          {/* Text Testimonials */}
          <div className="space-y-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                {/* Rating */}
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-5 h-5 text-accent-400" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-secondary-700 leading-relaxed mb-4">
                  "{testimonial.quote}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center">
                    <span className="text-secondary-600 font-medium text-sm">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-secondary-900 text-sm">
                      {testimonial.name}{testimonial.age && `, ${testimonial.age}`}
                    </p>
                    <p className="text-xs text-secondary-500">
                      {testimonial.treatment}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
