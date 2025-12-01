export default function Features() {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-800">
          Everything You Need to Succeed
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="rounded-lg bg-white p-8 shadow-md">
            <h3 className="mb-4 text-xl font-bold text-gray-800">
              Effortless Inventory Management
            </h3>
            <p className="text-gray-600">
              Say goodbye to spreadsheets. Track your products, manage stock levels, and automate reordering with our intuitive system.
            </p>
          </div>
          <div className="rounded-lg bg-white p-8 shadow-md">
            <h3 className="mb-4 text-xl font-bold text-gray-800">
              Simplified Financial Records
            </h3>
            <p className="text-gray-600">
              Keep your finances in perfect order. Monitor sales, track expenses, and generate insightful reports with just a few clicks.
            </p>
          </div>
          <div className="rounded-lg bg-white p-8 shadow-md">
            <h3 className="mb-4 text-xl font-bold text-gray-800">
              Stunning Websites & Catalogs
            </h3>
            <p className="text-gray-600">
              No coding required. Build a professional website and create beautiful product catalogs that will captivate your customers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
