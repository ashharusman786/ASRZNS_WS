import { Library, Cpu, Beaker, Dumbbell, Bus, Shield } from 'lucide-react';

export default function Facilities() {
  const facilities = [
    {
      icon: Library,
      title: 'Modern Library',
      description:
        'Well-stocked library with thousands of books, magazines, and digital resources to foster reading habits',
      color: 'emerald',
    },
    {
      icon: Cpu,
      title: 'Computer Lab',
      description:
        'State-of-the-art computer lab with latest hardware and software for digital literacy and programming',
      color: 'blue',
    },
    {
      icon: Beaker,
      title: 'Science Labs',
      description:
        'Fully equipped Physics, Chemistry, and Biology labs for hands-on experiments and practical learning',
      color: 'purple',
    },
    {
      icon: Dumbbell,
      title: 'Sports Facilities',
      description:
        'Indoor and outdoor sports facilities including playground, courts, and equipment for physical education',
      color: 'orange',
    },
    {
      icon: Bus,
      title: 'Transportation',
      description:
        'Safe and reliable school transport service covering multiple routes across the city',
      color: 'amber',
    },
    {
      icon: Shield,
      title: 'Safety & Security',
      description:
        'CCTV surveillance, trained security staff, and comprehensive safety protocols for student protection',
      color: 'red',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: string } = {
      emerald: 'bg-emerald-100 text-emerald-600',
      blue: 'bg-blue-100 text-blue-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600',
      amber: 'bg-amber-100 text-amber-600',
      red: 'bg-red-100 text-red-600',
    };
    return colors[color] || colors.emerald;
  };

  return (
    <section id="facilities" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            World-Class Facilities
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Our campus is equipped with modern facilities designed to provide a comprehensive learning experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {facilities.map((facility, index) => {
            const Icon = facility.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-8 hover:-translate-y-1"
              >
                <div className={`w-16 h-16 ${getColorClasses(facility.color)} rounded-full flex items-center justify-center mb-6`}>
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{facility.title}</h3>
                <p className="text-gray-600 leading-relaxed">{facility.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8">
            Campus Highlights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Learning Environment</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Spacious, well-ventilated classrooms</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Smart boards and projectors</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Comfortable furniture and lighting</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Eco-friendly green spaces</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Student Amenities</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Clean and hygienic washrooms</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Canteen with nutritious meals</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">First aid and medical facilities</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Prayer room and ablution area</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
