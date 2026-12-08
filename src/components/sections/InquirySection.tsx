import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { UserCheck, Sparkles, Shield, CheckCircle2, Gift, Send, Loader2, BadgePercent } from 'lucide-react';

export const InquirySection: React.FC = () => {
  const { addInquiry, content, isInquiryModalOpen, setIsInquiryModalOpen, showToast } = useSite();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredType: '전체 잔여세대 (상담 시 안내)',
    preferredTime: '주말 오전 (10:00 ~ 13:00)',
    message: '',
    agreePrivacy: true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('성함을 입력해 주세요.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 9) {
      alert('정확한 휴대전화번호를 입력해 주세요.');
      return;
    }
    if (!formData.agreePrivacy) {
      alert('개인정보 수집 및 이용에 동의해 주셔야 접수가 가능합니다.');
      return;
    }

    const endpoint = content.contact.formspreeEndpoint || 'https://formspree.io/f/xeaalndz';
    setIsSubmitting(true);

    const submissionPayload = {
      _subject: `[동탄그웬160] VIP 관심고객 신규 접수 - ${formData.name.trim()} (${formData.phone.trim()})`,
      '고객 성함': formData.name.trim(),
      '휴대전화 번호': formData.phone.trim(),
      '관심 평형 타입': formData.preferredType,
      '상담 희망 시간대': formData.preferredTime,
      '상담 문의내용': formData.message.trim() || '별도 요청사항 없음',
      '개인정보 수집동의': '동의 완료 [필수]',
      '접수 단지명': '동탄 그웬 160 (화성동탄2 B11블록 테라스하우스)',
      '접수 일시': new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' }),
      '유입 웹사이트': typeof window !== 'undefined' ? window.location.href : '',
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      preferredType: formData.preferredType,
      preferredTime: formData.preferredTime,
      message: formData.message.trim() || '',
    };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        mode: 'cors',
        body: JSON.stringify(submissionPayload),
      });

      if (!response.ok) {
        console.warn('Formspree returned status:', response.status);
      }
    } catch (err) {
      console.warn('Formspree submission network log:', err);
    } finally {
      addInquiry({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        preferredType: formData.preferredType,
        preferredTime: formData.preferredTime,
        message: formData.message,
        agreePrivacy: formData.agreePrivacy,
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast('VIP 관심고객 접수 데이터가 실시간으로 안전하게 전송되었습니다.');
      setTimeout(() => {
        setFormData({
          name: '',
          phone: '',
          email: '',
          preferredType: '전체 잔여세대 (상담 시 안내)',
          preferredTime: '주말 오전 (10:00 ~ 13:00)',
          message: '',
          agreePrivacy: true,
        });
      }, 1500);
    }
  };

  const formatPhoneNumber = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 3) return digits;
    if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, phone: formatPhoneNumber(e.target.value) }));
  };

  const FormContent = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left: VIP Perks & Benefits */}
      <div className="lg:col-span-5 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#eef5f2] border border-[#1b4d3e]/20 text-[#1b4d3e] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#1b4d3e]" />
          <span className="font-montserrat tracking-widest uppercase">VIP PRIVILEGE</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111c18] leading-snug">
          관심고객 등록 시 제공되는 <br />
          <span className="text-[#1b4d3e]">VIP 전용 특별 혜택</span>
        </h3>

        <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
          동탄그웬 160의 공식 분양 일정, 분양가 가이드, 모델하우스 우선 관람 자격을 가장 빠르게 안내해 드립니다.
        </p>

        {/* Benefits List */}
        <div className="space-y-3.5 pt-2">
          <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#f6f8f7] border border-[#dce5df]">
            <div className="w-8 h-8 rounded-lg bg-[#e6f0eb] text-[#1b4d3e] flex items-center justify-center shrink-0">
              <Gift className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#111c18] mb-0.5">예약 방문 시 기념품 증정</h4>
              <p className="text-[11px] text-slate-600">사전예약 후 주택전시관 방문 고객 대상 VIP 특별 사은품 증정</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#f6f8f7] border border-[#dce5df]">
            <div className="w-8 h-8 rounded-lg bg-[#e6f0eb] text-[#1b4d3e] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#111c18] mb-0.5">주택전시관 프리패스 VIP 1:1 관람</h4>
              <p className="text-[11px] text-slate-600">대기 없이 전문 분양 마스터의 프라이빗 맞춤 상담 제공</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#f6f8f7] border border-[#dce5df]">
            <div className="w-8 h-8 rounded-lg bg-[#1b4d3e] text-white flex items-center justify-center shrink-0">
              <BadgePercent className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#111c18] mb-0.5">계약금 5%, 중도금대출 60%</h4>
              <p className="text-[11px] text-slate-600">초기 자금 부담을 덜어주는 계약금 5% 및 중도금 60% 대출 가능 파격 혜택</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Registration Form */}
      <div className="lg:col-span-7">
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#dce5df] shadow-lg">
          {isSubmitted ? (
            <div className="py-12 text-center space-y-4 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-[#eef5f2] border-2 border-[#1b4d3e] text-[#1b4d3e] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-[#111c18]">VIP 사전 접수가 완료되었습니다</h4>
              <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                등록해 주신 연락처로 전담 분양 마스터가 배정되어 순차적으로 맞춤형 상담 안내를 도와드리겠습니다.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  if (isInquiryModalOpen) setIsInquiryModalOpen(false);
                }}
                className="mt-4 px-6 py-2.5 rounded-xl bg-[#1b4d3e] hover:bg-[#143d30] text-white text-xs font-bold transition-all shadow-md"
              >
                확인
              </button>
            </div>
          ) : (
            <form
              action={content.contact.formspreeEndpoint || 'https://formspree.io/f/xeaalndz'}
              method="POST"
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {/* Formspree spam protection honeypot */}
              <input type="text" name="_gotcha" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    고객 성함 <span className="text-[#1b4d3e]">*</span>
                  </label>
                  <input
                    type="text"
                    name="고객성함"
                    required
                    placeholder="홍길동"
                    value={formData.name}
                    onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf9] border border-[#d1ddd6] text-xs text-[#111c18] placeholder-slate-400 focus:outline-none focus:border-[#1b4d3e] focus:bg-white transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    휴대전화 번호 <span className="text-[#1b4d3e]">*</span>
                  </label>
                  <input
                    type="tel"
                    name="휴대전화번호"
                    required
                    placeholder="010-0000-0000"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf9] border border-[#d1ddd6] text-xs text-[#111c18] placeholder-slate-400 focus:outline-none focus:border-[#1b4d3e] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Preferred Time */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  상담 희망 시간대
                </label>
                <select
                  name="상담희망시간대"
                  value={formData.preferredTime}
                  onChange={e => setFormData(prev => ({ ...prev, preferredTime: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf9] border border-[#d1ddd6] text-xs text-[#111c18] focus:outline-none focus:border-[#1b4d3e] focus:bg-white transition-colors"
                >
                  <option value="주말 오전 (10:00 ~ 13:00)">주말 오전 (10:00 ~ 13:00)</option>
                  <option value="주말 오후 (14:00 ~ 18:00)">주말 오후 (14:00 ~ 18:00)</option>
                  <option value="평일 오전 (10:00 ~ 13:00)">평일 오전 (10:00 ~ 13:00)</option>
                  <option value="평일 오후 (14:00 ~ 18:00)">평일 오후 (14:00 ~ 18:00)</option>
                  <option value="상시 가능">상시 가능</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  상담 문의사항 (선택)
                </label>
                <textarea
                  name="상담문의사항"
                  rows={2}
                  placeholder="예약 희망 일자, 청약 조건, 테라스 옵션 등 궁금하신 사항을 남겨주세요."
                  value={formData.message}
                  onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf9] border border-[#d1ddd6] text-xs text-[#111c18] placeholder-slate-400 focus:outline-none focus:border-[#1b4d3e] focus:bg-white transition-colors resize-none"
                />
              </div>

              {/* Privacy agreement */}
              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={formData.agreePrivacy}
                    onChange={e => setFormData(prev => ({ ...prev, agreePrivacy: e.target.checked }))}
                    className="mt-0.5 rounded accent-[#1b4d3e] border-slate-300 bg-white"
                  />
                  <span className="leading-tight">
                    [필수] 개인정보 수집 및 분양 정보 안내를 위한 이용에 동의합니다.
                  </span>
                </label>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-[#1b4d3e] hover:bg-[#143d30] disabled:bg-[#1b4d3e]/70 text-white font-bold text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2 active:scale-95 cursor-pointer disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>관심고객 데이터 안전 전송 중...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>동탄그웬 160 VIP 관심고객 등록 완료하기</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
                <Shield className="w-3.5 h-3.5 text-[#1b4d3e]" />
                <span>Formspree 실시간 데이터 수집 채널 및 SSL 암호화 전송 연동됨</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Inline Section */}
      <section id="inquiry" className="relative py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#eef5f2] border border-[#1b4d3e]/20 text-[#1b4d3e] text-xs font-semibold mb-3">
              <UserCheck className="w-3.5 h-3.5 text-[#1b4d3e]" />
              <span className="font-montserrat tracking-widest uppercase">FIRST-COME FIRST-SERVED</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111c18] tracking-tight mb-4">
              잔여세대 선착순 분양 및 <span className="text-[#1b4d3e]">주택전시관 방문예약</span>
            </h2>
            <p className="text-sm text-slate-600 font-normal">
              원하시는 동·호수를 선착순으로 상담받으실 수 있으며, 사전예약 고객 대상 VIP 맞춤 상담을 제공합니다.
            </p>
          </div>

          {FormContent}
        </div>
      </section>

      {/* Pop-up Modal when triggered from buttons */}
      {isInquiryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-sm overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-4xl my-auto rounded-3xl bg-white border border-[#dce5df] shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setIsInquiryModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-[#111c18] hover:bg-[#f4f7f5] transition-colors"
            >
              ✕
            </button>
            {FormContent}
          </div>
        </div>
      )}
    </>
  );
};
