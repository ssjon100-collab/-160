import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { Layers, CheckCircle2, Eye, Compass, UserCheck, ZoomIn, X } from 'lucide-react';

export const UnitsSection: React.FC = () => {
  const { units, theme, setIsInquiryModalOpen } = useSite();
  const [activeUnitId, setActiveUnitId] = useState<string>(units[0]?.id || '');
  const [viewMode, setViewMode] = useState<'interior' | 'floorplan'>('interior');
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const currentUnit = units.find(u => u.id === activeUnitId) || units[0];

  if (!currentUnit) return null;

  // 102A와 동일한 고화질 모델하우스 실물 LDK 이미지로 전 세대 인테리어 뷰 통일
  const getInteriorImage = () => {
    return '/assets/aistudio/image_5c8bbbd6.png';
  };

  const activeVisualUrl = viewMode === 'interior'
    ? getInteriorImage()
    : currentUnit.floorplanUrl;

  return (
    <section id="units" className="relative py-24 bg-[#f6f8f7] border-y border-[#e5ece8] overflow-hidden">
      {/* Subtle botanical tint */}
      <div
        className="absolute bottom-10 left-1/4 w-[600px] h-[600px] rounded-full blur-[160px] opacity-10 pointer-events-none"
        style={{ backgroundColor: theme.accentColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e8f1ec] border border-[#1b4d3e]/20 text-[#1b4d3e] text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5 text-[#1b4d3e]" />
            <span className="font-montserrat tracking-widest uppercase">FLOOR PLAN & SUITE</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111c18] tracking-tight mb-4">
            공간의 미학을 극대화한 <span className="text-[#1b4d3e]">하이엔드 평면 설계</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-normal">
            전 세대 와이드 테라스와 고품격 이탈리아 수입 마감재가 조화를 이루는 독창적인 주거 컬렉션
          </p>
        </div>

        {/* Unit Selector Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-10">
          {units.map((unit) => {
            const isActive = unit.id === currentUnit.id;
            return (
              <button
                key={unit.id}
                onClick={() => setActiveUnitId(unit.id)}
                className={`px-5 sm:px-7 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#1b4d3e] text-white shadow-md border border-[#1b4d3e] scale-105'
                    : 'bg-white text-slate-600 hover:text-[#1b4d3e] border border-[#dce5df] hover:border-[#1b4d3e]/40'
                }`}
              >
                <span className="font-montserrat">{unit.typeCode}</span>
                <span className="text-xs opacity-80 font-normal">({unit.householdCount})</span>
              </button>
            );
          })}
        </div>

        {/* Current Unit Showcase Card */}
        <div className="rounded-3xl bg-white border border-[#dce5df] overflow-hidden shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Visual View (Interior or Floorplan) */}
            <div className="lg:col-span-7 bg-[#f8faf9] p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#e5ece8]">
              {/* Visual switcher toggle */}
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-base font-bold text-[#111c18] font-cinzel">
                    {currentUnit.typeCode}
                  </span>
                  <span className="text-xs text-[#1b4d3e] font-semibold px-2.5 py-0.5 rounded bg-[#eef5f2] border border-[#1b4d3e]/20">
                    {currentUnit.name}
                  </span>
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl bg-[#e8efeb] border border-[#d1ddd6] text-xs">
                  <button
                    onClick={() => setViewMode('interior')}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                      viewMode === 'interior'
                        ? 'bg-[#1b4d3e] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#111c18]'
                    }`}
                  >
                    3D 인테리어 투시도
                  </button>
                  <button
                    onClick={() => setViewMode('floorplan')}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                      viewMode === 'floorplan'
                        ? 'bg-[#1b4d3e] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#111c18]'
                    }`}
                  >
                    평면도 상세
                  </button>
                </div>
              </div>

              {/* Main Image Display */}
              <div className="relative rounded-2xl overflow-hidden border border-[#dce5df] bg-white aspect-video flex items-center justify-center group my-auto shadow-sm">
                <img
                  src={activeVisualUrl}
                  alt={`${currentUnit.name} ${viewMode}`}
                  onClick={() => setIsZoomOpen(true)}
                  onError={(e) => {
                    if (viewMode === 'interior') {
                      (e.currentTarget as HTMLImageElement).src = '/assets/aistudio/image_5c8bbbd6.png';
                    }
                  }}
                  style={{
                    imageRendering: '-webkit-optimize-contrast',
                    transform: 'translateZ(0)',
                    backfaceVisibility: 'hidden',
                  }}
                  className={`w-full h-full cursor-zoom-in transition-all duration-300 ${
                    viewMode === 'floorplan'
                      ? 'object-contain bg-white p-3 sm:p-4'
                      : 'object-cover contrast-[1.09] brightness-[1.03] saturate-[1.04]'
                  } group-hover:scale-101`}
                />

                {/* Floating badge */}
                <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-md border border-[#dce5df] text-[11px] text-[#111c18] font-medium flex items-center gap-1.5 shadow-sm">
                  <Compass className="w-3.5 h-3.5 text-[#1b4d3e]" />
                  <span>{viewMode === 'interior' ? 'LDK 프리미엄 조망 연출' : '확장형 단위세대 평면구성'}</span>
                </div>

                {/* Sharpness & Zoom High-Res Button */}
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  className="absolute top-3 right-3 px-2.5 py-1.5 rounded-lg bg-white/95 hover:bg-[#1b4d3e] backdrop-blur-md border border-[#dce5df] text-[11px] text-[#111c18] hover:text-white flex items-center gap-1.5 transition-all shadow-sm group/btn"
                  title="고화질 원본 크게보기"
                >
                  <ZoomIn className="w-3.5 h-3.5 text-[#1b4d3e] group-hover/btn:text-white" />
                  <span>선명하게 크게보기</span>
                </button>
              </div>

              {/* VR Tour & Zoom Callout */}
              <div className="mt-4 pt-3 border-t border-[#e5ece8] flex items-center justify-between text-xs text-slate-500">
                <span>※ 인테리어 투시도 및 CG는 고객 이해를 돕기 위한 예시입니다.</span>
                <button
                  onClick={() => setIsInquiryModalOpen(true)}
                  className="flex items-center gap-1 text-[#1b4d3e] hover:text-[#143d30] font-semibold transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>실물 유니트 관람 예약</span>
                </button>
              </div>
            </div>

            {/* Spec & Features Details */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-white">
              <div>
                {/* Title & Description */}
                <div className="mb-6">
                  <div className="text-xs font-bold text-[#1b4d3e] uppercase tracking-wider mb-1">
                    SUITE SPECIFICATION
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#111c18] mb-2">
                    {currentUnit.name}
                  </h3>
                  <p className="text-xs text-slate-600 font-normal leading-relaxed">
                    {currentUnit.description}
                  </p>
                </div>

                {/* Area Metrics Grid */}
                <div className="grid grid-cols-3 gap-2.5 p-3.5 rounded-2xl bg-[#f6f8f7] border border-[#dce5df] mb-6 text-center">
                  <div className="p-2 rounded-xl bg-white border border-[#e5ece8]">
                    <span className="block text-[10px] text-slate-500 font-medium">전용면적</span>
                    <span className="text-xs sm:text-sm font-bold text-[#111c18] font-mono">{currentUnit.areaExclusive}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white border border-[#e5ece8]">
                    <span className="block text-[10px] text-slate-500 font-medium">공급면적</span>
                    <span className="text-xs sm:text-sm font-bold text-[#111c18] font-mono">{currentUnit.areaSupply}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-[#eef5f2] border border-[#1b4d3e]/25">
                    <span className="block text-[10px] text-[#1b4d3e] font-semibold">공급규모</span>
                    <span className="text-xs sm:text-sm font-bold text-[#1b4d3e]">{currentUnit.householdCount}</span>
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="text-xs font-bold text-[#111c18] mb-3 flex items-center gap-1.5 uppercase">
                    <CheckCircle2 className="w-4 h-4 text-[#1b4d3e]" />
                    <span>주요 특화 옵션 & 설계 포인트</span>
                  </h4>
                  <div className="space-y-2.5">
                    {currentUnit.features.map((feature, fIdx) => (
                      <div
                        key={fIdx}
                        className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#f8faf9] border border-[#e5ece8] text-xs text-slate-700"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1b4d3e] shrink-0 mt-1.5" />
                        <span className="leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action for This Unit */}
              <div className="pt-4 border-t border-[#e5ece8]">
                <button
                  onClick={() => setIsInquiryModalOpen(true)}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#1b4d3e] to-[#143d30] hover:opacity-95 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 active:scale-95"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>{currentUnit.typeCode} 타입 VIP 사전 상담 신청하기</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* High-Resolution Crystal Clear Image Zoom Modal */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full max-h-[92vh] bg-white rounded-2xl border border-[#dce5df] p-4 sm:p-6 overflow-hidden flex flex-col shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#e5ece8] mb-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#111c18] flex items-center gap-2">
                  <span className="font-montserrat text-[#1b4d3e]">{currentUnit.typeCode}</span>
                  <span>{currentUnit.name} - {viewMode === 'interior' ? '3D 인테리어 고화질 투시도' : '확장형 단위세대 평면도 원본'}</span>
                </h3>
                <p className="text-xs text-slate-500">
                  {viewMode === 'floorplan' ? '도면의 모든 치수와 실별 구조를 선명하게 확인하실 수 있습니다.' : '고해상도 실내 공간 연출 이미지입니다.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                className="w-9 h-9 rounded-xl bg-[#f4f7f5] hover:bg-[#e5ece8] border border-[#dce5df] text-slate-600 hover:text-[#111c18] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto rounded-xl border border-[#e5ece8] flex items-center justify-center p-2 sm:p-4 bg-[#f8faf9]">
              <img
                src={activeVisualUrl}
                alt={`${currentUnit.name} 고화질 확대`}
                onError={(e) => {
                  if (viewMode === 'interior') {
                    (e.currentTarget as HTMLImageElement).src = '/assets/aistudio/image_5c8bbbd6.png';
                  }
                }}
                style={{
                  imageRendering: '-webkit-optimize-contrast',
                  transform: 'translateZ(0)',
                  backfaceVisibility: 'hidden',
                }}
                className={`max-w-full max-h-[76vh] object-contain rounded-lg shadow-inner ${
                  viewMode === 'interior' ? 'contrast-[1.09] brightness-[1.03] saturate-[1.04]' : ''
                }`}
              />
            </div>

            <div className="mt-3 pt-2 border-t border-[#e5ece8] flex items-center justify-between text-xs text-slate-500">
              <span>※ {currentUnit.householdCount} / {currentUnit.areaExclusive}</span>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                className="px-4 py-1.5 rounded-lg bg-[#1b4d3e] hover:bg-[#143d30] text-white font-medium text-xs transition-colors"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
