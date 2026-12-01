import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ShieldCheck, 
  Phone, 
  UserCheck,
  Globe,
  BookOpen,
  Users,
  GraduationCap,
  MapPin
} from 'lucide-react';
import { YoutubeIcon, FacebookIcon, InstagramIcon } from '../components/SocialIcons';
import { SEOHead } from '../components/SEOHead';
import { contactInfo } from '../data/content';

export const About = () => {
  return (
    <div className="bg-[#fafbfc] text-slate-800">
      <SEOHead 
        title="About IndoJapan | Japanese Language Institute in Jalandhar, Punjab"
        description="Meet Founder & CEO NAVDEEP VIRK at IndoJapan, a premier Japanese Language Institute in Jalandhar offering Japanese Language Classes in Punjab and Japan visa guidance."
        keywords="Japanese Language Institute in Jalandhar, Japanese Language Classes in Punjab, Japan Student Visa Consultant Jalandhar, Study in Japan from India"
        canonical="https://www.indojapan.co.in/about"
      />

      {/* Header Banner */}
      <section className="bg-white border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 text-xs sm:text-sm font-extrabold uppercase tracking-wider border border-red-200/80">
              <span className="font-bold">インド日本学園 • 学校案内</span>
              <span className="text-red-300">•</span>
              <span>{contactInfo.headOffice}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              About IndoJapan <span className="text-red-600 block sm:inline">Japanese Language Institute in Jalandhar</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
              Founded and led by <strong>{contactInfo.founder}</strong> (Founder &amp; CEO), who lived in Japan and studied at an accredited Nihongo Gakkou. Now based at our Jalandhar, Punjab Head Office, we provide <strong>Japanese Language Classes in Punjab</strong> and trusted support as a <strong>Japan Student Visa Consultant Jalandhar</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="py-12 lg:py-16 bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Message Column */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/30 text-red-400 text-xs sm:text-sm font-extrabold uppercase tracking-wider border border-red-500/40">
                <UserCheck className="w-4 h-4" />
                <span>Founder & Leadership • 代表メッセージ</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                Founder & CEO: {contactInfo.founder}
              </h2>
              <div className="space-y-3 text-slate-200 text-base leading-relaxed font-normal">
                <p>
                  "Having lived in Japan and completed my Japanese language education directly from an accredited <strong>Nihongo Gakkou (日本語学校)</strong>, I experienced the student journey firsthand. Now living in India, I guide students through transparent Japanese language training (JLPT & NAT-TEST) and legitimate admissions to Japan."
                </p>
                <p>
                  "With our Head Office in Jalandhar, Punjab and our branch in Fukuoka, Japan (<strong>福岡営業所</strong>), we support our students from basic language learning to their arrival in Japan."
                </p>
              </div>

              {/* Contact Pills */}
              <div className="pt-2 flex flex-wrap items-center gap-4 text-sm sm:text-base font-bold">
                <a
                  href={`tel:${contactInfo.indiaPhone}`}
                  className="flex items-center gap-2 text-white hover:text-red-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-red-500" />
                  <span>Jalandhar Office: {contactInfo.indiaPhone}</span>
                </a>

                <a
                  href={contactInfo.japanOffice.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-300 hover:text-sky-400 transition-colors"
                  title="WhatsApp Fukuoka Japan Office"
                >
                  <Globe className="w-4 h-4 text-sky-400" />
                  <span>Fukuoka Office: {contactInfo.japanPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Founder Photo Card */}
            <div className="lg:col-span-4 bg-white/5 border border-white/10 rounded-3xl p-6 text-center space-y-3.5">
              <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border-2 border-red-500 mx-auto shadow-2xl bg-slate-800">
                <img
                  src="/images/navdeepvirk/n3.jpeg"
                  alt={`Founder & CEO ${contactInfo.founder} - IndoJapan Japanese Language School`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white">{contactInfo.founder}</h3>
                <span className="text-xs sm:text-sm text-red-400 font-extrabold uppercase tracking-wider block mt-0.5">
                  FOUNDER & CEO
                </span>
                
                {/* Clean Status Badges */}
                <div className="mt-2.5 flex flex-col gap-1.5 items-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-300 text-xs font-bold border border-emerald-800/60">
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Studied at Nihongo Gakkou (Japan)</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-bold border border-slate-700">
                    <MapPin className="w-3.5 h-3.5 text-red-400" />
                    <span>Lived in Japan • Now in India</span>
                  </span>
                </div>

                <a 
                  href={contactInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-400 hover:text-white block mt-2 font-mono transition-colors"
                >
                  {contactInfo.domain}
                </a>
              </div>

              {/* Social Channels */}
              <div className="pt-1 flex justify-center gap-2.5">
                <a
                  href={contactInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 hover:opacity-90 text-white transition-opacity"
                  title="Instagram"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4 h-4 text-white" />
                </a>
                <a
                  href={contactInfo.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white transition-colors"
                  title="YouTube"
                  aria-label="YouTube"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
                <a
                  href={contactInfo.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                  title="Facebook"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Mission Story Section */}
      <section className="py-14 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Content Column */}
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 text-xs sm:text-sm font-extrabold uppercase tracking-wider border border-red-200/80">
                Our Mission
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Authentic Japanese Language Education & Visa Guidance
              </h2>
              <div className="space-y-3 text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                <p>
                  <strong>IndoJapan Japanese Language School</strong> was founded in Jalandhar to provide structured Japanese language preparation (JLPT & NAT-TEST) and transparent student visa guidance for Japan.
                </p>
                <p>
                  Having studied in Japan directly from a Nihongo Gakkou, our leadership ensures students receive factual information regarding course curricula, language requirements, part-time work rules, and living in Japan.
                </p>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base text-slate-800 font-bold">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                  <span>JLPT N5 to N1 & NAT-TEST Coaching</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                  <span>Japanese Language School Admissions</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                  <span>Certificate of Eligibility (COE) Filing</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                  <span>Direct Mentorship from {contactInfo.founder}</span>
                </div>
              </div>
            </div>

            {/* School Campus Photo */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-white w-full max-w-md">
                <img
                  src="/images/indojapanhome.jpeg"
                  alt="IndoJapan Japanese Language School Jalandhar Head Office"
                  className="w-full h-auto object-contain block"
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-14 lg:py-18 bg-[#fafbfc] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 text-xs sm:text-sm font-extrabold uppercase tracking-wider border border-red-200/80">
              Our Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Values That Guide Us
            </h2>
            <p className="text-base text-slate-700 font-normal">
              Clear, transparent, and language-focused education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
              <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-black text-slate-900">Truthful Guidance</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Clear, realistic advice on Japanese immigration standards, language prerequisites, and study costs with zero false promises.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
              <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center font-bold">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-black text-slate-900">Language-First Approach</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Solid foundation in Hiragana, Katakana, Kanji, grammar, and practical conversation to ensure student success in Japan.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
              <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-black text-slate-900">Student Support</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Assistance from initial consultation and document preparation in Jalandhar to guidance through our Fukuoka, Japan office.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Banner */}
      <section className="py-12 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-black text-white">Have Questions About Studying in Japan?</h3>
            <p className="text-sm sm:text-base text-slate-300 font-normal">
              Connect with Founder & CEO {contactInfo.founder} at our Jalandhar Head Office.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${contactInfo.indiaPhone}`}
              className="px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm sm:text-base font-bold flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call: {contactInfo.indiaPhone}</span>
            </a>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm sm:text-base font-bold border border-slate-700"
            >
              Office Directions
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
