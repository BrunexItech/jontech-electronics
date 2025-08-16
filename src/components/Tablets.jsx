import React, { useState } from 'react'

const tableData = {
  Samsung: [
    { name: 'Galaxy Tab S9', price: '120,000 KSh', specs: '12GB RAM, 512GB Storage, 12.4" AMOLED' },
    { name: 'Galaxy Tab A8', price: '35,000–40,000 KSh', specs: '4GB RAM, 64GB Storage, 10.5" LCD' },
    { name: 'Galaxy Tab S8+', price: '95,000–105,000 KSh', specs: '8GB RAM, 256GB Storage, 12.0" AMOLED' },
    { name: 'Galaxy Tab A7', price: '25,000–30,000 KSh', specs: '3GB RAM, 64GB Storage, 10.4" TFT' },
  ],
  Apple: [
    { name: 'iPad Pro 12.9', price: '250,000–300,000 KSh', specs: '12GB RAM, 512GB Storage, Liquid Retina XDR' },
    { name: 'iPad Air', price: '120,000–150,000 KSh', specs: '8GB RAM, 256GB Storage, 10.9" Liquid Retina' },
    { name: 'iPad Mini', price: '90,000–100,000 KSh', specs: '4GB RAM, 256GB Storage, 8.3" Liquid Retina' },
    { name: 'iPad 10th Gen', price: '70,000–80,000 KSh', specs: '4GB RAM, 64GB Storage, 10.9" Retina Display' },
  ],
  Lenovo: [
    { name: 'Tab P12 Pro', price: '90,000–100,000 KSh', specs: '8GB RAM, 256GB Storage, 12.6" AMOLED' },
    { name: 'Tab M10 FHD Plus', price: '25,000–30,000 KSh', specs: '4GB RAM, 64GB Storage, 10.3" FHD' },
    { name: 'Tab P11', price: '50,000–60,000 KSh', specs: '6GB RAM, 128GB Storage, 11" LCD' },
    { name: 'Tab M8', price: '15,000–18,000 KSh', specs: '2GB RAM, 32GB Storage, 8" HD Display' },
  ],
  Huawei: [
    { name: 'MatePad Pro', price: '110,000–130,000 KSh', specs: '8GB RAM, 256GB Storage, 12.6" OLED' },
    { name: 'MatePad T10', price: '15,000–18,000 KSh', specs: '3GB RAM, 32GB Storage, 9.7" LCD' },
    { name: 'MatePad 11', price: '70,000–80,000 KSh', specs: '6GB RAM, 128GB Storage, 11" LCD' },
    { name: 'MatePad T8', price: '10,000–12,000 KSh', specs: '2GB RAM, 32GB Storage, 8" Display' },
  ],
  TabletsForKids: [
    { name: 'Amazon Fire HD 10 Kids', price: '18,000–20,000 KSh', specs: '32GB Storage, 10.1" Display, Kid-Proof Case' },
    { name: 'Lenovo Tab M10 HD Kids', price: '14,000–16,000 KSh', specs: '32GB Storage, 10.1" Display, Kid Mode' },
    { name: 'Samsung Galaxy Tab A Kids', price: '20,000–22,000 KSh', specs: '32GB Storage, 8" Display, Kids Mode' },
    { name: 'Kurio Tab Connect', price: '12,000–14,000 KSh', specs: '16GB Storage, 7" Display, Parental Controls' },
  ],
}

const Tablets = () => {
  const [filter, setFilter] = useState('All')
  const brands = Object.keys(tableData)
  const display = filter === 'All' ? brands : [filter]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Top Tablets in Kenya (2025)</h1>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        <button
          onClick={() => setFilter('All')}
          className="btn bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded shadow"
        >
          All
        </button>
        {brands.map((b) => (
          <button
            key={b}
            onClick={() => setFilter(b)}
            className="btn bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded shadow"
          >
            {b === 'TabletsForKids' ? 'Tablets for Kids' : b}
          </button>
        ))}
      </div>

      {/* Tables / Cards */}
      {display.map((brand) => (
        <section key={brand} className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-center">
            {brand === 'TabletsForKids' ? 'Tablets for Kids' : brand}
          </h2>

          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {tableData[brand].map((tablet, i) => (
              <div
                key={i}
                className="flex flex-col border rounded-lg shadow hover:shadow-lg transition duration-300 bg-white"
              >
                {/* Image Placeholder */}
                <div className="h-40 w-full bg-gray-200 flex items-center justify-center rounded-t-lg">
                  <span className="text-gray-500 text-sm text-center">Image Placeholder</span>
                </div>
                {/* Tablet Info */}
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold mb-2">{tablet.name}</h3>
                  <p className="text-gray-700 mb-2">{tablet.specs}</p>
                  <p className="text-blue-600 font-bold mb-4">{tablet.price}</p>
                  <button className="mt-auto bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition duration-300">
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default Tablets
