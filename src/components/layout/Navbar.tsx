import React, { useState, useEffect } from 'react';
import { useSite } from '../../context/SiteContext';
import {
  Phone,
  Share2,
  Menu,
  X,
  Sparkles,
  Building2,
  Layers,
  MapPin,
  Newspaper,
  UserCheck,
  Lock,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { theme, content, setIsAdminOpen, setIsShareOpen, setIsInquiryModalOpen } = useSite();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '사업개요', href: '#overview', icon: Building2 },
    { name: '프리미엄', href: '#premium', icon: Sparkles },
    { name: '평면안내', href: '#units', icon: Layers },
    { name: '분양소식', href: '#news', icon: Newspaper },
    { name: '오시는길', href: '#location', icon: MapPin },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#e2e8e4] py-3 shadow-sm'
            : 'bg-white/85 backdrop-blur-md border-b border-[#e2e8e4]/60 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a
              href="#"
              className="flex items-center group"
              onClick={e => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg sm:text-xl tracking-tight text-[#111c18] group-hover:text-[#1b4d3e] transition-colors">
                    {theme.logoText || '동탄그웬 160'}
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#eef5f2] border border-[#1b4d3e]/25 text-[#1b4d3e] text-[10px] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1b4d3e]" />
                    잔여세대 선착순 분양중
                  </span>
                </div>
                <span className="text-[10px] sm:text-[11px] tracking-widest text-[#1b4d3e]/80 font-montserrat uppercase">
                  {theme.logoSubtext || 'High-End Private Residence'}
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map(link => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={e => handleNavClick(e, link.href)}
                  className="px-3.5 py-2 text-sm font-medium text-slate-600 hover:text-[#1b4d3e] rounded-lg hover:bg-[#eef5f2] transition-all whitespace-nowrap shrink-0"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Header Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Phone CTA (Desktop) */}
              <a
                href={`tel:${content.contact.phone.replace(/[^0-9]/g, '')}`}
                className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#f4f7f5] border border-[#d1ddd6] hover:border-[#1b4d3e]/50 text-[#1b4d3e] text-xs font-semibold hover:bg-[#e8f0eb] transition-all whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5 text-[#1b4d3e]" />
                <span className="tracking-wide">{content.contact.phone}</span>
              </a>

              {/* VIP Registration CTA */}
              <button
                onClick={() => setIsInquiryModalOpen(true)}
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-95 transition-all active:scale-95 whitespace-nowrap shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${theme.accentColor}, #12382c)`,
                }}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>관심고객등록</span>
              </button>

              {/* Share Button */}
              <button
                onClick={() => setIsShareOpen(true)}
                className="p-2.5 rounded-xl bg-[#f4f7f5] border border-[#dce5df] text-slate-600 hover:text-[#1b4d3e] hover:border-[#1b4d3e]/40 transition-all"
                title="공유하기"
              >
                <Share2 className="w-4 h-4" />
              </button>

              {/* Admin CMS Trigger Button */}
              <button
                onClick={() => setIsAdminOpen(true)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#eef5f2] hover:bg-[#dfece6] border border-[#1b4d3e]/25 text-[#1b4d3e] text-xs font-semibold transition-all group whitespace-nowrap shrink-0"
                title="관리자 CMS 대시보드"
              >
                <Lock className="w-3.5 h-3.5 text-[#1b4d3e] group-hover:scale-110 transition-transform" />
                <span className="hidden xs:inline">관리자 CMS</span>
              </button>

              {/* Mobile menu hamburger */}
              <button
                onClick={() => setMobileMenuOpen(prev => !prev)}
                className="lg:hidden p-2.5 rounded-xl bg-[#f4f7f5] border border-[#dce5df] text-slate-700 hover:text-[#1b4d3e] transition-all"
                aria-label="메뉴 열기"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[60px] bg-white/98 border-b border-[#dce5df] p-5 shadow-xl backdrop-blur-xl animate-fade-in z-50">
            <div className="space-y-1 mb-5">
              {navLinks.map(link => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={e => handleNavClick(e, link.href)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700 hover:text-[#1b4d3e] hover:bg-[#eef5f2] border border-transparent transition-all"
                  >
                    <Icon className="w-4 h-4 text-[#1b4d3e]" />
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#e5ece8] space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsInquiryModalOpen(true);
                }}
                className="w-full py-3 rounded-xl bg-[#1b4d3e] hover:bg-[#143d30] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2"
              >
                <UserCheck className="w-4 h-4" />
                <span>관심고객 VIP 사전 등록</span>
              </button>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <a
                  href={`tel:${content.contact.phone.replace(/[^0-9]/g, '')}`}
                  className="py-2.5 rounded-xl bg-[#f4f7f5] border border-[#d1ddd6] text-[#1b4d3e] flex items-center justify-center gap-1.5 font-semibold"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>전화상담</span>
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsAdminOpen(true);
                  }}
                  className="py-2.5 rounded-xl bg-[#eef5f2] border border-[#1b4d3e]/25 text-[#1b4d3e] flex items-center justify-center gap-1.5 font-semibold"
                >
                  <Lock className="w-3.5 h-3.5 text-[#1b4d3e]" />
                  <span>관리자 대시보드</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
