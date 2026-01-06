import { AcademicCapIcon, GlobeAltIcon, StarIcon } from '@heroicons/react/24/outline'

const doctors = [
  {
    name: 'drg. Amanda Putri Wijaya, Sp.KG',
    specialization: 'Konservasi Gigi (Restorative Dentistry)',
    education: 'Universitas Indonesia, Spezialisierung di Universität Freiburg (Jerman)',
    experience: '15 tahun',
    focus: 'Perawatan saluran akar kompleks, restorasi estetik full mouth',
    languages: ['Indonesia', 'English', 'Deutsch'],
    quote: 'Saya percaya tidak ada gigi yang tidak bisa diselamatkan jika ditangani dengan benar',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'drg. Rizky Pratama Putra, Sp.Ort',
    specialization: 'Ortodonti',
    education: 'Universitas Gadjah Mada, Fellowship di Tokyo Medical University (Jepang)',
    experience: '12 tahun',
    focus: 'Invisalign, ortodonti dewasa, kasus kompleks dengan masalah skeletal',
    certification: 'Invisalign Diamond Provider (top 1% provider di Indonesia)',
    quote: 'Merapikan gigi bukan hanya soal estetika, tapi juga fungsi dan kesehatan jangka panjang',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'drg. Siti Nurhaliza Rahman, Sp.Pros',
    specialization: 'Prostodonti (Gigi Tiruan dan Implan)',
    education: 'Universitas Padjadjaran, Master dari King\'s College London',
    experience: '10 tahun',
    focus: 'Implan gigi, full mouth rehabilitation, smile makeover dengan veneer',
    membership: 'ITI Member (International Team for Implantology)',
    quote: 'Setiap senyum memiliki cerita unik, tugas saya membantu menciptakan bab baru yang lebih baik',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=80',
  },
]

export default function Doctors() {
  return (
    <section id="dokter" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title">
            Ditangani oleh <span className="gradient-text">yang Terbaik</span> di Bidangnya
          </h2>
          <p className="section-subtitle">
            15 dokter gigi spesialis dengan total pengalaman lebih dari 150 tahun
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <div key={index} className="card-elevated group">
              {/* Photo */}
              <div className="relative w-32 h-32 mx-auto mb-6">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover rounded-2xl shadow-soft"
                  loading="lazy"
                />
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                  <StarIcon className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Info */}
              <div className="text-center">
                <h3 className="text-lg font-heading font-bold text-secondary-900 mb-1">
                  {doctor.name}
                </h3>
                <p className="text-primary-600 font-medium text-sm mb-4">
                  {doctor.specialization}
                </p>

                <div className="space-y-3 text-left">
                  <div className="flex items-start gap-3">
                    <AcademicCapIcon className="w-5 h-5 text-secondary-400 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-secondary-600">{doctor.education}</p>
                  </div>

                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-secondary-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-secondary-600">{doctor.experience} pengalaman</p>
                  </div>

                  {doctor.languages && (
                    <div className="flex items-start gap-3">
                      <GlobeAltIcon className="w-5 h-5 text-secondary-400 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-secondary-600">{doctor.languages.join(', ')}</p>
                    </div>
                  )}

                  {doctor.certification && (
                    <div className="bg-accent-50 rounded-lg px-3 py-2">
                      <p className="text-xs font-medium text-accent-700">{doctor.certification}</p>
                    </div>
                  )}
                </div>

                {/* Quote */}
                <div className="mt-6 pt-6 border-t border-secondary-100">
                  <p className="text-sm text-secondary-500 italic">"{doctor.quote}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <button className="btn-secondary">
            Lihat Semua 15 Dokter Kami
          </button>
        </div>
      </div>
    </section>
  )
}
