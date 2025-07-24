import Image from "next/image"

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-700 to-cyan-500 text-white shadow-lg h-20 sm:h-24 md:h-32">
      <div className="container mx-auto px-2 sm:px-4 h-full flex items-center">
        <div className="flex items-center justify-between w-full gap-2">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Image
              src="/image.jpeg"
              alt="College Logo"
              width={80}
              height={80}
              className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full border-2 border-white shadow-md object-cover"
            />
          </div>

          {/* Center Content */}
          <div className="flex-1 text-center mx-2 sm:mx-4 md:mx-8">
            <h1 className="text-sm sm:text-lg md:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 leading-tight">
              శ్రీ గోరంట్ల వెంకన్న ఓరియంటల్ కళాశాల
            </h1>
            <p className="text-xs sm:text-sm md:text-base opacity-90 leading-tight">
              తిమ్మసముద్రం, ప్రకాశం జిల్లా, ఆంధ్రప్రదేశ్, ఇండియా -523185
            </p>
            <p className="text-xs sm:text-sm font-semibold mt-1">Estd. 1971</p>
            <p className="text-xs opacity-80 hidden sm:block">(ఎఫిలియేటెడ్ టు శ్రీ వెంకటేశ్వర వేదిక్ యూనివర్సిటీ)</p>
          </div>

          {/* Logo 2 */}
          <div className="flex-shrink-0">
            <Image
              src="/logo2.jpeg"
              alt="University Logo"
              width={80}
              height={80}
              className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full border-2 border-white shadow-md object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
