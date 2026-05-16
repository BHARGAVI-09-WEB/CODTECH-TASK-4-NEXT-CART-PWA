const products = [
  {
    id:1,
    name:"Wireless Headphones",
    price:"₹2,999",
    image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
  },
  {
    id:2,
    name:"Smart Watch",
    price:"₹4,999",
    image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    id:3,
    name:"Gaming Mouse",
    price:"₹1,499",
    image:"https://images.unsplash.com/photo-1527814050087-3793815479db"
  }
]

function App() {

  return (
    <div className="min-h-screen bg-slate-900 text-white">

      <nav className="flex justify-between items-center px-8 py-5 border-b border-slate-700">

        <h1 className="text-3xl font-bold">
          NextCart
        </h1>

        <button className="bg-green-600 px-5 py-2 rounded-lg">
          Cart
        </button>

      </nav>

      <section className="text-center py-20 px-5">

        <h2 className="text-6xl font-bold leading-tight">
          Smart Shopping <br /> Experience
        </h2>

        <p className="text-slate-400 mt-6 text-lg">
          Modern Progressive Web Application for Ecommerce
        </p>

        <button className="mt-8 bg-green-600 px-8 py-3 rounded-xl text-lg">
          Explore Products
        </button>

      </section>

      <section className="grid md:grid-cols-3 gap-8 px-8 pb-20 max-w-7xl mx-auto">

        {products.map((product)=>(

          <div
            key={product.id}
            className="bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition"
          >

            <img
              src={product.image}
              alt={product.name}
              className="h-64 w-full object-cover"
            />

            <div className="p-6">

              <h3 className="text-2xl font-bold">
                {product.name}
              </h3>

              <p className="text-slate-400 mt-2">
                {product.price}
              </p>

              <button className="mt-5 bg-green-600 w-full py-3 rounded-xl">
                Add to Cart
              </button>

            </div>

          </div>

        ))}

      </section>

    </div>
  )
}

export default App