import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Users, Award, BookOpen } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
      <div className="text-center mb-8 sm:mb-12 animate-fade-in">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">శ్రీ గోరంట్ల వెంకన్న ఓరియంటల్ కళాశాల</h1>
        <p className="text-lg sm:text-xl text-gray-600">A Premier Educational Institution</p>
        <Badge
          variant="secondary"
          className="mt-2 text-sm sm:text-lg px-3 sm:px-4 py-1 sm:py-2 bg-purple-100 text-purple-800 border-purple-300"
        >
          Established 1971 • 53+ Years of Excellence
        </Badge>
      </div>

      <div className="grid gap-6 sm:gap-8">
        {/* About Section */}
        <Card className="shadow-xl border border-gray-200 bg-white animate-fade-in">
          <CardContent className="p-4 sm:p-6 md:p-8">
            <div className="prose prose-sm sm:prose-lg max-w-none text-gray-700 leading-relaxed">
              <p className="text-base sm:text-lg">
                The dream of Sri Gorantla Venkanna came to life on August 6, 1971, with the establishment of Sri
                Gorantla Venkanna Vidyapeetam by the Sri Gorantla Venkanna Trust. For 53 years, this esteemed
                institution has been dedicated to the promotion of classical languages like Telugu and Sanskrit, guiding
                countless students toward success.
              </p>
              <p className="text-sm sm:text-base">
                Renowned for its unique Gurukula-style education, the Vidyapeetam focuses on the holistic development of
                its students, fostering knowledge, values, and character.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Courses Section */}
        <Card className="shadow-xl border border-gray-200 bg-white animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl text-blue-700">
              <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
              Admissions Open
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <Card className="border-l-4 border-l-green-500 bg-green-50 hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <h3 className="font-bold text-base sm:text-lg mb-2 text-green-800">Five-year Courses</h3>
                  <p className="text-xs sm:text-sm text-gray-700 mb-3">For 10th grade completed students</p>
                  <ul className="space-y-1 text-xs sm:text-sm text-gray-800">
                    <li>• B.A.O.L (Telugu)</li>
                    <li>• B.A.O.L (Sanskrit)</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-500 bg-blue-50 hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <h3 className="font-bold text-base sm:text-lg mb-2 text-blue-800">Three-year Course</h3>
                  <p className="text-xs sm:text-sm text-gray-700 mb-3">For Sanskrit second language students</p>
                  <ul className="space-y-1 text-xs sm:text-sm text-gray-800">
                    <li>• B.A.O.L (Sanskrit)</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-500 bg-purple-50 sm:col-span-2 lg:col-span-1 hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <h3 className="font-bold text-base sm:text-lg mb-2 text-purple-800">Four-year Course</h3>
                  <p className="text-xs sm:text-sm text-gray-700 mb-3">For MPC Intermediate students</p>
                  <ul className="space-y-1 text-xs sm:text-sm text-gray-800">
                    <li>• B.Sc. (Honours) Computer Science</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Career Opportunities */}
        <Card className="shadow-xl border border-gray-200 bg-white animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl text-orange-700">
              <Award className="h-5 w-5 sm:h-6 sm:w-6 text-orange-600" />
              Career Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4 sm:mb-6 text-sm sm:text-base">
              Graduates of these courses are eligible for various prestigious positions:
            </p>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              <Card className="bg-blue-50 border-blue-200 hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <h3 className="font-bold text-base sm:text-lg mb-3 text-blue-800 flex items-center gap-2">
                    <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                    Government Positions
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-800">
                    <li>• VRO & Panchayat Secretary</li>
                    <li>• Police Constable & S.I</li>
                    <li>• Groups I, II, III, IV</li>
                    <li>• Central Government UPSC jobs</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200 hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <h3 className="font-bold text-base sm:text-lg mb-3 text-green-800 flex items-center gap-2">
                    <BookOpen className="h-4 w-4 sm:h-5 sm:w-5" />
                    Media & Education
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-800">
                    <li>• News Readers & Anchors</li>
                    <li>• Journalists & Reporters</li>
                    <li>• Translators & Teachers</li>
                    <li>• International opportunities for Sanskrit scholars</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
