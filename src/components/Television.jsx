import React, { useState } from 'react';

const televisionsData = {
  Samsung: [
    { id: 1, name: 'Samsung QLED 55"', price: 'KSh 99,000', description: 'Vibrant colors with Quantum Dot technology.' },
    { id: 2, name: 'Samsung QLED 65"', price: 'KSh 120,000', description: 'Larger screen with enhanced picture quality.' },
    { id: 3, name: 'Samsung Crystal UHD 50"', price: 'KSh 45,000', description: 'Affordable 4K UHD TV with PurColor technology.' },
    { id: 4, name: 'Samsung The Frame 55"', price: 'KSh 150,000', description: 'Transforms into a piece of art when not in use.' },
    { id: 5, name: 'Samsung TU8000 43"', price: 'KSh 35,000', description: 'Crystal-clear 4K resolution with HDR support.' },
    { id: 6, name: 'Samsung TU8500 50"', price: 'KSh 50,000', description: 'Curved screen for immersive viewing.' },
    { id: 7, name: 'Samsung Q70A 55"', price: 'KSh 85,000', description: 'QLED technology with 120Hz refresh rate.' },
    { id: 8, name: 'Samsung Q60T 65"', price: 'KSh 70,000', description: 'Smart TV with Alexa built-in.' },
    { id: 9, name: 'Samsung QN90A 55"', price: 'KSh 120,000', description: 'Neo QLED with Quantum Matrix technology.' },
    { id: 10, name: 'Samsung The Terrace 65"', price: 'KSh 200,000', description: 'Outdoor TV with weather-resistant design.' },
    { id: 11, name: 'Samsung AU9000 55"', price: 'KSh 80,000', description: 'Slim design with Dynamic Crystal Color.' },
    { id: 12, name: 'Samsung QN85B 65"', price: 'KSh 180,000', description: 'Neo QLED 4K with ultra-viewing angle.' },
  ],
  LG: [
    { id: 13, name: 'LG OLED C1 55"', price: 'KSh 150,000', description: 'Perfect black levels and infinite contrast.' },
    { id: 14, name: 'LG OLED CX 65"', price: 'KSh 180,000', description: 'AI Picture Pro for enhanced visuals.' },
    { id: 15, name: 'LG NanoCell 55"', price: 'KSh 60,000', description: 'Wide color gamut with NanoCell technology.' },
    { id: 16, name: 'LG NanoCell 65"', price: 'KSh 75,000', description: 'Real 4K with NanoCell color technology.' },
    { id: 17, name: 'LG UHD 50"', price: 'KSh 40,000', description: '4K UHD with Active HDR support.' },
    { id: 18, name: 'LG UHD 65"', price: 'KSh 55,000', description: 'Smart TV with webOS platform.' },
    { id: 19, name: 'LG QNED 55"', price: 'KSh 85,000', description: 'Quantum Dot and NanoCell combined.' },
    { id: 20, name: 'LG QNED 65"', price: 'KSh 100,000', description: 'Ultimate contrast and color accuracy.' },
    { id: 21, name: 'LG OLED A1 55"', price: 'KSh 120,000', description: 'AI Picture and AI Sound.' },
    { id: 22, name: 'LG OLED B1 65"', price: 'KSh 150,000', description: 'AI Picture Pro with Dolby Vision IQ.' },
    { id: 23, name: 'LG UHD AI ThinQ 50"', price: 'KSh 48,000', description: 'Smart AI ThinQ with HDR10 Pro.' },
    { id: 24, name: 'LG QNED MiniLED 75"', price: 'KSh 210,000', description: 'MiniLED technology with premium HDR support.' },
  ],
  Sony: [
    { id: 25, name: 'Sony Bravia X90J 55"', price: 'KSh 130,000', description: 'Full Array LED with local dimming.' },
    { id: 26, name: 'Sony Bravia X95J 65"', price: 'KSh 160,000', description: 'XR Cognitive Processor for enhanced picture.' },
    { id: 27, name: 'Sony Bravia A80J 55"', price: 'KSh 140,000', description: 'OLED with Pixel Contrast Booster.' },
    { id: 28, name: 'Sony Bravia A90J 65"', price: 'KSh 180,000', description: 'OLED with XR OLED Contrast Pro.' },
    { id: 29, name: 'Sony Bravia X85J 50"', price: 'KSh 90,000', description: '4K HDR with Motionflow XR.' },
    { id: 30, name: 'Sony Bravia X80J 43"', price: 'KSh 70,000', description: '4K HDR with TRILUMINOS display.' },
    { id: 31, name: 'Sony Bravia X80K 55"', price: 'KSh 110,000', description: '4K HDR with Google TV.' },
    { id: 32, name: 'Sony Bravia X90K 65"', price: 'KSh 150,000', description: 'Full Array LED with XR Contrast.' },
    { id: 33, name: 'Sony Bravia Z9J 75"', price: 'KSh 250,000', description: '8K HDR with XR 8K Upscaling.' },
    { id: 34, name: 'Sony Bravia A85K 55"', price: 'KSh 160,000', description: 'OLED with XR Sound Position.' },
    { id: 35, name: 'Sony Bravia X85K 65"', price: 'KSh 140,000', description: '4K HDR with full-array local dimming.' },
    { id: 36, name: 'Sony Bravia A90K 55"', price: 'KSh 175,000', description: 'OLED with XR OLED Contrast Pro.' },
  ],
  Vitron: [
    { id: 37, name: 'Vitron 32" Digital LED TV', price: 'KSh 9,999', description: 'Affordable 32" LED TV with USB and HDMI ports.' },
    { id: 38, name: 'Vitron 32" Smart Android TV', price: 'KSh 11,999', description: 'Smart TV with built-in Wi-Fi and Android OS.' },
    { id: 39, name: 'Vitron 43" Smart Android TV', price: 'KSh 18,999', description: 'Larger screen with smart features.' },
    { id: 40, name: 'Vitron 50" 4K Smart TV', price: 'KSh 35,000', description: '4K resolution with smart capabilities.' },
    { id: 41, name: 'Vitron 55" Smart Android TV', price: 'KSh 40,000', description: 'Large screen with Android OS.' },
    { id: 42, name: 'Vitron 65" HDR Smart 4K TV', price: 'KSh 60,000', description: 'HDR support with 4K resolution.' },
    { id: 43, name: 'Vitron 75" UHD Smart 4K TV', price: 'KSh 80,000', description: 'Ultra HD with smart features.' },
    { id: 44, name: 'Vitron 19" Digital LED TV', price: 'KSh 6,299', description: 'Compact size with digital tuner.' },
    { id: 45, name: 'Vitron 22" Digital LED TV', price: 'KSh 7,999', description: 'Small size with USB and HDMI ports.' },
    { id: 46, name: 'Vitron 32" Smart Frameless TV', price: 'KSh 10,999', description: 'Frameless design with smart features.' },
    { id: 47, name: 'Vitron 43" Ultra Slim TV', price: 'KSh 19,500', description: 'Slim design with crystal-clear visuals.' },
    { id: 48, name: 'Vitron 50" Smart 4K TV', price: 'KSh 37,500', description: 'Affordable 4K smart TV with Android OS.' },
  ],
  Hisense: [
    { id: 49, name: 'Hisense 32A4K FHD Smart TV', price: 'KSh 19,999', description: 'FHD resolution with VIDAA Smart OS.' },
    { id: 50, name: 'Hisense 43A4K UHD Smart TV', price: 'KSh 30,000', description: '4K UHD with smart features.' },
    { id: 51, name: 'Hisense 50A6K UHD Smart TV', price: 'KSh 45,000', description: 'Large screen with UHD resolution.' },
    { id: 52, name: 'Hisense 55A6K UHD Smart TV', price: 'KSh 55,000', description: '4K UHD with HDR support.' },
    { id: 53, name: 'Hisense 65A6K UHD Smart TV', price: 'KSh 70,000', description: 'Large screen with smart capabilities.' },
    { id: 54, name: 'Hisense 75Q6N QLED Smart TV', price: 'KSh 100,000', description: 'QLED technology with smart features.' },
    { id: 55, name: 'Hisense 85A7H 4K Smart TV', price: 'KSh 120,000', description: '4K resolution with smart capabilities.' },
    { id: 56, name: 'Hisense 100U7K Mini-LED Smart TV', price: 'KSh 150,000', description: 'Mini-LED technology with smart features.' },
    { id: 57, name: 'Hisense 110UXNQ Mini-LED Smart TV', price: 'KSh 200,000', description: 'Large screen with Mini-LED technology.' },
    { id: 58, name: 'Hisense 32" Smart Android TV', price: 'KSh 18,000', description: 'Compact size with Android OS.' },
    { id: 59, name: 'Hisense 43A7GQ UHD Smart TV', price: 'KSh 32,000', description: 'HDR support with Android TV features.' },
    { id: 60, name: 'Hisense 55U7GQ UHD Smart TV', price: 'KSh 58,000', description: 'Smart UHD TV with Dolby Vision HDR.' },
  ],
};

const Television = () => {
  const [selectedBrand, setSelectedBrand] = useState('All');

  const brands = ['All', ...Object.keys(televisionsData)];

  const getDisplayedItems = () => {
    if (selectedBrand === 'All') {
      return Object.values(televisionsData).flat();
    }
    return televisionsData[selectedBrand];
  };

  return (
    <div className="p-6">
      {/* Navigation */}
      <div className="flex gap-4 mb-6 flex-wrap">
        {brands.map((brand) => (
          <button
            key={brand}
            onClick={() => setSelectedBrand(brand)}
            className={`px-4 py-2 rounded ${
              selectedBrand === brand ? 'bg-blue-500 text-white' : 'bg-gray-200'
            }`}
          >
            {brand}
          </button>
        ))}
      </div>

      {/* Display Items */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {getDisplayedItems().map((item) => (
          <div key={item.id} className="border p-4 rounded shadow hover:shadow-lg">
            <img src="https://via.placeholder.com/150" alt={item.name} className="w-full h-40 object-cover mb-2" />
            <h3 className="text-center font-semibold">{item.name}</h3>
            <p className="text-center text-sm text-gray-500">{item.price}</p>
            <p className="text-center text-xs text-gray-400">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Television;
