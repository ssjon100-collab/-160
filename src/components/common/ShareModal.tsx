import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { X, Copy, Check, Share2, MessageCircle, Globe, QrCode } from 'lucide-react';

export const ShareModal: React.FC = () => {
  const { isShareOpen, setIsShareOpen, seo, showToast } = useSite();
  const [copied, setCopied] = useState(false);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://dongtan-gwen160.kr';

  if (!isShareOpen) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    showToast('홈페이지 주소가 클립보드에 복사되었습니다.');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleKakaoShare = () => {
    const text = encodeURIComponent(`[동탄그웬 160] 하이퍼엔드 주거명작 분양홍보관\n${seo.metaDescription}\n${currentUrl}`);
    window.open(`https://story.kakao.com/s/share?url=${encodeURIComponent(currentUrl)}&text=${text}`, '_blank');
  };

  const handleTwitterShare = () => {
    const text = encodeURIComponent(`[동탄그웬 160] 분양홍보관 - ${seo.metaDescription}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(currentUrl)}`, '_blank');
  };

  const handleFacebookShare = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md p-6 sm:p-7 rounded-2xl bg-white border border-[#dce5df] shadow-2xl text-[#111c18]">
        {/* Close Button */}
        <button
          onClick={() => setIsShareOpen(false)}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-[#111c18] hover:bg-[#f4f7f5] transition-colors"
          aria-label="닫기"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#eef5f2] border border-[#1b4d3e]/20 flex items-center justify-center text-[#1b4d3e]">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#111c18]">홈페이지 공유하기</h3>
            <p className="text-xs text-slate-500">동탄그웬 160 분양정보를 주변에 공유하세요</p>
          </div>
        </div>

        {/* Link Copy Box */}
        <div className="mb-6">
          <label className="block text-xs font-medium text-slate-600 mb-2">공식 홈페이지 URL</label>
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#f8faf9] border border-[#dce5df]">
            <input
              type="text"
              readOnly
              value={currentUrl}
              className="bg-transparent text-xs text-[#111c18] flex-1 outline-none px-2 truncate select-all"
            />
            <button
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1b4d3e] hover:bg-[#143d30] text-white text-xs font-semibold transition-all shrink-0 active:scale-95 shadow-sm"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? '복사됨' : '복사'}</span>
            </button>
          </div>
        </div>

        {/* Social Share Buttons */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          <button
            onClick={handleKakaoShare}
            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[#f8faf9] hover:bg-[#eef5f2] border border-[#dce5df] hover:border-[#1b4d3e]/40 transition-all text-xs text-slate-700 hover:text-[#111c18]"
          >
            <div className="w-10 h-10 rounded-full bg-[#fee500] text-[#191919] flex items-center justify-center font-bold shadow-sm">
              <MessageCircle className="w-5 h-5 fill-current" />
            </div>
            <span>카카오스토리</span>
          </button>

          <button
            onClick={handleTwitterShare}
            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[#f8faf9] hover:bg-[#eef5f2] border border-[#dce5df] hover:border-[#1b4d3e]/40 transition-all text-xs text-slate-700 hover:text-[#111c18]"
          >
            <div className="w-10 h-10 rounded-full bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center font-bold">
              <Globe className="w-5 h-5" />
            </div>
            <span>X (트위터)</span>
          </button>

          <button
            onClick={handleFacebookShare}
            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[#f8faf9] hover:bg-[#eef5f2] border border-[#dce5df] hover:border-[#1b4d3e]/40 transition-all text-xs text-slate-700 hover:text-[#111c18]"
          >
            <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center font-bold">
              <span className="font-bold text-base">f</span>
            </div>
            <span>페이스북</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[#f8faf9] hover:bg-[#eef5f2] border border-[#dce5df] hover:border-[#1b4d3e]/40 transition-all text-xs text-slate-700 hover:text-[#111c18]"
          >
            <div className="w-10 h-10 rounded-full bg-[#eef5f2] border border-[#1b4d3e]/25 text-[#1b4d3e] flex items-center justify-center font-bold">
              <QrCode className="w-5 h-5" />
            </div>
            <span>링크복사</span>
          </button>
        </div>

        {/* QR Code helper preview */}
        <div className="p-3 rounded-xl bg-[#f4f7f5] border border-[#dce5df] text-center text-xs text-slate-600">
          모바일 기기에서도 QR 코드 스캔 또는 링크를 통해 편리하게 분양 정보를 확인할 수 있습니다.
        </div>
      </div>
    </div>
  );
};
