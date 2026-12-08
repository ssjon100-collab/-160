import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { Sparkles, Check, ChevronRight, Crown } from 'lucide-react';

export const PremiumSection: React.FC = () => {
  const { premiums, theme, setIsInquiryModalOpen } = useSite();
  const [selectedId, setSelectedId] = useState<string | null>(premiums[0]?.id || null);

  return (
    <section id="premium" className="relative py-24 bg-white overflow-hidden">
      {/* Subtle botanical glow */}
      <div
        className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full blur-[150px] opacity-10 pointer-events-none"
        style={{ backgroundColor: theme.accentColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#eef5f2] border border-[#1b4d3e]/20 text-[#1b4d3e] text-xs font-semibold mb-3">
            <Crown className="w-3.5 h-3.5 text-[#1b4d3e]" />
            <span className="font-montserrat tracking-widest uppercase">PREMIUM 6 VALUE</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111c18] tracking-tight mb-4">
            동탄그웬 160이 선사하는 <span className="text-[#1b4d3e]">6가지 독보적 프리미엄</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-normal">
            교통, 자연, 공간, 서비스, 미래 비전까지—어디서도 경험하지 못한 하이엔드 주거의 정점을 완성합니다.
          </p>
        </div>

        {/* 6 Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {premiums.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`group relative rounded-2xl overflow-hidden bg-white transition-all duration-300 flex flex-col cursor-pointer border ${
                  isSelected
                    ? 'border-[#1b4d3e] ring-1 ring-[#1b4d3e]/20 shadow-lg'
                    : 'border-[#dce5df] hover:border-[#1b4d3e]/50 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Image Header */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25" />

                  {/* Number Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="font-cinzel text-xl font-black text-white px-3 py-1 rounded-lg bg-[#1b4d3e]/90 backdrop-blur-md shadow-sm">
                      {item.number}
                    </span>
                  </div>

                  {/* Tag */}
                  <div className="absolute top-4 right-4">
                    <span className="text-[11px] font-semibold text-[#1b4d3e] px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#1b4d3e]/20 shadow-sm">
                      {item.tag}
                    </span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#111c18] group-hover:text-[#1b4d3e] transition-colors mb-1.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#1b4d3e] mb-3">
                      {item.subtitle}
                    </p>
                    <p className="text-xs text-slate-600 font-normal leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Bullet details */}
                  <div className="pt-4 border-t border-[#e5ece8] space-y-2">
                    {item.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-[11px] text-slate-700">
                        <Check className="w-3.5 h-3.5 text-[#1b4d3e] shrink-0 mt-0.5" />
                        <span className="leading-tight">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Callout Banner */}
        <div className="rounded-2xl p-6 sm:p-8 bg-[#f4f7f5] border border-[#d1ddd6] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-xl bg-[#1b4d3e] flex items-center justify-center text-white shrink-0 mx-auto md:mx-0 shadow-sm">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-[#111c18]">
                단 160분만 누릴 수 있는 하이퍼엔드 라이프를 경험하세요
              </h4>
              <p className="text-xs text-slate-600 mt-1">
                VIP 사전 관람을 신청하시면 전담 마스터와의 1:1 프리미엄 상담이 제공됩니다.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsInquiryModalOpen(true)}
            className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-[#1b4d3e] hover:bg-[#143d30] text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 shrink-0 active:scale-95"
          >
            <span>VIP 사전 관람 예약 신청</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
