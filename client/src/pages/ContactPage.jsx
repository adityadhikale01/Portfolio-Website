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
          <div className="bg-[#111512] border border-[#252C26] rounded-xl p-6 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B7F36B] animate-pulse" />
              <span className="font-mono text-xs text-[#B7F36B] font-semibold">
                CURRENT STATUS
              </span>
            </div>

            <p className="text-sm font-medium text-[#F1F4EE]">
              {profileConfig.availability.statusText}
            </p>

            <div className="space-y-2 pt-2 border-t border-[#252C26] text-xs font-mono text-[#9BA49B]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#616D62]" />
                <span>{profileConfig.availability.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#616D62]" />
                <span>Response time: within 24 hours</span>
              </div>
            </div>
          </div>

          {/* Direct Channels */}
          <div className="bg-[#111512] border border-[#252C26] rounded-xl p-6 space-y-3">
            <span className="font-mono text-[10px] text-[#616D62] uppercase tracking-wider block">
              CHANNELS
            </span>

            <div className="space-y-2 text-xs font-mono">
              <a
                href={profileConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded bg-[#0B0D0C] border border-[#252C26] hover:border-[#39443A] text-[#9BA49B] hover:text-[#F1F4EE] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Github className="w-4 h-4 text-[#B7F36B]" />
                  <span>GitHub</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#616D62]" />
              </a>

              <a
                href={profileConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded bg-[#0B0D0C] border border-[#252C26] hover:border-[#39443A] text-[#9BA49B] hover:text-[#F1F4EE] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-[#B7F36B]" />
                  <span>LinkedIn</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#616D62]" />
              </a>

              <div className="flex items-center justify-between p-2 rounded bg-[#0B0D0C] border border-[#252C26] text-[#9BA49B]">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#B7F36B]" />
                  <span className="truncate max-w-[180px]">{profileConfig.socialLinks.email}</span>
                </div>
                <span className="text-[10px] text-[#616D62]">Direct</span>
              </div>
            </div>
          </div>

          {/* Anti-Spam & Backend Notice */}
          <div className="text-[11px] font-mono text-[#616D62] leading-relaxed px-1">
            // Submissions are secured via express-rate-limit and stored directly in MongoDB. No tracking pixels or third-party cookies.
          </div>

        </div>

      </div>

    </div>
  );
};

export default ContactPage;
