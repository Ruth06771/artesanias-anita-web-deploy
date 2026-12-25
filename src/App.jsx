import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Clock,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  X,
  Eye,
} from "lucide-react";
import { CATEGORIES, MANIQUIES, WHATSAPP_NUMBER } from "./data/maniquies";
import logo from "./assets/logo.jpg";
import portada from "./assets/portada.jpg";
import historia1 from "./assets/historia1.jpg";
import historia2 from "./assets/historia2.jpg";

// Íconos oficiales en SVG (sin necesidad de instalar librerías extra)
const TikTokIcon = ({ className = "w-7 h-7" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const FacebookIcon = ({ className = "w-7 h-7" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
  </svg>
);

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [selectedMap, setSelectedMap] = useState("taller");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState("");

  const filteredManiquies =
    selectedCategory === "Todos"
      ? MANIQUIES
      : MANIQUIES.filter((item) => item.categoria === selectedCategory);

  const getWhatsAppUrl = (modelo, color = "") => {
    const colorText = color ? ` (Color: ${color})` : "";
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `¡Hola Artesanías Anita! Me interesa cotizar el modelo: ${modelo}${colorText}`
    )}`;
  };

  const openProductModal = (item) => {
    setSelectedProduct(item);
    setSelectedColor(item.colores?.[0] || "");
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
    setSelectedColor("");
  };

  const mapUrls = {
    taller:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d564.4556412466035!2d-63.168410458803!3d-17.876576398207206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93f1eb84983a4219%3A0x4d9b05f7f12d20ad!2sMINISTERIO%20INTERNACIONAL%20ADONAI%20%22BOLIVIA%22!5e0!3m2!1ses-419!2sbo!4v1798237115584!5m2!1ses-419!2sbo",
    tienda:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2258.9202539469957!2d-63.15265836672665!3d-17.79001039751748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93f1e99c209a7da7%3A0x328e49415b364711!2sferia%20barrio%20lindo%20avipc!5e0!3m2!1ses-419!2sbo!4v1798236810122!5m2!1ses-419!2sbo",
  };

  return (
    <div className="min-h-screen bg-[#0f0f11] text-[#fafafa] selection:bg-[#ff2e63] selection:text-white">
      {/* 1. NAVBAR FLOTANTE TIPO PÍLDORA */}
      <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-5xl">
        <div className="flex items-center justify-between px-6 py-3 rounded-full bg-[#0f0f11]/85 backdrop-blur-md border border-white/15 shadow-2xl">
          <a href="#inicio" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Artesanías Anita Logo"
              className="h-10 w-10 rounded-full object-cover bg-white p-0.5"
            />
            <span className="font-display tracking-wider text-lg md:text-xl text-white">
              ARTESANÍAS <span className="text-[#ff2e63]">ANITA</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-white/85">
            <a href="#historia" className="hover:text-white transition">
              Historia
            </a>
            <a href="#catalogo" className="hover:text-white transition">
              Catálogo
            </a>
            <a href="#visitanos" className="hover:text-white transition">
              Visítanos
            </a>
            <a href="#redes" className="hover:text-white transition">
              Redes
            </a>
          </div>

          <a
            href={getWhatsAppUrl("Consulta general")}
            target="_blank"
            rel="noreferrer"
            className="bg-[#ff2e63] hover:bg-[#ff124f] text-white text-xs md:text-sm font-bold px-5 py-2.5 rounded-full transition transform hover:scale-105"
          >
            PEDIR AHORA
          </a>
        </div>
      </nav>

      {/* 2. HERO SECTION A PANTALLA COMPLETA */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden"
      >
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-[#ff2e63]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-white/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="md:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 text-xs uppercase tracking-widest font-semibold text-white/90">
              <Sparkles size={14} className="text-[#ff2e63]" />
              Santa Cruz de la Sierra, Bolivia
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.08] tracking-wide uppercase">
              No son solo maniquíes.{" "}
              <span className="text-[#ff2e63]">Son tu vitrina.</span>
            </h1>

            <p className="text-lg text-white/70 max-w-xl">
              Fabricación artesanal de maniquíes con acabados de impacto para
              boutiques, tiendas de moda y emprendedores que quieren destacar.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2 bg-white text-black font-bold px-8 py-4 rounded-full hover:bg-[#ff2e63] hover:text-white transition transform hover:-translate-y-1"
              >
                EXPLORAR CATÁLOGO
                <ArrowUpRight size={20} />
              </a>
              <a
                href="#visitanos"
                className="inline-flex items-center gap-2 border border-white/25 px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition"
              >
                VISITAR EL TALLER
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="md:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl aspect-[4/5]">
              <img
                src={portada}
                alt="Maniquíes Artesanías Anita"
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
              <div className="absolute bottom-5 left-5 right-5 bg-black/65 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                <p className="text-xs uppercase tracking-widest text-[#ff2e63] font-bold">
                  Hecho a medida
                </p>
                <p className="text-sm font-medium mt-0.5">
                  Calidad, durabilidad y envíos a todo el país.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. MARQUESINA INFINITA */}
      <div className="bg-[#ff2e63] text-white py-4 overflow-hidden border-y border-white/10">
        <div className="animate-marquee font-display text-xl md:text-2xl uppercase tracking-wider gap-10">
          {Array(6)
            .fill(
              "HECHO A MANO EN SANTA CRUZ • DISEÑO DE IMPACTO • MANIQUÍES A MEDIDA • ARTESANÍAS ANITA •"
            )
            .map((texto, idx) => (
              <span key={idx} className="whitespace-nowrap pr-10">
                {texto}
              </span>
            ))}
        </div>
      </div>

      {/* 4. NUESTRA HISTORIA */}
      <section
        id="historia"
        className="py-24 px-6 bg-[#fafafa] text-[#0f0f11]"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.25em] font-bold text-[#ff2e63]">
              Nuestra Historia
            </p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight tracking-wide">
              Pasión artesanal en cada detalle y cada curva.
            </h2>
            <p className="text-neutral-600 text-lg leading-relaxed">
              En <strong>Artesanías Anita</strong> nacimos hace más de{" "}
              <strong>20 años</strong> con una misión clara: darle a los
              negocios de moda en Santa Cruz de la Sierra maniquíes resistentes,
              modernos y con acabados de primera. Cada pieza pasa por un proceso
              cuidadoso hecho a mano en nuestro taller, fabricada en{" "}
              <strong>fibra de vidrio</strong> en base a molde, disponible en{" "}
              <strong>calidades 1, 2 y 3</strong> y en gran variedad de colores.
              Además, realizamos <strong>envíos a todo el país</strong>.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-200">
              <div>
                <p className="font-display text-3xl md:text-4xl text-[#ff2e63] tracking-wide">
                  +20
                </p>
                <p className="text-xs font-semibold text-neutral-500 uppercase mt-1">
                  Años creando
                </p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-4xl tracking-wide">
                  +50
                </p>
                <p className="text-xs font-semibold text-neutral-500 uppercase mt-1">
                  Modelos únicos
                </p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-4xl tracking-wide">
                  100%
                </p>
                <p className="text-xs font-semibold text-neutral-500 uppercase mt-1">
                  Envíos a Bolivia
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-4">
            <img
              src={historia1}
              alt="Taller Artesanías Anita"
              className="rounded-3xl h-72 w-full object-cover shadow-lg translate-y-6"
            />
            <img
              src={historia2}
              alt="Acabados de maniquíes"
              className="rounded-3xl h-72 w-full object-cover shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* 5. CATÁLOGO INTERACTIVO */}
      <section id="catalogo" className="py-24 px-6 bg-[#0f0f11]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] font-bold text-[#ff2e63] mb-2">
                Catálogo Lookbook
              </p>
              <h2 className="font-display text-4xl md:text-5xl tracking-wide">
                Elige tu próximo modelo
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold transition cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#ff2e63] text-white"
                      : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredManiquies.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="group rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-[#ff2e63]/60 transition flex flex-col"
              >
                <div
                  onClick={() => openProductModal(item)}
                  className="relative h-80 overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.imagen}
                    alt={item.nombre}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-black/70 backdrop-blur-md text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    {item.categoria}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <h3 className="font-display text-xl tracking-wide">
                      {item.nombre}
                    </h3>
                    <p className="text-white/60 text-sm mt-2 line-clamp-2">
                      {item.descripcion}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => openProductModal(item)}
                      className="inline-flex items-center justify-center gap-2 w-full bg-white/10 border border-white/15 text-white font-bold py-3 rounded-full hover:bg-white/20 transition cursor-pointer text-sm"
                    >
                      <Eye size={17} />
                      Ver detalles
                    </button>

                    <a
                      href={getWhatsAppUrl(item.nombre)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full bg-white text-black font-bold py-3 rounded-full hover:bg-[#ff2e63] hover:text-white transition text-sm"
                    >
                      <MessageCircle size={17} />
                      Cotizar por WhatsApp
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL DE DETALLES DEL PRODUCTO */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProductModal}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-[#18181b] border border-white/15 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl grid md:grid-cols-2 max-h-[90vh]"
            >
              {/* Botón cerrar */}
              <button
                type="button"
                onClick={closeProductModal}
                aria-label="Cerrar detalles"
                className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-[#ff2e63] text-white p-2 rounded-full transition cursor-pointer"
              >
                <X size={20} />
              </button>

              {/* Imagen grande */}
              <div className="bg-black/40 h-72 md:h-auto max-h-[520px] overflow-hidden">
                <img
                  src={selectedProduct.imagen}
                  alt={selectedProduct.nombre}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Información detallada */}
              <div className="p-6 md:p-8 flex flex-col justify-between gap-6 overflow-y-auto">
                <div className="space-y-4">
                  <span className="inline-block bg-[#ff2e63]/20 text-[#ff2e63] text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {selectedProduct.categoria}
                  </span>

                  <h3 className="font-display text-3xl tracking-wide leading-tight">
                    {selectedProduct.nombre}
                  </h3>

                  <p className="text-white/75 text-sm leading-relaxed">
                    {selectedProduct.descripcion}
                  </p>

                  {/* Talla o Edad */}
                  <div className="pt-3 border-t border-white/10">
                    <p className="text-xs uppercase tracking-wider text-white/50 font-semibold">
                      {selectedProduct.categoria === "Infantil"
                        ? "Edad recomendada"
                        : "Talla"}
                    </p>
                    <p className="text-white font-medium mt-1">
                      {selectedProduct.tallaEdad || "Consultar medida"}
                    </p>
                  </div>

                  {/* Calidad */}
                  {selectedProduct.calidad && (
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/50 font-semibold">
                        Calidad disponible
                      </p>
                      <p className="text-white font-medium mt-1">
                        {selectedProduct.calidad}
                      </p>
                    </div>
                  )}

                  {/* Colores disponibles */}
                  {selectedProduct.colores &&
                    selectedProduct.colores.length > 0 && (
                      <div>
                        <p className="text-xs uppercase tracking-wider text-white/50 font-semibold mb-2">
                          Colores disponibles{" "}
                          <span className="text-[#ff2e63] normal-case font-normal">
                            (selecciona uno)
                          </span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {selectedProduct.colores.map((color) => (
                            <button
                              key={color}
                              type="button"
                              onClick={() => setSelectedColor(color)}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                                selectedColor === color
                                  ? "bg-[#ff2e63] border-[#ff2e63] text-white"
                                  : "bg-white/5 border-white/15 text-white/80 hover:bg-white/15"
                              }`}
                            >
                              {color}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                </div>

                <a
                  href={getWhatsAppUrl(selectedProduct.nombre, selectedColor)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-3.5 rounded-full transition"
                >
                  <MessageCircle size={20} />
                  Cotizar por WhatsApp
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. VISÍTANOS */}
      <section
        id="visitanos"
        className="py-24 px-6 bg-[#ff2e63] text-white"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.25em] font-bold text-black/70">
              Visítanos
            </p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight tracking-wide">
              Conoce nuestro taller y tienda en Santa Cruz
            </h2>

            <div className="space-y-4 pt-2">
              {/* Ubicación 1: Taller */}
              <button
                type="button"
                onClick={() => setSelectedMap("taller")}
                className={`w-full text-left flex items-start gap-3 p-4 rounded-2xl border transition cursor-pointer ${
                  selectedMap === "taller"
                    ? "bg-black/30 border-white"
                    : "bg-black/15 border-white/15 hover:bg-black/25"
                }`}
              >
                <MapPin className="shrink-0 mt-1" />
                <div>
                  <p className="font-bold">Taller (Fábrica)</p>
                  <p className="text-white/90 text-sm">
                    Zona Los Lotes, Barrio Villa Alegre, Av. Nazaret #16,
                    Distrito 12 — Santa Cruz de la Sierra, Bolivia
                  </p>
                  <p className="text-white/80 text-xs mt-1.5 flex items-center gap-1.5">
                    <Clock size={14} className="shrink-0" />
                    Lunes a Viernes: 08:00 – 18:00 | Sábados: 09:00 – 12:00
                  </p>
                </div>
              </button>

              {/* Ubicación 2: Tienda */}
              <button
                type="button"
                onClick={() => setSelectedMap("tienda")}
                className={`w-full text-left flex items-start gap-3 p-4 rounded-2xl border transition cursor-pointer ${
                  selectedMap === "tienda"
                    ? "bg-black/30 border-white"
                    : "bg-black/15 border-white/15 hover:bg-black/25"
                }`}
              >
                <MapPin className="shrink-0 mt-1" />
                <div>
                  <p className="font-bold">Tienda (Feria Barrio Lindo)</p>
                  <p className="text-white/90 text-sm">
                    Feria Barrio Lindo, Comercial AVIP, Pasillo 1 y 2, Caseta
                    34 — Santa Cruz de la Sierra, Bolivia
                  </p>
                  <p className="text-white/80 text-xs mt-1.5 flex items-center gap-1.5">
                    <Clock size={14} className="shrink-0" />
                    Miércoles y Sábados: 08:00 – 18:00
                  </p>
                </div>
              </button>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://maps.app.goo.gl/wxRbwUcaHzf4U135A"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-black text-white font-bold px-6 py-3.5 rounded-full hover:bg-white hover:text-black transition text-sm"
              >
                IR AL TALLER
                <ArrowUpRight size={18} />
              </a>

              <a
                href="https://maps.app.goo.gl/P8z89aismqXt39CD7"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white text-black font-bold px-6 py-3.5 rounded-full hover:bg-black hover:text-white transition text-sm"
              >
                IR A LA TIENDA
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <div className="md:col-span-6 space-y-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedMap("taller")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  selectedMap === "taller"
                    ? "bg-white text-[#ff2e63]"
                    : "bg-black/20 text-white hover:bg-black/35"
                }`}
              >
                Ver Taller (Los Lotes)
              </button>
              <button
                type="button"
                onClick={() => setSelectedMap("tienda")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  selectedMap === "tienda"
                    ? "bg-white text-[#ff2e63]"
                    : "bg-black/20 text-white hover:bg-black/35"
                }`}
              >
                Ver Tienda (Barrio Lindo)
              </button>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 h-[380px]">
              <iframe
                title={
                  selectedMap === "tienda"
                    ? "Mapa Tienda Artesanías Anita"
                    : "Mapa Taller Artesanías Anita"
                }
                src={mapUrls[selectedMap]}
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. REDES SOCIALES Y FOOTER */}
      <footer id="redes" className="pt-24 pb-10 px-6 bg-[#0f0f11]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.25em] font-bold text-[#ff2e63] mb-2">
              Síguenos en el taller
            </p>
            <h2 className="font-display text-3xl md:text-5xl tracking-wide">
              Mira nuestros últimos pedidos
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-5 mb-20">
            <a
              href={getWhatsAppUrl(
                "Hola, quiero más información sobre sus maniquíes"
              )}
              target="_blank"
              rel="noreferrer"
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#25D366] hover:bg-white/10 transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <MessageCircle size={28} className="text-[#25D366]" />
                <div>
                  <p className="font-bold text-lg">WhatsApp</p>
                  <p className="text-xs text-white/60">+591 77639224</p>
                </div>
              </div>
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </a>

            <a
              href="https://www.tiktok.com/@artesanas.anita"
              target="_blank"
              rel="noreferrer"
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#ff2e63] hover:bg-white/10 transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <TikTokIcon className="w-7 h-7 text-[#ff2e63]" />
                <div>
                  <p className="font-bold text-lg">TikTok</p>
                  <p className="text-xs text-white/60">@artesanas.anita</p>
                </div>
              </div>
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=100065381532862&sk=about"
              target="_blank"
              rel="noreferrer"
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#ff2e63] hover:bg-white/10 transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <FacebookIcon className="w-7 h-7 text-[#ff2e63]" />
                <div>
                  <p className="font-bold text-lg">Facebook</p>
                  <p className="text-xs text-white/60">Artesanías Anita</p>
                </div>
              </div>
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </a>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col items-center text-center">
            <img
              src={logo}
              alt="Artesanías Anita Logo"
              className="h-20 w-20 rounded-full object-cover bg-white p-1 mb-4 shadow-lg"
            />
            <h2 className="font-display text-[11vw] md:text-[7vw] leading-none tracking-wider text-white/10 select-none">
              ARTESANÍAS ANITA
            </h2>
            <p className="text-xs text-white/40 mt-4">
              © {new Date().getFullYear()} Artesanías Anita · Santa Cruz de la
              Sierra, Bolivia.
            </p>
          </div>
        </div>
      </footer>

      {/* BOTÓN FLOTANTE DE WHATSAPP */}
      <a
        href={getWhatsAppUrl("Hola, quiero más información sobre sus maniquíes")}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#1ebe5d] text-white p-4 rounded-full shadow-2xl transition transform hover:scale-110"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}