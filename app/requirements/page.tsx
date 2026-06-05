const functionalRequirements = [
  {
    title: 'AI Chat Assistant',
    items: [
      'Understand natural language product search queries.',
      'Recommend products based on user intent and product data.',
      'Support product comparison requests.',
      'Let users add recommended products to the cart.',
    ],
  },
  {
    title: 'Product Catalog',
    items: [
      'Browse products by category.',
      'Search and filter products.',
      'Review product details, features, ratings, and stock.',
    ],
  },
  {
    title: 'Shopping Cart',
    items: [
      'Add and remove items.',
      'Update item quantities.',
      'Calculate subtotal, tax, and total.',
      'Persist cart contents across pages.',
    ],
  },
  {
    title: 'Payment Integration',
    items: [
      'Use Stripe checkout when credentials are configured.',
      'Use mock checkout when Stripe is not configured.',
      'Provide success and cancellation pages.',
    ],
  },
  {
    title: 'Observability',
    items: [
      'Track conversations and messages.',
      'Monitor latency and performance.',
      'Track error rate and checkout conversion.',
      'Display recent traces in a dashboard.',
    ],
  },
  {
    title: 'Evaluation',
    items: [
      'Run predefined test cases.',
      'Measure intent accuracy.',
      'Score retrieval precision.',
      'Report overall assistant quality metrics.',
    ],
  },
];

const nonFunctionalRequirements = [
  {
    title: 'Performance',
    items: ['Target chat responses under 500ms in mock mode.', 'Keep page load under 2 seconds on a normal local connection.'],
  },
  {
    title: 'Reliability',
    items: ['Degrade gracefully when external services are unavailable.', 'Provide mock mode for optional external integrations.'],
  },
  {
    title: 'Usability',
    items: ['Use responsive layouts for mobile and desktop.', 'Keep chat, catalog, and cart workflows easy to scan and operate.'],
  },
];

const evaluationMetrics = [
  ['Intent Accuracy', 'Measures whether the assistant classifies the user request correctly.'],
  ['Retrieval Precision', 'Measures whether returned products match the expected categories.'],
  ['Answer Relevance', 'Measures whether responses address the user request.'],
  ['Faithfulness', 'Measures whether responses stay grounded in provided product data.'],
];

export default function RequirementsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-teal-700">Specification</p>
        <h1 className="mt-2 text-4xl font-bold text-gray-950">Project Requirements</h1>
        <p className="mt-3 text-lg text-gray-600">
          Complete specifications for the AI Shopping Chatbot application.
        </p>
      </div>

      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-gray-950">Functional Requirements</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {functionalRequirements.map((group, index) => (
            <div key={group.title}>
              <h3 className="font-semibold text-gray-950">{index + 1}. {group.title}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-gray-600">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-gray-950">Non-Functional Requirements</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {nonFunctionalRequirements.map((group) => (
            <div key={group.title}>
              <h3 className="font-semibold text-gray-950">{group.title}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-gray-600">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-gray-950">Evaluation Metrics</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {evaluationMetrics.map(([title, description]) => (
            <div key={title} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
              <h3 className="font-semibold text-gray-950">{title}</h3>
              <p className="mt-2 text-gray-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-950">Observability Design</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-600">
            <li><strong>Traces:</strong> Each chat interaction creates a unique trace ID.</li>
            <li><strong>Metrics:</strong> The app tracks conversations, messages, latency, and errors.</li>
            <li><strong>Langfuse Integration:</strong> Optional integration falls back to mock mode.</li>
            <li><strong>Dashboard:</strong> Metrics and traces are visible in the observability dashboard.</li>
          </ul>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-950">Payment Design</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-600">
            <li><strong>Stripe:</strong> Stripe is the primary payment processor.</li>
            <li><strong>Mock Mode:</strong> Mock checkout is enabled when API keys are not present.</li>
            <li><strong>Flow:</strong> Cart to Checkout to Success or Cancel.</li>
            <li><strong>Security:</strong> Payment data is handled by Stripe.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
