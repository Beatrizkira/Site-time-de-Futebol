"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import {
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
} from "lucide-react"

// Adicione a importação do componente DomainConfig no topo do arquivo
import DomainConfig from "./domain-config"

// Adicione o componente DomainConfig no início do componente principal, logo após a tag de abertura <div>
export default function NovaUniaoGallery() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const galleryImages = [
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.jpg-yAscJiSfWhl2KjF7Ah0otEBXeAYLbu.jpeg",
      alt: "Escudo Nova União FC",
      caption: "Escudo Oficial do Nova União FC",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.jpg-UvJV5mbkmvQANWDu8MUwE35O9KC6Ck.jpeg",
      alt: "Mascote Nova União",
      caption: "Mascote Oficial - O Leão Guerreiro",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3.jpg-UhaxW7Be1PDiEL7lUnwkSMnAB0YYdU.jpeg",
      alt: "Campeão com troféu",
      caption: "Conquista do Campeonato - Momento Histórico",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4.jpg-tVCqVwlMSXagacdhdG7bvsJuWRaCfa.jpeg",
      alt: "Celebração da vitória",
      caption: "Celebração da Conquista - Unidos Pela Vitória",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5.jpg-JTMV4USdJvStoiVpzLYFdIjZfsw2sB.jpeg",
      alt: "Time em concentração",
      caption: "Concentração e Foco Antes da Partida",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6.jpg-4CaQE8vPQpMO6v13j4bEiygs8TXJIF.jpeg",
      alt: "Huddle da equipe",
      caption: "União e Força - Espírito de Equipe",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7.jpg-Gz0rUmWxoLWMjto3pmIoSy5lNQHD9C.jpeg",
      alt: "Uniforme Nova União FC",
      caption: "Uniforme Alternativo 2025 - Kit Completo Preto e Dourado",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8.jpg-f4LYtrvwvib9BJCNoDkx5Yl9kNpTnG.jpeg",
      alt: "Foto oficial do time",
      caption: "Elenco Oficial Nova União FC",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9.jpg-c04lKI0t14aSS1qQMeLsMdfYkkyYMA.jpeg",
      alt: "Troféu de campeão",
      caption: "Troféu de Campeão - Conquista Merecida",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10.jpg-GEj0RenAtFPKhS6Ejz3AhtdLAZxvUQ.jpeg",
      alt: "Uniforme Nova União FC",
      caption: "Uniforme Principal 2025 - Kit Completo Laranja",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-05-30%20at%2010.29.26-8M6Syv6zFqb9AJH4I8NpR2bWvncLzG.jpeg",
      alt: "Equipe Nova União FC",
      caption: "Equipe Nova União FC - Veteranos",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-05-30%20at%2010.29.27%20%283%29-ptIYRahLkLaRRbkx1mxBGtI2TLV4j3.jpeg",
      alt: "Uniforme Nova União FC",
      caption: "Uniformes Oficiais - Frente e Verso",
    },
  ]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  const goToImage = (index: number) => {
    setCurrentImageIndex(index)
  }

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(nextImage, 5000)
    return () => clearInterval(interval)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  // Function to determine if image should use object-contain
  const shouldUseContain = (image: any) => {
    return (
      image.alt === "Mascote Nova União" ||
      image.caption.includes("Leão Guerreiro") ||
      image.caption.includes("Kit Completo") ||
      image.caption.includes("Uniforme Principal") ||
      image.caption.includes("Uniforme Alternativo")
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <DomainConfig />
      {/* Header */}
      <header className="bg-black py-8 text-center relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="mb-4">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.jpg-LOZeMKNDUyMFEoA0JQ2p16gowkrZcZ.jpeg"
              alt="Nova União FC Logo"
              width={120}
              height={120}
              className="mx-auto rounded-full border-4 border-orange-500"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-wider text-orange-500 mb-2">
            Nova União
            <span className="block text-2xl md:text-3xl text-white">Futebol Clube</span>
          </h1>
          <p className="text-yellow-400 font-semibold">Fundado em 01.12.24</p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-black/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="hidden md:flex space-x-8 mx-auto">
              <button
                onClick={() => scrollToSection("home")}
                className="font-semibold uppercase text-sm px-4 py-2 rounded-full hover:bg-orange-500 hover:text-black transition-all duration-300"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("galeria")}
                className="font-semibold uppercase text-sm px-4 py-2 rounded-full hover:bg-orange-500 hover:text-black transition-all duration-300"
              >
                Galeria
              </button>
              <button
                onClick={() => scrollToSection("equipe")}
                className="font-semibold uppercase text-sm px-4 py-2 rounded-full hover:bg-orange-500 hover:text-black transition-all duration-300"
              >
                Equipe
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="font-semibold uppercase text-sm px-4 py-2 rounded-full hover:bg-orange-500 hover:text-black transition-all duration-300"
              >
                Sobre
              </button>
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden ml-auto" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-black/95 absolute top-full left-0 w-full py-4">
              <div className="flex flex-col space-y-2 px-4">
                <button
                  onClick={() => scrollToSection("home")}
                  className="font-semibold uppercase text-sm px-4 py-2 rounded-full hover:bg-orange-500 hover:text-black transition-all duration-300 text-left"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("galeria")}
                  className="font-semibold uppercase text-sm px-4 py-2 rounded-full hover:bg-orange-500 hover:text-black transition-all duration-300 text-left"
                >
                  Galeria
                </button>
                <button
                  onClick={() => scrollToSection("equipe")}
                  className="font-semibold uppercase text-sm px-4 py-2 rounded-full hover:bg-orange-500 hover:text-black transition-all duration-300 text-left"
                >
                  Equipe
                </button>
                <button
                  onClick={() => scrollToSection("sobre")}
                  className="font-semibold uppercase text-sm px-4 py-2 rounded-full hover:bg-orange-500 hover:text-black transition-all duration-300 text-left"
                >
                  Sobre
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-[80vh] flex items-center justify-center bg-gradient-to-br from-orange-900 to-black"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.jpg-lHC99XfP70l0H1rykoWpv3Bug8O9pK.jpeg"
            alt="Nova União FC Mascot Background"
            fill
            className="object-contain"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <div className="bg-black/60 backdrop-blur-sm p-8 rounded-lg">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-4 text-orange-500 drop-shadow-lg">
              Bem-vindo à Casa dos Leões
            </h2>
            <p className="text-xl md:text-2xl mb-8">Paixão, determinação e espírito de equipe</p>
            <button
              onClick={() => scrollToSection("galeria")}
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-black font-bold py-3 px-8 rounded-full uppercase tracking-wide hover:shadow-lg hover:shadow-orange-500/30 transform hover:-translate-y-1 transition-all duration-300"
            >
              Ver Galeria
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-black text-center text-orange-500 mb-12 uppercase relative">
            Galeria de Fotos
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mt-4"></div>
          </h2>

          <div className="max-w-6xl mx-auto">
            {/* Main Gallery */}
            <div className="relative mb-8">
              <div className="relative h-[400px] md:h-[600px] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={galleryImages[currentImageIndex].src || "/placeholder.svg"}
                  alt={galleryImages[currentImageIndex].alt}
                  fill
                  className="object-contain"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <p className="text-xl font-semibold">{galleryImages[currentImageIndex].caption}</p>
                </div>

                {/* Navigation Buttons */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-orange-500 text-white hover:text-black p-3 rounded-full transition-all duration-300"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-orange-500 text-white hover:text-black p-3 rounded-full transition-all duration-300"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex justify-center space-x-2 md:space-x-4 overflow-x-auto pb-4">
              {galleryImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  className={`flex-shrink-0 w-16 h-12 md:w-20 md:h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                    index === currentImageIndex
                      ? "border-orange-500 opacity-100"
                      : "border-transparent opacity-60 hover:opacity-90"
                  }`}
                >
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    width={80}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="equipe" className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-black text-center text-orange-500 mb-12 uppercase relative">
            Nossa Equipe
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mt-4"></div>
          </h2>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-06%20at%2018.55.20-al9bWsmmEyPEITuOrkyz94QnZz45LM.jpeg"
                  alt="Time Nova União FC"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-2xl"
                />
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold text-yellow-400 uppercase">Força e Tradição</h3>
                <p className="text-lg leading-relaxed">
                  O Nova União Futebol Clube é formado por atletas apaixonados pelo esporte, que representam com orgulho
                  as cores preto e laranja em cada partida.
                </p>
                <p className="text-lg leading-relaxed">
                  Nossa equipe se destaca pela garra, determinação e espírito de união dentro e fora de campo.
                </p>

                <div className="grid grid-cols-3 gap-6 mt-8">
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-black text-orange-500">20</div>
                    <div className="text-sm uppercase tracking-wide">Jogadores</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-black text-orange-500">15</div>
                    <div className="text-sm uppercase tracking-wide">Vitórias</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-black text-orange-500">3</div>
                    <div className="text-sm uppercase tracking-wide">Troféus</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-black text-center text-orange-500 mb-12 uppercase relative">
            Sobre o Clube
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mt-4"></div>
          </h2>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12 items-center">
              <div className="md:col-span-2 space-y-6">
                <p className="text-lg leading-relaxed">
                  Fundado em 01 de dezembro de 2024, o Nova União FC nasceu da paixão pelo futebol e do desejo de criar
                  uma equipe que representasse os valores de união, respeito e determinação.
                </p>
                <p className="text-lg leading-relaxed">
                  Com as cores preto e laranja e tendo o leão como símbolo, o clube rapidamente se tornou uma referência
                  no futebol amador, conquistando o respeito dos adversários e o carinho dos torcedores.
                </p>
                <p className="text-lg leading-relaxed">
                  Nossa missão é promover o esporte, desenvolver talentos e proporcionar momentos de alegria e
                  confraternização para todos os envolvidos.
                </p>
              </div>

              <div className="flex justify-center">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.jpg-LOZeMKNDUyMFEoA0JQ2p16gowkrZcZ.jpeg"
                  alt="Escudo Nova União FC"
                  width={250}
                  height={250}
                  className="drop-shadow-2xl filter drop-shadow-[0_0_20px_rgba(255,140,0,0.5)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Logo and Name */}
            <div className="flex items-center space-x-4">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.jpg-LOZeMKNDUyMFEoA0JQ2p16gowkrZcZ.jpeg"
                alt="Nova União FC Logo"
                width={60}
                height={60}
                className="rounded-full border-2 border-orange-500"
              />
              <h3 className="text-xl font-bold text-orange-500 uppercase">Nova União FC</h3>
            </div>

            {/* Social Media */}
            <div className="text-center">
              <h4 className="text-lg font-semibold text-orange-500 mb-4">Siga-nos</h4>
              <div className="flex justify-center space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-black transition-all duration-300"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-black transition-all duration-300"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-black transition-all duration-300"
                >
                  <Twitter size={20} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-black transition-all duration-300"
                >
                  <Youtube size={20} />
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-semibold text-orange-500 mb-4">Contato</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Mail size={16} />
                  <span className="text-sm">contato@novauniao.com.br</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone size={16} />
                  <span className="text-sm">(11) 99999-9999</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin size={16} />
                  <span className="text-sm">São Paulo, SP</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center pt-8 border-t border-gray-800">
            <p className="text-sm text-gray-400">&copy; 2025 Nova União Futebol Clube. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
