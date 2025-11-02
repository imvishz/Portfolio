import React from "react";
import { Mail, Phone, Linkedin, Download } from "lucide-react";

const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center px-4 py-20 relative z-10"
    >
      <div className="max-w-6xl w-full text-center">
        {/* Section Title */}
        <h2 className="section-title bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
          &lt; Let&apos;s Connect /&gt;
        </h2>

        <p className="text-xl text-blue-100 mb-10">
          I&apos;m always open to discussing new projects, ideas, or
          opportunities.
        </p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <a
            href="mailto:imsvishnu16@gmail.com"
            className="card text-white hover:scale-[1.02] transition-transform"
          >
            <Mail size={28} className="mx-auto mb-3 text-cyan-400" />
            <div className="font-semibold">imsvishnu16@gmail.com</div>
            <div className="text-sm text-blue-100 mt-1">Email</div>
          </a>

          <a
            href="tel:+918870888070"
            className="card text-white hover:scale-[1.02] transition-transform"
          >
            <Phone size={28} className="mx-auto mb-3 text-cyan-400" />
            <div className="font-semibold">+91 - 8870888070</div>
            <div className="text-sm text-blue-100 mt-1">Phone</div>
          </a>

          <a
            href="https://www.linkedin.com/in/imvishz"
            target="_blank"
            rel="noreferrer"
            className="card text-white hover:scale-[1.02] transition-transform"
          >
            <Linkedin size={28} className="mx-auto mb-3 text-cyan-400" />
            <div className="font-semibold">Connect on LinkedIn</div>
            <div className="text-sm text-blue-100 mt-1">LinkedIn</div>
          </a>
        </div>

        {/* Download Resume */}

        <div className="flex justify-center">
          <a
            href="/Resume_2.pdf"
            download="Vishnu-Muthusubramani-Resume.pdf"
            className="btn-primary flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-white"
            aria-label="Download resume PDF"
          >
            <Download size={18} />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
