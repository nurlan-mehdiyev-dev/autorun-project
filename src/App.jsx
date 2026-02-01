import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Zoom } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/zoom';

// Константы данных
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
    { name: "Hermes Premium - Yeni Model", price: 222, brand: "BMW", model: "X6", images: ["https://i.hizliresim.com/9kqpzsh.jpeg", "https://i.hizliresim.com/9kqpzsh.jpeg", "https://i.hizliresim.com/9kqpzsh.jpeg", "https://i.hizliresim.com/9kqpzsh.jpeg"] },
    { name: "Hermes Premium - Qara/Qırmızı", price: 220, brand: "universal", model: "Universal", images: ["https://i.ibb.co/v6hnN9Bp/hermes-1.jpg", "https://i.ibb.co/v6hnN9Bp/hermes-1.jpg"] },
    { name: "Hermes Premium - Şokolad/Qəhvəyi", price: 220, brand: "universal", model: "Universal", images: ["https://i.ibb.co/XxKrxhBW/hermes-2.jpg"] },
    { name: "Hermes Premium - Krem/Bej", price: 220, brand: "universal", model: "Universal", images: ["https://i.ibb.co/9mp4V84N/hermes-3.jpg"] },
    { name: "Diamond Seriyası - Qara/Qırmızı", price: 160, brand: "universal", model: "Universal", info: "12 rəngi mövcuddur", images: ["https://i.hizliresim.com/g7fj7n9.jpeg"] },
    { name: "Diamond Seriyası - Tam Qara", price: 160, brand: "universal", model: "Universal", info: "12 rəngi mövcuddur", images: ["https://i.hizliresim.com/rncq166.jpeg"] },
    { name: "Diamond Seriyası - Şokolad", price: 160, brand: "universal", model: "Universal", info: "12 rəngi mövcuddur", images: ["https://i.hizliresim.com/m7ocuhl.jpeg"] },
    { name: "Diamond Seriyası - Bej/Krem", price: 160, brand: "universal", model: "Universal", info: "12 rəngi mövcuddur", images: ["https://i.hizliresim.com/gbrf95v.jpeg"] },
    { name: "Ommani Premium - Qara/Qırmızı", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/ttvwxyn.jpeg"] },
    { name: "Ommani Premium - Şokolad", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/2mlkkx6.jpeg"] },
    { name: "Ommani Premium - Qara/Göy", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/jeq4y9f.jpeg"] },
    { name: "Ommani Premium - Bej", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/13d29un.jpeg"] },
    { name: "Ommani Premium - Tam Qara", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/1ivu6uh.jpeg"] },
    { name: "Ommani Premium - Boz", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/bxsb69b.jpeg"] },
    { name: "Ommani Premium - Qara/Ağ", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/mgm452k.jpeg"] },
    { name: "Ommani Premium - Qəhvəyi/Bej", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/eir5s3i.jpeg"] },
    { name: "Ommani Premium - Tünd Boz", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/e35g8lg.jpeg"] },
    { name: "Ommani Premium - Qara/Boz", price: 200, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/bzrsm9g.jpeg"] },
    { name: "Nabuk Premium - Tam Qara", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/rxmybk3.jpeg"] },
    { name: "Nabuk Premium - Qara/Qırmızı", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/cessn59.jpeg"] },
    { name: "Nabuk Premium - Şokolad", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/rkk667r.jpeg"] },
    { name: "Nabuk Premium - Boz/Qara", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/sars2nd.jpeg"] },
    { name: "Nabuk Premium - Tünd Boz", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/jby1kfj.jpeg"] },
    { name: "Nabuk Premium - Qəhvəyi", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/7vo2ivn.jpeg"] },
    { name: "Nabuk Premium - Krem", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/ae7l6zg.jpeg"] },
    { name: "Nabuk Premium - Bej", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/23fpcu3.jpeg"] }
  ],
  dashCams: [
    { name: "Clayton Premium Qeydiyyatçı", price: 130, brand: "universal", model: "Universal", info: "4-lü Kameradır", images: ["https://i.ibb.co/GQgbBkZ0/clayton1.jpg", "https://i.ibb.co/zT3zVWkr/clayton2.jpg"] },
    { name: "Full HD Video Qeydiyyatçı", price: 85, brand: "universal", model: "Universal", images: ["https://i.ibb.co/B2HYNfLS/qeydiyyatci.jpg"] }
  ],
  steerings: [
    { name: "BMW F30 Sükan", price: 299, brand: "universal", model: "Universal", images: ["https://i.ibb.co/k2qJYHSZ/Whats-App-Image-2026-01-22-at-13-03-14.jpg"] },
    { name: "Mercedes sükan", price: 900, brand: "universal", model: "Universal", images: ["https://i.ibb.co/27bn9d6N/Whats-App-Image-2026-01-22-at-13-03-14-1.jpg"] },
    { name: "Lexus sükan", price: 450, brand: "universal", model: "Universal", images: ["https://i.ibb.co/Ng96GsM0/Whats-App-Image-2026-01-22-at-13-03-15.jpg"] }
  ],
  stops: [
    { name: "Cruze stop Bmw style", price: 299, brand: "universal", model: "Universal", images: ["https://i.ibb.co/VrV2KMz/Whats-App-Image-2026-01-22-at-13-03-16-1.jpg"] },
    { name: "Cruze stop Mercedes style", price: 299, brand: "universal", model: "Universal", images: ["https://i.ibb.co/JwhXWtrr/Whats-App-Image-2026-01-22-at-13-03-16-3.jpg"] }
  ],
  headlights: [
    { name: "Cruze fara", price: 580, brand: "universal", model: "Universal", images: ["https://i.ibb.co/zWkLg31V/Whats-App-Image-2026-01-22-at-13-03-16-4.jpg"] }
  ],
  carStereos: [
    { name: "Maqnitafon Model 1", price: 0, brand: "universal", model: "Universal", images: ["https://i.ibb.co/3mSBmqt6/photo-5456647154211426673-w.jpg", "https://i.ibb.co/qMVkC25F/photo-5456647154211426674-w.jpg", "https://i.ibb.co/CsYxPCmK/photo-5456647154211426675-w.jpg", "https://i.ibb.co/F4hr9ZFf/photo-5456647154211426676-w.jpg"] }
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
    { name: "Nabuk Premium - Bej", price: 170, brand: "universal", model: "Universal", images: ["https://i.hizliresim.com/23fpcu3.jpeg"] }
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
    covers: "Cexollar",
    lamps: "Lampalar",
    accessories: "Aksesuarlar",
    perfumes: "Etirlər",
    lips: "Liplər",
    spoilers: "Spoylerlər",
    batteries: "Akumulyatorlar",
    tires: "Təkərlər",
    stops: "Stoplar",
    headlights: "Faralar",
    dashCams: "Qeydiyyatçılar",
    monitors: "Monitorlar",
    carStereos: "Maqnitafonlar",
    steerings: "Sükanlar",
    windows: "Şüşələr"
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
    covers: "Чехлы",
    lamps: "Лампы",
    accessories: "Аксессуары",
    perfumes: "Парфюмерия",
    lips: "Липы",
    spoilers: "Спойлеры",
    batteries: "Аккумуляторы",
    tires: "Шины",
    stops: "Стопы",
    headlights: "Фары",
    dashCams: "Регистраторы",
    monitors: "Мониторы",
    carStereos: "Магнитофоны",
    steerings: "Рули",
    windows: "Стекла"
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
    covers: "Covers",
    lamps: "Lamps",
    accessories: "Accessories",
    perfumes: "Perfumes",
    lips: "Lips",
    spoilers: "Spoilers",
    batteries: "Batteries",
    tires: "Tires",
    stops: "Stops",
    headlights: "Headlights",
    dashCams: "Dash Cams",
    monitors: "Monitors",
    carStereos: "Car Stereos",
    steerings: "Steerings",
    windows: "Windows"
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

// Компоненты
function Header({ lang, onLangChange }) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/80 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div
          onClick={() => navigate('/')}
          className="flex items-center gap-2 cursor-pointer group"
        >

          
          <div className="flex items-center gap-1">
            <span className="text-2xl font-extrabold text-white px-3 py-1 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 shadow-md">
              AVTO
            </span>
            <span className="text-2xl font-extrabold text-white">
              RUN
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          {['az', 'ru', 'en'].map((l, idx) => (
            <React.Fragment key={l}>
              {idx > 0 && <div className="w-px h-8 bg-neutral-700"></div>}
              <button
                onClick={() => onLangChange(l)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 ${lang === l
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
    </header>
  );
}

// function Banner({ text }) {
//   return (
//     <div className="relative overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-black rounded-3xl p-12 mb-8">
//       <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzIyMiIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>

//       <div className="relative z-10 flex items-center justify-between">
//         <div className="flex items-center gap-6">
//           <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-green-500/30">
//             <i className="fas fa-car text-white text-4xl"></i>
//           </div>
//           <div>
//             <h1 className="text-5xl font-black text-white mb-2 bg-gradient-to-r from-white to-neutral-300 bg-clip-text text-transparent">
//               AVTO RUN
//             </h1>
//             <p className="text-xl text-neutral-400 font-medium">{text}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

function Banner({ text }) {
  return (
    <div
      className="relative w-full h-[400px] bg-cover bg-center flex flex-col items-center justify-center text-center"
      style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.9)), url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80')"
      }}
    >
      <h2 className="m-0 text-[32px] font-black tracking-wide text-white">
        AVTO RUN
      </h2>
      <p className="mt-1 mb-0 text-sm text-green-600 font-bold uppercase">
        {text}
      </p>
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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      {features.map((feature, idx) => (
        <div
          key={idx}
          className="group relative overflow-hidden bg-gradient-to-br from-neutral-900 to-neutral-800 border border-neutral-700 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/10 hover:scale-105"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="relative z-10 flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30 group-hover:scale-110 transition-transform duration-300">
              <i className={`fas ${feature.icon} text-white text-2xl`}></i>
            </div>
            <p className="text-lg font-bold text-white">{feature.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function ProductCard({ product, onImageClick, t }) {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const messageText = `${t.waIntro}\n\n📦 Məhsul: ${product.name}\n💰 Qiymət: ${product.price} AZN`;
  const waUrl = `https://wa.me/994997133433?text=${encodeURIComponent(messageText)}`;

  const handleCardClick = (e) => {
    // Проверяем, что клик не был по кнопке заказа
    if (!e.target.closest('.order-button')) {
      onImageClick(product.images);
    }
  };

  return (
    <div
      className="group bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl overflow-hidden border border-neutral-700 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/20 hover:scale-[1.02] cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      <div className="relative aspect-square overflow-hidden bg-neutral-800">
        <img
          src={imageError ? 'https://via.placeholder.com/400?text=No+Image' : product.images[0]}
          alt={product.name}
          onError={() => setImageError(true)}
          className={`w-full h-full object-cover transition-all duration-700 ${imageError ? 'opacity-50' : 'group-hover:scale-110'
            }`}
        />

        {product.images.length > 1 && (
          <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 border border-white/20">
            <i className="fas fa-images"></i>
            <span>{product.images.length}</span>
          </div>
        )}

        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
      </div>

      <div className="p-5 space-y-4">
        <h3 className="text-white font-bold text-lg line-clamp-2 min-h-[3.5rem]">
          {product.name}
        </h3>

        {product.info ? (
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-lg px-3 py-2">
            <p className="text-blue-300 text-sm font-medium">{product.info}</p>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg px-3 py-2">
            <p className="text-green-300 text-sm font-bold">Premium</p>
          </div>
        )}

        <div className="flex items-end justify-between pt-2">
          <div>
            <p className="text-neutral-400 text-xs mb-1">Qiymət</p>
            <p className="text-3xl font-black bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              {product.price} <span className="text-xl">AZN</span>
            </p>
          </div>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="order-button w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/50 hover:scale-105 group/btn"
        >
          <i className="fab fa-whatsapp text-xl group-hover/btn:scale-110 transition-transform"></i>
          <span>{t.buy}</span>
        </a>
      </div>
    </div>
  );
}

function Lightbox({ images, onClose }) {
  if (!images || images.length === 0) return null;

  useEffect(() => {
    // Блокируем скролл body при открытии модального окна
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 animate-fadeIn"
      onClick={handleBackdropClick}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-[110] w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-90 border border-white/20"
      >
        <i className="fas fa-times text-xl"></i>
      </button>

      <div className="w-full max-w-5xl">
        <Swiper
          modules={[Navigation, Pagination, Zoom]}
          navigation={images.length > 1}
          pagination={images.length > 1 ? { clickable: true } : false}
          zoom={true}
          loop={images.length > 1}
          className="w-full h-full rounded-2xl"
          style={{
            '--swiper-navigation-color': '#10b981',
            '--swiper-pagination-color': '#10b981',
            '--swiper-navigation-size': '44px'
          }}
        >
          {images.map((img, idx) => (
            <SwiperSlide key={idx}>
              <div className="swiper-zoom-container flex items-center justify-center bg-neutral-900 rounded-2xl overflow-hidden" style={{ height: '80vh' }}>
                <img
                  src={img}
                  alt={`Slide ${idx + 1}`}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {images.length > 1 && (
          <div className="mt-6 text-center">
            <p className="text-white/60 text-sm font-medium flex items-center justify-center gap-2">
              {/* <i className="fas fa-hand-pointer"></i>
              <span>Böyütmək üçün klikləyin • {images.length} şəkil</span> */}
            </p>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in-out;
        }
      `}</style>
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
    <footer className="mt-20 bg-gradient-to-br from-neutral-900 via-black to-neutral-900 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center space-y-8">
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30">
              <i className="fas fa-car text-white text-xl"></i>
            </div>
            <span className="text-3xl font-black bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              AVTO RUN
            </span>
          </div>

          <div className="flex justify-center gap-4">
            {socialLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-neutral-800 hover:bg-gradient-to-br hover:from-green-500 hover:to-emerald-600 border border-neutral-700 hover:border-transparent rounded-xl flex items-center justify-center text-neutral-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-green-500/30"
              >
                <i className={`fab ${link.icon} text-xl`}></i>
              </a>
            ))}
          </div>

          <div className="text-green-400 text-xl font-bold">
            099 713 34 33
          </div>

          <div className="pt-8 border-t border-neutral-800">
            <p className="text-neutral-500 text-sm">
              ©️ 2025 AVTO RUN. Bütün hüquqlar qorunur.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Страницы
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

      <div className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-3xl p-8 mb-12 border border-neutral-700">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-2">
            <label className="text-neutral-400 text-sm font-medium flex items-center gap-2">
              <i className="fas fa-car"></i>
              {t.optBrand}
            </label>
            <div className="relative">
              <select
                value={brand}
                onChange={(e) => {
                  setBrand(e.target.value);
                  setModel('');
                }}
                className="w-full px-4 py-4 rounded-xl bg-neutral-900 text-white border border-neutral-700 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all duration-300 appearance-none cursor-pointer"
              >
                <option value="">{t.optBrand}</option>
                {sortedBrands.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
              <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none"></i>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-neutral-400 text-sm font-medium flex items-center gap-2">
              <i className="fas fa-list"></i>
              {t.optModel}
            </label>
            <div className="relative">
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                disabled={!brand}
                className="w-full px-4 py-4 rounded-xl bg-neutral-900 text-white border border-neutral-700 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all duration-300 appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="">{t.optModel}</option>
                {models.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none"></i>
            </div>
          </div>
        </div>

        <button
          onClick={handleSearch}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/50 hover:scale-[1.02]"
        >
          <i className="fas fa-search text-xl"></i>
          <span className="text-lg">{t.btnSearch}</span>
        </button>
      </div>

      <div className="mb-8">
        <h2 className="text-3xl font-black text-white mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
            <i className="fas fa-th text-white"></i>
          </div>
          Kateqoriyalar
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map(cat => (
          <div
            key={cat.id}
            onClick={() => navigate(`/category/${cat.id}`)}
            className="group cursor-pointer"
          >
            <div className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl overflow-hidden border border-neutral-700 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/20 hover:scale-105">
              <div className="aspect-square overflow-hidden bg-neutral-800">
                <img
                  src={cat.img}
                  alt={t[cat.id]}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-4 text-center">
                <p className="text-white font-bold group-hover:text-green-400 transition-colors duration-300">
                  {t[cat.id]}
                </p>
              </div>
            </div>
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

  const handleImageClick = (images) => {
    setLightboxImages(images);
  };

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-neutral-800 border border-neutral-700 text-white hover:bg-gradient-to-br hover:from-green-500 hover:to-emerald-600 hover:border-transparent transition-all duration-300 hover:scale-110"
            >
              <i className="fas fa-arrow-left"></i>
            </button>
            <div>
              <p className="text-neutral-400 text-sm">{t.home}</p>
              <h1 className="text-3xl font-black text-white">{categoryTitle}</h1>
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl px-6 py-3">
            <p className="text-green-300 font-bold text-lg">
              {filteredProducts.length} {t.countLabel}
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl p-6 border border-neutral-700 space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-white font-bold text-lg flex items-center gap-2">
              <i className="fas fa-filter text-green-400"></i>
              {t.limit}
            </label>
            <div className="text-right">
              <p className="text-3xl font-black bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                {maxPrice} <span className="text-xl">AZN</span>
              </p>
            </div>
          </div>

          {maxPrice < 1000 && (
            <button
              onClick={() => setMaxPrice(1000)}
              className="px-4 py-2 bg-neutral-800 border border-neutral-700 text-neutral-400 rounded-lg text-sm hover:bg-neutral-700 hover:text-white transition-all"
            >
              <i className="fas fa-redo mr-2"></i>
              {t.reset}
            </button>
          )}

          <input
            type="range"
            min="0"
            max="1000"
            step="10"
            value={maxPrice}
            onChange={(e) => setMaxPrice(parseInt(e.target.value))}
            className="w-full h-2 bg-neutral-700 rounded-full appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, rgb(34 197 94) 0%, rgb(34 197 94) ${maxPrice / 10}%, rgb(64 64 64) ${maxPrice / 10}%, rgb(64 64 64) 100%)`
            }}
          />
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-24 h-24 bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-search text-neutral-600 text-4xl"></i>
          </div>
          <p className="text-neutral-400 text-xl font-medium">{t.notFound}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, idx) => (
            <ProductCard
              key={idx}
              product={product}
              onImageClick={handleImageClick}
              t={t}
            />
          ))}
        </div>
      )}

      {lightboxImages && (
        <Lightbox
          images={lightboxImages}
          onClose={() => setLightboxImages(null)}
        />
      )}
    </>
  );
}

function SearchPage({ lang, t }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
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
      const matchBrand = !brand || product.brand === brand || product.brand === 'universal';
      const matchModel = !model || product.model === model || product.model === 'Universal';
      const matchPrice = product.price <= maxPrice;
      return matchBrand && matchModel && matchPrice;
    });

    setFilteredProducts(filtered);
  }, [brand, model, maxPrice]);

  useEffect(() => {
    filterProducts();
  }, [filterProducts]);

  const handleImageClick = (images) => {
    setLightboxImages(images);
  };

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-neutral-800 border border-neutral-700 text-white hover:bg-gradient-to-br hover:from-green-500 hover:to-emerald-600 hover:border-transparent transition-all duration-300 hover:scale-110"
            >
              <i className="fas fa-arrow-left"></i>
            </button>
            <div>
              <p className="text-neutral-400 text-sm">{t.home}</p>
              <h1 className="text-3xl font-black text-white">
                {brand} {model && `- ${model}`}
              </h1>
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl px-6 py-3">
            <p className="text-green-300 font-bold text-lg">
              {filteredProducts.length} {t.countLabel}
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl p-6 border border-neutral-700 space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-white font-bold text-lg flex items-center gap-2">
              <i className="fas fa-filter text-green-400"></i>
              {t.limit}
            </label>
            <div className="text-right">
              <p className="text-3xl font-black bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                {maxPrice} <span className="text-xl">AZN</span>
              </p>
            </div>
          </div>

          {maxPrice < 1000 && (
            <button
              onClick={() => setMaxPrice(1000)}
              className="px-4 py-2 bg-neutral-800 border border-neutral-700 text-neutral-400 rounded-lg text-sm hover:bg-neutral-700 hover:text-white transition-all"
            >
              <i className="fas fa-redo mr-2"></i>
              {t.reset}
            </button>
          )}

          <input
            type="range"
            min="0"
            max="1000"
            step="10"
            value={maxPrice}
            onChange={(e) => setMaxPrice(parseInt(e.target.value))}
            className="w-full h-2 bg-neutral-700 rounded-full appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, rgb(34 197 94) 0%, rgb(34 197 94) ${maxPrice / 10}%, rgb(64 64 64) ${maxPrice / 10}%, rgb(64 64 64) 100%)`
            }}
          />
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-24 h-24 bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-search text-neutral-600 text-4xl"></i>
          </div>
          <p className="text-neutral-400 text-xl font-medium">{t.notFound}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, idx) => (
            <ProductCard
              key={idx}
              product={product}
              onImageClick={handleImageClick}
              t={t}
            />
          ))}
        </div>
      )}

      {lightboxImages && (
        <Lightbox
          images={lightboxImages}
          onClose={() => setLightboxImages(null)}
        />
      )}
    </>
  );
}

function Layout({ lang, onLangChange, children }) {
  return (
    <div className="min-h-screen bg-black">
      <Header lang={lang} onLangChange={onLangChange} />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default function Original() {
  const [lang, setLang] = useState('az');
  const t = translations[lang];

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout lang={lang} onLangChange={setLang}><HomePage lang={lang} t={t} /></Layout>} />
        <Route path="/category/:categoryId" element={<Layout lang={lang} onLangChange={setLang}><CategoryPage lang={lang} t={t} /></Layout>} />
        <Route path="/search" element={<Layout lang={lang} onLangChange={setLang}><SearchPage lang={lang} t={t} /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}