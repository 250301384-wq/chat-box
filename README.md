# AI Shopping Chatbot

An AI-powered shopping assistant that helps users find products through natural conversation, manage a persistent cart, and complete checkout with Stripe or mock payment mode.

## Features

### Core Shopping Features

- AI chat assistant with product search and recommendations
- Product catalog with search, category filters, price filters, and sorting
- Persistent shopping cart with quantity controls and totals
- Stripe checkout with mock mode fallback

### Observability and Evaluation

- Observability dashboard for conversations, latency, traces, errors, and conversion
- Evaluation dashboard with predefined test cases and score summaries
- Optional Langfuse-style configuration with mock mode fallback

### User Experience

- Responsive Tailwind CSS interface
- Catalog-backed product cards with favorites, details, image fallback, and add feedback
- Cross-page cart state for Products, Chat, Cart, and Success pages
- English-only UI copy

## Tech Stack

- Framework: Next.js 14 App Router
- Language: TypeScript
- Styling: Tailwind CSS
- Icons: Lucide React
- Payment: Stripe
- Observability: Mock metrics with optional external configuration

## Functional Requirements

1. AI Chat Assistant: natural language understanding, product search, recommendations, comparisons, and add-to-cart actions.
2. Product Catalog: browse, search, filter, and sort products by category, price, rating, and relevance.
3. Shopping Cart: add and remove items, update quantities, persist cart contents, and calculate subtotal, tax, and total.
4. Payment Integration: Stripe checkout with mock mode fallback.
5. Observability: track conversations, latency, errors, traces, and conversion rates.
6. Evaluation: run a test suite with intent, retrieval, relevance, and faithfulness metrics.

## Run Locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Optional: create environment variables for Stripe or observability:

   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Payment Testing

1. Add items to the cart from Products or Chat.
2. Open the Cart page and click "Checkout with Stripe".
3. Without Stripe keys, the app redirects to `/success?mock=true`.
4. With Stripe test keys, use card `4242 4242 4242 4242` with any future expiry and CVC.

## Evaluation

1. Open [http://localhost:3000/dashboard/evaluation](http://localhost:3000/dashboard/evaluation).
2. Click "Run Evaluation".
3. Review overall score, intent accuracy, retrieval precision, faithfulness, pass rate, and individual test cases.

## Project Structure

```text
ai-shopping-chatbot/
|-- app/
|   |-- page.tsx
|   |-- layout.tsx
|   |-- globals.css
|   |-- chat/page.tsx
|   |-- products/page.tsx
|   |-- cart/page.tsx
|   |-- success/page.tsx
|   |-- cancel/page.tsx
|   |-- requirements/page.tsx
|   |-- dashboard/
|   |   |-- observability/page.tsx
|   |   `-- evaluation/page.tsx
|   `-- api/
|       |-- chat/route.ts
|       |-- checkout/route.ts
|       `-- evaluation/run/route.ts
|-- components/
|   |-- CartProvider.tsx
|   |-- Navbar.tsx
|   |-- ProductCard.tsx
|   |-- ChatWindow.tsx
|   |-- MetricCard.tsx
|   `-- EvaluationTable.tsx
|-- data/
|   |-- products.json
|   `-- eval-dataset.json
|-- lib/
|   |-- cart.ts
|   |-- products.ts
|   |-- search.ts
|   |-- stripe.ts
|   |-- observability.ts
|   `-- evaluation.ts
|-- package.json
|-- tsconfig.json
|-- tailwind.config.ts
`-- next.config.js
```

## Future Improvements

1. Integrate a production LLM provider.
2. Add user accounts and saved order history.
3. Add product reviews and richer product detail pages.
4. Add more advanced filters for brand, stock, and feature groups.
5. Add order tracking after purchase.

## License

MIT
