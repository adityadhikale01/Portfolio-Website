import React from 'react';
import { Mail, MapPin, Clock, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import ContactForm from '../components/contact/ContactForm';
import { profileConfig } from '../data/profileConfig';

export const ContactPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <PageHeader
        tag="CONTACT"
        title="Initiate a Conversation"
        subtitle="Have an engineering opportunity, technical inquiry, or collaborative project? Send a transmission or connect through professional networks."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Form Column */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        {/* Sidebar Info Column */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Availability Brief */}
          <div className="bg-white border border-[#E2E6DE] rounded-xl p-6 space-y-3 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#3F8210] animate-pulse" />
              <span className="font-mono text-xs text-[#3F8210] font-semibold">
                CURRENT STATUS
              </span>
            </div>

            <p className="text-sm font-medium text-[#121512]">
              {profileConfig.availability.statusText}
            </p>

            <div className="space-y-2 pt-2 border-t border-[#E2E6DE] text-xs font-mono text-[#5A655B]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#7E8B7F]" />
                <span>{profileConfig.availability.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#7E8B7F]" />
                <span>Typical response time: within 24 hours</span>
              </div>
            </div>
          </div>

          {/* Direct Channels */}
          <div className="bg-white border border-[#E2E6DE] rounded-xl p-6 space-y-3 shadow-sm">
            <span className="font-mono text-[10px] text-[#7E8B7F] uppercase tracking-wider block font-medium">
              CHANNELS
            </span>

            <div className="space-y-2 text-xs font-mono">
              <a
                href={profileConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded bg-[#FBFBF9] border border-[#E2E6DE] hover:border-[#CBD2C5] text-[#5A655B] hover:text-[#121512] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Github className="w-4 h-4 text-[#3F8210]" />
                  <span>GitHub</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#7E8B7F]" />
              </a>

              <a
                href={profileConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded bg-[#FBFBF9] border border-[#E2E6DE] hover:border-[#CBD2C5] text-[#5A655B] hover:text-[#121512] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-[#3F8210]" />
                  <span>LinkedIn</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#7E8B7F]" />
              </a>

              <div className="flex items-center justify-between p-2.5 rounded bg-[#FBFBF9] border border-[#E2E6DE] text-[#5A655B]">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#3F8210]" />
                  <span className="truncate max-w-[180px]">{profileConfig.socialLinks.email}</span>
                </div>
                <span className="text-[10px] text-[#7E8B7F]">Direct</span>
              </div>
            </div>
          </div>

          {/* Anti-Spam & Backend Notice */}
          <div className="text-[11px] font-mono text-[#7E8B7F] leading-relaxed px-1">
            // Submissions are secured via express-rate-limit and stored directly in MongoDB. No tracking pixels or third-party cookies.
          </div>

        </div>

      </div>

    </div>
  );
};

export default ContactPage;
