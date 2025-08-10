const features = [
  {
    name: 'Secure Login',
    description:
      'Create your account to access personalized features and save your preferences. Your data stays private always.',
    href: '#',
    src: "/protect/secure.png",
  },
  {
    name: 'Real-Time Comparison',
    description:
      'We fetch live pricing from publicly available APIs, updating every few seconds to give you the most accurate fare options.',
    href: '#',
    src: "/protect/realtime.png",
  },
  {
    name: 'Bias-Free Results',
    description:
      'We don’t promote any platform. Our comparisons are neutral, transparent, and based solely on real-time data.',
    href: '#',
    src: "/protect/bias.png",
  },
  {
    name: 'Customer Support',
    description:
      "Whether you're facing login issues, fare discrepancies, or just have a question — our support team is ready to assist you.",
    href: '#',
    src: "/protect/customer.png",
  },
]

export default function SimpleThreeColumnWithLargeImages() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
            Why Choose RideFarely?
          </h2>
          <p className="mt-6 text-lg/8 text-gray-600">
            Find the best deals on rides across multiple platforms with transparent comparison and instant results.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col">
                <dt className="text-base/7 font-semibold text-gray-900">
                  <div className="mb-6 flex size-10 items-center justify-center rounded-lg bg-emerald-500 p-2">
                    <img
                      src={feature.src}
                      alt={feature.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-1 flex flex-auto flex-col text-base/7 text-gray-600">
                  <p className="flex-auto">{feature.description}</p>
                  <p className="mt-6">
                    <a
                      href={feature.href}
                      className="text-sm/6 font-semibold text-emerald-600 hover:text-emerald-500"
                    >
                      Learn more <span aria-hidden="true">→</span>
                    </a>
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
