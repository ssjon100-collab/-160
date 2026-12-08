import React from 'react';
import { useSite } from '../../context/SiteContext';
import { Calendar, Clock, CheckCircle, ExternalLink, AlertCircle } from 'lucide-react';

export const ScheduleSection: React.FC = () => {
  const { schedule, setIsInquiryModalOpen } = useSite();

  const getStatusBadge = (status: '진행중' | '예정' | '마감') => {
    switch (status) {
      case '진행중':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#1b4d3e] text-white shadow-sm flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            진행중
          </span>
        );
      case '예정':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#eef5f2] text-[#1b4d3e] border border-[#1b4d3e]/20">
            예정
          </span>
        );
      case '마감':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-500 border border-slate-200">
            완료
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section id="schedule" className="relative py-24 bg-[#f6f8f7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e8f1ec] border border-[#1b4d3e]/20 text-[#1b4d3e] text-xs font-semibold mb-3">
            <Calendar className="w-3.5 h-3.5 text-[#1b4d3e]" />
            <span className="font-montserrat tracking-widest uppercase">SALES SCHEDULE</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111c18] tracking-tight mb-4">
            동탄그웬 160 <span className="text-[#1b4d3e]">공식 분양 일정</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-normal">
            주요 일정과 청약 절차를 확인하시고, 당첨을 위한 사전 준비를 차질 없이 진행하시기 바랍니다.
          </p>
        </div>

        {/* Timeline Horizontal/Vertical Grid */}
        <div className="relative mb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-3 sm:gap-4">
            {schedule.map((step, index) => {
              const isCurrent = step.status === '진행중';
              return (
                <div
                  key={step.id}
                  className={`rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 relative bg-white ${
                    isCurrent
                      ? 'border-2 border-[#1b4d3e] shadow-lg'
                      : step.highlight
                      ? 'border border-[#1b4d3e]/35 shadow-sm'
                      : 'border border-[#dce5df] opacity-90 hover:opacity-100'
                  }`}
                >
                  {/* Top Step Number & Status */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-cinzel text-xs font-bold text-slate-400">
                        STEP {String(index + 1).padStart(2, '0')}
                      </span>
                      {getStatusBadge(step.status)}
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-[#111c18] mb-2 leading-snug">
                      {step.title}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1b4d3e] mb-2">
                      <Clock className="w-3.5 h-3.5 text-[#1b4d3e] shrink-0" />
                      <span>{step.dateRange}</span>
                    </div>

                    <p className="text-[11px] text-slate-600 font-normal leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Foot indicator */}
                  {step.status === '마감' && (
                    <div className="mt-3 pt-2 border-t border-slate-100 text-[10px] text-slate-400 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-slate-400" />
                      <span>마감되었습니다</span>
                    </div>
                  )}
                  {step.status === '진행중' && (
                    <div className="mt-3 pt-2 border-t border-[#e5ece8] text-[10px] text-[#1b4d3e] font-semibold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1b4d3e]" />
                      <span>현재 접수 진행 중</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Schedule Helper Callout */}
        <div className="rounded-2xl bg-white border border-[#dce5df] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 shadow-sm">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-[#1b4d3e] shrink-0" />
            <div>
              <p className="font-semibold text-[#111c18]">청약홈(ApplyHome) 인터넷 청약 안내</p>
              <p className="text-slate-500 text-[11px]">
                공동인증서 또는 금융인증서, 네이버/토스/KB국민인증서를 사전 준비하시기 바랍니다.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setIsInquiryModalOpen(true)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#1b4d3e] hover:bg-[#143d30] text-white font-semibold text-xs transition-all shadow-sm active:scale-95 whitespace-nowrap"
            >
              청약 가이드 상담 신청
            </button>
            <a
              href="https://www.applyhome.co.kr"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-3.5 py-2.5 rounded-xl bg-[#f4f7f5] hover:bg-[#e5eee9] border border-[#d1ddd6] text-[#1b4d3e] font-medium text-xs transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <span>청약홈 바로가기</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
