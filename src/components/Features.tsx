import { Package, PieChart, Globe } from 'lucide-react';

const features = [
  {
    name: 'Effortless Inventory Management',
    description: 'Say goodbye to spreadsheets. Track your products, manage stock levels, and automate reordering with our intuitive system.',
    icon: Package,
  },
  {
    name: 'Simplified Financial Records',
    description: 'Keep your finances in perfect order. Monitor sales, track expenses, and generate insightful reports with just a few clicks.',
    icon: PieChart,
  },
  {
    name: 'Stunning Websites & Catalogs',
    description: 'No coding required. Build a professional website and create beautiful product catalogs that will captivate your customers.',
    icon: Globe,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-teal-600">Everything you need</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            All-in-one platform for your business
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            We provide all the tools you need to manage and grow your business efficiently, without the headache of juggling multiple apps.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col relative pl-16 group cursor-default">
                <dt className="text-base font-semibold leading-7 text-slate-900 group-hover:text-teal-600 transition-colors">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-600 group-hover:bg-teal-500 transition-colors shadow-md">
                    <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base leading-7 text-slate-600">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
