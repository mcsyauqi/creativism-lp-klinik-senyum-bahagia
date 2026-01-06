import { useEffect, useState, useRef } from 'react'
import { useInView } from 'react-intersection-observer'

const stats = [
  { value: 12847, suffix: '', label: 'Pasien Puas Sejak 2016' },
  { value: 15, suffix: '', label: 'Dokter Gigi Spesialis' },
  { value: 4.9, suffix: '/5', label: 'Rating Google (2,847 reviews)', isDecimal: true },
  { value: 10, prefix: '< ', suffix: ' menit', label: 'Rata-rata Waktu Tunggu' },
]

function AnimatedNumber({ value, suffix = '', prefix = '', isDecimal = false, inView }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!inView) return

    const duration = 2000
    const startTime = Date.now()
    const startValue = 0

    const animate = () => {
      const currentTime = Date.now()
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentValue = startValue + (value - startValue) * easeOutQuart

      if (isDecimal) {
        setDisplayValue(Math.round(currentValue * 10) / 10)
      } else {
        setDisplayValue(Math.floor(currentValue))
      }

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setDisplayValue(value)
      }
    }

    requestAnimationFrame(animate)
  }, [value, inView, isDecimal])

  const formattedValue = isDecimal
    ? displayValue.toFixed(1)
    : displayValue.toLocaleString('id-ID')

  return (
    <span>
      {prefix}{formattedValue}{suffix}
    </span>
  )
}

export default function Stats() {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  return (
    <section ref={ref} className="py-16 md:py-20 bg-gradient-to-r from-primary-700 via-primary-600 to-primary-700">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-2">
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  isDecimal={stat.isDecimal}
                  inView={inView}
                />
              </div>
              <p className="text-primary-100 text-sm md:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
