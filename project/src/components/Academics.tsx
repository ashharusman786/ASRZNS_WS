import { BookOpen, Users, Microscope, Globe, Calculator, Palette } from 'lucide-react';

export default function Academics() {
  const programs = [
    {
      icon: BookOpen,
      title: 'Primary Education',
      grades: 'Class 1-5',
      description: 'Foundation building with focus on basic literacy, numeracy, and social skills',
      color: 'emerald',
    },
    {
      icon: Users,
      title: 'Middle School',
      grades: 'Class 6-8',
      description: 'Comprehensive curriculum developing critical thinking and subject expertise',
      color: 'amber',
    },
    {
      icon: Microscope,
      title: 'Secondary Education',
      grades: 'Class 9-10',
      description: 'Advanced learning with board examination preparation and career guidance',
      color: 'emerald',
    },
  ];

  const subjects = [
    { icon: Calculator, name: 'Mathematics', color: 'bg-blue-100 text-blue-600' },
    { icon: Microscope, name: 'Science', color: 'bg-green-100 text-green-600' },
    { icon: BookOpen, name: 'English', color: 'bg-purple-100 text-purple-600' },
    { icon: Globe, name: 'Social Studies', color: 'bg-orange-100 text-orange-600' },
    { icon: BookOpen, name: 'Urdu', color: 'bg-pink-100 text-pink-600' },
    { icon: BookOpen, name: 'Islamiyat', color: 'bg-emerald-100 text-emerald-600' },
    {icon: BookOpen, name: 'Hindi', color: 'bg-orange-100 text-orange-600' },
    { icon: Palette, name: 'Arts', color: 'bg-yellow-100 text-yellow-600' }
  ];

  return (
    <section id="academics" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Academic Programs
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Our comprehensive curriculum is designed to nurture intellectual curiosity, critical thinking,
            and a lifelong love of learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8"
              >
                <div
                  className={`w-16 h-16 bg-${program.color}-100 rounded-full flex items-center justify-center mb-6 mx-auto`}
                >
                  <Icon className={`h-8 w-8 text-${program.color}-600`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">{program.title}</h3>
                <p className="text-emerald-600 font-semibold text-center mb-4">{program.grades}</p>
                <p className="text-gray-600 text-center">{program.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8">
            Subjects Offered
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {subjects.map((subject, index) => {
              const Icon = subject.icon;
              return (
                <div key={index} className="flex flex-col items-center">
                  <div className={`w-16 h-16 ${subject.color} rounded-full flex items-center justify-center mb-3`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <p className="text-gray-900 font-semibold text-center">{subject.name}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-amber-50 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-6">
            Teaching Methodology
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Student-Centered Learning</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Interactive and engaging classroom activities</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Hands-on learning experiences</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Project-based assignments</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Critical thinking development</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Holistic Development</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Character building and moral education</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Sports and physical education</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Arts and creative expression</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">Leadership and communication skills</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
