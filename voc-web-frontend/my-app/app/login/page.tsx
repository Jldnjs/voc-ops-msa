'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {

    const apiURL = process.env.NEXT_PUBLIC_API_URL;

    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [emailFocused, setEmailFocused] = useState(false);
    const [passwordFocused, setPasswordFocused] = useState(false);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');



    const handleSignupClick = () => {
        router.push("/signup");
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await fetch(`${apiURL}/users/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
                credentials: 'include',
            });
            if (!res.ok) {
                throw new Error('로그인 실패');
            }
            alert("성공적으로 로그인되었습니다.");
            router.push('/');
        } catch (error) {
            alert(error instanceof Error ? error.message : '오류가 발생했습니다.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-[#f8f9ff] text-[#0b1c30] min-h-screen flex flex-col items-center justify-center relative overflow-hidden">

            {/* Background Decoration */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] bg-[#b4c5ff] rounded-full blur-[120px] opacity-20" />
                <div className="absolute -bottom-[10%] -right-[5%] w-[40%] h-[40%] bg-[#d3e4fe] rounded-full blur-[120px] opacity-30" />
            </div>

            {/* Login Container */}
            <main className="z-10 w-full max-w-[440px] px-4">

                {/* Header / Brand */}
                <div className="text-center mb-8">
                    <h1 className="text-[36px] leading-[44px] tracking-[-0.02em] font-bold text-[#004ac6] mb-1">
                        SupportFlow
                    </h1>
                    <p className="text-[14px] leading-[20px] text-[#434655]">
                        워크플로우의 가속화, 인공지능 지원 시스템
                    </p>
                </div>

                {/* Login Card */}
                <div className="bg-white border border-[#c3c6d7] rounded-xl shadow-md p-8">

                    <div className="mb-6">
                        <h2 className="text-[20px] leading-[28px] font-semibold text-[#0b1c30] mb-1">
                            환영합니다
                        </h2>
                        <p className="text-[14px] leading-[20px] text-[#434655]">
                            서비스 이용을 위해 계정에 로그인해주세요.
                        </p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>

                        {/* Email Field */}
                        <div className="space-y-1">
                            <label
                                htmlFor="email"
                                className="text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-[#434655] block"
                            >
                                이메일 주소
                            </label>
                            <div className="relative">
                                <span
                                    className={`material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[20px] transition-colors ${emailFocused ? 'text-[#004ac6]' : 'text-[#737686]'
                                        }`}
                                    style={{ fontVariationSettings: emailFocused ? "'FILL' 1" : "'FILL' 0" }}
                                >
                                    mail
                                </span>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="name@company.com"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    onFocus={() => setEmailFocused(true)}
                                    onBlur={() => setEmailFocused(false)}
                                    className="w-full pl-[44px] pr-4 py-4 bg-white border border-[#c3c6d7] rounded-lg text-[14px] leading-[20px] focus:outline-none focus:border-[#004ac6] focus:ring-4 focus:ring-[#004ac6]/10 transition-all"
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="space-y-1">
                            <label
                                htmlFor="password"
                                className="text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-[#434655] block"
                            >
                                비밀번호
                            </label>
                            <div className="relative">
                                <span
                                    className={`material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[20px] transition-colors ${passwordFocused ? 'text-[#004ac6]' : 'text-[#737686]'
                                        }`}
                                    style={{ fontVariationSettings: passwordFocused ? "'FILL' 1" : "'FILL' 0" }}
                                >
                                    lock
                                </span>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    onFocus={() => setPasswordFocused(true)}
                                    onBlur={() => setPasswordFocused(false)}
                                    className="w-full pl-[44px] pr-4 py-4 bg-white border border-[#c3c6d7] rounded-lg text-[14px] leading-[20px] focus:outline-none focus:border-[#004ac6] focus:ring-4 focus:ring-[#004ac6]/10 transition-all"
                                />
                            </div>
                        </div>

                        {/* Remember & Forgot */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 rounded border-[#c3c6d7] text-[#004ac6] focus:ring-[#004ac6] cursor-pointer transition-colors"
                                />
                                <span className="text-[14px] leading-[20px] text-[#434655] group-hover:text-[#0b1c30] transition-colors">
                                    로그인 상태 유지
                                </span>
                            </label>
                            <Link
                                href="#"
                                className="text-[14px] leading-[20px] text-[#004ac6] hover:underline transition-all"
                            >
                                비밀번호를 잊으셨나요?
                            </Link>
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-[#004ac6] text-white text-[20px] leading-[28px] font-semibold py-4 rounded-lg shadow-sm hover:bg-[#003ea8] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <span className="material-symbols-outlined text-[20px] animate-spin">
                                        progress_activity
                                    </span>
                                    처리 중...
                                </>
                            ) : (
                                <>
                                    로그인
                                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                                </>
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-[#c3c6d7]" />
                        </div>
                        <div className="relative flex justify-center">
                            <span className="bg-white px-4 text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-[#434655]">
                                또는 소셜 계정으로 로그인
                            </span>
                        </div>
                    </div>

                    {/* Social Login Buttons */}
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            type="button"
                            className="flex items-center justify-center gap-2 py-4 px-4 border border-[#c3c6d7] rounded-lg bg-white hover:bg-[#eff4ff] transition-colors active:scale-95"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            <span className="text-[14px] leading-[20px] text-[#0b1c30]">Google</span>
                        </button>

                        <button
                            type="button"
                            className="flex items-center justify-center gap-2 py-4 px-4 border border-[#c3c6d7] rounded-lg bg-[#FAE100] hover:bg-[#F7E600] transition-colors active:scale-95"
                        >
                            <span
                                className="material-symbols-outlined text-black text-[20px]"
                                style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                                chat_bubble
                            </span>
                            <span className="text-[14px] leading-[20px] text-black">Kakao</span>
                        </button>
                    </div>
                </div>

                {/* Sign Up Link */}
                <p className="text-center mt-8 text-[14px] leading-[20px] text-[#434655]">
                    계정이 없으신가요?{' '}
                    <span className="text-[#004ac6] font-bold hover:underline ml-1" onClick={handleSignupClick}>
                        회원가입 하기
                    </span>
                </p>
            </main>

            {/* Footer */}
            <footer className="mt-auto w-full py-6">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center opacity-80 transition-opacity hover:opacity-100">
                    <span className="text-[14px] leading-[20px] text-[#545f73]">
                        © 2024 SupportFlow AI. All rights reserved.
                    </span>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link href="#" className="text-[14px] leading-[20px] text-[#545f73] hover:text-[#004ac6] transition-colors">
                            개인정보 처리방침
                        </Link>
                        <Link href="#" className="text-[14px] leading-[20px] text-[#545f73] hover:text-[#004ac6] transition-colors">
                            이용약관
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
