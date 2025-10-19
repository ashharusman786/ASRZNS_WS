import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function AddFacultyForm({ onFacultyAdded }: { onFacultyAdded: () => void }) {
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    department: '',
    qualification: '',
    experience_years: '',
    email: '',
    phone: '',
    bio: '',
  });
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'experience_years' ? parseInt(value) || 0 : value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhotoFile(e.target.files[0]);
    }
  };

  const uploadPhoto = async (file: File) => {
    // Check file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      throw new Error('File size should be less than 5MB');
    }

    // Check file type
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      throw new Error('Only JPG, JPEG, and PNG files are allowed');
    }

    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
    const filePath = `faculty/${fileName}`;

    try {
      // Check if the bucket exists, create if it doesn't
      const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
      
      if (bucketError) throw bucketError;
      
      const bucketExists = buckets?.some(bucket => bucket.name === 'faculty-photos');
      
      if (!bucketExists) {
        const { error: createBucketError } = await supabase.storage.createBucket('faculty-photos', {
          public: true,
          allowedMimeTypes: ['image/jpeg', 'image/png', 'image/jpg'],
          fileSizeLimit: 5 * 1024 * 1024, // 5MB
        });
        
        if (createBucketError) throw createBucketError;
      }

      // Upload the file
      const { error: uploadError } = await supabase.storage
        .from('faculty-photos')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      // Get the public URL
      const { data: { publicUrl } } = supabase.storage
        .from('faculty-photos')
        .getPublicUrl(filePath);

      if (!publicUrl) {
        throw new Error('Failed to get public URL for the uploaded file');
      }

      return publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setUploadProgress(0);
    
    // Basic validation
    if (!photoFile) {
      setError('Please select a photo');
      return;
    }
    
    // Additional form validation
    if (!formData.name || !formData.designation || !formData.department || !formData.qualification) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setIsUploading(true);
      
      // 1. Upload the photo first with progress tracking
      setUploadProgress(30);
      let photoUrl;
      try {
        photoUrl = await uploadPhoto(photoFile);
      } catch (uploadError) {
        console.error('Upload error:', uploadError);
        throw new Error(`Failed to upload photo: ${uploadError.message}`);
      }
      
      setUploadProgress(70);
      
      // 2. Add faculty record with photo URL
      const { data, error } = await supabase
        .from('faculty')
        .insert([
          { 
            ...formData,
            photo_url: photoUrl,
            display_order: 999 // You might want to update this
          }
        ])
        .select();

      if (error) {
        // If there's an error, try to delete the uploaded photo
        if (photoUrl) {
          try {
            const photoPath = photoUrl.split('/').pop();
            await supabase.storage
              .from('faculty-photos')
              .remove([`faculty/${photoPath}`]);
          } catch (cleanupError) {
            console.error('Error cleaning up uploaded photo:', cleanupError);
          }
        }
        throw error;
      }
      
      setUploadProgress(100);
      setSuccess('Faculty member added successfully!');
      setFormData({
        name: '',
        designation: '',
        department: '',
        qualification: '',
        experience_years: '',
        email: '',
        phone: '',
        bio: '',
      });
      setPhotoFile(null);
      
      // Notify parent component to refresh faculty list
      if (onFacultyAdded) {
        onFacultyAdded();
      }
      
    } catch (err: any) {
      console.error('Error adding faculty:', err);
      setError(err.message || 'Failed to add faculty member');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Faculty Member</h2>
      
      {error && (
        <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-md">
          {error}
        </div>
      )}
      
      {success && (
        <div className="mb-4 p-4 bg-green-50 text-green-700 rounded-md">
          {success}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Designation *</label>
            <input
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Department *</label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Qualification *</label>
            <input
              type="text"
              name="qualification"
              value={formData.qualification}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Years of Experience *</label>
            <input
              type="number"
              name="experience_years"
              value={formData.experience_years}
              onChange={handleChange}
              min="0"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-2 md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Bio</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-2 md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">
              Faculty Photo *
              <span className="ml-1 text-xs text-gray-500">(JPG, PNG, max 5MB)</span>
            </label>
            <div className="mt-1 flex items-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                required
                className="block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-md file:border-0
                  file:text-sm file:font-semibold
                  file:bg-emerald-50 file:text-emerald-700
                  hover:file:bg-emerald-100"
              />
            </div>
            {photoFile && (
              <div className="mt-2">
                <p className="text-sm text-gray-600">Selected: {photoFile.name}</p>
                <div className="mt-1 w-32 h-32 bg-gray-100 rounded-md overflow-hidden">
                  <img 
                    src={URL.createObjectURL(photoFile)} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="pt-4">
          <button
            type="submit"
            disabled={isUploading}
            className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${isUploading ? 'bg-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500`}
          >
            {isUploading ? 'Adding Faculty...' : 'Add Faculty Member'}
          </button>
        </div>
      </form>
    </div>
  );
}
