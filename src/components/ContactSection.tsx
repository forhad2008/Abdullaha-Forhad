import React, { useState } from 'react';
import { Mail, MessageCircle, ArrowUpRight, Copy, Check } from 'lucide-react';
import { DESIGNER_PROFILE, FOUNDRY_COLLECTION_URL } from '../data/typefacesData';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Typeface Licensing & Inquiries');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(null);

  const handleCopy = (value: string, field: 'email' | 'whatsapp') => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Alphaxen Font Lab] ${topic} — ${name || 'Inquiry'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply Email: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`
    );
    return `mailto:${DESIGNER_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = () => {
    const text = encodeURIComponent(
      `Hello Abdullaha Forhad,\n\nTopic: ${topic}\nName: ${name || 'Not specified'}\nEmail: ${email || 'Not specified'}\n\n${message || 'I would like to discuss a typography project or licensing inquiry.'}`
    );
    return `${DESIGNER_PROFILE.whatsappUrl}?text=${text}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-[#111111]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Verified Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#B32D1E] mb-3">
                07 · Direct Inquiries
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-[-0.025em] text-[#111111] text-balance">
                Let&apos;s Create Something Distinctive.
              </h2>
              <p className="mt-4 text-base text-[#595959] leading-[1.65]">
                For typeface inquiries, creative collaborations, licensing discussions, and
                professional opportunities, feel free to get in touch.
              </p>
            </div>

            {/* Verified Contact Methods Only */}
            <div className="border-t border-[#111111]/12 divide-y divide-[#111111]/10">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-xs font-mono text-[#595959]">Email</span>
                  <a
                    href={`mailto:${DESIGNER_PROFILE.email}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#B32D1E] transition-colors truncate"
                  >
                    <Mail className="w-4 h-4 shrink-0 text-[#595959]" aria-hidden="true" />
                    <span className="truncate">{DESIGNER_PROFILE.email}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(DESIGNER_PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="p-2.5 border border-[#111111]/15 hover:border-[#111111] text-[#525252] hover:text-[#111111] transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-[#B32D1E]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-xs font-mono text-[#595959]">WhatsApp Direct</span>
                  <a
                    href={DESIGNER_PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#B32D1E] transition-colors tabular-nums"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0 text-[#595959]" aria-hidden="true" />
                    <span>{DESIGNER_PROFILE.whatsappDisplay}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('+8801342900364', 'whatsapp')}
                  aria-label="Copy WhatsApp number"
                  className="p-2.5 border border-[#111111]/15 hover:border-[#111111] text-[#525252] hover:text-[#111111] transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'whatsapp' ? (
                    <Check className="w-4 h-4 text-[#B32D1E]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="py-4">
                <span className="block text-xs font-mono text-[#595959]">
                  Foundry Storefront &amp; Commercial Licensing
                </span>
                <a
                  href={FOUNDRY_COLLECTION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#B32D1E] transition-colors"
                >
                  <span>Alphaxen Font Lab on MyFonts</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Inquiry Composer */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#111111]/12 p-6 sm:p-10">
            {submitted ? (
              <div className="py-8 space-y-6">
                <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#B32D1E]">
                  Inquiry Prepared
                </p>
                <h3 className="font-display font-bold text-2xl text-[#111111]">
                  Choose how to send your message to Abdullaha Forhad
                </h3>
                <p className="text-sm text-[#595959] max-w-lg leading-relaxed">
                  Your inquiry details are formatted and ready. Continue directly via email or
                  WhatsApp to start the conversation.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF9F6] bg-[#111111] hover:bg-[#C93B2B] transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open Email Client</span>
                  </a>
                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#111111] border border-[#111111]/25 hover:border-[#111111] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-3 text-sm font-medium text-[#595959] hover:text-[#111111] transition-colors cursor-pointer"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-mono text-[#525252] mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name or studio"
                      className="w-full px-4 py-3 text-sm bg-[#FAF9F6] border border-[#111111]/15 focus:border-[#111111] focus:outline-none text-[#111111] placeholder-[#737373]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-mono text-[#525252] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@studio.com"
                      className="w-full px-4 py-3 text-sm bg-[#FAF9F6] border border-[#111111]/15 focus:border-[#111111] focus:outline-none text-[#111111] placeholder-[#737373]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-topic"
                    className="block text-xs font-mono text-[#525252] mb-2"
                  >
                    Subject
                  </label>
                  <select
                    id="inquiry-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-[#FAF9F6] border border-[#111111]/15 focus:border-[#111111] focus:outline-none text-[#111111]"
                  >
                    <option value="Typeface Licensing & Inquiries">
                      Typeface Licensing &amp; Inquiries
                    </option>
                    <option value="Custom Typeface Commission">Custom Typeface Commission</option>
                    <option value="Creative Collaboration">Creative Collaboration</option>
                    <option value="Creative Direction & Brand Typography">
                      Creative Direction &amp; Brand Typography
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-mono text-[#525252] mb-2"
                  >
                    Project or Licensing Details *
                  </label>
                  <textarea
                    id="inquiry-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your project scope, typeface interest, or collaboration details..."
                    className="w-full px-4 py-3 text-sm bg-[#FAF9F6] border border-[#111111]/15 focus:border-[#111111] focus:outline-none text-[#111111] placeholder-[#737373] resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="px-6 py-3.5 text-sm font-semibold text-[#FAF9F6] bg-[#111111] hover:bg-[#C93B2B] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Prepare Inquiry
                  </button>
                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#111111] border border-[#111111]/20 hover:border-[#111111] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
