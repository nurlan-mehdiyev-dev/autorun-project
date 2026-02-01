import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams, useSearchParams } from 'react-router-dom';

// Data
const brandsData = {
  "Mercedes-Benz": ["C-Class", "E-Class", "S-Class", "G-Class", "Vito", "Sprinter", "ML", "GL", "GLC", "GLE"],
  "BMW": ["3 Series", "5 Series", "7 Series", "X5", "X6", "X3", "X1", "M3", "M5"],
  "Toyota": ["Prius 20", "Prius 30", "Prius 50", "Camry 40", "Camry 50", "Camry 70", "Corolla", "Land Cruiser", "Prado"],
  "Hyundai": ["Elantra", "Accent", "Sonata", "Santa Fe", "Tucson", "IX35"],
  "Kia": ["Rio", "Optima", "Cerato", "Sportage", "Sorento", "K5", "K7"],
  "Lada": ["Niva", "2107", "2106", "Priora", "Vesta", "Granta"],
  "Chevrolet": ["Cruze", "Aveo", "Lacetti", "Captiva", "Malibu"],
  "Nissan": ["Sunny", "Tiida", "X-Trail", "Qashqai", "Patrol"],
  "Ford": ["Fusion", "Focus", "Fiesta", "Mondeo", "Transit"],
  "Volkswagen": ["Passat", "Golf", "Jetta", "Tiguan", "Touareg"],
  "Honda": ["Civic", "Accord", "CR-V", "Jazz"],
  "Mitsubishi": ["Pajero", "Lancer", "Outlander", "L200"],
  "Opel": ["Astra", "Vectra", "Zafira", "Corsa"],
  "Lexus": ["IS250", "ES350", "GS350", "LX570", "GX470", "RX350"],
  "Audi": ["A4", "A6", "A8", "Q5", "Q7"],
  "Mazda": ["Mazda 3", "Mazda 6", "CX-5"],
  "Land Rover": ["Range Rover", "Range Rover Sport", "Discovery"],
  "Porsche": ["Cayenne", "Panamera"],
  "Jeep": ["Grand Cherokee", "Wrangler"],
  "Subaru": ["Impreza", "Forester"],
  "Infiniti": ["QX70", "QX80", "G35"],
  "Renault": ["Logan", "Megane", "Clio"],
  "Changan": ["CS35", "CS75"],
  "MG": ["MG 5", "MG 6", "ZS"]
};

const products = {
  covers: [
    {name: "Hermes Premium - Yeni Model", price: 222, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/9kqpzsh.jpeg"]},
    {name: "Hermes Premium - Qara/Qırmızı", price: 220, brand: "universal", model: "Universal", images: ["https://i.ibb.co/v6hnN9Bp/hermes-1.jpg"]},
    {name: "Hermes Premium - Şokolad/Qəhvəyi", price: 220, brand: "universal", model: "Universal", images: ["https://i.ibb.co/XxKrxhBW/hermes-2.jpg"]},
    {name: "Hermes Premium - Krem/Bej", price: 220, brand: "universal", model: "Universal", images: ["https://i.ibb.co/9mp4V84N/hermes-3.jpg"]},
    {name: "Diamond Seriyası - Qara/Qırmızı", price: 160, brand: "universal", model: "Universal", info: "12 rəngi mövcuddur", images: ["https://i.hizliresim.com/g7fj7n9.jpeg"]},
    {name: "Diamond Seriyası - Tam Qara", price: 160, brand: "universal", model: "Universal", info: "12 rəngi mövcuddur", images: ["https://i.hizliresim.com/rncq166.jpeg"]},
    {name: "Diamond Seriyası - Şokolad", price: 160, brand: "universal", model: "Universal", info: "12 rəngi mövcuddur", images: ["https://i.hizliresim.com/m7ocuhl.jpeg"]},
    {name: "Diamond Seriyası - Bej/Krem", price: 160, brand: "universal", model: "Universal", info: "12 rəngi mövcuddur", images: ["https://i.hizliresim.com/gbrf95v.jpeg"]},
    {name: "Ommani Premium - Qara/Qırmızı", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/ttvwxyn.jpeg"]},
    {name: "Ommani Premium - Şokolad", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/2mlkkx6.jpeg"]},
    {name: "Ommani Premium - Qara/Göy", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/jeq4y9f.jpeg"]},
    {name: "Ommani Premium - Bej", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/13d29un.jpeg"]},
    {name: "Ommani Premium - Tam Qara", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/1ivu6uh.jpeg"]},
    {name: "Ommani Premium - Boz", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/bxsb69b.jpeg"]},
    {name: "Ommani Premium - Qara/Ağ", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/mgm452k.jpeg"]},
    {name: "Ommani Premium - Qəhvəyi/Bej", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/eir5s3i.jpeg"]},
    {name: "Ommani Premium - Tünd Boz", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/e35g8lg.jpeg"]},
    {name: "Ommani Premium - Qara/Boz", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/bzrsm9g.jpeg"]},
    {name: "Nabuk Premium - Tam Qara", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/rxmybk3.jpeg"]},
    {name: "Nabuk Premium - Qara/Qırmızı", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/cessn59.jpeg"]},
    {name: "Nabuk Premium - Şokolad", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/rkk667r.jpeg"]},
    {name: "Nabuk Premium - Boz/Qara", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/sars2nd.jpeg"]},
    {name: "Nabuk Premium - Tünd Boz", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/jby1kfj.jpeg"]},
    {name: "Nabuk Premium - Qəhvəyi", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/7vo2ivn.jpeg"]},
    {name: "Nabuk Premium - Krem", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/ae7l6zg.jpeg"]},
    {name: "Nabuk Premium - Bej", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/23fpcu3.jpeg"]}
  ],
  dashCams: [
    {name: "Clayton Premium Qeydiyyatçı", price: 130, brand: "universal", model: "Universal", info: "4-lü Kameradır", images: ["https://i.ibb.co/GQgbBkZ0/clayton1.jpg", "https://i.ibb.co/zT3zVWkr/clayton2.jpg"]},
    {name: "Full HD Video Qeydiyyatçı", price: 85, brand: "universal", model: "Universal", images: ["https://i.ibb.co/B2HYNfLS/qeydiyyatci.jpg"]}
  ],
  steerings: [
    {name: "BMW F30 Sükan", price: 299, brand: "universal", model: "Universal", images: ["https://i.ibb.co/k2qJYHSZ/Whats-App-Image-2026-01-22-at-13-03-14.jpg"]},
    {name: "Mercedes sükan", price: 900, brand: "universal", model: "Universal", images: ["https://i.ibb.co/27bn9d6N/Whats-App-Image-2026-01-22-at-13-03-14-1.jpg"]},
    {name: "Lexus sükan", price: 450, brand: "universal", model: "Universal", images: ["https://i.ibb.co/Ng96GsM0/Whats-App-Image-2026-01-22-at-13-03-15.jpg"]}
  ],
  stops: [
    {name: "Cruze stop Bmw style", price: 299, brand: "universal", model: "Universal", images: ["https://i.ibb.co/VrV2KMz/Whats-App-Image-2026-01-22-at-13-03-16-1.jpg"]},
    {name: "Cruze stop Mercedes style", price: 299, brand: "universal", model: "Universal", images: ["https://i.ibb.co/JwhXWtrr/Whats-App-Image-2026-01-22-at-13-03-16-3.jpg"]}
  ],
  headlights: [
    {name: "Cruze fara", price: 580, brand: "universal", model: "Universal", images: ["https://i.ibb.co/zWkLg31V/Whats-App-Image-2026-01-22-at-13-03-16-4.jpg"]}
  ],
  carStereos: [
    {name: "Maqnitafon Model 1", price: 0, brand: "universal", model: "Universal", images: ["https://i.ibb.co/3mSBmqt6/photo-5456647154211426673-w.jpg", "https://i.ibb.co/qMVkC25F/photo-5456647154211426674-w.jpg", "https://i.ibb.co/CsYxPCmK/photo-5456647154211426675-w.jpg", "https://i.ibb.co/F4hr9ZFf/photo-5456647154211426676-w.jpg"]}
  ],
  lamps: [],
  accessories: [],
  perfumes: [],
  lips: [],
  spoilers: [],
  batteries: [],
  tires: [],
  monitors: [],
  windows: [
    {name: "Nabuk Premium - Bej", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/23fpcu3.jpeg"]}

  ]
};

const translations = {
  az: { 
    sloqan: "Avtomobiliniz üçün hər şey", 
    f1: "İlkin Ödənişsiz", 
    f2: "Çatdırılma", 
    f3: "Zəmanətli", 
    buy: "SİFARİŞ ET", 
    btnSearch: "Məhsulları Axtar", 
    optBrand: "Marka Seçin", 
    optModel: "Model Seçin", 
    limit: "Qiymət limiti:", 
    waIntro: "Salam bu məhsul haqqında maraqlanıram.", 
    countLabel: "Məhsul", 
    notFound: "Məhsul tapılmadı.", 
    covers:"Cexollar", 
    lamps:"Lampalar", 
    accessories:"Aksesuarlar", 
    perfumes:"Etirlər", 
    lips:"Liplər", 
    spoilers:"Spoylerlər", 
    batteries:"Akumulyatorlar", 
    tires:"Təkərlər", 
    stops:"Stoplar", 
    headlights:"Faralar", 
    dashCams:"Qeydiyyatçılar", 
    monitors:"Monitorlar", 
    carStereos:"Maqnitafonlar", 
    steerings:"Sükanlar", 
    windows:"Şüşələr" 
  },
  ru: { 
    sloqan: "Все для вашего авто", 
    f1: "Без депозита", 
    f2: "Доставка", 
    f3: "Гарантия", 
    buy: "ЗАКАЗАТЬ", 
    btnSearch: "Искать товары", 
    optBrand: "Выберите марку", 
    optModel: "Выберите модель", 
    limit: "Лимит цены:", 
    waIntro: "Здравствуйте, меня интересует этот товар.", 
    countLabel: "Товаров", 
    notFound: "Товары не найдены.", 
    covers:"Чехлы", 
    lamps:"Лампы", 
    accessories:"Аксессуары", 
    perfumes:"Парфюмерия", 
    lips:"Липы", 
    spoilers:"Спойлеры", 
    batteries:"Аккумуляторы", 
    tires:"Шины", 
    stops:"Стопы", 
    headlights:"Фары", 
    dashCams:"Регистраторы", 
    monitors:"Мониторы", 
    carStereos:"Магнитофоны", 
    steerings:"Рули", 
    windows:"Стекла" 
  },
  en: { 
    sloqan: "Everything for your car", 
    f1: "No Deposit", 
    f2: "Delivery", 
    f3: "Warranty", 
    buy: "ORDER NOW", 
    btnSearch: "Search Products", 
    optBrand: "Select Brand", 
    optModel: "Select Model", 
    limit: "Price limit:", 
    waIntro: "Hello, I am interested in this product.", 
    countLabel: "Products", 
    notFound: "No products found.", 
    covers:"Covers", 
    lamps:"Lamps", 
    accessories:"Accessories", 
    perfumes:"Perfumes", 
    lips:"Lips", 
    spoilers:"Spoilers", 
    batteries:"Batteries", 
    tires:"Tires", 
    stops:"Stops", 
    headlights:"Headlights", 
    dashCams:"Dash Cams", 
    monitors:"Monitors", 
    carStereos:"Car Stereos", 
    steerings:"Steerings", 
    windows:"Windows" 
  }
};

const categories = [
  { id: 'covers', img: 'https://i.hizliresim.com/9kqpzsh.jpeg' },
  { id: 'lamps', img: 'https://i.ibb.co/WvQdZyNj/lampa.jpg' },
  { id: 'dashCams', img: 'https://i.ibb.co/GQgbBkZ0/clayton1.jpg' },
  { id: 'accessories', img: 'https://i.ibb.co/q34KDVq7/jabra.jpg' },
  { id: 'perfumes', img: 'https://i.ibb.co/pvZnFWBd/etir.jpg' },
  { id: 'lips', img: 'https://i.ibb.co/TqKFr5QH/lipler.jpg' },
  { id: 'spoilers', img: 'https://i.ibb.co/60tfpjq0/spoyler.jpg' },
  { id: 'batteries', img: 'https://i.ibb.co/9kJkK79Q/akumulyator.jpg' },
  { id: 'tires', img: 'https://i.ibb.co/ccY53NSW/teker.jpg' },
  { id: 'stops', img: 'https://i.ibb.co/ccbpkH3R/stoplar.jpg' },
  { id: 'headlights', img: 'https://i.ibb.co/8nXpz94s/faralar.jpg' },
  { id: 'monitors', img: 'https://i.ibb.co/k2v0P3r/monitor.jpg' },
  { id: 'carStereos', img: 'https://i.ibb.co/fQtVqXj/maqnitafon.jpg' },
  { id: 'steerings', img: 'https://i.ibb.co/RzM3P2h/sukan.jpg' },
  { id: 'windows', img: 'https://qiymetleri.az/uploads/news/aeba52ef4ff1f73e2eb73cb4fe995891.jpg' }
];

// Shared Components
function Header({ lang, onLangChange }) {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-neutral-900 border-b border-neutral-800">
      <div className="flex items-center uppercase font-black text-lg text-white">
        <span className="bg-green-600 text-white px-2 py-0.5 rounded mr-1.5 italic text-sm">AVTO</span>
        RUN
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-xs font-bold">
          <span 
            className={`cursor-pointer transition-colors ${lang === 'az' ? 'text-green-500' : 'text-neutral-500'}`}
            onClick={() => onLangChange('az')}
          >
            AZ
          </span>
          <span className="text-neutral-500">|</span>
          <span 
            className={`cursor-pointer transition-colors ${lang === 'ru' ? 'text-green-500' : 'text-neutral-500'}`}
            onClick={() => onLangChange('ru')}
          >
            RU
          </span>
          <span className="text-neutral-500">|</span>
          <span 
            className={`cursor-pointer transition-colors ${lang === 'en' ? 'text-green-500' : 'text-neutral-500'}`}
            onClick={() => onLangChange('en')}
          >
            EN
          </span>
        </div>
      </div>
    </header>
  );
}

function Banner({ text }) {
  return (
    <div 
      className="relative w-full h-60 bg-cover bg-center flex flex-col items-center justify-center text-center"
      style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.9)), url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80')"
      }}
    >
      <h2 className="text-4xl font-black tracking-wide text-white mb-1">AVTO RUN</h2>
      <p className="text-sm font-bold uppercase text-green-500">{text}</p>
    </div>
  );
}

function Features({ t }) {
  return (
    <div className="flex justify-around p-4 bg-black border-b border-neutral-800">
      <div className="flex-1 text-center">
        <i className="fa-solid fa-hand-holding-dollar text-green-500 text-lg mb-1.5"></i>
        <p className="text-xs font-bold text-neutral-400 uppercase">{t.f1}</p>
      </div>
      <div className="flex-1 text-center">
        <i className="fa-solid fa-truck-fast text-green-500 text-lg mb-1.5"></i>
        <p className="text-xs font-bold text-neutral-400 uppercase">{t.f2}</p>
      </div>
      <div className="flex-1 text-center">
        <i className="fa-solid fa-shield-halved text-green-500 text-lg mb-1.5"></i>
        <p className="text-xs font-bold text-neutral-400 uppercase">{t.f3}</p>
      </div>
    </div>
  );
}

function ProductCard({ product, onImageClick, t }) {
  const messageText = `${t.waIntro}\n\n📦 Məhsul: ${product.name}\n💰 Qiymət: ${product.price} AZN`;
  const waUrl = `https://wa.me/994997133433?text=${encodeURIComponent(messageText)}`;
  
  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden">
      <img 
        src={product.images[0]} 
        alt={product.name}
        onClick={() => onImageClick(product.images)}
        className="w-full h-40 object-cover cursor-zoom-in"
      />
      <div className="p-2.5">
        <div className="text-xs font-bold text-neutral-200 mb-1">{product.name}</div>
        {product.info ? (
          <div className="text-xs mb-1 font-bold text-red-400">{product.info}</div>
        ) : (
          <div className="text-xs mb-1 font-bold text-green-500">Premium Keyfiyyət</div>
        )}
        <div className="text-base font-black text-green-500 mb-2.5">{product.price} AZN</div>
        <a 
          href={waUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="block w-full bg-green-600 text-white text-center py-2.5 rounded text-xs font-bold hover:bg-green-700 transition-colors no-underline"
        >
          {t.buy}
        </a>
      </div>
    </div>
  );
}

function Lightbox({ images, onClose }) {
  if (!images) return null;

  return (
    <div className="fixed inset-0 bg-black/95 z-[9999] flex flex-col items-center justify-center">
      <span 
        onClick={onClose}
        className="absolute top-8 right-8 text-white text-4xl cursor-pointer z-[10000] hover:text-neutral-400 transition-colors"
      >
        &times;
      </span>
      <div className="flex overflow-x-auto snap-x snap-mandatory w-full h-[80vh] items-center scrollbar-hide">
        {images.map((img, idx) => (
          <img 
            key={idx} 
            src={img} 
            alt={`Product ${idx + 1}`}
            className="min-w-full max-h-full object-contain snap-start"
          />
        ))}
      </div>
      <p className="text-neutral-500 text-xs mt-2.5">Digər fotolar üçün sürüşdürün</p>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-neutral-900 p-8 border-t border-neutral-800 text-center mt-5">
      <div className="flex justify-center gap-6 mb-5">
        <a href="https://www.tiktok.com/@avtorun1" target="_blank" rel="noopener noreferrer" className="text-neutral-200 text-2xl hover:text-green-500 transition-colors">
          <i className="fa-brands fa-tiktok"></i>
        </a>
        <a href="https://www.instagram.com/avto.run" target="_blank" rel="noopener noreferrer" className="text-neutral-200 text-2xl hover:text-green-500 transition-colors">
          <i className="fa-brands fa-instagram"></i>
        </a>
        <a href="https://www.youtube.com/@avto.1" target="_blank" rel="noopener noreferrer" className="text-neutral-200 text-2xl hover:text-green-500 transition-colors">
          <i className="fa-brands fa-youtube"></i>
        </a>
        <a href="https://wa.me/994997133433" target="_blank" rel="noopener noreferrer" className="text-neutral-200 text-2xl hover:text-green-500 transition-colors">
          <i className="fa-brands fa-whatsapp"></i>
        </a>
      </div>
      <div className="text-xs text-neutral-600 mt-4">©️ 2025 AVTO RUN - 099 713 34 33</div>
    </footer>
  );
}

// Page Components
function HomePage({ lang, t }) {
  const navigate = useNavigate();
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');

  const sortedBrands = Object.keys(brandsData).sort();
  const models = brand && brandsData[brand] ? brandsData[brand].sort() : [];

  const handleSearch = () => {
    if (!brand) {
      alert(lang === 'az' ? "Marka seçin!" : "Please select brand!");
      return;
    }
    navigate(`/search?brand=${brand}${model ? `&model=${model}` : ''}`);
  };

  const handleCategorySelect = (catId) => {
    navigate(`/category/${catId}`);
  };

  return (
    <>
      <Banner text={t.sloqan} />
      
      {/* Selectors */}
      <div className="p-4 bg-black border-b border-neutral-800 flex flex-col gap-2.5">
        <div className="flex gap-2.5">
          <select 
            value={brand} 
            onChange={(e) => { setBrand(e.target.value); setModel(''); }}
            className="flex-1 px-3 py-3 rounded-lg bg-neutral-900 text-neutral-300 border border-neutral-800 outline-none text-sm"
          >
            <option value="">{t.optBrand}</option>
            {sortedBrands.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          <select 
            value={model} 
            onChange={(e) => setModel(e.target.value)}
            className="flex-1 px-3 py-3 rounded-lg bg-neutral-900 text-neutral-300 border border-neutral-800 outline-none text-sm"
          >
            <option value="">{t.optModel}</option>
            {models.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        <button 
          onClick={handleSearch}
          className="w-full bg-green-600 text-white font-bold py-3 rounded-lg uppercase tracking-wide hover:bg-green-700 transition-colors"
        >
          {t.btnSearch}
        </button>
      </div>

      <Features t={t} />
      
      {/* Category Grid */}
      <div className="grid grid-cols-3 gap-2.5 p-4">
        {categories.map(cat => (
          <div 
            key={cat.id} 
            className="text-center cursor-pointer"
            onClick={() => handleCategorySelect(cat.id)}
          >
            <div className="bg-neutral-900 border border-green-500 rounded-xl aspect-square flex items-center justify-center overflow-hidden">
              <img src={cat.img} alt={t[cat.id]} className="w-full h-full object-cover" />
            </div>
            <p className="mt-1.5 text-xs font-bold text-neutral-300">{t[cat.id]}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function CategoryPage({ lang, t }) {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [maxPrice, setMaxPrice] = useState(parseInt(searchParams.get('maxPrice')) || 1000);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [lightboxImages, setLightboxImages] = useState(null);

  useEffect(() => {
    filterProducts();
  }, [categoryId, maxPrice]);

  useEffect(() => {
    setSearchParams({ maxPrice: maxPrice.toString() });
  }, [maxPrice]);

  const filterProducts = () => {
    const allItems = products[categoryId] || [];
    const filtered = allItems.filter(product => product.price <= maxPrice);
    setFilteredProducts(filtered);
  };

  const categoryTitle = t[categoryId] || categoryId;

  return (
    <>
      <div className="flex items-center justify-between p-4 bg-neutral-900 border-b border-neutral-800">
        <div className="flex items-center gap-2.5">
          <button 
            onClick={() => navigate('/')}
            className="bg-neutral-800 text-white px-3 py-2 rounded-md hover:bg-neutral-700 transition-colors"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h3 className="text-base font-semibold">{categoryTitle}</h3>
        </div>
        <div className="bg-green-500/20 text-green-500 px-2.5 py-1 rounded-full text-xs font-bold border border-green-500/40">
          {filteredProducts.length} {t.countLabel}
        </div>
      </div>
      
      <div className="p-4 bg-neutral-900 border-b border-neutral-800">
        <div className="flex justify-between text-sm text-neutral-400 mb-2">
          <span>{t.limit}</span>
          <span className="font-bold">{maxPrice} AZN</span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="1000" 
          value={maxPrice} 
          onChange={(e) => setMaxPrice(parseInt(e.target.value))}
          className="w-full h-1.5 bg-neutral-800 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-green-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:cursor-pointer"
        />
      </div>

      <div className="grid grid-cols-2 gap-4 p-4">
        {filteredProducts.length === 0 ? (
          <p className="col-span-2 text-center text-neutral-400">{t.notFound}</p>
        ) : (
          filteredProducts.map((product, idx) => (
            <ProductCard 
              key={idx} 
              product={product} 
              onImageClick={setLightboxImages}
              t={t}
            />
          ))
        )}
      </div>

      {lightboxImages && (
        <Lightbox images={lightboxImages} onClose={() => setLightboxImages(null)} />
      )}
    </>
  );
}

function SearchPage({ lang, t }) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const brand = searchParams.get('brand') || '';
  const model = searchParams.get('model') || '';
  const [maxPrice, setMaxPrice] = useState(parseInt(searchParams.get('maxPrice')) || 1000);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [lightboxImages, setLightboxImages] = useState(null);

  useEffect(() => {
    filterProducts();
  }, [brand, model, maxPrice]);

  useEffect(() => {
    const params = { brand };
    if (model) params.model = model;
    params.maxPrice = maxPrice.toString();
    setSearchParams(params);
  }, [maxPrice]);

  const filterProducts = () => {
    let allItems = [];
    Object.keys(products).forEach(cat => {
      allItems = allItems.concat(products[cat]);
    });

    const filtered = allItems.filter(product => {
      const matchBrand = (brand === "" || product.brand === brand || product.brand === "universal");
      const matchModel = (model === "" || product.model === model || product.model === "Universal");
      const matchPrice = (product.price <= maxPrice);
      return matchBrand && matchModel && matchPrice;
    });

    setFilteredProducts(filtered);
  };

  return (
    <>
      <div className="flex items-center justify-between p-4 bg-neutral-900 border-b border-neutral-800">
        <div className="flex items-center gap-2.5">
          <button 
            onClick={() => navigate('/')}
            className="bg-neutral-800 text-white px-3 py-2 rounded-md hover:bg-neutral-700 transition-colors"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h3 className="text-base font-semibold">{brand.toUpperCase()}</h3>
        </div>
        <div className="bg-green-500/20 text-green-500 px-2.5 py-1 rounded-full text-xs font-bold border border-green-500/40">
          {filteredProducts.length} {t.countLabel}
        </div>
      </div>
      
      <div className="p-4 bg-neutral-900 border-b border-neutral-800">
        <div className="flex justify-between text-sm text-neutral-400 mb-2">
          <span>{t.limit}</span>
          <span className="font-bold">{maxPrice} AZN</span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="1000" 
          value={maxPrice} 
          onChange={(e) => setMaxPrice(parseInt(e.target.value))}
          className="w-full h-1.5 bg-neutral-800 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-green-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:cursor-pointer"
        />
      </div>

      <div className="grid grid-cols-2 gap-4 p-4">
        {filteredProducts.length === 0 ? (
          <p className="col-span-2 text-center text-neutral-400">{t.notFound}</p>
        ) : (
          filteredProducts.map((product, idx) => (
            <ProductCard 
              key={idx} 
              product={product} 
              onImageClick={setLightboxImages}
              t={t}
            />
          ))
        )}
      </div>

      {lightboxImages && (
        <Lightbox images={lightboxImages} onClose={() => setLightboxImages(null)} />
      )}
    </>
  );
}

// Layout Component
function Layout({ lang, onLangChange, children }) {
  return (
    <div className="min-h-screen bg-black text-neutral-200 font-sans overflow-x-hidden">
      <link 
        rel="stylesheet" 
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css"
      />
      
      <Header lang={lang} onLangChange={onLangChange} />
      {children}
      <Footer />
    </div>
  );
}

// Main App Component
export default function Original() {
  const [lang, setLang] = useState('az');
  const t = translations[lang];

  return (
    <BrowserRouter>
      <Layout lang={lang} onLangChange={setLang}>
        <Routes>
          <Route path="/" element={<HomePage lang={lang} t={t} />} />
          <Route path="/category/:categoryId" element={<CategoryPage lang={lang} t={t} />} />
          <Route path="/search" element={<SearchPage lang={lang} t={t} />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}