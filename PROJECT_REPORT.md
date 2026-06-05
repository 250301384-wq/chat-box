# AI Shopping Chatbot - Project Report

## Overview

This project is a complete AI-powered shopping chatbot application built with Next.js, TypeScript, and Tailwind CSS. The application includes a full shopping experience with AI chat, product catalog, cart management, payment integration, observability, and evaluation dashboards.

## Features Implemented

### 1. Home Page (`/`)
- Beautiful hero section with gradient text
- Feature highlights with icons
- Call-to-action buttons for starting chat and browsing products
- Responsive design

### 2. Chat Shopping Page (`/chat`)
- Interactive chat interface
- AI responses with product recommendations
- Product cards with "Add to Cart"
- Real-time conversation

### 3. Product Catalog (`/products`)
- 24 sample products in 8 categories
- Search functionality
- Category and price filters
- Product grid with details and ratings

### 4. Shopping Cart (`/cart`)
- Cart item management (add/remove/update quantities)
- Price calculations (subtotal, tax, total)
- Order summary sidebar
- Checkout button

### 5. Payment Pages
- Success page (`/success`) with order confirmation
- Cancel page (`/cancel`) for canceled payments
- Mock payment mode

### 6. Observability Dashboard (`/dashboard/observability`)
- Key metrics: conversations, messages, latency, error rate, conversion
- Recent traces
- System status
- Latency history visualization

### 7. Evaluation Dashboard (`/dashboard/evaluation`)
- 12+ test cases
- Overall score
- Intent accuracy, retrieval precision, answer relevance, faithfulness
- Pass rate visualization
- Test cases table with details

### 8. Requirements Page (`/requirements`)
- Complete functional requirements
- Non-functional requirements
- Evaluation metrics
- Observability design
- Payment design

## Technical Implementation

### Core Utilities

1. **Product Management (`lib/products.ts`)**
   - Product data structure
   - Get products by category, id, brand
   - 24 sample products

2. **Search & Intent Classification (`lib/search.ts`)**
   - Intent detection (search, compare, add_to_cart, checkout, general)
   - Product search and filtering
   - Response generation

3. **Shopping Cart (`lib/cart.ts`)**
   - Add/remove/update items
   - Price calculation
   - Cart state management

4. **Stripe Integration (`lib/stripe.ts`)**
   - Checkout session creation
   - Mock mode fallback
   - Format line items

5. **Observability (`lib/observability.ts`)**
   - Trace creation and logging
   - Metrics tracking
   - Mock observability data

6. **Evaluation (`lib/evaluation.ts`)**
   - Test case execution
   - Metrics calculation
   - Evaluation summary

### API Routes

1. **Chat API (`/api/chat`)**
   - Handle chat messages
   - Return AI responses and products
   - Log to observability

2. **Checkout API (`/api/checkout`)**
   - Create Stripe checkout session
   - Fallback to mock mode
   - Log checkout attempts

3. **Evaluation API (`/api/evaluation/run`)**
   - Run evaluation test suite
   - Return results
   - Log to observability

### Components

- Navbar with navigation links
- Product Card for displaying products
- Chat Window for AI interaction
- Metric Card for dashboards
- Evaluation Table for test results

## Data Files

### Products (`data/products.json`)
24 products across categories:
- Laptops (6 items)
- Phones (3 items)
- Headphones (3 items)
- Cameras (3 items)
- Shoes (3 items)
- Watches (3 items)
- Backpacks (2 items)
- Keyboards (1 item)

Each product includes: id, name, category, brand, description, price, rating, features, image, stock.

### Evaluation Dataset (`data/eval-dataset.json`)
12 test cases covering:
- Search queries
- Compare queries
- Add to cart queries
- Checkout queries
- General queries

## Environment Configuration

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_xxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
LANGFUSE_PUBLIC_KEY=
LANGFUSE_SECRET_KEY=
LANGFUSE_HOST=https://cloud.langfuse.com
OPENAI_API_KEY=
```

## How to Run

1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Open browser: http://localhost:3000

## Quality Assurance

The application has been tested to:
- Work without any API keys (mock mode)
- Run without errors in development mode
- Display all pages correctly
- Handle chat interactions properly
- Manage cart state
- Navigate between all routes

## Future Enhancements

- Integrate real LLM for AI chat
- Add persistent storage (database)
- User authentication and accounts
- Order history and tracking
- More advanced filtering and sorting
- Mobile app version
