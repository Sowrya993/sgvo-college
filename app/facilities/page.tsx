import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Computer, Utensils, Home, Library, Stethoscope, Trophy, Bus } from "lucide-react"

export default function FacilitiesPage() {
  const facilities = [
    {
      title: "Computer Lab",
      image: "/img3.jpeg",
      icon: Computer,
      description: "Modern computer laboratory equipped with latest technology for B.Sc. Computer Science students",
      features: ["Latest Hardware", "High-Speed Internet", "Software Development Tools", "Programming Environment"],
    },
    {
      title: "Mess",
      image: "/img2.jpeg",
      icon: Utensils,
      description: "Hygienic dining facility providing nutritious meals for students and staff",
      features: ["Nutritious Meals", "Hygienic Environment", "Vegetarian Options", "Daily Fresh Cooking"],
    },
    {
      title: "Hostel",
      image: "/img1.jpeg",
      icon: Home,
      description: "Comfortable accommodation facility for outstation students with all basic amenities",
      features: ["Safe Environment", "Study Rooms", "Recreation Areas", "24/7 Security"],
    },
  ]

  return (
    <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
      <div className="text-center mb-8 sm:mb-12 animate-fade-in">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Facilities</h1>
        <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
          We provide world-class facilities to ensure the best learning experience for our students
        </p>
      </div>

      <div className="grid gap-6 sm:gap-8">
        {facilities.map((facility, index) => (
          <Card
            key={index}
            className="shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-shadow animate-fade-in"
          >
            <div className="lg:flex">
              <div className="lg:w-1/2">
                <Image
                  src={facility.image || "/placeholder.svg"}
                  alt={facility.title}
                  width={600}
                  height={400}
                  className="w-full h-48 sm:h-64 lg:h-full object-cover"
                />
              </div>
              <div className="lg:w-1/2 p-4 sm:p-6 md:p-8">
                <CardHeader className="p-0 mb-4">
                  <CardTitle className="flex items-center gap-3 text-xl sm:text-2xl text-blue-700">
                    <facility.icon className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
                    {facility.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-gray-700 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                    {facility.description}
                  </p>
                  <div>
                    <h4 className="font-semibold text-base sm:text-lg mb-3 text-gray-800">Key Features:</h4>
                    <ul className="space-y-2">
                      {facility.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2 text-gray-700 text-sm sm:text-base">
                          <span className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Additional Facilities */}
      <Card className="mt-8 sm:mt-12 shadow-xl border border-gray-200 bg-white animate-fade-in">
        <CardContent className="p-4 sm:p-6 md:p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-center mb-6 sm:mb-8 text-gray-800">Additional Amenities</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-center">
            <div className="p-3 sm:p-4 bg-blue-50 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Library className="h-7 w-7 sm:h-9 sm:w-9 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2 text-sm sm:text-base text-blue-800">Library</h3>
              <p className="text-gray-700 text-xs sm:text-sm">Extensive collection of books and resources</p>
            </div>
            <div className="p-3 sm:p-4 bg-green-50 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Stethoscope className="h-7 w-7 sm:h-9 sm:w-9 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2 text-sm sm:text-base text-green-800">Medical Care</h3>
              <p className="text-gray-700 text-xs sm:text-sm">On-campus medical facilities</p>
            </div>
            <div className="p-3 sm:p-4 bg-purple-50 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Trophy className="h-7 w-7 sm:h-9 sm:w-9 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2 text-sm sm:text-base text-purple-800">Sports</h3>
              <p className="text-gray-700 text-xs sm:text-sm">Various sports and recreational activities</p>
            </div>
            <div className="p-3 sm:p-4 bg-orange-50 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Bus className="h-7 w-7 sm:h-9 sm:w-9 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2 text-sm sm:text-base text-orange-800">Transport</h3>
              <p className="text-gray-700 text-xs sm:text-sm">Transportation facilities for students</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
