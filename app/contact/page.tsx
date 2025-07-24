import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, MapPin, Mail, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
      <div className="text-center mb-8 sm:mb-12 animate-fade-in">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">Contact Us</h1>
        <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
          Get in touch with us for admissions, inquiries, or any other information
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
        {/* Contact Information */}
        <Card className="shadow-xl border border-gray-200 bg-white animate-fade-in">
          <CardHeader>
            <CardTitle className="text-xl sm:text-2xl text-blue-700">Get In Touch</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6">
            <div className="flex items-start gap-3 sm:gap-4 p-2 rounded-md hover:bg-blue-50 transition-colors">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-base sm:text-lg mb-1 text-gray-800">Phone</h3>
                <p className="text-gray-700 text-sm sm:text-base">+91 9299992995</p>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:gap-4 p-2 rounded-md hover:bg-green-50 transition-colors">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-base sm:text-lg mb-1 text-gray-800">Address</h3>
                <p className="text-gray-700 text-sm sm:text-base">
                  Sri Gorantla Venkanna Oriental College
                  <br />
                  Thimmasamudram, Prakasam District
                  <br />
                  Andhra Pradesh, India - 523185
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:gap-4 p-2 rounded-md hover:bg-purple-50 transition-colors">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-base sm:text-lg mb-1 text-gray-800">Email</h3>
                <p className="text-gray-700 text-sm sm:text-base">info@sgvocollege.edu.in</p>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:gap-4 p-2 rounded-md hover:bg-orange-50 transition-colors">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-base sm:text-lg mb-1 text-gray-800">Office Hours</h3>
                <p className="text-gray-700 text-sm sm:text-base">
                  Monday - Saturday: 9:00 AM - 5:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Links */}
        <Card className="shadow-xl border border-gray-200 bg-white animate-fade-in">
          <CardHeader>
            <CardTitle className="text-xl sm:text-2xl text-green-700">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <a
              href="https://forms.gle/gR4nRonSdhnNybLXA"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full p-3 sm:p-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-center font-semibold text-sm sm:text-base shadow-md"
            >
              Apply for Admission
            </a>

            <a
              href="https://forms.gle/hfHy5pezd2J4YH4e8"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full p-3 sm:p-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-center font-semibold text-sm sm:text-base shadow-md"
            >
              Alumni Registration
            </a>

            <div className="p-3 sm:p-4 bg-gray-100 rounded-lg border border-gray-200">
              <h3 className="font-semibold mb-2 text-sm sm:text-base text-gray-800">Admission Helpline</h3>
              <p className="text-gray-700 text-xs sm:text-sm">
                For admission related queries, call us during office hours or visit our campus.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Map Section */}
      <Card className="shadow-xl border border-gray-200 bg-white animate-fade-in">
        <CardHeader>
          <CardTitle className="text-xl sm:text-2xl text-center text-purple-700">Find Us Here</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full h-64 sm:h-80 md:h-96 rounded-lg overflow-hidden border border-gray-300">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15356.487838957044!2d80.23046054618746!3d15.797521957490027!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a5ae3727a63c9%3A0x5aa94caa4e9b4f79!2sThimmasamudram%2C%20Andhra%20Pradesh%20523185!5e0!3m2!1sen!2sin!4v1736161120460!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
