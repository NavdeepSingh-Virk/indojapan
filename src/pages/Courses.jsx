import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BookOpen, 
  CheckCircle2, 
  GraduationCap, 
  Clock, 
  ArrowRight, 
  Phone,
  Calendar,
  Users,
  Award,
  Sparkles,
  Zap,
  ShieldCheck,
  FileCheck2
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { jlptLevels, natTestLevels, natTestInfo, contactInfo } from '../data/content';

export const Courses = ({ defaultCategory }) => {
  const location = useLocation();
  const [userTab, setUserTab] = useState(null);

  // Derive initial tab from props or route
  const routeTab = defaultCategory || (
    location.pathname.includes('/jlpt') ? 'jlpt' :
    location.pathname.includes('/nat') ? 'nat' : 'all'
  );

  const activeTab = userTab || routeTab;

  const handleTabChange = (tab) => {
    setUserTab(tab);
  };

  const seoConfig =
    routeTab === 'jlpt'
      ? {
          title: 'JLPT Coaching in Jalandhar (N5 to N1) | Japanese Language Classes in Punjab — IndoJapan',
          description:
            'Join top-rated JLPT Coaching in Jalandhar (N5 to N1) and Japanese Language Classes in Punjab at IndoJapan Japanese Language School. Offline & online batches.',
          keywords:
            'JLPT Coaching in Jalandhar, Japanese Language Classes in Punjab, Japanese Language Institute in Jalandhar, Study in Japan from India',
          canonical: 'https://www.indojapan.co.in/courses/jlpt'
        }
      : routeTab === 'nat'
      ? {
          title: 'NAT TEST Coaching Punjab (5Q to 1Q) | IndoJapan Japanese Language Institute Jalandhar',
          description:
            'Fast-track NAT TEST Coaching Punjab (5Q to 1Q) at IndoJapan Jalandhar. 6 exams yearly with 3-week results, 100% accepted for Japan Student Visa COE filing.',
          keywords:
            'NAT TEST Coaching Punjab, Japanese Language Classes in Punjab, JLPT Coaching in Jalandhar, Japan Student Visa Consultant Jalandhar',
          canonical: 'https://www.indojapan.co.in/courses/nat'
        }
      : {
          title: 'JLPT Coaching in Jalandhar & NAT TEST Coaching Punjab | IndoJapan Courses',
          description:
            'Structured Japanese Language Classes in Punjab offering JLPT Coaching in Jalandhar (N5–N1) and NAT TEST Coaching Punjab (5Q–1Q) for Study in Japan and SSW visas.',
          keywords:
            'JLPT Coaching in Jalandhar, NAT TEST Coaching Punjab, Japanese Language Classes in Punjab, Japanese Language Institute in Jalandhar',
          canonical: 'https://www.indojapan.co.in/courses'
        };

  return (
    <div className="bg-[#fafbfc] text-slate-800">
      <SEOHead
        title={seoConfig.title}
        description={seoConfig.description}
        keywords={seoConfig.keywords}
        canonical={seoConfig.canonical}
      />

      {/* Header Banner */}
      <section className="bg-white border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 text-xs sm:text-sm font-extrabold uppercase tracking-wider border border-red-200/80">
              <span className="font-bold">日本語コース • JLPT & NAT-TEST</span>
              <span className="text-red-300">•</span>
              <span>{contactInfo.headOffice} • Founder & CEO: {contactInfo.founder}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              JLPT Coaching in Jalandhar &amp; <span className="text-red-600 block sm:inline">NAT TEST Coaching Punjab</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-700 leading-relaxed font-normal">
              Structured <strong className="text-slate-900 font-bold">Japanese Language Classes in Punjab</strong> (JLPT N5〜N1 &amp; NAT-TEST 5Q〜1Q) designed for students aiming to <strong className="text-slate-900 font-bold">Study in Japan from India</strong>, obtain a Certificate of Eligibility (COE), or qualify for SSW careers.
            </p>
            
            {/* Quick Filter Navigation Buttons */}
            <div className="flex flex-wrap gap-2.5 pt-3">
              <button
                onClick={() => handleTabChange('all')}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'all'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>All Programs</span>
              </button>
              <button
                onClick={() => handleTabChange('jlpt')}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'jlpt'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200/60'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>JLPT (N5 – N1)</span>
              </button>
              <button
                onClick={() => handleTabChange('nat')}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'nat'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200/60'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>NAT-TEST (5Q – 1Q)</span>
              </button>
              <button
                onClick={() => handleTabChange('batches')}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'batches'
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/60'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>Batch Timings</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href={contactInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-sm sm:text-base font-bold flex items-center gap-2 shadow-xs transition-colors"
              >
                <span>WhatsApp for Course Batch Info</span>
              </a>
              <a
                href={`tel:${contactInfo.indiaPhone}`}
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm sm:text-base font-bold flex items-center gap-2 shadow-xs transition-colors"
              >
                <Phone className="w-4 h-4 text-red-400" />
                <span>Call {contactInfo.indiaPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overview of the 3 Writing Systems (Visible on All or when not filtered to specific subtab) */}
      {(activeTab === 'all' || activeTab === 'jlpt' || activeTab === 'nat') && (
        <section className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 text-xs sm:text-sm font-extrabold uppercase tracking-wider border border-red-200/80">
                Writing Systems
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-tight">
                The Three Scripts of the Japanese Language
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal max-w-3xl mx-auto">
                Japanese is written using a combination of three distinct scripts. Both JLPT and NAT-TEST assess mastery across Hiragana, Katakana, and Kanji.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Hiragana */}
              <div className="p-7 rounded-2xl bg-[#fafbfc] border-2 border-slate-200 space-y-3 shadow-2xs hover:border-red-400 hover:shadow-md transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black font-kanji text-red-600">ひらがな</span>
                  <span className="text-xs sm:text-sm font-mono font-bold px-2.5 py-1 rounded bg-slate-200 text-slate-800">46 Characters</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">Hiragana (平仮名)</h3>
                <p className="text-base text-slate-700 leading-relaxed font-normal">
                  The primary phonetic syllabary in Japanese. Every character represents a specific sound. Used for native Japanese words, grammatical particles, and verb/adjective inflections (okurigana).
                </p>
              </div>

              {/* Katakana */}
              <div className="p-7 rounded-2xl bg-[#fafbfc] border-2 border-slate-200 space-y-3 shadow-2xs hover:border-blue-400 hover:shadow-md transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black font-kanji text-slate-900">カタカナ</span>
                  <span className="text-xs sm:text-sm font-mono font-bold px-2.5 py-1 rounded bg-slate-200 text-slate-800">46 Characters</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">Katakana (片仮名)</h3>
                <p className="text-base text-slate-700 leading-relaxed font-normal">
                  A parallel phonetic syllabary with sharper, angular strokes. Used primarily to transcribe foreign loanwords, names of foreign people and countries, technical and scientific terms.
                </p>
              </div>

              {/* Kanji */}
              <div className="p-7 rounded-2xl bg-[#fafbfc] border-2 border-slate-200 space-y-3 shadow-2xs hover:border-emerald-400 hover:shadow-md transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black font-kanji text-slate-900">漢字</span>
                  <span className="text-xs sm:text-sm font-mono font-bold px-2.5 py-1 rounded bg-slate-200 text-slate-800">2,136 Joyo Kanji</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">Kanji (漢字)</h3>
                <p className="text-base text-slate-700 leading-relaxed font-normal">
                  Ideographic characters adapted from Chinese, where each character represents a distinct concept or meaning rather than just a sound. Essential for reading real-world Japanese texts.
                </p>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* JLPT Section */}
      {(activeTab === 'all' || activeTab === 'jlpt') && (
        <section id="jlpt" className="py-16 lg:py-22 bg-[#fafbfc] border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 text-xs sm:text-sm font-extrabold uppercase tracking-wider border border-red-200/80">
                JLPT • 日本語能力試験
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-tight">
                JLPT Coaching in Jalandhar (N5 to N1 Modules)
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal max-w-3xl mx-auto">
                The Japanese Language Proficiency Test is held twice a year (July & December) and is recognized globally by universities, employers, and immigration authorities.
              </p>
            </div>

            <div className="space-y-8">
              {jlptLevels.map((lvl) => (
                <div 
                  key={lvl.level}
                  className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  {/* Level Tag & Quick Stats */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-14 h-14 rounded-2xl bg-red-600 text-white font-black text-2xl flex items-center justify-center shadow-xs">
                        {lvl.level}
                      </span>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-black text-slate-900">{lvl.title}</h3>
                        <span className="inline-block px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs sm:text-sm font-extrabold uppercase tracking-wider border border-red-200/80 mt-1">
                          {lvl.badge}
                        </span>
                      </div>
                    </div>

                    <p className="text-base text-slate-700 leading-relaxed font-normal">
                      {lvl.description}
                    </p>

                    <div className="pt-2 grid grid-cols-3 gap-2.5 text-center">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <Clock className="w-4 h-4 mx-auto text-red-600 mb-1" />
                        <span className="text-xs text-slate-500 block font-bold uppercase">Hours</span>
                        <strong className="text-sm sm:text-base font-black text-slate-900">{lvl.studyHours}</strong>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <BookOpen className="w-4 h-4 mx-auto text-blue-600 mb-1" />
                        <span className="text-xs text-slate-500 block font-bold uppercase">Kanji</span>
                        <strong className="text-sm sm:text-base font-black text-slate-900">{lvl.kanjiCount}</strong>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <GraduationCap className="w-4 h-4 mx-auto text-emerald-600 mb-1" />
                        <span className="text-xs text-slate-500 block font-bold uppercase">Vocab</span>
                        <strong className="text-sm sm:text-base font-black text-slate-900">{lvl.vocabCount}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Skills Learned & Target Audience */}
                  <div className="lg:col-span-8 space-y-5 border-t lg:border-t-0 lg:border-l border-slate-200 lg:pl-8 pt-4 lg:pt-0">
                    <div className="space-y-3">
                      <h4 className="text-base font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-red-600" />
                        <span>Key Competencies Mastered</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base text-slate-700">
                        {lvl.skillsLearned.map((skill, idx) => (
                          <div key={idx} className="p-3.5 rounded-xl bg-[#fafbfc] border border-slate-200 flex items-start gap-2.5">
                            <span className="text-red-600 font-bold mt-0.5">•</span>
                            <span className="font-normal">{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200">
                      <div>
                        <span className="text-xs sm:text-sm text-slate-500 uppercase font-bold block">Recommended Target Audience:</span>
                        <strong className="text-base text-slate-900 font-semibold">{lvl.targetAudience}</strong>
                      </div>
                      <a
                        href={contactInfo.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm whitespace-nowrap transition-colors flex items-center gap-1.5 shrink-0"
                      >
                        <span>Inquire for {lvl.level} Batch</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* NAT-TEST Section */}
      {(activeTab === 'all' || activeTab === 'nat') && (
        <section id="nat" className="py-16 lg:py-22 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-800 text-xs sm:text-sm font-extrabold uppercase tracking-wider border border-amber-200/80">
                日本語 NAT-TEST • 6 Times A Year
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-tight">
                NAT TEST Coaching Punjab (5Q to 1Q Preparation)
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal max-w-3xl mx-auto">
                The Japanese NAT-TEST is conducted <strong className="text-slate-900 font-black">6 times every year</strong> with official results issued in just <strong className="text-amber-700 font-black">3 weeks</strong>. Fully accepted by Japanese immigration authorities for Certificate of Eligibility (COE) and Student Visas.
              </p>
            </div>

            {/* NAT-TEST Key Advantages */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
              {natTestInfo.advantages.map((adv, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-[#fafbfc] border-2 border-slate-200 hover:border-amber-400 hover:shadow-md transition-all space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-black mb-3">
                    {idx === 0 && <Calendar className="w-5 h-5" />}
                    {idx === 1 && <Zap className="w-5 h-5 text-amber-600" />}
                    {idx === 2 && <ShieldCheck className="w-5 h-5 text-emerald-600" />}
                    {idx === 3 && <FileCheck2 className="w-5 h-5 text-blue-600" />}
                  </div>
                  <h3 className="text-lg font-black text-slate-900">{adv.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{adv.desc}</p>
                </div>
              ))}
            </div>

            {/* Comparison Box: JLPT vs NAT-TEST */}
            <div className="mb-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-md">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-700 pb-5 mb-6">
                <div>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">Quick Comparison Guide</span>
                  <h3 className="text-xl sm:text-2xl font-black text-white mt-1">JLPT vs NAT-TEST: Which Should You Take?</h3>
                </div>
                <div className="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-bold">
                  Both 100% Recognized for Japan COE
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-xs text-slate-400 uppercase font-bold block">Exam Frequency</span>
                  <div className="font-bold text-white"><span className="text-red-400">JLPT:</span> 2x / yr (Jul, Dec)</div>
                  <div className="font-bold text-amber-300"><span className="text-amber-400">NAT:</span> 6x / yr (Every 2 mo)</div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-xs text-slate-400 uppercase font-bold block">Result Turnaround</span>
                  <div className="font-bold text-white"><span className="text-red-400">JLPT:</span> ~2 Months</div>
                  <div className="font-bold text-amber-300"><span className="text-amber-400">NAT:</span> ~3 Weeks (Fast-track)</div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-xs text-slate-400 uppercase font-bold block">Level Equivalence</span>
                  <div className="font-bold text-white">5Q = N5 | 4Q = N4</div>
                  <div className="font-bold text-amber-300">3Q = N3 | 2Q = N2 | 1Q = N1</div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-xs text-slate-400 uppercase font-bold block">Student Visa COE Filing</span>
                  <div className="font-bold text-white">Standard application cycle</div>
                  <div className="font-bold text-emerald-400">Ideal for intake deadlines</div>
                </div>
              </div>
            </div>

            {/* NAT-TEST Level Breakdown Cards */}
            <div className="space-y-8">
              {natTestLevels.map((lvl) => (
                <div 
                  key={lvl.level}
                  className="bg-[#fafbfc] rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  {/* Level Tag & Quick Stats */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-14 h-14 rounded-2xl bg-amber-600 text-white font-black text-2xl flex items-center justify-center shadow-xs">
                        {lvl.level.split(' ')[0]}
                      </span>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-black text-slate-900">{lvl.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-xs font-extrabold uppercase tracking-wider border border-amber-200">
                            {lvl.badge}
                          </span>
                          <span className="text-xs font-bold text-slate-500">
                            {lvl.jlptEquivalent}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-base text-slate-700 leading-relaxed font-normal">
                      {lvl.description}
                    </p>

                    <div className="pt-2 grid grid-cols-3 gap-2.5 text-center">
                      <div className="p-3 rounded-xl bg-white border border-slate-200">
                        <Clock className="w-4 h-4 mx-auto text-amber-600 mb-1" />
                        <span className="text-xs text-slate-500 block font-bold uppercase">Hours</span>
                        <strong className="text-sm sm:text-base font-black text-slate-900">{lvl.studyHours}</strong>
                      </div>
                      <div className="p-3 rounded-xl bg-white border border-slate-200">
                        <BookOpen className="w-4 h-4 mx-auto text-blue-600 mb-1" />
                        <span className="text-xs text-slate-500 block font-bold uppercase">Kanji</span>
                        <strong className="text-sm sm:text-base font-black text-slate-900">{lvl.kanjiCount}</strong>
                      </div>
                      <div className="p-3 rounded-xl bg-white border border-slate-200">
                        <GraduationCap className="w-4 h-4 mx-auto text-emerald-600 mb-1" />
                        <span className="text-xs text-slate-500 block font-bold uppercase">Vocab</span>
                        <strong className="text-sm sm:text-base font-black text-slate-900">{lvl.vocabCount}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Skills Learned & Target Audience */}
                  <div className="lg:col-span-8 space-y-5 border-t lg:border-t-0 lg:border-l border-slate-200 lg:pl-8 pt-4 lg:pt-0">
                    <div className="space-y-3">
                      <h4 className="text-base font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-amber-600" />
                        <span>Core Tested Competencies</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base text-slate-700">
                        {lvl.skillsLearned.map((skill, idx) => (
                          <div key={idx} className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-start gap-2.5">
                            <span className="text-amber-600 font-bold mt-0.5">•</span>
                            <span className="font-normal">{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-slate-200">
                      <div>
                        <span className="text-xs sm:text-sm text-slate-500 uppercase font-bold block">Recommended Candidate Profile:</span>
                        <strong className="text-base text-slate-900 font-semibold">{lvl.targetAudience}</strong>
                      </div>
                      <a
                        href={contactInfo.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm whitespace-nowrap transition-colors flex items-center gap-1.5 shrink-0 shadow-xs"
                      >
                        <span>Inquire for {lvl.level.split(' ')[0]} Batch</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 6 Annual Test Cycles */}
            <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-amber-50/60 border-2 border-amber-200">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
                6 Annual NAT-TEST Exam Cycles & Intake Alignments
              </h3>
              <p className="text-sm sm:text-base text-slate-700 mb-6 font-normal">
                IndoJapan prepares students for each bi-monthly cycle so you can match the specific COE filing deadline for your chosen Japan intake season:
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {natTestInfo.scheduleCycles.map((cycle, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white border border-amber-200 text-center space-y-1 shadow-2xs">
                    <span className="text-[11px] font-bold text-amber-700 block uppercase">{cycle.testCode}</span>
                    <strong className="text-base font-black text-slate-900 block">{cycle.month}</strong>
                    <span className="text-[11px] text-slate-500 block leading-tight">{cycle.idealFor}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>
      )}

      {/* Batch Formats and Schedules */}
      {(activeTab === 'all' || activeTab === 'batches') && (
        <section id="batches" className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 text-xs sm:text-sm font-extrabold uppercase tracking-wider border border-red-200/80">
                Offline & Online Classes • Monday to Saturday
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-tight">
                Japanese Language Classes in Punjab — Jalandhar Batch Schedules
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal max-w-2xl mx-auto">
                Classes are conducted Monday to Saturday both offline at our BMC Chowk campus in Jalandhar and live interactive online for students across Punjab. Sunday is off.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Morning Batch */}
              <div className="p-7 rounded-2xl bg-[#fafbfc] border-2 border-slate-200 space-y-4 hover:border-red-400 transition-colors shadow-2xs">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
                    <Clock className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs sm:text-sm font-bold">
                    Morning Batch
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">Morning Batch</h3>
                  <div className="text-lg font-black text-red-600 mt-0.5">
                    10:00 AM – 12:00 PM
                  </div>
                </div>
                <p className="text-base text-slate-700 leading-relaxed font-normal">
                  Daily 2-hour intensive Japanese training covering Hiragana, Katakana, Kanji, grammar, and listening. Ideal for 10+2 students, graduates, and visa applicants.
                </p>
                <div className="pt-3 border-t border-slate-200 space-y-2 text-sm sm:text-base">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Days:</span>
                    <strong className="text-slate-900 font-bold">Monday – Saturday</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Mode:</span>
                    <strong className="text-emerald-700 font-bold">Offline & Online</strong>
                  </div>
                </div>
              </div>

              {/* Afternoon Batch */}
              <div className="p-7 rounded-2xl bg-[#fafbfc] border-2 border-slate-200 space-y-4 hover:border-blue-400 transition-colors shadow-2xs">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                    <Users className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs sm:text-sm font-bold">
                    Afternoon Batch
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">Afternoon Batch</h3>
                  <div className="text-lg font-black text-blue-600 mt-0.5">
                    1:00 PM – 3:00 PM
                  </div>
                </div>
                <p className="text-base text-slate-700 leading-relaxed font-normal">
                  Daily 2-hour interactive sessions for rapid JLPT & NAT-TEST syllabus completion, conversation fluency, and embassy/college interview readiness.
                </p>
                <div className="pt-3 border-t border-slate-200 space-y-2 text-sm sm:text-base">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Days:</span>
                    <strong className="text-slate-900 font-bold">Monday – Saturday</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Mode:</span>
                    <strong className="text-emerald-700 font-bold">Offline & Online</strong>
                  </div>
                </div>
              </div>

              {/* Weekly Schedule & Delivery Mode */}
              <div className="p-7 rounded-2xl bg-[#fafbfc] border-2 border-slate-200 space-y-4 hover:border-emerald-400 transition-colors shadow-2xs">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs sm:text-sm font-bold">
                    Weekly Schedule
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">Class Schedule & Mode</h3>
                  <div className="text-lg font-black text-emerald-700 mt-0.5">
                    Mon – Sat (Sunday Off)
                  </div>
                </div>
                <p className="text-base text-slate-700 leading-relaxed font-normal">
                  Flexible learning delivery: Join offline classes in-person at our Jalandhar campus or attend live interactive online classes from anywhere.
                </p>
                <div className="pt-3 border-t border-slate-200 space-y-2 text-sm sm:text-base">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Classes:</span>
                    <strong className="text-slate-900 font-bold">Monday to Saturday</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Sunday:</span>
                    <strong className="text-red-600 font-bold">Off / Closed</strong>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="py-14 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-black text-white">Ready to Start Learning Japanese?</h3>
            <p className="text-base text-slate-300 font-normal">
              Visit our Jalandhar Head Office or connect with Founder & CEO {contactInfo.founder} for JLPT & NAT-TEST batch admissions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${contactInfo.indiaPhone}`}
              className="px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm sm:text-base font-bold flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call: {contactInfo.indiaPhoneDisplay}</span>
            </a>
            <Link
              to="/student-visa"
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm sm:text-base font-bold border border-slate-700 transition-colors"
            >
              Explore Student Visa Guide
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

