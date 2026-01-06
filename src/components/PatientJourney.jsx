import {
  CalendarDaysIcon,
  BuildingOffice2Icon,
  ChatBubbleLeftRightIcon,
  ClipboardDocumentCheckIcon,
  SparklesIcon,
  HeartIcon
} from '@heroicons/react/24/outline'

const steps = [
  {
    number: 1,
    icon: CalendarDaysIcon,
    title: 'Booking Online Mudah',
    time: '2 menit',
    description: 'Pilih dokter, layanan, dan waktu yang nyaman untuk Anda. Bisa booking via website, WhatsApp, atau telepon. Anda akan dapat konfirmasi instan.',
  },
  {
    number: 2,
    icon: BuildingOffice2Icon,
    title: 'Disambut dengan Hangat',
    time: 'Tunggu maksimal 10 menit',
    description: 'Tiba di klinik, tim front office kami menyambut Anda dengan senyum. Isi form digital singkat, atau bahkan bisa diisi dari rumah sebelum datang. Nikmati welcome drink dan free WiFi sambil menunggu di ruang tunggu yang nyaman.',
  },
  {
    number: 3,
    icon: ChatBubbleLeftRightIcon,
    title: 'Konsultasi Menyeluruh',
    time: '15-30 menit',
    description: 'Dokter akan mendengarkan keluhan Anda dengan sabar, melakukan pemeriksaan lengkap, dan menjelaskan kondisi gigi Anda dengan bahasa yang mudah dipahami. Anda akan melihat foto dan x-ray gigi Anda sendiri di layar.',
  },
  {
    number: 4,
    icon: ClipboardDocumentCheckIcon,
    title: 'Rencana Perawatan Jelas',
    time: 'Transparansi 100%',
    description: 'Dokter menjelaskan pilihan treatment yang ada, timeline perawatan, dan estimasi biaya detail. Anda punya waktu untuk bertanya sebanyak-banyaknya dan memutuskan tanpa pressure. Tidak ada hard selling.',
  },
  {
    number: 5,
    icon: SparklesIcon,
    title: 'Tindakan dengan Nyaman',
    time: 'Your comfort is our priority',
    description: 'Prosedur dilakukan dengan gentle approach. Komunikasi terus-menerus untuk memastikan Anda nyaman. Angkat tangan kapan saja jika butuh istirahat. Bisa dengarkan musik atau nonton Netflix selama prosedur.',
  },
  {
    number: 6,
    icon: HeartIcon,
    title: 'Perawatan Berkelanjutan',
    time: '24/7 emergency line',
    description: 'Dapat instruksi post-treatment yang jelas baik verbal maupun tertulis. Tim kami akan follow up via WhatsApp keesokan hari untuk memastikan Anda baik-baik saja. Jadwal kontrol selanjutnya diingatkan otomatis.',
  },
]

export default function PatientJourney() {
  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title">
            Pengalaman yang <span className="gradient-text">Menyenangkan</span> dari Awal hingga Akhir
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Desktop Timeline Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Step Card */}
                <div className="card h-full">
                  {/* Number & Icon */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-soft">
                        <step.icon className="w-7 h-7 text-white" />
                      </div>
                      <span className="absolute -top-2 -left-2 w-6 h-6 bg-accent-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                        {step.number}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-secondary-900">
                        {step.title}
                      </h3>
                      <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full">
                        {step.time}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-secondary-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connector Arrow (Desktop) */}
                {index < steps.length - 1 && index !== 2 && (
                  <div className="hidden lg:block absolute top-24 -right-4 z-10">
                    <svg className="w-8 h-8 text-primary-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
