import { useEffect, useState } from 'react';
import { Image as ImageIcon, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface GalleryImage {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  album: string;
}

export default function Gallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const { data, error } = await supabase
        .from('gallery')
        .select('*')
        .eq('is_featured', true)
        .order('display_order', { ascending: true })
        .limit(12);

      if (error) throw error;
      setImages(data || []);
    } catch (error) {
      console.error('Error fetching gallery:', error);
    } finally {
      setLoading(false);
    }
  };

  const albums = ['all', 'annual_day', 'sports', 'cultural', 'campus', 'other'];

  const filteredImages = filter === 'all'
    ? images
    : images.filter((img) => img.album === filter);

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">Loading gallery...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Photo Gallery
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Glimpses of our vibrant school life, events, and activities
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {albums.map((album) => (
            <button
              key={album}
              onClick={() => setFilter(album)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                filter === album
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-emerald-50'
              }`}
            >
              {album.replace('_', ' ').toUpperCase()}
            </button>
          ))}
        </div>

        {filteredImages.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl">
            <ImageIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No images available</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                onClick={() => setSelectedImage(image)}
                className="aspect-square bg-gradient-to-br from-emerald-100 to-amber-100 rounded-xl overflow-hidden cursor-pointer hover:shadow-xl transition-all hover:scale-105"
              >
                {image.image_url ? (
                  <img
                    src={image.image_url}
                    alt={image.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon className="h-12 w-12 text-emerald-600" />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {selectedImage && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-8 w-8" />
            </button>
            <div className="max-w-4xl w-full">
              <img
                src={selectedImage.image_url}
                alt={selectedImage.title}
                className="w-full rounded-lg"
              />
              <div className="bg-white p-4 rounded-b-lg">
                <h3 className="text-xl font-bold text-gray-900">{selectedImage.title}</h3>
                {selectedImage.description && (
                  <p className="text-gray-600 mt-2">{selectedImage.description}</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
