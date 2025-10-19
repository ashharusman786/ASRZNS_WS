import { Calendar, CheckCircle, Clock, FileText, UserCheck, Download, ExternalLink, IndianRupee } from 'lucide-react';
import { useState } from 'react';

export default function Admissions() {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isApplying, setIsApplying] = useState(false);

  const handleDownloadForm = () => {
    setIsDownloading(true);
    
    // Create a temporary anchor element
    const link = document.createElement('a');
    
    // Set the file path - since it's in the public folder, we can reference it directly
    link.href = '/admission-form.pdf';
    
    // Set the download attribute with a nice filename
    link.download = 'ASRZNS_Admission_Form.pdf';
    
    // Make the link open in a new tab as a fallback
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    
    // Add to document, trigger download, and clean up
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Log the download (you can replace this with analytics tracking)
    console.log('Admission form download initiated');
    
    // Reset the loading state after a short delay
    setTimeout(() => {
      setIsDownloading(false);
      showToast('Admission form downloaded successfully!');
    }, 1000);
    
    // Handle any potential errors
    link.onerror = () => {
      console.error('Failed to download the admission form');
      setIsDownloading(false);
      showToast('Failed to download. Please try again.', true);
    };
  };

  const handleApplyOnline = () => {
    setIsApplying(true);
  
    setTimeout(() => {
      window.open('https://forms.your-online-form-provider.com/your-form-id', '_blank');
      console.log('Redirected to online application');
      setIsApplying(false);
    }, 500);
  };

  // Show a toast notification
  const showToast = (message: string, isError = false) => {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg text-white font-medium ${
      isError ? 'bg-red-600' : 'bg-emerald-600'
    } animate-fade-in-up`;
    
    // Add message
    toast.textContent = message;
    
    // Add close button
    const closeBtn = document.createElement('button');
    closeBtn.textContent = '×';
    closeBtn.className = 'ml-4 text-xl font-bold hover:text-gray-200';
    closeBtn.onclick = () => document.body.removeChild(toast);
    toast.appendChild(closeBtn);
    
    // Add to DOM
    document.body.appendChild(toast);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (document.body.contains(toast)) {
        toast.classList.add('opacity-0', 'transition-opacity', 'duration-300');
        setTimeout(() => {
          if (document.body.contains(toast)) {
            document.body.removeChild(toast);
          }
        }, 300);
      }
    }, 5000);
  };
  const steps = [
    {
      number: '01',
      title: 'Inquiry & Registration',
      description: 'Visit school or contact us for admission details and register your interest',
    },
    {
      number: '02',
      title: 'Submit Application',
      description: 'Fill out the admission form with required documents and submit',
    },
    {
      number: '03',
      title: 'Entrance Assessment',
      description: 'Student appears for age-appropriate assessment and interview',
    },
    {
      number: '04',
      title: 'Admission Confirmation',
      description: 'Receive admission letter and complete fee payment to secure seat',
    },
  ];

  const documents = [
    'Birth Certificate (Original & Copy)',
    'Previous School Leaving Certificate',
    'Last Report Card/Marksheet',
    'Parent/Guardian Application',
    'Recent Passport Size Photographs (4 copies)',
  ];

  return (
    <section id="admissions" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Admissions
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Join our community of learners and experience quality education in a supportive environment
          </p>
        </div>

        <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl p-8 md:p-12 text-white mb-12 shadow-xl">
          <div className="flex items-center justify-center mb-6">
            <Calendar className="h-10 w-10 mr-4" />
            <h3 className="text-2xl md:text-3xl font-bold">Admissions Open for Session 2025-26</h3>
          </div>
          <p className="text-center text-emerald-100 text-lg mb-6">
            Limited seats available. Apply now to secure your child's future!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleDownloadForm}
              disabled={isDownloading}
              className={`flex items-center justify-center gap-2 px-8 py-3 rounded-lg font-semibold transition-all shadow-lg ${
                isDownloading 
                  ? 'bg-emerald-100 text-emerald-700 cursor-not-allowed' 
                  : 'bg-white text-emerald-600 hover:bg-emerald-50 hover:shadow-xl hover:-translate-y-0.5'
              }`}
            >
              {isDownloading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-emerald-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Downloading...
                </>
              ) : (
                <>
                  <Download className="h-5 w-5" />
                  Download Admission Form
                </>
              )}
            </button>
            <button 
              onClick={handleApplyOnline}
              disabled={isApplying}
              className={`flex items-center justify-center gap-2 px-8 py-3 rounded-lg font-semibold transition-all shadow-lg ${
                isApplying 
                  ? 'bg-amber-400 text-amber-800 cursor-not-allowed' 
                  : 'bg-amber-500 text-white hover:bg-amber-600 hover:shadow-xl hover:-translate-y-0.5'
              }`}
            >
              {isApplying ? (
                'Processing...'
              ) : (
                <>
                  <ExternalLink className="h-5 w-5" />
                  Apply Online
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8">
            Admission Process
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow h-full">
                  <div className="text-5xl font-bold text-emerald-100 mb-4">{step.number}</div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h4>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                  <CheckCircle className="h-6 w-6 text-emerald-600 mt-4" />
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-emerald-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gray-50 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <FileText className="h-8 w-8 text-emerald-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">Required Documents</h3>
            </div>
            <ul className="space-y-3">
              {documents.map((doc, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-emerald-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <IndianRupee className="h-8 w-8 text-amber-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">Fee Structure</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <span className="text-gray-700 font-semibold">Admission Fee</span>
                <span className="text-gray-900 font-bold">INR 1000</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <span className="text-gray-700 font-semibold">Monthly Tuition (Primary)</span>
                <span className="text-gray-900 font-bold">INR 300</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <span className="text-gray-700 font-semibold">Monthly Tuition (Middle)</span>
                <span className="text-gray-900 font-bold">INR 500</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <span className="text-gray-700 font-semibold">Monthly Tuition (Secondary)</span>
                <span className="text-gray-900 font-bold">INR 800</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-semibold">Annual Charges</span>
                <span className="text-gray-900 font-bold">INR 700</span>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                * Additional charges may apply for transport, uniform, and books
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Need Help?</h3>
          <p className="text-gray-600 mb-6">
            Our admissions team is here to assist you with any queries
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+92XXXXXXXXX"
              className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
            >
              Call: +91 XXX XXXXXXX
            </a>
            <a
              href="mailto:admissions@asrnschool.edu"
              className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors border-2 border-emerald-600"
            >
              Email: admissions@asrnschool.edu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
