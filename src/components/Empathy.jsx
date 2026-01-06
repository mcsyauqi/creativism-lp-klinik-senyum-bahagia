import { FaceSmileIcon, ClockIcon, CreditCardIcon } from '@heroicons/react/24/outline'

const painPoints = [
  {
    icon: FaceSmileIcon,
    problem: 'Takut ke Dokter Gigi?',
    solution: 'Dental anxiety adalah hal yang nyata dan kami tidak pernah menganggapnya remeh. Tim kami terlatih khusus untuk menangani pasien dengan kecemasan. Tersedia opsi sedasi ringan untuk prosedur tertentu. Kami juga menyediakan headphone untuk dengarkan musik favorit Anda selama treatment, dan ruangan dengan aromatherapy lavender yang menenangkan.',
    stat: '94% pasien dengan dental anxiety bilang pengalaman di sini lebih nyaman dari yang dibayangkan',
    gradient: 'from-rose-500 to-pink-500',
    bgColor: 'bg-rose-50',
    iconColor: 'text-rose-600',
  },
  {
    icon: ClockIcon,
    problem: 'Sibuk dan Tidak Punya Waktu?',
    solution: 'Kami buka 7 hari seminggu dari pagi hingga malam. Booking online 24/7 langsung dari website tanpa perlu telepon atau antri. Waktu tunggu rata-rata di klinik kami hanya 10 menit karena kami menghargai waktu Anda. Tersedia juga slot express untuk kasus darurat.',
    stat: 'Slot tersedia Senin-Minggu, termasuk jam malam hingga 21:00',
    gradient: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: CreditCardIcon,
    problem: 'Khawatir Biaya Membengkak?',
    solution: 'Transparansi adalah prinsip utama kami. Sebelum tindakan apapun dimulai, Anda akan mendapat penjelasan detail tentang prosedur dan estimasi biaya yang akurat. Tidak ada surprise bill, tidak ada hidden cost. Kami menerima 25+ asuransi kesehatan dan tersedia cicilan 0% hingga 12 bulan.',
    stat: 'Terima BPJS, semua asuransi swasta major, dan cicilan 0%',
    gradient: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
]

export default function Empathy() {
  return (
    <section className="section-padding bg-gradient-to-b from-white to-primary-50/30">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title">
            Kami Paham <span className="gradient-text">Kekhawatiran Anda</span>
          </h2>
          <p className="section-subtitle">
            Dan kami sudah menyiapkan solusinya
          </p>
        </div>

        {/* Pain Points Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {painPoints.map((item, index) => (
            <div
              key={index}
              className="card group hover:-translate-y-1"
            >
              {/* Icon */}
              <div className={`w-14 h-14 ${item.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <item.icon className={`w-7 h-7 ${item.iconColor}`} />
              </div>

              {/* Problem */}
              <h3 className="text-xl font-heading font-bold text-secondary-900 mb-4">
                {item.problem}
              </h3>

              {/* Solution */}
              <p className="text-secondary-600 leading-relaxed mb-6">
                {item.solution}
              </p>

              {/* Stat Badge */}
              <div className={`${item.bgColor} rounded-xl p-4`}>
                <p className={`text-sm font-medium ${item.iconColor}`}>
                  {item.stat}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
