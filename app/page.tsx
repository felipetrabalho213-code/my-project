import Image from "next/image";
import airplaneSVG from "@/app/assets/airplane.svg";
import logoSVG from "@/app/assets/logo.svg";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-100 flex flex-col">
      {/* Navbar */}
      <header className="w-full flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Image src={logoSVG} alt="Logo" width={40} height={40} />
        </div>

        {/* Lado direito */}
        <div className="flex items-center gap-8">
          <nav className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
            <Link href="#">Preço</Link>
            <Link href="#">Sobre</Link>
            <Link href="#">Blog</Link>
          </nav>

          <Link
            href="#"
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-5 py-2 rounded-full font-semibold shadow-md hover:opacity-90 transition"
          >
            Começar
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-8">
        <div className="max-w-7xl w-full grid md:grid-cols-2 gap-10 items-center">
          {/* Texto */}
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
              Planeje sua <br />
              viagem com o{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
                AirPlanner
              </span>
              .
            </h1>

            <p className="text-gray-600 text-lg max-w-md">
              Nunca foi tão fácil planejar uma viagem. Faça tudo de forma eficaz
              e sem dor de cabeça!
            </p>

            <div>
              <Link
                href="#"
                className="inline-block mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:opacity-90 transition"
              >
                Comece agora!
              </Link>
            </div>
          </div>

          {/* Imagem */}
          <div className="flex justify-center">
            <Image
              src={airplaneSVG}
              alt="Airplane"
              className="w-full max-w-md md:max-w-lg"
              priority
            />
          </div>
        </div>
      </section>
    </main>
  );
}