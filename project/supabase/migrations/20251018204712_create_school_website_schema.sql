/*
  # Ayesha Siddiqua Rz Niswan School Website Database Schema

  ## Overview
  This migration creates the complete database structure for the school website,
  including tables for announcements, events, faculty, gallery, and downloads.

  ## New Tables

  ### 1. announcements
  Stores school notices, circulars, and important announcements
  - `id` (uuid, primary key)
  - `title` (text) - Announcement title
  - `content` (text) - Announcement content/description
  - `category` (text) - Type: exam, meeting, holiday, result, general
  - `priority` (text) - Priority: high, medium, low
  - `publish_date` (timestamptz) - When to publish
  - `expiry_date` (timestamptz) - Optional expiry date
  - `attachment_url` (text) - Optional PDF/document link
  - `is_active` (boolean) - Visibility status
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. events
  Stores school events, activities, and programs
  - `id` (uuid, primary key)
  - `title` (text) - Event name
  - `description` (text) - Event details
  - `event_date` (timestamptz) - When the event occurs
  - `event_type` (text) - Type: annual_day, sports, cultural, academic, other
  - `location` (text) - Event venue
  - `image_url` (text) - Event banner/image
  - `is_featured` (boolean) - Show on homepage
  - `is_past` (boolean) - Past or upcoming
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 3. faculty
  Stores teacher and staff information
  - `id` (uuid, primary key)
  - `name` (text) - Full name
  - `designation` (text) - Role/position
  - `department` (text) - Subject/department
  - `qualification` (text) - Educational qualifications
  - `experience_years` (integer) - Years of experience
  - `email` (text) - Contact email
  - `phone` (text) - Contact phone
  - `photo_url` (text) - Profile photo
  - `bio` (text) - Short biography
  - `display_order` (integer) - Order on faculty page
  - `is_active` (boolean) - Visibility status
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 4. gallery
  Stores photo gallery images and albums
  - `id` (uuid, primary key)
  - `title` (text) - Image/album title
  - `description` (text) - Image description
  - `image_url` (text) - Image URL
  - `album` (text) - Album category: annual_day, sports, cultural, campus, other
  - `event_date` (timestamptz) - When photo was taken
  - `display_order` (integer) - Order in gallery
  - `is_featured` (boolean) - Show on homepage
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 5. downloads
  Stores downloadable documents and resources
  - `id` (uuid, primary key)
  - `title` (text) - Document title
  - `description` (text) - Document description
  - `category` (text) - Type: prospectus, syllabus, timetable, form, circular, other
  - `file_url` (text) - Download link
  - `file_size` (text) - File size (e.g., "2.5 MB")
  - `file_type` (text) - File extension (pdf, doc, etc.)
  - `download_count` (integer) - Track downloads
  - `is_active` (boolean) - Visibility status
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 6. contact_submissions
  Stores contact form submissions
  - `id` (uuid, primary key)
  - `name` (text) - Sender name
  - `email` (text) - Sender email
  - `phone` (text) - Contact number
  - `subject` (text) - Message subject
  - `message` (text) - Message content
  - `status` (text) - Status: new, read, replied
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Public read access for announcements, events, faculty, gallery, downloads
  - Authenticated-only write access (for admin panel)
  - Contact submissions are insert-only for public
*/

-- Create announcements table
CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  category text NOT NULL DEFAULT 'general',
  priority text NOT NULL DEFAULT 'medium',
  publish_date timestamptz NOT NULL DEFAULT now(),
  expiry_date timestamptz,
  attachment_url text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  event_date timestamptz NOT NULL,
  event_type text NOT NULL DEFAULT 'other',
  location text,
  image_url text,
  is_featured boolean NOT NULL DEFAULT false,
  is_past boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create faculty table
CREATE TABLE IF NOT EXISTS faculty (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  designation text NOT NULL,
  department text NOT NULL,
  qualification text NOT NULL,
  experience_years integer DEFAULT 0,
  email text,
  phone text,
  photo_url text,
  bio text,
  display_order integer DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create gallery table
CREATE TABLE IF NOT EXISTS gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  image_url text NOT NULL,
  album text NOT NULL DEFAULT 'other',
  event_date timestamptz DEFAULT now(),
  display_order integer DEFAULT 0,
  is_featured boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create downloads table
CREATE TABLE IF NOT EXISTS downloads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  category text NOT NULL DEFAULT 'other',
  file_url text NOT NULL,
  file_size text,
  file_type text NOT NULL DEFAULT 'pdf',
  download_count integer DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE faculty ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE downloads ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for announcements
CREATE POLICY "Anyone can view active announcements"
  ON announcements FOR SELECT
  USING (is_active = true AND publish_date <= now() AND (expiry_date IS NULL OR expiry_date > now()));

CREATE POLICY "Authenticated users can manage announcements"
  ON announcements FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for events
CREATE POLICY "Anyone can view events"
  ON events FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage events"
  ON events FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for faculty
CREATE POLICY "Anyone can view active faculty"
  ON faculty FOR SELECT
  USING (is_active = true);

CREATE POLICY "Authenticated users can manage faculty"
  ON faculty FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for gallery
CREATE POLICY "Anyone can view gallery"
  ON gallery FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage gallery"
  ON gallery FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for downloads
CREATE POLICY "Anyone can view active downloads"
  ON downloads FOR SELECT
  USING (is_active = true);

CREATE POLICY "Authenticated users can manage downloads"
  ON downloads FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for contact_submissions
CREATE POLICY "Anyone can submit contact forms"
  ON contact_submissions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view contact submissions"
  ON contact_submissions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update contact submissions"
  ON contact_submissions FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_announcements_active ON announcements(is_active, publish_date);
CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date);
CREATE INDEX IF NOT EXISTS idx_events_featured ON events(is_featured);
CREATE INDEX IF NOT EXISTS idx_faculty_active ON faculty(is_active, display_order);
CREATE INDEX IF NOT EXISTS idx_gallery_album ON gallery(album);
CREATE INDEX IF NOT EXISTS idx_gallery_featured ON gallery(is_featured);
CREATE INDEX IF NOT EXISTS idx_downloads_category ON downloads(category, is_active);
CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_submissions(status, created_at);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers for updated_at
CREATE TRIGGER update_announcements_updated_at BEFORE UPDATE ON announcements
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_faculty_updated_at BEFORE UPDATE ON faculty
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_gallery_updated_at BEFORE UPDATE ON gallery
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_downloads_updated_at BEFORE UPDATE ON downloads
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();