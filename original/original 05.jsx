import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams, useSearchParams } from 'react-router-dom';
// Импорт Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Zoom } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/zoom';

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
    {name: "Hermes Premium - Yeni Model", price: 222, brand: "BMW", model: "X6", images: ["https://i.hizliresim.com/9kqpzsh.jpeg", "https://i.ibb.co/v6hnN9Bp/hermes-1.jpg", "https://i.ibb.co/XxKrxhBW/hermes-2.jpg", "https://i.ibb.co/9mp4V84N/hermes-3.jpg"]},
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
    btnSearch: "Axtar", 
    optBrand: "Marka", 
    optModel: "Model", 
    limit: "Qiymət limiti", 
    waIntro: "Salam bu məhsul haqqında maraqlanıram.", 
    countLabel: "Məhsul", 
    notFound: "Məhsul tapılmadı", 
    reset: "Sıfırla",
    home: "Ana səhifə",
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
    btnSearch: "Поиск", 
    optBrand: "Марка", 
    optModel: "Модель", 
    limit: "Лимит цены", 
    waIntro: "Здравствуйте, меня интересует этот товар.", 
    countLabel: "Товаров", 
    notFound: "Товары не найдены", 
    reset: "Сбросить",
    home: "Главная",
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
    btnSearch: "Search", 
    optBrand: "Brand", 
    optModel: "Model", 
    limit: "Price limit", 
    waIntro: "Hello, I am interested in this product.", 
    countLabel: "Products", 
    notFound: "No products found", 
    reset: "Reset",
    home: "Home",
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
  const navigate = useNavigate();
  
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-gradient-to-r from-neutral-900/95 to-neutral-800/95 border-b border-green-500/20 shadow-lg shadow-green-500/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="bg-gradient-to-br from-green-500 to-green-600 p-2 rounded-xl shadow-lg group-hover:shadow-green-500/50 transition-all duration-300 group-hover:scale-110">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              AVTO RUN
            </span>
          </div>

          <div className="flex items-center gap-3">
            {['az', 'ru', 'en'].map((l, idx) => (
              <React.Fragment key={l}>
                {idx > 0 && <div className="h-4 w-px bg-neutral-700" />}
                <button
                  onClick={() => onLangChange(l)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 ${
                    lang === l
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

function Banner({ text }) {
  return (
    <div className="relative w-full h-64 sm:h-80 lg:h-96 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center transform scale-105 transition-transform duration-700 hover:scale-110"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90" />
      
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <div className="mb-4 animate-[fadeIn_1s_ease-out]">
          <div className="inline-block bg-gradient-to-r from-green-500 to-emerald-500 p-4 rounded-2xl shadow-2xl shadow-green-500/50">
            <svg className="w-12 h-12 sm:w-16 sm:h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-3 tracking-tight animate-[slideUp_0.8s_ease-out]">
          AVTO <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">RUN</span>
        </h1>
        
        <p className="text-sm sm:text-base lg:text-lg font-bold text-green-400 uppercase tracking-wider animate-[slideUp_1s_ease-out]">
          {text}
        </p>
      </div>
    </div>
  );
}

function Features({ t }) {
  const features = [
    { icon: 'fa-hand-holding-dollar', text: t.f1 },
    { icon: 'fa-truck-fast', text: t.f2 },
    { icon: 'fa-shield-halved', text: t.f3 }
  ];

  return (
    <div className="bg-gradient-to-b from-neutral-900 to-black border-y border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-3 gap-4 sm:gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx}
              className="group flex flex-col items-center text-center p-4 rounded-2xl bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 backdrop-blur border border-neutral-700/50 hover:border-green-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-green-500/10"
            >
              <div className="mb-3 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg group-hover:shadow-green-500/50 transition-all duration-300">
                <i className={`fa-solid ${feature.icon} text-white text-lg sm:text-xl`}></i>
              </div>
              <p className="text-xs sm:text-sm font-bold text-neutral-300 uppercase leading-tight">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onImageClick, t }) {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const messageText = `${t.waIntro}\n\n📦 Məhsul: ${product.name}\n💰 Qiymət: ${product.price} AZN`;
  const waUrl = `https://wa.me/994997133433?text=${encodeURIComponent(messageText)}`;
  
  return (
    <div 
      className="group bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl overflow-hidden border border-neutral-700/50 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/20 hover:scale-[1.02]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden aspect-square bg-neutral-800">
        <img 
          src={product.images[0]} 
          alt={product.name}
          loading="lazy"
          onError={() => setImageError(true)}
          onClick={() => !imageError && onImageClick(product.images)}
          className={`w-full h-full object-cover transition-all duration-700 ${
            imageError 
              ? 'opacity-50' 
              : 'cursor-zoom-in group-hover:scale-110'
          }`}
        />
        
        {product.images.length > 1 && (
          <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <span className="text-xs font-bold text-white flex items-center gap-1">
              <i className="fa-solid fa-images text-green-400"></i>
              {product.images.length}
            </span>
          </div>
        )}

        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`} />
      </div>

      <div className="p-4 space-y-3">
        <h3 className="text-sm font-bold text-white line-clamp-2 leading-tight group-hover:text-green-400 transition-colors">
          {product.name}
        </h3>
        
        {product.info ? (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-red-500/10 border border-red-500/20 rounded-lg">
            <i className="fa-solid fa-info-circle text-red-400 text-xs"></i>
            <span className="text-xs font-bold text-red-400">{product.info}</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-500/10 border border-green-500/20 rounded-lg">
            <i className="fa-solid fa-star text-green-400 text-xs"></i>
            <span className="text-xs font-bold text-green-400">Premium</span>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <div>
            <p className="text-xs text-neutral-400 mb-0.5">Qiymət</p>
            <p className="text-2xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              {product.price} <span className="text-lg">AZN</span>
            </p>
          </div>
        </div>

        <a 
          href={waUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="block w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white text-center py-3 rounded-xl text-sm font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-green-500/50 hover:scale-[1.02] active:scale-[0.98] no-underline"
        >
          <i className="fa-brands fa-whatsapp mr-2"></i>
          {t.buy}
        </a>
      </div>
    </div>
  );
}

// НОВЫЙ КОМПОНЕНТ С SWIPER КАРУСЕЛЬЮ
function Lightbox({ images, onClose }) {
  if (!images) return null;

  return (
    <div className="fixed inset-0 bg-black/98 backdrop-blur-xl z-[9999] flex items-center justify-center animate-[fadeIn_0.3s_ease-out]">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-8 sm:right-8 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-300 z-[10001] group"
      >
        <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="w-full h-full max-w-6xl mx-auto px-4 py-16 flex items-center">
        <Swiper
          modules={[Navigation, Pagination, Zoom]}
          navigation
          pagination={{ 
            clickable: true,
            dynamicBullets: true
          }}
          zoom={true}
          spaceBetween={50}
          slidesPerView={1}
          loop={images.length > 1}
          className="w-full h-full rounded-2xl"
          style={{
            '--swiper-navigation-color': '#10b981',
            '--swiper-pagination-color': '#10b981',
            '--swiper-navigation-size': '44px'
          }}
        >
          {images.map((img, idx) => (
            <SwiperSlide key={idx} className="flex items-center justify-center">
              <div className="swiper-zoom-container flex items-center justify-center w-full h-full">
                <img 
                  src={img} 
                  alt={`Product ${idx + 1}`}
                  className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
        <p className="text-neutral-300 text-sm font-medium">
          <i className="fa-solid fa-hand-pointer mr-2"></i>
          Böyütmək üçün klikləyin
        </p>
      </div>
    </div>
  );
}

function Footer() {
  const socialLinks = [
    { icon: 'fa-tiktok', url: 'https://www.tiktok.com/@avtorun1' },
    { icon: 'fa-instagram', url: 'https://www.instagram.com/avto.run' },
    { icon: 'fa-youtube', url: 'https://www.youtube.com/@avto.1' },
    { icon: 'fa-whatsapp', url: 'https://wa.me/994997133433' }
  ];

  return (
    <footer className="bg-gradient-to-b from-neutral-900 to-black border-t border-neutral-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-xl shadow-xl">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-2xl font-black text-white">AVTO RUN</span>
          </div>

          <div className="flex gap-4">
            {socialLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-xl bg-neutral-800 border border-neutral-700 text-neutral-400 hover:bg-gradient-to-br hover:from-green-500 hover:to-emerald-600 hover:text-white hover:border-transparent transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-green-500/50"
              >
                <i className={`fa-brands ${link.icon} text-xl`}></i>
              </a>
            ))}
          </div>

          <div className="text-center space-y-2">
            <p className="text-neutral-400 text-sm">
              📞 <a href="tel:+994997133433" className="hover:text-green-400 transition-colors">099 713 34 33</a>
            </p>
            <p className="text-neutral-600 text-xs">
              ©️ 2025 AVTO RUN. Bütün hüquqlar qorunur.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

// [Остальной код остается без изменений - HomePage, CategoryPage, SearchPage, Layout, и main component]
// Оставляю его как в вашем исходном коде...

function HomePage({ lang, t }) {
  const navigate = useNavigate();
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');

  const sortedBrands = Object.keys(brandsData).sort();
  const models = brand && brandsData[brand] ? brandsData[brand].sort() : [];

  const handleSearch = () => {
    if (!brand) {
      alert(lang === 'az' ? "Marka seçin!" : lang === 'ru' ? "Выберите марку!" : "Please select brand!");
      return;
    }
    navigate(`/search?brand=${brand}${model ? `&model=${model}` : ''}`);
  };

  return (
    <>
      <Banner text={t.sloqan} />
      <Features t={t} />
      <div className="bg-gradient-to-b from-black to-neutral-900">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-black text-center mb-8 text-white">
              {t.optBrand}
            </h2>
            <div className="bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-neutral-700/50 shadow-2xl">
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider">
                    {t.optBrand}
                  </label>
                  <select 
                    value={brand} 
                    onChange={(e) => { setBrand(e.target.value); setModel(''); }}
                    className="w-full px-4 py-4 rounded-xl bg-neutral-900 text-white border border-neutral-700 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all duration-300 appearance-none cursor-pointer"
                  >
                    <option value="">{t.optBrand}</option>
                    {sortedBrands.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider">
                    {t.optModel}
                  </label>
                  <select 
                    value={model} 
                    onChange={(e) => setModel(e.target.value)}
                    disabled={!brand}
                    className="w-full px-4 py-4 rounded-xl bg-neutral-900 text-white border border-neutral-700 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all duration-300 appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">{t.optModel}</option>
                    {models.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
              </div>
              <button 
                onClick={handleSearch}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-4 rounded-xl uppercase tracking-wide hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-green-500/50 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-magnifying-glass"></i>
                {t.btnSearch}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-2xl sm:text-3xl font-black text-center mb-12 text-white">
            Kateqoriyalar
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {categories.map(cat => (
              <div 
                key={cat.id} 
                onClick={() => navigate(`/category/${cat.id}`)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-800 border border-neutral-700 group-hover:border-green-500/50 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-green-500/20 group-hover:scale-105">
                  <img 
                    src={cat.img} 
                    alt={t[cat.id]} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-center transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <p className="text-sm font-bold text-white drop-shadow-lg">
                      {t[cat.id]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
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

  const filterProducts = useCallback(() => {
    const allItems = products[categoryId] || [];
    const filtered = allItems.filter(product => product.price <= maxPrice);
    setFilteredProducts(filtered);
  }, [categoryId, maxPrice]);

  useEffect(() => {
    filterProducts();
  }, [filterProducts]);

  useEffect(() => {
    setSearchParams({ maxPrice: maxPrice.toString() });
  }, [maxPrice, setSearchParams]);

  const categoryTitle = t[categoryId] || categoryId;

  return (
    <>
      <div className="sticky top-16 z-40 backdrop-blur-xl bg-gradient-to-r from-neutral-900/95 to-neutral-800/95 border-b border-neutral-700/50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/')}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-neutral-800 border border-neutral-700 text-white hover:bg-gradient-to-br hover:from-green-500 hover:to-emerald-600 hover:border-transparent transition-all duration-300 hover:scale-110"
              >
                <i className="fa-solid fa-arrow-left"></i>
              </button>
              <div>
                <p className="text-xs text-neutral-400">{t.home}</p>
                <h3 className="text-lg font-bold text-white">{categoryTitle}</h3>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-full">
              <i className="fa-solid fa-box text-green-400"></i>
              <span className="text-sm font-bold text-green-400">
                {filteredProducts.length} {t.countLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-b from-neutral-900 to-black border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 backdrop-blur-xl p-6 rounded-2xl border border-neutral-700/50">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs text-neutral-400 mb-1">{t.limit}</p>
                <p className="text-2xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  {maxPrice} AZN
                </p>
              </div>
              {maxPrice < 1000 && (
                <button
                  onClick={() => setMaxPrice(1000)}
                  className="px-4 py-2 bg-neutral-800 border border-neutral-700 text-neutral-400 rounded-lg text-sm hover:bg-neutral-700 hover:text-white transition-all"
                >
                  <i className="fa-solid fa-rotate-right mr-2"></i>
                  {t.reset}
                </button>
              )}
            </div>
            <input 
              type="range" 
              min="0" 
              max="1000" 
              value={maxPrice} 
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full h-2 bg-neutral-700 rounded-full appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, rgb(34 197 94) 0%, rgb(34 197 94) ${maxPrice/10}%, rgb(64 64 64) ${maxPrice/10}%, rgb(64 64 64) 100%)`
              }}
            />
          </div>
        </div>
      </div>
      <div className="bg-black min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-12">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-neutral-800 border border-neutral-700 mb-6">
                <i className="fa-solid fa-box-open text-3xl text-neutral-600"></i>
              </div>
              <p className="text-xl text-neutral-400">{t.notFound}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, idx) => (
                <ProductCard 
                  key={idx} 
                  product={product} 
                  onImageClick={setLightboxImages}
                  t={t}
                />
              ))}
            </div>
          )}
        </div>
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

  const filterProducts = useCallback(() => {
    let allItems = [];
    Object.keys(products).forEach(cat => {
      allItems = allItems.concat(products[cat]);
    });
    const filtered = allItems.filter(product => {
      const matchBrand = !brand || product.brand === brand || product.brand === "universal";
      const matchModel = !model || product.model === model || product.model === "Universal";
      const matchPrice = product.price <= maxPrice;
      return matchBrand && matchModel && matchPrice;
    });
    setFilteredProducts(filtered);
  }, [brand, model, maxPrice]);

  useEffect(() => {
    filterProducts();
  }, [filterProducts]);

  useEffect(() => {
    const params = { brand };
    if (model) params.model = model;
    params.maxPrice = maxPrice.toString();
    setSearchParams(params);
  }, [maxPrice, brand, model, setSearchParams]);

  return (
    <>
      <div className="sticky top-16 z-40 backdrop-blur-xl bg-gradient-to-r from-neutral-900/95 to-neutral-800/95 border-b border-neutral-700/50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/')}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-neutral-800 border border-neutral-700 text-white hover:bg-gradient-to-br hover:from-green-500 hover:to-emerald-600 hover:border-transparent transition-all duration-300 hover:scale-110"
              >
                <i className="fa-solid fa-arrow-left"></i>
              </button>
              <div>
                <p className="text-xs text-neutral-400">{t.home}</p>
                <h3 className="text-lg font-bold text-white">
                  {brand.toUpperCase()} {model && `• ${model}`}
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-full">
              <i className="fa-solid fa-box text-green-400"></i>
              <span className="text-sm font-bold text-green-400">
                {filteredProducts.length} {t.countLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-b from-neutral-900 to-black border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 backdrop-blur-xl p-6 rounded-2xl border border-neutral-700/50">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs text-neutral-400 mb-1">{t.limit}</p>
                <p className="text-2xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  {maxPrice} AZN
                </p>
              </div>
              {maxPrice < 1000 && (
                <button
                  onClick={() => setMaxPrice(1000)}
                  className="px-4 py-2 bg-neutral-800 border border-neutral-700 text-neutral-400 rounded-lg text-sm hover:bg-neutral-700 hover:text-white transition-all"
                >
                  <i className="fa-solid fa-rotate-right mr-2"></i>
                  {t.reset}
                </button>
              )}
            </div>
            <input 
              type="range" 
              min="0" 
              max="1000" 
              value={maxPrice} 
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full h-2 bg-neutral-700 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, rgb(34 197 94) 0%, rgb(34 197 94) ${maxPrice/10}%, rgb(64 64 64) ${maxPrice/10}%, rgb(64 64 64) 100%)`
              }}
            />
          </div>
        </div>
      </div>
      <div className="bg-black min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-12">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-neutral-800 border border-neutral-700 mb-6">
                <i className="fa-solid fa-box-open text-3xl text-neutral-600"></i>
              </div>
              <p className="text-xl text-neutral-400">{t.notFound}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, idx) => (
                <ProductCard 
                  key={idx} 
                  product={product} 
                  onImageClick={setLightboxImages}
                  t={t}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      {lightboxImages && (
        <Lightbox images={lightboxImages} onClose={() => setLightboxImages(null)} />
      )}
    </>
  );
}

function Layout({ lang, onLangChange, children }) {
  return (
    <div className="min-h-screen bg-black text-neutral-200">
      <link 
        rel="stylesheet" 
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css"
      />
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, rgb(34 197 94), rgb(16 185 129));
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(34, 197, 94, 0.5);
          border: 2px solid white;
          transition: all 0.3s;
        }
        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 6px 20px rgba(34, 197, 94, 0.7);
        }
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, rgb(34 197 94), rgb(16 185 129));
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(34, 197, 94, 0.5);
          border: 2px solid white;
          transition: all 0.3s;
        }
        select {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
          background-position: right 0.75rem center;
          background-repeat: no-repeat;
          background-size: 1.5em 1.5em;
          padding-right: 2.5rem;
        }
        
        /* Кастомные стили для Swiper */
        .swiper-button-next,
        .swiper-button-prev {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          width: 44px !important;
          height: 44px !important;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          background: rgba(16, 185, 129, 0.2);
          border-color: rgba(16, 185, 129, 0.5);
        }
        
        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-size: 20px !important;
          font-weight: bold;
        }
        
        .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.5) !important;
          opacity: 1 !important;
        }
        
        .swiper-pagination-bullet-active {
          background: rgb(16, 185, 129) !important;
          width: 24px !important;
          border-radius: 4px !important;
        }
      `}</style>
      <Header lang={lang} onLangChange={onLangChange} />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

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