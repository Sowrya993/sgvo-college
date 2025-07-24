import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Award, BookOpen, Users } from "lucide-react"

export default function FacultyPage() {
  const principal = {
    name: "Dr. Mudraboina Ramachandra Rao",
    qualification: "M.A. in Sanskrit,M.A. in Telugu, Ph.D. in Sanskrit",
    experience: "15+ years in education and research",
    specialization: "Classical Languages, Educational Administration",
  }

  const facultyMembers = [
    {
      name: "Prof. Smt.I.Hemalatha",
      qualification: "M.A. in Sanskrit Literature",
      department: "Sanskrit",
      experience: "7 years",
    },
    {
      name: "Prof.Dr.G.Amrutha",
      qualification: "M.A. in Telugu Literature, Ph.D. in Telugu",
      department: "Telugu",
      experience: "8 years",
    },

  ]

  return (
    <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
      <div className="text-center mb-8 sm:mb-12 animate-fade-in">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">Meet Our Faculty</h1>
        <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
          Our dedicated team of experienced educators committed to excellence in classical education
        </p>
      </div>

      {/* Principal Section */}
      <Card className="shadow-xl mb-8 sm:mb-12 bg-gradient-to-r from-blue-100 to-indigo-100 border-blue-300 animate-fade-in">
        <CardHeader className="text-center pb-4">
          <div className="w-24 h-24 sm:w-32 sm:h-32 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="h-12 w-12 sm:h-16 sm:w-16 text-blue-700" />
          </div>
          <CardTitle className="text-xl sm:text-2xl text-blue-800">Principal</CardTitle>
        </CardHeader>
        <CardContent className="text-center px-4 sm:px-6">
          <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-800">{principal.name}</h3>
          <Badge variant="secondary" className="mb-3 text-xs sm:text-sm bg-blue-200 text-blue-800 border-blue-400">
            {principal.qualification}
          </Badge>
          <p className="text-gray-700 mb-2 text-sm sm:text-base">{principal.experience}</p>
          <p className="text-gray-600 text-sm sm:text-base">{principal.specialization}</p>
        </CardContent>
      </Card>

      {/* Faculty Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
        {facultyMembers.map((faculty, index) => (
          <Card
            key={index}
            className="shadow-lg hover:shadow-xl transition-shadow border border-gray-200 bg-white animate-fade-in"
          >
            <CardHeader className="text-center pb-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-10 w-10 sm:h-12 sm:w-12 text-gray-600" />
              </div>
            </CardHeader>
            <CardContent className="text-center px-4">
              <h3 className="font-bold text-base sm:text-lg mb-2 text-gray-800">{faculty.name}</h3>
              <Badge variant="outline" className="mb-2 text-xs sm:text-sm bg-gray-50 text-gray-700 border-gray-300">
                {faculty.qualification}
              </Badge>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Department: {faculty.department}</p>
              <p className="text-xs sm:text-sm text-gray-600">Experience: {faculty.experience}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Faculty Achievements */}
      <Card className="shadow-xl border border-gray-200 bg-white animate-fade-in">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl text-center justify-center text-orange-700">
            <Award className="h-5 w-5 sm:h-6 sm:w-6 text-orange-600" />
            Faculty Achievements & Recognition
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <Card className="bg-orange-50 border-orange-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6 text-center">
                <BookOpen className="h-10 w-10 sm:h-12 sm:w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="font-bold text-base sm:text-lg mb-2 text-orange-800">Publications</h3>
                <p className="text-gray-700 text-xs sm:text-sm">
                  Our faculty have published numerous research papers and books in Telugu and Sanskrit literature
                </p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6 text-center">
                <Award className="h-10 w-10 sm:h-12 sm:w-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-base sm:text-lg mb-2 text-green-800">Awards</h3>
                <p className="text-gray-700 text-xs sm:text-sm">
                  Multiple faculty members have received state and national level recognition for their contributions
                </p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 sm:col-span-2 lg:col-span-1 hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6 text-center">
                <GraduationCap className="h-10 w-10 sm:h-12 sm:w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-base sm:text-lg mb-2 text-blue-800">Experience</h3>
                <p className="text-gray-700 text-xs sm:text-sm">
                  Combined teaching experience of over 200+ years in classical language education
                </p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
