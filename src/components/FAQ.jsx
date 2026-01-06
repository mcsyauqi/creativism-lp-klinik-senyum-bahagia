import { useState } from 'react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

const faqs = [
  {
    question: 'Apakah prosedur di klinik ini sakit?',
    answer: 'Kami menggunakan teknik anestesi modern yang membuat sebagian besar prosedur terasa nyaman. Untuk pasien yang sangat sensitif atau cemas, tersedia opsi sedasi ringan. Data kami menunjukkan 97% pasien bilang prosedur di sini lebih nyaman dari yang mereka bayangkan sebelumnya.',
  },
  {
    question: 'Berapa lama waktu untuk scaling?',
    answer: 'Scaling standar memakan waktu 30-45 menit. Jika karang gigi sudah menumpuk lama dan tebal, mungkin perlu 2 sesi terpisah untuk hasil yang optimal dan nyaman.',
  },
  {
    question: 'Apakah veneer merusak gigi asli?',
    answer: 'Veneer modern memerlukan pengikisan email gigi yang sangat minimal, hanya 0.3-0.5mm. Dengan teknik minimal prep atau bahkan no-prep veneer untuk kasus tertentu, gigi asli Anda tetap sehat. Dokter kami akan menjelaskan pilihan terbaik untuk kondisi gigi Anda.',
  },
  {
    question: 'Berapa lama hasil whitening bertahan?',
    answer: 'Dengan perawatan yang baik dan menghindari makanan/minuman yang mewarnai gigi, hasil whitening bisa bertahan 1-3 tahun. Kami memberikan panduan maintenance lengkap dan touch-up kit untuk di rumah agar hasil lebih tahan lama.',
  },
  {
    question: 'Apakah tersedia layanan darurat?',
    answer: 'Ya! Kami punya emergency line 24 jam di 0812-GIGI-SOS untuk konsultasi darurat. Untuk kasus urgent seperti sakit gigi akut, gigi patah karena trauma, atau bengkak, kami prioritaskan slot di hari yang sama.',
  },
  {
    question: 'Apakah BPJS bisa digunakan di sini?',
    answer: 'Ya, kami menerima BPJS Kesehatan untuk layanan tertentu sesuai dengan ketentuan BPJS. Silakan hubungi tim kami untuk informasi detail tentang prosedur yang tercover BPJS.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="mx-auto max-w-3xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="section-title">
            Pertanyaan yang <span className="gradient-text">Sering Diajukan</span>
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-secondary-50 rounded-2xl overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-secondary-100 transition-colors"
              >
                <span className="font-semibold text-secondary-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDownIcon
                  className={`w-5 h-5 text-secondary-500 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <p className="px-6 pb-6 text-secondary-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Help */}
        <div className="text-center mt-10 pt-8 border-t border-secondary-100">
          <p className="text-secondary-600 mb-4">
            Masih punya pertanyaan lain?
          </p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Chat dengan Tim Kami
          </a>
        </div>
      </div>
    </section>
  )
}
