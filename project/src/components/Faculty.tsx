import { useEffect, useState } from 'react';
import { GraduationCap, Mail, Phone } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  qualification: string;
  experience_years: number;
  email: string | null;
  phone: string | null;
  photo_url: string | null;
  bio: string | null;
}

export default function Faculty() {
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      const { data, error } = await supabase
        .from('faculty')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setFaculty(data || []);
    } catch (error) {
      console.error('Error fetching faculty:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="faculty" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">Loading faculty...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="faculty" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Dedicated Faculty
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Meet our experienced and passionate educators committed to nurturing excellence
          </p>
        </div>

        {faculty.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <GraduationCap className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">Faculty information coming soon</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {faculty.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden hover:-translate-y-1"
              >
                <div className="h-48 bg-gradient-to-br from-emerald-100 to-amber-100 flex items-center justify-center">
                  {member.photo_url ? (
                    <img
                      src={member.photo_url}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center">
                      <GraduationCap className="h-16 w-16 text-emerald-600" />
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-emerald-600 font-semibold mb-2">{member.designation}</p>
                  <p className="text-gray-600 text-sm mb-3">{member.department}</p>
                  <div className="border-t border-gray-200 pt-3 mb-3">
                    <p className="text-sm text-gray-700 mb-2">
                      <span className="font-semibold">Qualification:</span> {member.qualification}
                    </p>
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Experience:</span> {member.experience_years} years
                    </p>
                  </div>
                  {member.bio && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{member.bio}</p>
                  )}
                  <div className="space-y-2">
                    {member.email && (
                      <div className="flex items-center text-sm text-gray-600">
                        <Mail className="h-4 w-4 mr-2 text-emerald-600" />
                        <a
                          href={`mailto:${member.email}`}
                          className="hover:text-emerald-600 transition-colors"
                        >
                          {member.email}
                        </a>
                      </div>
                    )}
                    {member.phone && (
                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="h-4 w-4 mr-2 text-emerald-600" />
                        <a
                          href={`tel:${member.phone}`}
                          className="hover:text-emerald-600 transition-colors"
                        >
                          {member.phone}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
