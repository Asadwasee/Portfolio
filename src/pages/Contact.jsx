import { useState } from "react";
import { Input } from "./Input";
import { Textarea } from "./Textarea";
import MapBackground from "./MapBackground";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      e.target.reset();
    }, 4000);
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gray-50 flex items-center justify-center pt-32 pb-20 px-4 sm:px-10 md:px-16">
      {/* Background Map - Full Screen */}
      <MapBackground />
      
      {/* Overlay for Map Readability */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] z-10"></div>

      <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col lg:flex-row bg-white/90 backdrop-blur-xl rounded-4xl shadow-2xl overflow-hidden border border-white/20">
        
        {/* LEFT SIDE: Contact Info (Hidden on mobile or top on mobile) */}
        <div className="w-full lg:w-5/12 bg-blue-600 p-8 md:p-12 text-white flex flex-col justify-between">
          <div>
            <span className="text-blue-200 uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Get in Touch</span>
            <h2 className="text-2xl md:text-3xl font-black leading-tight mb-6">
              Let’s build something <span className="italic text-blue-200">legendary.</span>
            </h2>
            <p className="text-blue-100/80 mb-10 text-lg">
              Have a vision? We have the tools to build it. Reach out and let's start the conversation.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-blue-200 uppercase font-bold tracking-tighter">Email Us</p>
                  <p className="text-lg font-medium">hello@agency.com</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-blue-200 uppercase font-bold tracking-tighter">Call Us</p>
                  <p className="text-lg font-medium">+92 300 1234567</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-blue-200 uppercase font-bold tracking-tighter">Visit Us</p>
                  <p className="text-lg font-medium">Gulberg III, Lahore, Pakistan</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: The Form */}
        <div className="w-full lg:w-7/12 p-8 md:p-16 bg-white relative">
          <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto lg:mx-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Input label="First Name" type="text" placeholder="Asad" required />
              <Input label="Last Name" type="text" placeholder="Ahmed" required />
            </div>

            <Input label="Email Address" type="email" placeholder="asad@example.com" required />
            
            <Textarea label="Project Details" placeholder="Briefly describe your project goals..." required />

            <button
              type="submit"
              className="w-full bg-black hover:bg-blue-600 text-white py-5 rounded-2xl font-bold uppercase text-xs tracking-[0.2em] transition-all duration-500 shadow-xl hover:shadow-blue-500/20 flex items-center justify-center gap-3 group"
            >
              Send Message
              <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>

          {/* Success Message Overlay */}
          <div className={`
              absolute inset-0 z-30 bg-white flex items-center justify-center p-8 text-center transition-all duration-700
              ${submitted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12 pointer-events-none"}
            `}>
            <div>
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                ✓
              </div>
              <h3 className="text-3xl font-black mb-2">Success!</h3>
              <p className="text-gray-500 text-lg">Your message has been received. <br/> We'll get back to you within 24 hours.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}