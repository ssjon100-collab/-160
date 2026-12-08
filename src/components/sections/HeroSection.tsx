import React from 'react';
import { useSite } from '../../context/SiteContext';
import { ChevronRight, Sparkles, Phone, ArrowDown, Shield, Award } from 'lucide-react';
import { HeroInteractiveBackground } from './HeroInteractiveBackground';

export const HeroSection: React.FC = () => {
  const { content, theme, setIsInquiryModalOpen } = useSite();
  const { hero } = content;

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-white">
      {/* Background Hero Image with Crisp White Botanical Veil & Forest Green Radiance */}
      <div className="absolute inset-0 z-0">
        <img
          src={hero.backgroundImage}
          alt={theme.logoText}
          className="w-full h-full object-cover object-center opacity-20 scale-105 transform"
        />
        {/* Clean white architectural overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-white" />
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] rounded-full blur-[140px] opacity-15 pointer-events-none"
          style={{ backgroundColor: theme.accentColor }}
        />
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
      </div>

      {/* Subtle Interactive Architectural Background Layer */}
      <HeroInteractiveBackground accentColor={theme.accentColor} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        {/* Top Eyebrow & VIP status badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#eef5f2] border border-[#1b4d3e]/20 text-[#1b4d3e] text-xs font-semibold mb-6 shadow-sm">
          <span className="inline-flex rounded-full h-2 w-2 bg-[#1b4d3e]" />
          <span className="text-[#111c18] font-bold tracking-wide">{hero.badgeText}</span>
          <span className="w-1 h-1 rounded-full bg-[#1b4d3e]/40" />
          <span className="tracking-wider uppercase font-montserrat text-[#1b4d3e]/80 text-[11px]">{hero.eyebrow}</span>
        </div>

        {/* Main Catchy Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#111c18] tracking-tight leading-[1.15] mb-6">
          <span className="block font-light text-slate-700">{hero.title}</span>
          <span
            className="block mt-2 font-bold bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(135deg, #0f2e24 10%, ${theme.accentColor} 55%, #2d6a4f 100%)`,
            }}
          >
            {hero.titleHighlight}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed font-normal mb-10">
          {hero.subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-16">
          <button
            onClick={() => setIsInquiryModalOpen(true)}
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group hover:scale-[1.02] active:scale-95"
            style={{
              background: `linear-gradient(135deg, ${theme.accentColor}, #12382c)`,
              boxShadow: `0 10px 25px -5px ${theme.accentColor}44`,
            }}
          >
            <span>{hero.ctaPrimaryText}</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => scrollToSection('#units')}
            className="w-full sm:w-auto px-7 py-4 rounded-xl text-sm font-semibold text-[#1b4d3e] bg-white hover:bg-[#eef5f2] border border-[#1b4d3e]/30 hover:border-[#1b4d3e] transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2"
          >
            <span>{hero.ctaSecondaryText}</span>
          </button>

          <a
            href={`tel:${content.contact.phone.replace(/[^0-9]/g, '')}`}
            className="w-full sm:w-auto px-6 py-4 rounded-xl text-sm font-semibold text-[#111c18] bg-[#f4f7f5] hover:bg-[#e8f0eb] border border-[#dce5df] hover:border-[#1b4d3e]/40 transition-all flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4 text-[#1b4d3e]" />
            <span>대표문의 {content.contact.phone}</span>
          </a>
        </div>

        {/* Stats Cards */}
        <div className={`grid gap-3 sm:gap-4 mx-auto ${hero.stats.length === 3 ? 'grid-cols-1 sm:grid-cols-3 max-w-4xl' : 'grid-cols-2 lg:grid-cols-4 max-w-5xl'}`}>
          {hero.stats.map((stat, idx) => {
            const renderStatIcon = () => {
              if (idx === 0) return <Award className="w-3.5 h-3.5 text-[#1b4d3e]" />;
              if (idx === 1) return <Shield className="w-3.5 h-3.5 text-[#1b4d3e]" />;
              if (idx === 2) return <Sparkles className="w-3.5 h-3.5 text-[#1b4d3e]" />;
              return <Sparkles className="w-3.5 h-3.5 text-[#2d6a4f]" />;
            };

            return (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-white/95 backdrop-blur-md text-left relative overflow-hidden group border border-[#dce5df] hover:border-[#1b4d3e]/45 shadow-sm hover:shadow-md transition-all"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-[#1b4d3e]/5 rounded-full blur-xl group-hover:bg-[#1b4d3e]/10 transition-colors" />
                <div className="text-[11px] font-semibold text-[#1b4d3e] mb-1 flex items-center justify-between">
                  <span>{stat.label}</span>
                  {renderStatIcon()}
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#111c18] font-cinzel mb-1 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-600 font-normal leading-snug">
                  {stat.desc}
                </div>
              </div>
            );
          })}
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => scrollToSection('#overview')}
            className="flex flex-col items-center gap-1.5 text-xs text-slate-500 hover:text-[#1b4d3e] transition-colors group"
            aria-label="아래로 스크롤"
          >
            <span className="text-[11px] font-montserrat tracking-widest uppercase">DISCOVER MORE</span>
            <ArrowDown className="w-4 h-4 animate-bounce text-[#1b4d3e]" />
          </button>
        </div>
      </div>
    </section>
  );
};
