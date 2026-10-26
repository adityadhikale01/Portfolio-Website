import React from 'react';
import { Mail, MapPin, Clock, Github, Linkedin, MessageSquare, Terminal } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import ContactForm from '../components/contact/ContactForm';
import { profileConfig } from '../data/profileConfig';

export const ContactPage = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <PageHeader
        tag="COMMUNICATION CHANNEL"
        title="Get in Touch"
        subtitle="Have an engineering role, technical question, or project inquiry? Transmit a message directly or connect via professional networks."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Contact Form Column */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        {/* Contact Information & Channels Column */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Card: Availability & Status */}
          <div className="bg-[#111512] border border-[#252C26] rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B7F36B] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B7F36B]" />
              </span>
              <span className="font-mono text-xs text-[#B7F36B] font-semibold">
                CURRENT ENGAGEMENT STATUS
              </span>
            </div>

            <p className="text-sm text-[#F1F4EE] font-medium">
              {profileConfig.availability.statusText}
            </p>

            <div className="space-y-3 pt-3 border-t border-[#252C26]/70 text-xs font-mono text-[#9BA49B]">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#B7F36B] shrink-0" />
                <span>{profileConfig.availability.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#B7F36B] shrink-0" />
                <span>Typical response time: within 24 hours</span>
              </div>
            </div>
          </div>

          {/* Card: Direct Social Channels */}
          <div className="bg-[#111512] border border-[#252C26] rounded-xl p-6 space-y-4">
            <h3 className="font-mono text-xs text-[#616D62] uppercase tracking-wider">
              Network Profiles
            </h3>

            <div className="space-y-3 font-mono text-xs">
              <a
                href={profileConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-[#0B0D0C] border border-[#252C26] hover:border-[#B7F36B] flex items-center justify-between text-[#9BA49B] hover:text-[#F1F4EE] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-[#B7F36B]" />
                  <span>GitHub</span>
                </div>
                <span className="text-[10px] text-[#616D62] group-hover:text-[#B7F36B]">
                  [repositories] ↗
                </span>
              </a>

              <a
                href={profileConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-[#0B0D0C] border border-[#252C26] hover:border-[#B7F36B] flex items-center justify-between text-[#9BA49B] hover:text-[#F1F4EE] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-[#B7F36B]" />
                  <span>LinkedIn</span>
                </div>
                <span className="text-[10px] text-[#616D62] group-hover:text-[#B7F36B]">
                  [professional] ↗
                </span>
              </a>

              <div className="p-3 rounded-lg bg-[#0B0D0C] border border-[#252C26] flex items-center justify-between text-[#9BA49B]">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#B7F36B]" />
                  <span className="truncate max-w-[190px]">{profileConfig.socialLinks.email}</span>
                </div>
                <span className="text-[10px] text-[#616D62]">
                  [direct email]
                </span>
              </div>
            </div>
          </div>

          {/* Card: Verification Notice */}
          <div className="bg-[#111512] border border-[#252C26] rounded-xl p-5 font-mono text-xs text-[#616D62] space-y-2">
            <div className="flex items-center gap-2 text-[#9BA49B]">
              <Terminal className="w-3.5 h-3.5 text-[#B7F36B]" />
              <span>Anti-Spam & Rate Limiting Active</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              Submissions undergo IP rate limiting and server-side validation before persistence in MongoDB. No third-party ad trackers or sales scripts are present.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default ContactPage;
