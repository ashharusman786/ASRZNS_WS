import { useEffect, useState } from 'react';
import { Download, FileText, Calendar, File } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface DownloadItem {
  id: string;
  title: string;
  description: string | null;
  category: string;
  file_url: string;
  file_size: string | null;
  file_type: string;
  download_count: number;
}

export default function Downloads() {
  const [downloads, setDownloads] = useState<DownloadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    fetchDownloads();
  }, []);

  const fetchDownloads = async () => {
    try {
      const { data, error } = await supabase
        .from('downloads')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDownloads(data || []);
    } catch (error) {
      console.error('Error fetching downloads:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { value: 'all', label: 'All Documents' },
    { value: 'prospectus', label: 'Prospectus' },
    { value: 'syllabus', label: 'Syllabus' },
    { value: 'timetable', label: 'Timetable' },
    { value: 'form', label: 'Forms' },
    { value: 'circular', label: 'Circulars' },
    { value: 'other', label: 'Other' },
  ];

  const filteredDownloads = filter === 'all'
    ? downloads
    : downloads.filter((item) => item.category === filter);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'prospectus':
        return FileText;
      case 'syllabus':
        return FileText;
      case 'timetable':
        return Calendar;
      case 'form':
        return File;
      default:
        return FileText;
    }
  };

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">Loading downloads...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Downloads
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Access important documents, forms, and resources
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setFilter(category.value)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                filter === category.value
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-emerald-50'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {filteredDownloads.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <Download className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No documents available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDownloads.map((item) => {
              const Icon = getCategoryIcon(item.category);
              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-all p-6 hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                      <Icon className="h-6 w-6 text-emerald-600" />
                    </div>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full uppercase">
                      {item.file_type}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  {item.description && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
                  )}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    {item.file_size && <span>{item.file_size}</span>}
                    <span>{item.download_count} downloads</span>
                  </div>
                  <a
                    href={item.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </a>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
