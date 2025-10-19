import { Clock, Phone, MapPin, Bell } from 'lucide-react';

export default function QuickInfo() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-emerald-50 to-white rounded-lg border-l-4 border-emerald-600">
            <Bell className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-gray-900 mb-1">Admissions Open</h3>
              <p className="text-sm text-gray-600">Session 2025-26</p>
              <a href="#admissions" className="text-sm text-emerald-600 font-semibold hover:underline">
                Apply Now →
              </a>
            </div>
          </div>

          <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-amber-50 to-white rounded-lg border-l-4 border-amber-500">
            <Clock className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-gray-900 mb-1">School Timings</h3>
              <p className="text-sm text-gray-600">10:00 AM - 3:00 PM</p>
              <p className="text-xs text-gray-500">Monday - Saturday</p>
            </div>
          </div>

          <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-emerald-50 to-white rounded-lg border-l-4 border-emerald-600">
            <Phone className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-gray-900 mb-1">Contact Us</h3>
              <p className="text-sm text-gray-600">+91 XXX XXXXXXX</p>
              <p className="text-xs text-gray-500">info@asrnschool.edu</p>
            </div>
          </div>

          <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-amber-50 to-white rounded-lg border-l-4 border-amber-500">
            <MapPin className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-gray-900 mb-1">Location</h3>
              <p className="text-sm text-gray-600">Uttar Pradesh India</p>
              <a href="#contact" className="text-sm text-amber-600 font-semibold hover:underline">
                Get Directions →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
