import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

// PDF Template Component
const PDFTemplate = ({ data }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const calculateDuration = () => {
    if (!data.startDate || !data.endDate) return 0;
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div style={{
      width: '210mm',
      minHeight: '297mm',
      backgroundColor: '#ffffff',
      padding: '20mm',
      fontFamily: 'Arial, sans-serif',
      color: '#1f2937'
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #4f46e5 0%, #9333ea 100%)',
        padding: '30px',
        borderRadius: '12px',
        marginBottom: '30px',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: '36px',
          fontWeight: 'bold',
          color: '#ffffff',
          margin: '0 0 10px 0'
        }}>
          Travel Itinerary
        </h1>
        <p style={{
          fontSize: '18px',
          color: '#e0e7ff',
          margin: 0
        }}>
          {data.destination}
        </p>
      </div>

      {/* Trip Summary */}
      <div style={{
        backgroundColor: '#f3f4f6',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '25px',
        border: '2px solid #e5e7eb'
      }}>
        <h2 style={{
          fontSize: '20px',
          fontWeight: 'bold',
          color: '#4f46e5',
          marginTop: 0,
          marginBottom: '15px',
          borderBottom: '2px solid #4f46e5',
          paddingBottom: '8px'
        }}>
          Trip Summary
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div>
            <p style={{ margin: '5px 0', fontSize: '14px', color: '#6b7280' }}>
              <strong style={{ color: '#1f2937' }}>Duration:</strong> {calculateDuration()} days
            </p>
            <p style={{ margin: '5px 0', fontSize: '14px', color: '#6b7280' }}>
              <strong style={{ color: '#1f2937' }}>Start Date:</strong> {formatDate(data.startDate)}
            </p>
            <p style={{ margin: '5px 0', fontSize: '14px', color: '#6b7280' }}>
              <strong style={{ color: '#1f2937' }}>End Date:</strong> {formatDate(data.endDate)}
            </p>
          </div>
          <div>
            <p style={{ margin: '5px 0', fontSize: '14px', color: '#6b7280' }}>
              <strong style={{ color: '#1f2937' }}>Travelers:</strong> {data.travelers}
            </p>
            <p style={{ margin: '5px 0', fontSize: '14px', color: '#6b7280' }}>
              <strong style={{ color: '#1f2937' }}>Budget:</strong> ${data.budget}
            </p>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div style={{
        backgroundColor: '#ffffff',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '25px',
        border: '2px solid #e5e7eb'
      }}>
        <h2 style={{
          fontSize: '20px',
          fontWeight: 'bold',
          color: '#4f46e5',
          marginTop: 0,
          marginBottom: '15px',
          borderBottom: '2px solid #4f46e5',
          paddingBottom: '8px'
        }}>
          Contact Information
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div>
            <p style={{ margin: '5px 0', fontSize: '14px', color: '#6b7280' }}>
              <strong style={{ color: '#1f2937' }}>Name:</strong> {data.name}
            </p>
            <p style={{ margin: '5px 0', fontSize: '14px', color: '#6b7280' }}>
              <strong style={{ color: '#1f2937' }}>Email:</strong> {data.email}
            </p>
          </div>
          <div>
            <p style={{ margin: '5px 0', fontSize: '14px', color: '#6b7280' }}>
              <strong style={{ color: '#1f2937' }}>Phone:</strong> {data.phone}
            </p>
          </div>
        </div>
      </div>

      {/* Travel Details */}
      <div style={{
        backgroundColor: '#f3f4f6',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '25px',
        border: '2px solid #e5e7eb'
      }}>
        <h2 style={{
          fontSize: '20px',
          fontWeight: 'bold',
          color: '#4f46e5',
          marginTop: 0,
          marginBottom: '15px',
          borderBottom: '2px solid #4f46e5',
          paddingBottom: '8px'
        }}>
          Travel Details
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div>
            <p style={{ margin: '5px 0', fontSize: '14px', color: '#6b7280' }}>
              <strong style={{ color: '#1f2937' }}>Accommodation:</strong> {data.accommodation}
            </p>
          </div>
          <div>
            <p style={{ margin: '5px 0', fontSize: '14px', color: '#6b7280' }}>
              <strong style={{ color: '#1f2937' }}>Transportation:</strong> {data.transportation}
            </p>
          </div>
        </div>
      </div>

      {/* Activities */}
      {data.activities && (
        <div style={{
          backgroundColor: '#ffffff',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '25px',
          border: '2px solid #e5e7eb'
        }}>
          <h2 style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#4f46e5',
            marginTop: 0,
            marginBottom: '15px',
            borderBottom: '2px solid #4f46e5',
            paddingBottom: '8px'
          }}>
            Planned Activities
          </h2>
          <p style={{
            margin: 0,
            fontSize: '14px',
            color: '#4b5563',
            lineHeight: '1.6'
          }}>
            {data.activities}
          </p>
        </div>
      )}

      {/* Special Requests */}
      {data.specialRequests && (
        <div style={{
          backgroundColor: '#fef3c7',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '25px',
          border: '2px solid #fbbf24'
        }}>
          <h2 style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#d97706',
            marginTop: 0,
            marginBottom: '15px',
            borderBottom: '2px solid #d97706',
            paddingBottom: '8px'
          }}>
            Special Requests
          </h2>
          <p style={{
            margin: 0,
            fontSize: '14px',
            color: '#78350f',
            lineHeight: '1.6'
          }}>
            {data.specialRequests}
          </p>
        </div>
      )}

      {/* Footer */}
      <div style={{
        marginTop: '40px',
        paddingTop: '20px',
        borderTop: '2px solid #e5e7eb',
        textAlign: 'center'
      }}>
        <p style={{
          margin: '5px 0',
          fontSize: '12px',
          color: '#9ca3af'
        }}>
          Generated on {new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
        <p style={{
          margin: '5px 0',
          fontSize: '12px',
          color: '#9ca3af'
        }}>
          Have a wonderful journey!
        </p>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    startDate: '',
    endDate: '',
    budget: '',
    travelers: '',
    accommodation: '',
    transportation: '',
    activities: '',
    specialRequests: ''
  });
  
  const [isGenerating, setIsGenerating] = useState(false);
  const pdfRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generatePDF = async () => {
    setIsGenerating(true);
    
    // Wait for PDF template to render
    setTimeout(async () => {
      try {
        const element = pdfRef.current;
        const canvas = await html2canvas(element, {
          scale: 2,
          useCORS: true,
          logging: false,
          windowWidth: element.scrollWidth,
          windowHeight: element.scrollHeight
        });

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4'
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
        const imgX = (pdfWidth - imgWidth * ratio) / 2;
        const imgY = 0;

        pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
        pdf.save('travel-itinerary.pdf');
        
        setIsGenerating(false);
      } catch (error) {
        console.error('Error generating PDF:', error);
        setIsGenerating(false);
        alert('Error generating PDF. Please try again.');
      }
    }, 100);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    generatePDF();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-10">
            <h1 className="text-4xl font-bold text-white text-center mb-2">
              Travel Itinerary Generator
            </h1>
            <p className="text-indigo-100 text-center text-lg">
              Plan your perfect journey with us
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Personal Information Section */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-indigo-200">
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    placeholder="+1 234 567 8900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Travelers *
                  </label>
                  <input
                    type="number"
                    name="travelers"
                    value={formData.travelers}
                    onChange={handleChange}
                    required
                    min="1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    placeholder="2"
                  />
                </div>
              </div>
            </div>

            {/* Trip Details Section */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-indigo-200">
                Trip Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Destination *
                  </label>
                  <input
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    placeholder="Paris, France"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Budget (USD) *
                  </label>
                  <input
                    type="number"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    required
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    placeholder="5000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date *
                  </label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  />
                </div>
              </div>
            </div>

            {/* Preferences Section */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-indigo-200">
                Preferences
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Accommodation Type *
                  </label>
                  <select
                    name="accommodation"
                    value={formData.accommodation}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  >
                    <option value="">Select accommodation</option>
                    <option value="Hotel">Hotel</option>
                    <option value="Resort">Resort</option>
                    <option value="Airbnb">Airbnb</option>
                    <option value="Hostel">Hostel</option>
                    <option value="Villa">Villa</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transportation *
                  </label>
                  <select
                    name="transportation"
                    value={formData.transportation}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  >
                    <option value="">Select transportation</option>
                    <option value="Flight">Flight</option>
                    <option value="Train">Train</option>
                    <option value="Car Rental">Car Rental</option>
                    <option value="Bus">Bus</option>
                    <option value="Cruise">Cruise</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Additional Details Section */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-indigo-200">
                Additional Details
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Planned Activities
                  </label>
                  <textarea
                    name="activities"
                    value={formData.activities}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    placeholder="Sightseeing, museums, dining, adventure sports..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Special Requests
                  </label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    placeholder="Dietary restrictions, accessibility needs, special occasions..."
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-4 px-6 rounded-lg hover:from-indigo-700 hover:to-purple-700 transform hover:scale-[1.02] transition duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? 'Generating PDF...' : 'Get Itinerary'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Hidden PDF Template */}
      <div style={{ position: 'absolute', left: '-9999px', top: 0 }}>
        <div ref={pdfRef}>
          <PDFTemplate data={formData} />
        </div>
      </div>
    </div>
  );
}

export default App;
