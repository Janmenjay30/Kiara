const categories = [
  { name: 'Fruits', tone: 'bg-green-100', icon: 'AP' },
  { name: 'Dairy', tone: 'bg-yellow-100', icon: 'ML' },
  { name: 'Snacks', tone: 'bg-orange-100', icon: 'SK' },
  { name: 'Beverages', tone: 'bg-lime-100', icon: 'BV' },
  { name: 'Personal Care', tone: 'bg-emerald-100', icon: 'PC' },
  { name: 'Household', tone: 'bg-amber-100', icon: 'HS' },
]

const products = [
  { name: 'Banana Robusta', qty: '6 pcs', price: 42, mrp: 55, time: '8 min', tone: 'bg-yellow-100' },
  { name: 'Amul Toned Milk', qty: '500 ml', price: 29, mrp: 32, time: '10 min', tone: 'bg-green-100' },
  { name: 'Tomato Hybrid', qty: '500 g', price: 24, mrp: 30, time: '9 min', tone: 'bg-red-100' },
  { name: 'Aloo Chips Salted', qty: '52 g', price: 20, mrp: 25, time: '12 min', tone: 'bg-orange-100' },
  { name: 'Brown Bread', qty: '400 g', price: 44, mrp: 50, time: '11 min', tone: 'bg-amber-100' },
  { name: 'Fresh Curd', qty: '400 g', price: 48, mrp: 60, time: '9 min', tone: 'bg-lime-100' },
  { name: 'Cold Drink Can', qty: '330 ml', price: 38, mrp: 45, time: '13 min', tone: 'bg-cyan-100' },
  { name: 'Detergent Powder', qty: '1 kg', price: 110, mrp: 145, time: '15 min', tone: 'bg-emerald-100' },
]

function ProductCard({ item }) {
  return (
    <article className="reveal rounded-2xl border border-black/5 bg-white p-4 shadow-card transition hover:-translate-y-1 hover:shadow-xl">
      <div className={`mb-3 grid h-24 place-items-center rounded-xl ${item.tone}`}>
        <div className="animate-floaty rounded-full bg-white px-3 py-1 text-xs font-bold text-black/70">
          {item.time}
        </div>
      </div>
      <h3 className="line-clamp-2 min-h-12 text-sm font-bold text-blinkit-ink">{item.name}</h3>
      <p className="mt-1 text-xs font-semibold text-blinkit-muted">{item.qty}</p>
      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-extrabold text-blinkit-ink">Rs. {item.price}</p>
          <p className="text-xs text-blinkit-muted line-through">Rs. {item.mrp}</p>
        </div>
        <button className="rounded-lg border border-blinkit-green px-3 py-1 text-xs font-bold text-blinkit-green transition hover:bg-blinkit-green hover:text-white">
          ADD
        </button>
      </div>
    </article>
  )
}

function App() {
  return (
    <div className="min-h-screen px-3 py-4 md:px-6 md:py-6">
      <div className="mx-auto max-w-7xl">
        <header className="sticky top-3 z-20 mb-5 rounded-2xl border border-black/5 bg-white/95 p-4 shadow-card backdrop-blur grid-fade md:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-blinkit-green">blinkit style</p>
              <h1 className="text-xl font-extrabold text-blinkit-ink md:text-3xl">Groceries in minutes</h1>
            </div>
            <button className="rounded-xl bg-blinkit-green px-4 py-2 text-sm font-bold text-white transition hover:bg-green-700">
              Login
            </button>
          </div>

          <div className="mt-4 flex flex-col gap-3 md:flex-row">
            <input
              type="text"
              placeholder="Search milk, fruits, chips..."
              className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none ring-blinkit-green transition focus:ring-2"
            />
            <button className="rounded-xl bg-blinkit-yellow px-5 py-3 text-sm font-extrabold text-black transition hover:brightness-95">
              Delivery in 10 min
            </button>
          </div>
        </header>

        <main className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_300px]">
          <section className="space-y-4">
            <div className="rounded-2xl bg-gradient-to-r from-blinkit-yellow to-yellow-200 p-5 shadow-card">
              <p className="text-xs font-bold uppercase tracking-wider text-black/60">Weekend drop</p>
              <h2 className="mt-1 text-2xl font-extrabold md:text-3xl">Up to 40% OFF on daily essentials</h2>
              <p className="mt-2 max-w-xl text-sm text-black/70">
                Shop fresh groceries, munchies, and home needs from a Blinkit-inspired storefront.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-card md:p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-extrabold">Shop by category</h2>
                <button className="text-sm font-bold text-blinkit-green">View all</button>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    className="reveal rounded-xl border border-black/5 p-3 text-left transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className={`mb-2 grid h-12 w-12 place-items-center rounded-xl text-xs font-bold ${cat.tone}`}>
                      {cat.icon}
                    </div>
                    <p className="text-sm font-bold text-blinkit-ink">{cat.name}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-card md:p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-extrabold">Best sellers</h2>
                <button className="text-sm font-bold text-blinkit-green">See more</button>
              </div>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
                {products.map((item) => (
                  <ProductCard key={item.name} item={item} />
                ))}
              </div>
            </div>
          </section>

          <aside className="h-fit rounded-2xl bg-white p-4 shadow-card md:p-5">
            <h2 className="text-lg font-extrabold">My Cart</h2>
            <p className="mt-1 text-sm text-blinkit-muted">3 items selected</p>

            <div className="mt-4 space-y-2 rounded-xl bg-blinkit-cream p-3">
              <div className="flex items-center justify-between text-sm">
                <span>Amul Toned Milk</span>
                <span className="font-bold">Rs. 29</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Banana Robusta</span>
                <span className="font-bold">Rs. 42</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Brown Bread</span>
                <span className="font-bold">Rs. 44</span>
              </div>
            </div>

            <div className="mt-4 space-y-2 rounded-xl border border-dashed border-black/10 p-3 text-sm">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>Rs. 115</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Delivery fee</span>
                <span>Rs. 20</span>
              </div>
              <div className="flex items-center justify-between font-extrabold">
                <span>Total</span>
                <span>Rs. 135</span>
              </div>
            </div>

            <button className="mt-4 w-full rounded-xl bg-blinkit-green px-4 py-3 text-sm font-extrabold text-white transition hover:bg-green-700">
              Proceed to Checkout
            </button>
          </aside>
        </main>
      </div>
    </div>
  )
}

export default App
