'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const apiURL = process.env.NEXT_PUBLIC_API_URL;

const COMPANIES = [
  { name: '마켓캘리', companyCode: 'MK001' },
  { name: '28CM', companyCode: '28CM001' },
  { name: '지그지그', companyCode: 'ZZ001' },];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignupPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Email validation
  const [email, setEmail] = useState('');
  const emailValid = email.length === 0 ? null : EMAIL_REGEX.test(email);

  // Company dropdown
  const [companySearch, setCompanySearch] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [userInfo, setUserInfo] = useState({
    companyCode: "",
    companyName: "",
    email: "",
    name: "",
    password: "",
    phone: "",
    role: "USER"
  });

  const handleMainClick = () => {
    router.push("/");
  };

  const selectCompany = (name: string, companyCode: string) => {
    setCompanySearch(name);
    setUserInfo(prev => ({ ...prev, companyName: name, companyCode: companyCode }));
    setDropdownOpen(false);
  };

  const isFormValid =
    userInfo.name.trim() !== '' &&
    userInfo.email.trim() !== '' &&
    userInfo.companyName.trim() !== '' &&
    userInfo.phone.trim() !== '' &&
    userInfo.password.trim() !== '' &&
    emailValid === true;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await fetch(`${apiURL}/users/signup`, {
        method: "POST",
        headers: { "Content-Type": 'application/json' },
        body: JSON.stringify(userInfo),
      });
      if (!res.ok) {
        throw new Error("회원가입 실패")
      }
      alert("가입 신청이 완료되었습니다.");
      router.push("/login");
    } catch (error) {
      alert("오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#f8f9ff] text-[#0b1c30] min-h-screen flex flex-col">

      {/* Header */}
      <header className="w-full px-8 py-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-[20px] leading-[28px] font-bold text-[#004ac6]" onClick={handleMainClick}>
          SupportFlow
        </div>
        <div className="hidden md:block">
          <span className="text-[14px] leading-[20px] text-[#434655]">
            이미 계정이 있으신가요?
          </span>
          <Link href="/login" className="ml-2 text-[#004ac6] font-bold hover:underline">
            로그인
          </Link>
        </div>
      </header>

      {/* Main */}
      <main className="flex-grow flex items-center justify-center px-6 py-8 relative overflow-hidden">

        <div className="w-full max-w-[540px] z-10">

          {/* Progress Header */}
          <div className="mb-6 flex flex-col gap-1">
            <div className="flex justify-between items-end">
              <h1 className="text-[28px] leading-[36px] tracking-[-0.01em] font-semibold text-[#0b1c30]">
                계정 생성하기
              </h1>
              <span className="text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-[#004ac6] uppercase">
                Step 1 of 1
              </span>
            </div>
            <div className="h-1 w-full bg-[#d3e4fe] rounded-full overflow-hidden">
              <div className="h-full bg-[#004ac6] w-2/3 transition-all duration-700" />
            </div>
            <p className="text-[14px] leading-[20px] text-[#434655] mt-2">
              전문적인 고객 지원을 위한 첫 걸음을 시작하세요.
            </p>
          </div>

          {/* Signup Card */}
          <div
            className="bg-white rounded-xl p-8 flex flex-col gap-6"
            style={{ boxShadow: '0 1px 3px 0 rgba(0,0,0,0.05), 0 1px 2px 0 rgba(0,0,0,0.03)', border: '1px solid #E2E8F0' }}
          >
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>

              {/* Name */}
              <div className="flex flex-col gap-1">
                <label htmlFor="name" className="text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-[#545f73]">
                  성함
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#c3c6d7] text-[20px]">
                    person
                  </span>
                  <input
                    id="name"
                    type="text"
                    placeholder="홍길동"
                    value={userInfo.name}
                    onChange={(e) => setUserInfo(prev => ({ ...prev, name: e.target.value }))}
                    required
                    className="w-full pl-[48px] pr-4 py-4 bg-white border border-[#c3c6d7] rounded-lg text-[14px] leading-[20px] focus:outline-none focus:border-[#2563eb] focus:ring-[3px] focus:ring-[rgba(37,99,235,0.15)] transition-all duration-200"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-[#545f73]">
                  이메일 주소
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#c3c6d7] text-[20px]">
                    mail
                  </span>
                  <input
                    id="email"
                    type="email"
                    placeholder="example@company.com"
                    required
                    value={userInfo.email}
                    onChange={(e) => { setEmail(e.target.value); setUserInfo(prev => ({ ...prev, email: e.target.value })); }}
                    className={`w-full pl-[48px] pr-4 py-4 bg-white border rounded-lg text-[14px] leading-[20px] focus:outline-none focus:ring-[3px] transition-all duration-200 ${emailValid === null
                      ? 'border-[#c3c6d7] focus:border-[#2563eb] focus:ring-[rgba(37,99,235,0.15)]'
                      : emailValid
                        ? 'border-green-500 focus:border-green-500 focus:ring-green-100'
                        : 'border-[#ba1a1a] focus:border-[#ba1a1a] focus:ring-red-100'
                      }`}
                  />
                  {emailValid !== null && (
                    <p className={`mt-1 text-[11px] leading-[14px] font-medium flex items-center gap-1 ${emailValid ? 'text-green-600' : 'text-[#ba1a1a]'}`}>
                      {emailValid ? '✓ 사용 가능한 이메일 형식입니다.' : '✕ 올바른 이메일 주소를 입력해주세요.'}
                    </p>
                  )}
                </div>
              </div>

              {/* Company */}
              <div className="flex flex-col gap-1">
                <label htmlFor="company-search" className="text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-[#545f73]">
                  회사명
                </label>
                <div className="relative" ref={dropdownRef}>
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#c3c6d7] text-[20px]">
                    corporate_fare
                  </span>
                  <input
                    id="company-search"
                    type="text"
                    placeholder="회사 검색 또는 입력"
                    value={companySearch}
                    onChange={(e) => setCompanySearch(e.target.value)}
                    onFocus={() => setDropdownOpen(true)}
                    onBlur={() => setTimeout(() => setDropdownOpen(false), 200)}
                    className="w-full pl-[48px] pr-4 py-4 bg-white border border-[#c3c6d7] rounded-lg text-[14px] leading-[20px] focus:outline-none focus:border-[#2563eb] focus:ring-[3px] focus:ring-[rgba(37,99,235,0.15)] transition-all duration-200"
                  />
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 w-full mt-1 bg-white border border-[#c3c6d7] rounded-lg shadow-lg z-50 overflow-hidden">
                      {COMPANIES.map((company) => (
                        <div
                          className="px-4 py-2 hover:bg-[#eff4ff] cursor-pointer text-[14px] leading-[20px] text-[#0b1c30] transition-colors"
                          onMouseDown={() => selectCompany(company.name, company.companyCode)}
                        >
                          {company.name}
                        </div>
                      ))}
                      <div
                        className="px-4 py-2 hover:bg-[#eff4ff] cursor-pointer text-[14px] leading-[20px] text-[#0b1c30] border-t border-[#c3c6d7] transition-colors"
                        onMouseDown={() => selectCompany('', '')}
                      >
                        <span className="text-[#004ac6] italic">+ 직접 입력하기</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1">
                <label htmlFor="phone" className="text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-[#545f73]">
                  전화번호
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#c3c6d7] text-[20px]">
                    call
                  </span>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="010-0000-0000"
                    value={userInfo.phone}
                    onChange={(e) => setUserInfo(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full pl-[48px] pr-4 py-4 bg-white border border-[#c3c6d7] rounded-lg text-[14px] leading-[20px] focus:outline-none focus:border-[#2563eb] focus:ring-[3px] focus:ring-[rgba(37,99,235,0.15)] transition-all duration-200"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1">
                <label htmlFor="password" className="text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-[#545f73]">
                  비밀번호
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#c3c6d7] text-[20px]">
                    lock
                  </span>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={userInfo.password}
                    onChange={(e) => setUserInfo(prev => ({ ...prev, password: e.target.value }))}
                    required
                    className="w-full pl-[48px] pr-12 py-4 bg-white border border-[#c3c6d7] rounded-lg text-[14px] leading-[20px] focus:outline-none focus:border-[#2563eb] focus:ring-[3px] focus:ring-[rgba(37,99,235,0.15)] transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#c3c6d7] hover:text-[#004ac6] transition-colors"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
                <p className="text-[11px] leading-[14px] font-medium text-[#434655]">
                  8자 이상, 숫자와 특수문자를 포함해 주세요.
                </p>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-2 mt-2">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  className="mt-1 w-4 h-4 text-[#004ac6] border-[#c3c6d7] rounded focus:ring-[#004ac6]"
                />
                <label htmlFor="terms" className="text-[14px] leading-[20px] text-[#434655]">
                  <Link href="#" className="text-[#004ac6] underline">서비스 약관</Link>
                  {' '}및{' '}
                  <Link href="#" className="text-[#004ac6] underline">개인정보 처리방침</Link>
                  에 동의합니다.
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || isFormValid}
                className="mt-4 w-full bg-[#004ac6] text-white py-4 rounded-lg text-[20px] leading-[28px] font-semibold hover:bg-[#0053db] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 shadow-sm flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <span className="material-symbols-outlined text-[20px] animate-spin">
                      progress_activity
                    </span>
                    처리 중...
                  </>
                ) : (
                  '회원가입'
                )}
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full mt-auto bg-[#dce9ff] py-6 border-t border-[#c3c6d7]">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[14px] leading-[20px] text-[#545f73]">
            © 2024 SupportFlow AI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-[14px] leading-[20px] text-[#545f73] hover:text-[#004ac6] transition-colors">
              개인정보 처리방침
            </Link>
            <Link href="#" className="text-[14px] leading-[20px] text-[#545f73] hover:text-[#004ac6] transition-colors">
              고객 지원
            </Link>
            <Link href="#" className="text-[14px] leading-[20px] text-[#545f73] hover:text-[#004ac6] transition-colors">
              시스템 상태
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
