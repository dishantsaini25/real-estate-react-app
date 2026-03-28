import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitStatus('success');
    setFormData({ firstName: '', lastName: '', email: '', message: '' });
    setTimeout(() => setSubmitStatus(null), 3000);
  };

  const faqs = [
    { q: 'How do I list my property for sale?', a: 'Create an account, fill property details, upload photos. Our team reviews before going live.' },
    { q: 'How can I schedule a property visit?', a: 'Click "Schedule Visit" on the listing page. Our agent will contact you to confirm.' },
    { q: 'What documents are required to buy a property?', a: 'ID proof, address proof, income statements, and property agreement.' },
  ];

  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <>
      <section className="bg-gradient-to-r from-[#FF3C5F] to-[#FF6B8A] text-white py-16 md:py-20 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8"><h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Contact Us</h1><p className="text-lg text-white/90">We'd love to hear from you. Let's talk 👋</p></div>
      </section>

      <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-center mb-6">CONTACT US</h3>
              {submitStatus === 'success' && <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-center">Message sent successfully!</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-4"><input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF3C5F]" required /></div>
                <div className="mb-4"><input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF3C5F]" required /></div>
                <div className="mb-4"><input type="email" name="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF3C5F]" required /></div>
                <div className="mb-4"><textarea name="message" rows="5" placeholder="Message" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF3C5F]" required></textarea></div>
                <button type="submit" className="w-full bg-[#FF3C5F] text-white py-3 rounded-lg font-semibold hover:bg-opacity-90">Submit</button>
              </form>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-6">CONTACT DETAILS</h3>
              <div className="space-y-4"><p className="flex gap-3">📍 Vaishali Nagar, Jaipur, Rajasthan</p><p className="flex gap-3">📞 +91-9414173314</p><p className="flex gap-3">✉️ support@dreamestate.com</p><p className="flex gap-3">🕐 10:00 a.m - 9:00 p.m</p></div>
              <div className="mt-6"><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d34949.483927635534!2d75.72272771319259!3d26.910185051783774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db4f3b4184f5d%3A0x3e7a632300c249ab!2sVaishali%20Nagar%2C%20Jaipur%2C%20Rajasthan%20302021%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000" width="100%" height="250" style={{border:0, borderRadius:'10px'}} allowFullScreen loading="lazy"></iframe></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#FF3C5F] text-center mb-10">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm border overflow-hidden">
                <button onClick={() => setActiveFaq(activeFaq === i ? null : i)} className="w-full px-5 py-4 text-left flex justify-between items-center hover:bg-gray-50">
                  <span className="font-semibold">{faq.q}</span><span className="text-[#FF3C5F]">{activeFaq === i ? '▲' : '▼'}</span>
                </button>
                {activeFaq === i && <div className="px-5 pb-4"><p className="text-gray-600 text-sm">{faq.a}</p></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#FF3C5F] to-[#FF6B8A] text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-3">Still have questions?</h3>
          <p className="text-white/90 mb-6">Our team is here to help you with any queries.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+919999999999" className="inline-flex items-center justify-center gap-2 bg-white text-[#FF3C5F] px-6 py-3 rounded-full font-semibold hover:shadow-lg">📞 Call Now</a>
            <a href="mailto:support@dreamestate.com" className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-[#FF3C5F]">✉️ Email Us</a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;