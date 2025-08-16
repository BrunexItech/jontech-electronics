import React, { useState } from 'react'

const phoneData = {
  Samsung: [
    { name: 'Galaxy S24 Ultra', price: '150,000 KSh', specs: '12GB RAM, 512GB Storage, 200MP Camera' },
    { name: 'Galaxy S25 Ultra', price: '130,000–180,000 KSh', specs: '12GB RAM, 256GB Storage, 200MP Camera' },
    { name: 'Galaxy S25 Plus', price: '115,000–127,000 KSh', specs: '8GB RAM, 256GB Storage, 108MP Camera' },
    { name: 'Galaxy S24 FE', price: '58,500–60,000 KSh', specs: '6GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'Galaxy F15 5G', price: '16,999–17,500 KSh', specs: '4GB RAM, 64GB Storage, 50MP Camera' },
    { name: 'Galaxy A56 5G', price: '44,000–50,000 KSh', specs: '8GB RAM, 128GB Storage, 108MP Camera' },
    { name: 'Galaxy A36 5G', price: '33,800–39,499 KSh', specs: '6GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'Galaxy A26 5G', price: '32,500–37,500 KSh', specs: '4GB RAM, 64GB Storage, 50MP Camera' },
    { name: 'Galaxy A16', price: '17,500–24,500 KSh', specs: '3GB RAM, 32GB Storage, 50MP Camera' },
    { name: 'Galaxy A06', price: '13,000–15,000 KSh', specs: '3GB RAM, 32GB Storage, 50MP Camera' },
    { name: 'Galaxy M55s 5G', price: '33,000 KSh', specs: '6GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'Galaxy Z Flip 7', price: '130,000 KSh', specs: '8GB RAM, 256GB Storage, 12MP Camera' },
  ],
  Tecno: [
    { name: 'Spark 40 Pro Plus', price: '22,700–25,500 KSh', specs: '8GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'Spark 40', price: '24,000–27,800 KSh', specs: '6GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'Camon 40', price: '24,000–27,800 KSh', specs: '8GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'Spark Go', price: '10,000–12,000 KSh', specs: '3GB RAM, 32GB Storage, 8MP Camera' },
    { name: 'Camon 18 Premier', price: '22,000–24,300 KSh', specs: '6GB RAM, 128GB Storage, 48MP Camera' },
    { name: 'Pop 10', price: '10,500 KSh', specs: '2GB RAM, 32GB Storage, 8MP Camera' },
    { name: 'Pop 9', price: '11,300 KSh', specs: '3GB RAM, 32GB Storage, 8MP Camera' },
    { name: 'Spark 9', price: '22,700–25,500 KSh', specs: '4GB RAM, 128GB Storage, 50MP Camera' },
    { name: 'Camon 19', price: '20,000–25,000 KSh', specs: '6GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'Camon 19 Pro', price: '28,000–32,000 KSh', specs: '8GB RAM, 256GB Storage, 64MP Camera' },
    { name: 'Spark Go 2025', price: '10,000–12,000 KSh', specs: '3GB RAM, 32GB Storage, 8MP Camera' },
    { name: 'Pop 10 Pro', price: '10,500 KSh', specs: '3GB RAM, 32GB Storage, 8MP Camera' },
  ],
  Infinix: [
    { name: 'Note 50 Pro 4G', price: '31,000 KSh', specs: '8GB RAM, 256GB Storage, 108MP Camera' },
    { name: 'Hot 60 Pro', price: '22,000 KSh', specs: '8GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'Zero 30 5G', price: '55,000–65,000 KSh', specs: '12GB RAM, 256GB Storage, 200MP Camera' },
    { name: 'Hot 40i', price: '12,000–15,000 KSh', specs: '4GB RAM, 64GB Storage, 48MP Camera' },
    { name: 'Hot 30i', price: '10,000–13,000 KSh', specs: '4GB RAM, 64GB Storage, 48MP Camera' },
    { name: 'Smart 9', price: '11,500 KSh', specs: '3GB RAM, 32GB Storage, 8MP Camera' },
    { name: 'Note 30', price: '20,000–25,000 KSh', specs: '6GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'Hot 40', price: '18,000–22,000 KSh', specs: '6GB RAM, 128GB Storage, 48MP Camera' },
    { name: 'Hot 20i', price: '8,000–10,000 KSh', specs: '2GB RAM, 32GB Storage, 13MP Camera' },
    { name: 'Note 30i', price: '15,000–18,000 KSh', specs: '4GB RAM, 64GB Storage, 48MP Camera' },
    { name: 'Zero 20 5G', price: '35,000–40,000 KSh', specs: '8GB RAM, 128GB Storage, 108MP Camera' },
    { name: 'Hot 20 SE', price: '9,000–12,000 KSh', specs: '3GB RAM, 32GB Storage, 13MP Camera' },
  ],
  Apple: [
    { name: 'iPhone 16 Pro Max', price: '180,000 KSh', specs: '8GB RAM, 512GB Storage, 48MP Camera' },
    { name: 'iPhone 16e', price: '76,000–102,000 KSh', specs: '6GB RAM, 256GB Storage, 48MP Camera' },
    { name: 'iPhone 14 Pro Max', price: '190,000 KSh', specs: '6GB RAM, 512GB Storage, 48MP Camera' },
    { name: 'iPhone 14', price: '150,000 KSh', specs: '4GB RAM, 256GB Storage, 12MP Camera' },
    { name: 'iPhone 13', price: '120,000–140,000 KSh', specs: '4GB RAM, 128GB Storage, 12MP Camera' },
    { name: 'iPhone 13 Pro', price: '150,000–170,000 KSh', specs: '6GB RAM, 256GB Storage, 12MP Camera' },
    { name: 'iPhone 12', price: '120,000–140,000 KSh', specs: '4GB RAM, 128GB Storage, 12MP Camera' },
    { name: 'iPhone 12 Pro', price: '150,000–170,000 KSh', specs: '6GB RAM, 256GB Storage, 12MP Camera' },
    { name: 'iPhone 11', price: '58,000 KSh', specs: '4GB RAM, 128GB Storage, 12MP Camera' },
    { name: 'iPhone SE 2022', price: '40,000 KSh', specs: '3GB RAM, 64GB Storage, 12MP Camera' },
    { name: 'iPhone 15', price: '180,000–200,000 KSh', specs: '6GB RAM, 256GB Storage, 48MP Camera' },
    { name: 'iPhone 15 Pro', price: '200,000–220,000 KSh', specs: '8GB RAM, 512GB Storage, 48MP Camera' },
  ],
  Xiaomi_POCO: [
    { name: 'Redmi Note 14 Pro', price: '25,000–30,000 KSh', specs: '6GB RAM, 128GB Storage, 108MP Camera' },
    { name: 'Redmi Note 13 Pro', price: '22,000–27,000 KSh', specs: '6GB RAM, 128GB Storage, 108MP Camera' },
    { name: 'Poco M7 Pro 5G', price: '15,000–18,000 KSh', specs: '4GB RAM, 64GB Storage, 64MP Camera' },
    { name: 'Redmi Note 12', price: '18,000–22,000 KSh', specs: '4GB RAM, 128GB Storage, 50MP Camera' },
    { name: 'Poco C71', price: '10,500 KSh', specs: '3GB RAM, 32GB Storage, 8MP Camera' },
    { name: 'Redmi A5 4G', price: '11,300 KSh', specs: '3GB RAM, 32GB Storage, 8MP Camera' },
    { name: 'Poco C55', price: '10,000–12,000 KSh', specs: '3GB RAM, 32GB Storage, 8MP Camera' },
    { name: 'Redmi 13C', price: '10,000–12,000 KSh', specs: '3GB RAM, 32GB Storage, 8MP Camera' },
    { name: 'Poco X5 5G', price: '25,000–30,000 KSh', specs: '6GB RAM, 128GB Storage, 108MP Camera' },
    { name: 'Redmi Note 11', price: '15,000–20,000 KSh', specs: '4GB RAM, 64GB Storage, 50MP Camera' },
    { name: 'Redmi Note 10 Pro', price: '25,000–30,000 KSh', specs: '6GB RAM, 128GB Storage, 108MP Camera' },
    { name: 'Poco X5 Pro', price: '30,000–35,000 KSh', specs: '8GB RAM, 256GB Storage, 108MP Camera' },
  ],
  OPPO: [
    { name: 'Reno 7', price: '55,000 KSh', specs: '8GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'A15', price: '20,000 KSh', specs: '4GB RAM, 64GB Storage, 13MP Camera' },
    { name: 'A57', price: '18,000–22,000 KSh', specs: '4GB RAM, 64GB Storage, 13MP Camera' },
    { name: 'Reno 8T', price: '28,000–32,000 KSh', specs: '6GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'Reno 9', price: '35,000–40,000 KSh', specs: '8GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'F21', price: '25,000–30,000 KSh', specs: '4GB RAM, 128GB Storage, 48MP Camera' },
    { name: 'A16', price: '12,000–15,000 KSh', specs: '3GB RAM, 32GB Storage, 13MP Camera' },
    { name: 'A17', price: '15,000–18,000 KSh', specs: '4GB RAM, 64GB Storage, 13MP Camera' },
    { name: 'A77', price: '25,000–30,000 KSh', specs: '6GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'A58', price: '10,000–12,000 KSh', specs: '3GB RAM, 32GB Storage, 13MP Camera' },
    { name: 'A79', price: '20,000–25,000 KSh', specs: '4GB RAM, 64GB Storage, 48MP Camera' },
    { name: 'Reno 10', price: '28,000–32,000 KSh', specs: '6GB RAM, 128GB Storage, 64MP Camera' },
  ],
  Others: [
    { name: 'Pixel 8 Pro', price: '180,000–200,000 KSh', specs: '8GB RAM, 256GB Storage, 50MP Camera' },
    { name: 'Pixel 7', price: '120,000–140,000 KSh', specs: '6GB RAM, 128GB Storage, 50MP Camera' },
    { name: 'Pixel 6 Pro', price: '120,000 KSh', specs: '6GB RAM, 128GB Storage, 50MP Camera' },
    { name: 'Nothing Phone 2a', price: '25,000–30,000 KSh', specs: '8GB RAM, 128GB Storage, 50MP Camera' },
    { name: 'OnePlus Nord CE 3 Lite', price: '20,000–25,000 KSh', specs: '6GB RAM, 128GB Storage, 64MP Camera' },
    { name: 'Sony Xperia', price: '35,000–40,000 KSh', specs: '8GB RAM, 256GB Storage, 48MP Camera' },
    { name: 'Nokia C12 Pro', price: '10,000–12,000 KSh', specs: '3GB RAM, 32GB Storage, 8MP Camera' },
    { name: 'Huawei Y-series', price: '12,000–15,000 KSh', specs: '4GB RAM, 64GB Storage, 50MP Camera' },
    { name: 'POCO C71', price: '10,500 KSh', specs: '3GB RAM, 32GB Storage, 8MP Camera' },
    { name: 'Realme Note 50', price: '11,500 KSh', specs: '4GB RAM, 64GB Storage, 64MP Camera' },
    { name: 'Moto G Stylus 5G', price: '25,000 KSh', specs: '4GB RAM, 128GB Storage, 50MP Camera' },
    { name: 'Google Pixel 6 Pro', price: '120,000 KSh', specs: '6GB RAM, 128GB Storage, 50MP Camera' },
  ],
}

const SmartPhones = () => {
  const [filter, setFilter] = useState('All')
  const brands = Object.keys(phoneData)
  const display = filter === 'All' ? brands : [filter]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Smartphones Trending in Kenya (2025)</h1>
      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => setFilter('All')} className="btn">All</button>
        {brands.map((b) => (
          <button key={b} onClick={() => setFilter(b)} className="btn">{b}</button>
        ))}
      </div>
      {display.map((brand) => (
        <section key={brand} className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">{brand}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {phoneData[brand].map((ph, i) => (
              <div key={i} className="border rounded-lg p-4 flex flex-col shadow hover:shadow-lg">
                <div className="h-48 w-full bg-gray-200 mb-4 flex items-center justify-center">
                  <span className="text-gray-500">Image Placeholder</span>
                </div>
                <h3 className="text-xl font-semibold">{ph.name}</h3>
                <p className="text-gray-600 mb-1">{ph.specs}</p>
                <p className="text-blue-600 font-bold mb-2">{ph.price}</p>
                <button className="mt-auto bg-blue-600 hover:bg-blue-700 text-white py-2 rounded">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default SmartPhones
