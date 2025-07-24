import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Building, TreePine, BookOpen } from "lucide-react"

export default function CampusPage() {
  const campusImages = [
    {
      src: "/campus3.jpeg",
      alt: "Main Campus Building",
      title: "Main Campus Building",
    },
    {
      src: "/campus2.jpeg",
      alt: "Academic Block",
      title: "Academic Block",
    },
    {
      src: "/campus1.jpeg",
      alt: "Campus Grounds",
      title: "Campus Grounds",
    },
  ]

  return (
    <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
      <div className="text-center mb-8 sm:mb-12 animate-fade-in">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Campus</h1>
        <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
          Explore our beautiful campus that provides an ideal environment for learning and growth
        </p>
      </div>

      <div className="grid gap-6 sm:gap-8">
        {campusImages.map((image, index) => (
          <Card
            key={index}
            className="shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-shadow animate-fade-in"
          >
            <CardContent className="p-0">
              <div className="relative">
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  width={800}
                  height={600}
                  className="w-full h-48 sm:h-64 md:h-96 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 sm:p-6">
                  <h3 className="text-white text-lg sm:text-xl font-semibold">{image.title}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Campus Features */}
      <Card className="mt-8 sm:mt-12 shadow-xl border border-gray-200 bg-white animate-fade-in">
        <CardContent className="p-4 sm:p-6 md:p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-center mb-4 sm:mb-6 text-gray-800">Campus Features</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 text-center">
            <div className="p-4 bg-blue-50 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="h-7 w-7 sm:h-9 sm:w-9 text-blue-600" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg mb-2 text-blue-800">Historic Architecture</h3>
              <p className="text-gray-700 text-xs sm:text-sm">
                Beautiful traditional architecture that reflects our rich heritage
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TreePine className="h-7 w-7 sm:h-9 sm:w-9 text-green-600" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg mb-2 text-green-800">Green Environment</h3>
              <p className="text-gray-700 text-xs sm:text-sm">
                Lush green surroundings providing a peaceful learning atmosphere
              </p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg sm:col-span-2 lg:col-span-1 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-7 w-7 sm:h-9 sm:w-9 text-purple-600" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-800">Learning Spaces</h3>
              <p className="text-gray-700 text-xs sm:text-sm">
                Well-designed classrooms and study areas for optimal learning
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
