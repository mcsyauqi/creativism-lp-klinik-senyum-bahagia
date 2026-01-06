import { useForm } from 'react-hook-form'
import { ShieldCheckIcon, UserGroupIcon, StarIcon, ClockIcon } from '@heroicons/react/24/outline'

const trustIndicators = [
  { icon: ShieldCheckIcon, text: 'Terakreditasi Kemenkes' },
  { icon: UserGroupIcon, text: '15 Dokter Spesialis' },
  { icon: StarIcon, text: '4.9/5 dari 2,847 Pasien' },
  { icon: ClockIcon, text: 'Buka 7 Hari' },
]

const layananOptions = [
  'Konsultasi Umum',
  'Scaling & Pembersihan',
  'Tambal Gigi',
  'Veneer & Estetika',
  'Kawat Gigi/Invisalign',
  'Cabut Gigi',
  'Implan',
  'Lainnya',
]

export default function Hero() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = (data) => {
    const message = `Halo, saya ingin booking appointment:%0A%0ANama: ${data.nama}%0ALayanan: ${data.layanan}%0ATanggal: ${data.tanggal}%0A%0AMohon konfirmasi ketersediaan jadwal. Terima kasih!`
    window.open(`https://wa.me/6281234567890?text=${message}`, '_blank')
  }

  return (
    <section id="booking" className="relative pt-20 md:pt-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-mint via-primary-50/30 to-white -z-10" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-100/30 rounded-full blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content - 55% */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-secondary-900 leading-tight">
                Senyum Percaya Diri{' '}
                <span className="gradient-text">Dimulai di Sini</span>
              </h1>
              <p className="text-lg md:text-xl text-secondary-600 max-w-xl leading-relaxed">
                Perawatan gigi modern dengan teknologi terkini, dokter berpengalaman, dan sentuhan hangat yang membuat Anda nyaman. Kami di sini untuk mengubah pengalaman ke dokter gigi menjadi menyenangkan.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {trustIndicators.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <span className="text-sm font-medium text-secondary-700">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Hero Image for Mobile */}
            <div className="lg:hidden relative">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"
                alt="Klinik gigi modern dengan pasien tersenyum"
                className="rounded-3xl shadow-card w-full h-64 object-cover"
              />
            </div>
          </div>

          {/* Right Content - 45% Booking Form */}
          <div className="lg:col-span-5">
            <div className="card-elevated">
              <div className="text-center mb-6">
                <h2 className="text-xl font-heading font-bold text-secondary-900 mb-1">
                  Booking Konsultasi Gratis
                </h2>
                <p className="text-sm text-secondary-500">Isi form di bawah untuk membuat janji</p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label htmlFor="nama" className="block text-sm font-medium text-secondary-700 mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    id="nama"
                    placeholder="Masukkan nama Anda"
                    className={`input-field ${errors.nama ? 'border-red-400 focus:ring-red-400' : ''}`}
                    {...register('nama', { required: 'Nama wajib diisi' })}
                  />
                  {errors.nama && (
                    <p className="mt-1 text-sm text-red-500">{errors.nama.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-medium text-secondary-700 mb-1.5">
                    Nomor WhatsApp
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    placeholder="08xxxxxxxxxx"
                    className={`input-field ${errors.whatsapp ? 'border-red-400 focus:ring-red-400' : ''}`}
                    {...register('whatsapp', {
                      required: 'Nomor WhatsApp wajib diisi',
                      pattern: {
                        value: /^08[0-9]{9,11}$/,
                        message: 'Format nomor tidak valid'
                      }
                    })}
                  />
                  {errors.whatsapp && (
                    <p className="mt-1 text-sm text-red-500">{errors.whatsapp.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="layanan" className="block text-sm font-medium text-secondary-700 mb-1.5">
                    Pilih Layanan
                  </label>
                  <select
                    id="layanan"
                    className={`input-field ${errors.layanan ? 'border-red-400 focus:ring-red-400' : ''}`}
                    {...register('layanan', { required: 'Pilih layanan yang diinginkan' })}
                  >
                    <option value="">Pilih layanan...</option>
                    {layananOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  {errors.layanan && (
                    <p className="mt-1 text-sm text-red-500">{errors.layanan.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="tanggal" className="block text-sm font-medium text-secondary-700 mb-1.5">
                    Tanggal Preferensi
                  </label>
                  <input
                    type="date"
                    id="tanggal"
                    min={new Date().toISOString().split('T')[0]}
                    className={`input-field ${errors.tanggal ? 'border-red-400 focus:ring-red-400' : ''}`}
                    {...register('tanggal', { required: 'Pilih tanggal kunjungan' })}
                  />
                  {errors.tanggal && (
                    <p className="mt-1 text-sm text-red-500">{errors.tanggal.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-4 text-base"
                >
                  {isSubmitting ? 'Mengirim...' : 'Booking Sekarang - GRATIS Konsultasi'}
                </button>
              </form>

              <p className="text-center text-xs text-secondary-500 mt-4">
                Konfirmasi via WhatsApp dalam 30 menit
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
