const insurances = [
  { name: 'BPJS Kesehatan', logo: 'BPJS' },
  { name: 'Allianz', logo: 'Allianz' },
  { name: 'Prudential', logo: 'Prudential' },
  { name: 'AXA Mandiri', logo: 'AXA' },
  { name: 'Manulife', logo: 'Manulife' },
  { name: 'AIA', logo: 'AIA' },
  { name: 'BNI Life', logo: 'BNI Life' },
  { name: 'Cigna', logo: 'Cigna' },
  { name: 'Lippo Insurance', logo: 'Lippo' },
]

const paymentMethods = [
  { type: 'Kartu', items: ['Visa', 'Mastercard', 'JCB'] },
  { type: 'E-Wallet', items: ['GoPay', 'OVO', 'Dana', 'ShopeePay', 'LinkAja'] },
  { type: 'Cicilan 0%', items: ['BCA', 'Mandiri', 'BNI', 'CIMB Niaga'] },
]

export default function Payment() {
  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="section-title">
            Kemudahan <span className="gradient-text">Pembayaran</span> untuk Anda
          </h2>
          <p className="section-subtitle">
            Berbagai opsi pembayaran untuk kenyamanan Anda
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Asuransi Section */}
          <div>
            <h3 className="text-xl font-heading font-bold text-secondary-900 mb-6">
              Asuransi yang Diterima
            </h3>

            <div className="grid grid-cols-3 gap-4 mb-6">
              {insurances.map((insurance, index) => (
                <div
                  key={index}
                  className="bg-secondary-50 rounded-xl p-4 text-center hover:bg-secondary-100 transition-colors"
                >
                  <span className="text-sm font-medium text-secondary-700">
                    {insurance.logo}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-secondary-600 text-sm mb-4">
              Dan 15+ asuransi lainnya
            </p>

            <button className="btn-ghost text-primary-600 hover:text-primary-700 text-sm px-0">
              Cek apakah asuransi Anda tercover →
            </button>
          </div>

          {/* Payment Methods Section */}
          <div>
            <h3 className="text-xl font-heading font-bold text-secondary-900 mb-6">
              Metode Pembayaran
            </h3>

            <div className="space-y-6">
              {/* Cash & Transfer */}
              <div className="flex flex-wrap gap-3">
                <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl text-sm font-medium">
                  Tunai
                </div>
                <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-sm font-medium">
                  Transfer Bank (Semua Bank)
                </div>
                <div className="bg-purple-50 text-purple-700 px-4 py-2 rounded-xl text-sm font-medium">
                  QRIS
                </div>
              </div>

              {paymentMethods.map((method, index) => (
                <div key={index}>
                  <p className="text-sm text-secondary-500 mb-2">{method.type}</p>
                  <div className="flex flex-wrap gap-2">
                    {method.items.map((item, i) => (
                      <div
                        key={i}
                        className="bg-secondary-50 text-secondary-700 px-4 py-2 rounded-xl text-sm font-medium"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Cicilan Highlight */}
              <div className="bg-accent-50 border border-accent-200 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <svg className="w-5 h-5 text-accent-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-semibold text-accent-800">Cicilan 0% hingga 12 bulan</span>
                </div>
                <p className="text-sm text-accent-700">
                  Tersedia untuk treatment di atas Rp 2.000.000
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
