import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  MessageSquare,
  Search,
  ShoppingBag,
  Star,
  Zap,
} from 'lucide-react';
import { products, getAllCategories } from '@/lib/products';

const featuredProducts = products.slice(0, 4);

const workspaceLinks = [
  {
    href: '/chat',
    title: 'Chat Assistant',
    description: 'Describe what you need and get catalog-backed recommendations.',
    icon: MessageSquare,
  },
  {
    href: '/products',
    title: 'Product Catalog',
    description: 'Search, filter, sort, and add products to your cart.',
    icon: ShoppingBag,
  },
  {
    href: '/dashboard/evaluation',
    title: 'Evaluation',
    description: 'Run the test suite and inspect assistant quality.',
    icon: CheckCircle2,
  },
  {
    href: '/dashboard/observability',
    title: 'Observability',
    description: 'Review latency, traces, conversion, and error health.',
    icon: BarChart3,
  },
];

const metrics = [
  { label: 'Products', value: `${products.length}`, icon: ShoppingBag },
  { label: 'Categories', value: `${getAllCategories().length}`, icon: Search },
  { label: 'Average Rating', value: '4.7', icon: Star },
  { label: 'Mock Latency', value: '<500ms', icon: Zap },
];

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="grid min-h-[560px] gap-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm lg:grid-cols-[1.05fr_0.95fr] lg:p-8">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-medium uppercase tracking-wide text-teal-700">AI-powered shopping workspace</p>
          <h1 className="mt-4 text-4xl font-bold tracking-normal text-gray-950 sm:text-5xl">AI Shop</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            Search the catalog through natural conversation, compare products, save favorites, and move recommendations into a persistent cart.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/chat"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Start Chatting</span>
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Browse Products</span>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <div key={metric.label} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <Icon className="h-5 w-5 text-teal-700" />
                  <p className="mt-3 text-2xl font-bold text-gray-950">{metric.value}</p>
                  <p className="text-sm text-gray-500">{metric.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid content-center gap-4 sm:grid-cols-2">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              href="/products"
              className="group overflow-hidden rounded-lg border border-gray-200 bg-gray-50 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-gray-950 line-clamp-1">{product.name}</p>
                  <p className="text-sm font-bold text-teal-700">${product.price}</p>
                </div>
                <p className="mt-1 text-xs uppercase tracking-wide text-gray-500">{product.category}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {workspaceLinks.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white group-hover:bg-teal-700">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-semibold text-gray-950">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">{item.description}</p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700">
                <span>Open</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </section>

      <section className="rounded-lg border border-gray-200 bg-slate-950 p-6 text-white shadow-sm md:p-8">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-teal-300">Quality loop included</p>
            <h2 className="mt-3 text-2xl font-bold">Measure the assistant before customers rely on it.</h2>
            <p className="mt-3 max-w-2xl text-slate-300">
              Built-in evaluation and observability pages make it easy to inspect retrieval behavior, response speed, and checkout flow health.
            </p>
          </div>
          <Link
            href="/dashboard/evaluation"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-teal-50"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Run Evaluation</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
