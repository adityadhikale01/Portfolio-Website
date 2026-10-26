import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { contactService } from '../../services/contactService';
import Button from '../common/Button';

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  const validate = () => {
    const errs = {};

    if (!formData.name.trim()) {
      errs.name = 'Please provide your name.';
    } else if (formData.name.trim().length > 100) {
      errs.name = 'Name must be 100 characters or less.';
    }

    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }

    if (!formData.subject.trim()) {
      errs.subject = 'Please enter a subject.';
    } else if (formData.subject.trim().length > 150) {
      errs.subject = 'Subject must be 150 characters or less.';
    }

    if (!formData.message.trim()) {
      errs.message = 'Please write a message.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long.';
    } else if (formData.message.trim().length > 5000) {
      errs.message = 'Message cannot exceed 5000 characters.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
    if (status.type) {
      setStatus({ type: null, message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: null, message: '' });

    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      const response = await contactService.submitMessage(formData);

      if (response && response.success) {
        setStatus({
          type: 'success',
          message: response.message || 'Your message has been received.'
        });

        // Trigger celebratory confetti
        confetti({
          particleCount: 40,
          spread: 55,
          origin: { y: 0.7 },
          colors: ['#3F8210', '#121512', '#7E8B7F']
        });

        // Reset form
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          honeypot: ''
        });
      } else {
        throw new Error(response.message || 'Failed to submit transmission.');
      }
    } catch (err) {
      console.error('[ContactForm Error]:', err);
      setStatus({
        type: 'error',
        message: err.message || 'Failed to deliver transmission. Please verify your connection or try again shortly.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-[#E2E6DE] rounded-xl p-6 sm:p-8 shadow-sm">
      
      {/* Feedback alerts */}
      {status.type === 'success' && (
        <div className="mb-6 p-4 rounded bg-[#EBF5E1] border border-[#CBE5B1] flex items-start gap-3 text-xs">
          <CheckCircle2 className="w-4 h-4 text-[#3F8210] shrink-0 mt-0.5" />
          <div>
            <p className="font-mono font-semibold text-[#3F8210]">Transmission Confirmed</p>
            <p className="text-[#5A655B] mt-0.5">{status.message}</p>
          </div>
        </div>
      )}

      {status.type === 'error' && (
        <div className="mb-6 p-4 rounded bg-red-50 border border-red-200 flex items-start gap-3 text-xs">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-mono font-semibold text-red-600">Transmission Error</p>
            <p className="text-red-700 mt-0.5">{status.message}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        
        {/* Honeypot hidden input */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website-field">Website</label>
          <input
            id="website-field"
            type="text"
            name="honeypot"
            value={formData.honeypot}
            onChange={handleChange}
            tabIndex="-1"
            autoComplete="off"
          />
        </div>

        {/* Row 1: Name and Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-mono text-[#5A655B] mb-1.5 font-medium">
              Name <span className="text-[#3F8210]">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              disabled={loading}
              className={`w-full px-3 py-2 rounded bg-[#FBFBF9] border text-xs font-mono text-[#121512] placeholder-[#7E8B7F] focus:outline-none transition-colors ${
                errors.name
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#E2E6DE] focus:border-[#3F8210]'
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-[11px] font-mono text-red-500">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-xs font-mono text-[#5A655B] mb-1.5 font-medium">
              Email <span className="text-[#3F8210]">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="name@domain.com"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
              className={`w-full px-3 py-2 rounded bg-[#FBFBF9] border text-xs font-mono text-[#121512] placeholder-[#7E8B7F] focus:outline-none transition-colors ${
                errors.email
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#E2E6DE] focus:border-[#3F8210]'
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-[11px] font-mono text-red-500">{errors.email}</p>
            )}
          </div>
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="contact-subject" className="block text-xs font-mono text-[#5A655B] mb-1.5 font-medium">
            Subject <span className="text-[#3F8210]">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            placeholder="e.g. Engineering Role / Project Inquiry"
            value={formData.subject}
            onChange={handleChange}
            disabled={loading}
            className={`w-full px-3 py-2 rounded bg-[#FBFBF9] border text-xs font-mono text-[#121512] placeholder-[#7E8B7F] focus:outline-none transition-colors ${
              errors.subject
                ? 'border-red-500 focus:border-red-500'
                : 'border-[#E2E6DE] focus:border-[#3F8210]'
            }`}
          />
          {errors.subject && (
            <p className="mt-1 text-[11px] font-mono text-red-500">{errors.subject}</p>
          )}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="contact-message" className="block text-xs font-mono text-[#5A655B] mb-1.5 font-medium">
            Message <span className="text-[#3F8210]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows="5"
            placeholder="Describe your inquiry or engineering project..."
            value={formData.message}
            onChange={handleChange}
            disabled={loading}
            className={`w-full px-3 py-2 rounded bg-[#FBFBF9] border text-xs font-mono text-[#121512] placeholder-[#7E8B7F] focus:outline-none transition-colors resize-y ${
              errors.message
                ? 'border-red-500 focus:border-red-500'
                : 'border-[#E2E6DE] focus:border-[#3F8210]'
            }`}
          />
          <div className="flex justify-between items-center mt-1">
            {errors.message ? (
              <p className="text-[11px] font-mono text-red-500">{errors.message}</p>
            ) : <span />}
            <span className="text-[10px] font-mono text-[#7E8B7F]">
              {formData.message.length} / 5000 chars
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="md"
            loading={loading}
            icon={Send}
            iconPosition="right"
          >
            Send Transmission
          </Button>
        </div>

      </form>
    </div>
  );
};

export default ContactForm;
