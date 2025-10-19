import { Quote } from 'lucide-react';

export default function PrincipalMessage() {
  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Founder's Message
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto"></div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/3 bg-gradient-to-br from-emerald-600 to-emerald-700 p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="w-40 h-40 bg-white rounded-full mx-auto mb-4 overflow-hidden border-4 border-white shadow-lg">
                  <img 
                    src="/founder-image.jpg" 
                    alt="Honorable Abu Sufiyan Khan, Founder"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback in case the image fails to load
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.style.display = 'none';
                      const fallback = document.createElement('div');
                      fallback.className = 'w-full h-full bg-gradient-to-br from-emerald-100 to-amber-100';
                      target.parentNode?.insertBefore(fallback, target);
                    }}
                  />
                </div>
                <h3 className="text-white font-bold text-xl mb-2">Honr. Abu Sufiyan Khan</h3>
                <p className="text-emerald-100">Founder</p>
              </div>
            </div>

            <div className="md:w-2/3 p-8 md:p-12">
              <Quote className="h-12 w-12 text-emerald-200 mb-4" />
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Welcome to Ayesha Siddiqua Rz Niswan School, where we are dedicated to nurturing young minds
                and shaping future leaders. Our institution stands as a beacon of excellence in education,
                combining traditional values with modern teaching methodologies.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                We believe that every student possesses unique talents and potential. Our mission is to provide
                a safe, supportive, and stimulating environment where girls can grow academically, socially,
                and spiritually.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Together with our dedicated faculty and supportive community, we are committed to empowering
                our students to become confident, compassionate, and capable individuals who will make positive
                contributions to society.
              </p>
              <div className="mt-8">
                <a
                  href="#about"
                  className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors"
                >
                  Read Full Message →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
