import { Target, Eye, Heart, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About Our School
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Established with a vision to provide quality education to young women, Ayesha Siddiqua Rz Niswan School
            has been a cornerstone of educational excellence in the community for years.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="bg-gradient-to-br from-emerald-50 to-white p-8 rounded-2xl shadow-lg">
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 bg-emerald-600 rounded-full flex items-center justify-center mr-4">
                <Target className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To provide a nurturing and intellectually stimulating environment that empowers young women to achieve
              academic excellence, develop strong moral character, and become confident leaders who contribute
              positively to society.
            </p>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-white p-8 rounded-2xl shadow-lg">
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mr-4">
                <Eye className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To be recognized as a leading educational institution that cultivates well-rounded individuals equipped
              with knowledge, skills, and values to excel in their academic pursuits and make meaningful contributions
              to their communities.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-50 to-white p-8 md:p-12 rounded-2xl shadow-lg mb-12">
          <div className="flex items-center justify-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-amber-600 rounded-full flex items-center justify-center mr-4">
              <Heart className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">Our Core Values</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-emerald-600">E</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Excellence</h4>
              <p className="text-gray-600 text-sm">
                Striving for the highest standards in academics and character
              </p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-amber-600">I</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Integrity</h4>
              <p className="text-gray-600 text-sm">
                Upholding honesty, ethics, and moral principles
              </p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-emerald-600">R</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Respect</h4>
              <p className="text-gray-600 text-sm">
                Valuing diversity, dignity, and individual differences
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 p-8 md:p-12 rounded-2xl shadow-xl text-white">
          <div className="flex items-center justify-center mb-8">
            <Award className="h-12 w-12 mr-4" />
            <h3 className="text-2xl md:text-3xl font-bold">Our Achievements</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">25+</div>
              <div className="text-emerald-100">Years of Excellence</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">800+</div>
              <div className="text-emerald-100">Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">30+</div>
              <div className="text-emerald-100">Dedicated Teachers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-emerald-100">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
