"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const apiURL = process.env.NEXT_PUBLIC_API_URL;

const LOGOS = [
  {
    alt: "Amazon",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQ2Lfi8sncmUr85ToqFViqPAHwKaQS_DUq7qsEvoXLc42Z2ExL3BWrEQpsBgXrRXwYv_sdcZMdsaLgfJVyDZlNk6l7QwBs9_W-H-1oMqX0Zswcu_tI7ahxZxKYNtWFb-5Ycrsopd_NxZmmjoTGD_QX7gnKXZ-QgrfzRGhR1lV1fS6FFNohsrMvayvmDwHnk4v58-Hd-IE01hL4aWsXrGde-5rD95XS97VxjvDSaChexuGZsuicMdEssk4AaXrIVscsIWfZaL5W0Oc",
  },
  {
    alt: "Google",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBHZic-YIcPb7EdhPu2X9O3p1jm_zf-2r6nRkU791XsixCEK_5V1IEfggLpXcVWj4fwxjKJXLDHnowuanJzLAZpE11uVI7uL5HGjsLhKC7GyBTWflH1HJGD-JiT6rufpiqTqkKV3GUFTnu8qpaHlmfkR1qrdqPqiG4imPw07xXcznPTQpbjWY7RHKhkuTF9O79YoaxH7G0quRgMEsDcOPkoZBkwCXnd4hrISpAhiOfSBqhvpLsVeR9PcVmZClHSqP7Uz9VC8p-diU",
  },
  {
    alt: "Netflix",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgVgoLZaWhEd7BN5FVI8jxB9sRxDW33lAKKgNd0lLjgboDx1dOe-Eb7DBCdWoBS5ci9m9bVDXFK9yvQOytstWe-MfXG44uANx0yu5w6qnYFZsJIC5bFn2expq3yIDFv6DrM6qrQ4v4YCotJaTwdPRzViNIdRdi3GYBIIFIRE8XhMzuhgP2yFh9vPh1cqWasd8fhjNNURveyamaAxH9ao1D1ez3lXm8ne4DjkSOCtqYHwwE1vkilsFWhXc_JksSRdghIETxSToq66g",
  },
  {
    alt: "Slack",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYkD_4NgpijxwB4PwPDJbo6QgKdu-sB_yA4qKCaWGPPQjny16E_CWj3mxIabwiB3vZ-bN-9dNcTf72A6cjSAVSz51HnlHR_ugJX1FBMDxKEffGjiWE6DRSED5uOve_7rvyFgX7idSXr9e4EQquolW3jYCHX8fVlFSw4koz06bTfOn0yWMYnJFYm5e1n8uR-_5NCzyfZDDsMndBbQH2OurQ0biVDmkzoi27CcRCZvFDoIMs2_TUKomc2BS92wBcZiu7oNAftcH7btk",
  },
  {
    alt: "Microsoft",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXGcJeurUhQYGOH3nBXeq1H-uBY2c6paOnLE-ZpDHAb-khILOBmJAgvMK6m91l3wfz-33qHYMO7q8E_BPHn6sXe8Xs2Md-5guy0uXYKhpTwf1Ir8JVDvK4v6OHPbMbEX8yhsp9QdWY68mAEV-X1sfdrUNhhvJxO1zLckjJcBSSnEHo_ylwXft7wpGdEaOgs5vP2J5_phTG4DUkPC2Vd5ddavefrD5W5H3HyAdm6kpoTh_3qg9fXIqozqYXe_xT1zbH-YX5Q3zDHiE",
  },
  {
    alt: "Samsung",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-qooaPnSIfWaIZHebQ72iVBSo2HpksFgoQdYxk0sYm1V3eJdIFptNYXhjXAKte3V3D-yksPuO9Xt9BvZaDe2HWN1F5DupOI22TMzeweEepT3AqCQ8p8WxJPH_6zktphnmwVcHjjnVozh9W7CUftLO3RamEgbac8xyHh305n0NdIzjFlPAa-2Fwxnw1BVpb7jI5O4_AwDKrjn6firYP8zxWefKHaCKL0qevidXijQFg6nupFJXYFF5Wkmz5U1ro2P3Pal3c8tNptw",
  },
];

export default function HomePage() {
  const router = useRouter();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [user, setUser] = useState(null);

  const handleLoginClick = () => {
    router.push("/login");
  }
  /* ── 스크롤 이벤트: 헤더 압축 ── */
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;

    const handleScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add("py-[8px]");
        header.classList.remove("py-[16px]");
      } else {
        header.classList.add("py-[16px]");
        header.classList.remove("py-[8px]");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {

    setIsMounted(true);

    fetch(`${apiURL}/users/isLogin`, {
      method: 'GET',
      credentials: 'include',
    }).then((res) => {
      console.log('[isLogin] status:', res.status, res.ok);
      if (res.ok) return res.json();
      throw new Error('로그인 정보가 없습니다.');
    }).then((data) => {
      console.log('[isLogin] data:', data);
      setUser(data);
    }).catch((e) => {
      console.log('[isLogin] error:', e);
      setUser(null);
    });

    const token = localStorage.getItem('accessToken');
    if (token) {
      setIsLoggedIn(true);
    }

    const observerOptions: IntersectionObserverInit = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const revealOnScroll = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-10");
        }
      });
    }, observerOptions);

    document.querySelectorAll("section > div").forEach((el) => {
      el.classList.add(
        "transition-all",
        "duration-1000",
        "ease-out",
        "opacity-0",
        "translate-y-10"
      );
      revealOnScroll.observe(el);
    });

    return () => revealOnScroll.disconnect();
  }, []);

  const handleLogout = async () => {
    await fetch('http://localhost:8080/logout', {
      method: 'POST',
      credentials: 'include',
    });

    setUser(null);
    alert('로그아웃 되었습니다.');
    window.location.href = '/';
  }
  if (!isMounted) return null;

  return (
    <div className="bg-[#f8f9ff] text-[#0b1c30] font-sans selection:bg-[#dbe1ff] selection:text-[#00174b]">
      {/* ── 상단 네비게이션 ── */}
      <header className="fixed top-0 z-50 w-full bg-[#f8f9ff]/80 backdrop-blur-md border-b border-[#c3c6d7] shadow-sm transition-all duration-200 py-[16px]">
        <nav className="flex justify-between items-center w-full px-6 max-w-7xl mx-auto">
          <div className="font-bold text-[#004ac6] tracking-tight text-lg">
            SupportFlow{" "}
            <span className="text-xs font-bold bg-[#004ac6]/10 px-2 py-0.5 rounded-full ml-1 align-top">
              Enterprise
            </span>
          </div>

          {/* 데스크탑 링크 */}
          <div className="hidden md:flex gap-8 items-center">
            <a
              className="text-[#004ac6] border-b-2 border-[#004ac6] pb-1 transition-all duration-200 ease-in-out"
              href="#"
            >
              홈
            </a>
            <a
              className="text-[#434655] hover:text-[#004ac6] transition-colors"
              href="#"
            >
              솔루션
            </a>
            <a
              className="text-[#434655] hover:text-[#004ac6] transition-colors"
              href="#"
            >
              엔터프라이즈
            </a>
            <a
              className="text-[#434655] hover:text-[#004ac6] transition-colors"
              href="#"
            >
              고객사례
            </a>
          </div>

          {/* CTA 버튼 */}
          <div className="flex items-center gap-4">


            {user ? (
              <button onClick={handleLogout} style={{ cursor: 'pointer' }}>
                로그아웃
              </button>
            ) : (
              <button className="hidden sm:block text-[#434655] font-semibold hover:text-[#004ac6] transition-colors"
                onClick={handleLoginClick}>
                로그인
              </button>
            )}



            <button className="bg-[#004ac6] text-white px-6 py-2 rounded-lg font-bold hover:shadow-lg active:scale-95 transition-all">
              무료 체험하기
            </button>
          </div>
        </nav>
      </header>

      <main className="pt-24 overflow-x-hidden">
        {/* ── 히어로 섹션 ── */}
        <section className="relative px-6 py-8 md:py-32 max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#dbe1ff] text-[#00174b] px-4 py-1 rounded-full text-sm font-bold">
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified
              </span>
              엔터프라이즈 전용 솔루션 업데이트
            </div>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-[#0b1c30] tracking-tight">
              엔터프라이즈를 위한
              <br />
              <span className="text-[#004ac6]">확장 가능한 고객 지원 인프라</span>
            </h1>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="bg-[#004ac6] text-white px-8 py-4 rounded-xl text-lg font-bold shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all">
                무료 체험 시작하기
              </button>
              <button className="flex items-center justify-center gap-2 bg-white border border-[#c3c6d7] text-[#0b1c30] px-8 py-4 rounded-xl text-lg font-bold hover:bg-[#eff4ff] transition-all">
                데모 예약하기
                <span className="material-symbols-outlined">calendar_today</span>
              </button>
            </div>

            <div className="flex items-center gap-8 pt-6 border-t border-[#c3c6d7]/30">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-[#0b1c30]">300%</span>
                <span className="text-sm text-[#434655]">평균 응답 속도 향상</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-[#0b1c30]">99.9%</span>
                <span className="text-sm text-[#434655]">가동 시간 보장 (SLA)</span>
              </div>
            </div>
          </div>

          {/* 히어로 이미지 */}
          <div className="relative w-full aspect-square lg:aspect-video bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#c3c6d7]/50 group">
            <Image
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC757uX73xQ-Z26k-R88R-L188W-O-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q-2158_Q"
              alt="엔터프라이즈 고객 지원 분석 대시보드"
              fill
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </section>

        {/* ── 로고 마키 섹션 ── */}
        <section className="py-12 bg-white border-y border-[#c3c6d7]/30 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-sm font-bold text-[#434655] mb-8 tracking-widest uppercase">
              TRUSTED BY LEADING COMPANIES
            </p>
            <div className="marquee">
              {/* 첫 번째 세트 */}
              <div className="marquee-content">
                {LOGOS.map((logo) => (
                  <Image
                    key={logo.alt}
                    alt={logo.alt}
                    src={logo.src}
                    width={128}
                    height={32}
                    className="h-8 w-auto opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"
                    unoptimized
                  />
                ))}
              </div>
              {/* 복사본 (무한 스크롤) */}
              <div className="marquee-content" aria-hidden="true">
                {LOGOS.map((logo) => (
                  <Image
                    key={`dup-${logo.alt}`}
                    alt={logo.alt}
                    src={logo.src}
                    width={128}
                    height={32}
                    className="h-8 w-auto opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"
                    unoptimized
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 주요 기능 섹션 ── */}
        <section className="py-32 bg-[#eff4ff]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-24 space-y-4">
              <h2 className="text-3xl font-bold text-[#0b1c30]">
                글로벌 비즈니스를 위한 혁신적인 기능
              </h2>
              <p className="text-lg text-[#434655] max-w-3xl mx-auto">
                대규모 고객 관리에 최적화된 고급 기능을 통해 전례 없는 지원
                효율성을 경험하세요.
              </p>
            </div>

            <div className="space-y-32">
              {/* AI 기반 효율성 */}
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="order-2 md:order-1 relative rounded-3xl overflow-hidden shadow-xl aspect-video bg-white">
                  <Image
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-pM_W21q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z-M31q_Z"
                    alt="AI 고객 지원 티켓 분석 인터페이스"
                    fill
                    unoptimized
                  />
                </div>
                <div className="order-1 md:order-2 space-y-4 md:pl-8">
                  <div className="w-12 h-12 bg-[#2563eb] text-white rounded-xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">
                      auto_fix_high
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold">AI 기반 효율성 극대화</h3>
                  <p className="text-lg text-[#434655]">
                    최첨단 머신러닝 알고리즘이 티켓의 우선순위를 자동으로
                    지정하고 가장 적합한 상담원에게 배정합니다. AI 초안 생성을
                    통해 단순 응답 시간을 최대 70% 단축할 수 있습니다.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-[#0b1c30]">
                      <span className="material-symbols-outlined text-[#004ac6]">
                        check_circle
                      </span>
                      실시간 언어 번역 및 감정 분석
                    </li>
                    <li className="flex items-start gap-2 text-[#0b1c30]">
                      <span className="material-symbols-outlined text-[#004ac6]">
                        check_circle
                      </span>
                      자동 FAQ 제안 및 지식 베이스 연동
                    </li>
                  </ul>
                </div>
              </div>

              {/* 엔터프라이즈 보안 */}
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4 md:pr-8">
                  <div className="w-12 h-12 bg-[#d5e0f8] text-[#586377] rounded-xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">
                      security
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold">
                    엔터프라이즈급 보안 및 규정 준수
                  </h3>
                  <p className="text-lg text-[#434655]">
                    데이터 보호는 우리의 최우선 과제입니다. SOC2, GDPR, HIPAA를
                    포함한 글로벌 보안 표준을 준수하며 모든 데이터는 엔드 투 엔드
                    암호화로 보호됩니다.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-[#0b1c30]">
                      <span className="material-symbols-outlined text-[#004ac6]">
                        check_circle
                      </span>
                      맞춤형 데이터 보존 정책 및 접근 제어(RBAC)
                    </li>
                    <li className="flex items-start gap-2 text-[#0b1c30]">
                      <span className="material-symbols-outlined text-[#004ac6]">
                        check_circle
                      </span>
                      실시간 위협 모니터링 및 감사 로그
                    </li>
                  </ul>
                </div>
                <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-video bg-white">
                  <Image
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9E_v188_v188_v188_v188_v188_v188_v188_v188_v188_v188_v188_v188_v188_v188_v188_v188_v188_v188_v188_v188_v188_v188"
                    alt="디지털 보안 시각화"
                    fill
                    unoptimized
                  />
                </div>
              </div>

              {/* 에코시스템 통합 */}
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="order-2 md:order-1 relative rounded-3xl overflow-hidden shadow-xl aspect-video bg-white">
                  <Image
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8X_X8X_X8X_X8X_X8X_X8X_X8X_X8X_X8X_X8X_X8X_X8X_X8X_X8X_X8X_X8X_X8X_X8X_X8X_X8X_X"
                    alt="SupportFlow 에코시스템 통합 맵"
                    fill
                    unoptimized
                  />
                </div>
                <div className="order-1 md:order-2 space-y-4 md:pl-8">
                  <div className="w-12 h-12 bg-[#6b6e70] text-[#eff1f3] rounded-xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">hub</span>
                  </div>
                  <h3 className="text-2xl font-bold">완벽한 에코시스템 통합</h3>
                  <p className="text-lg text-[#434655]">
                    기존에 사용 중인 CRM, ERP, 커뮤니케이션 툴과 단 몇 분 만에
                    연결할 수 있습니다. 강력한 API와 Webhook을 통해 워크플로우를
                    완벽하게 맞춤화하세요.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Salesforce", "Zendesk", "Jira", "Slack", "+500 more"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-[#d3e4fe] rounded-full text-sm font-bold"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 고객 후기 섹션 ── */}
        <section className="py-32 px-6 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="bg-[#dbe1ff]/20 p-8 md:p-24 rounded-[3rem] relative">
              <span className="material-symbols-outlined absolute top-12 left-12 text-[#004ac6]/20 text-[120px] font-thin leading-none">
                format_quote
              </span>
              <div className="relative z-10 text-center space-y-6">
                <p className="text-xl md:text-2xl italic font-medium leading-relaxed text-[#0b1c30]">
                  &ldquo;SupportFlow는 단순한 소프트웨어가 아닙니다. 우리 팀이
                  고객 지원을 바라보는 방식을 완전히 바꿔놓았습니다. 도입 후
                  3개월 만에 고객 만족도(CSAT)가 25% 상승했고, 운영 비용은 15%
                  절감되었습니다.&rdquo;
                </p>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full bg-[#c3c6d7] overflow-hidden relative">
                    <Image
                      alt="Testimonial Portrait"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdi26VYQlm-QWAP8afQSRNCOiszntPoLOd7fZnXYfbecf9mRqx6K7p-ZG0kbgui8HE6N4xPc-Waa2UJnyipVaeojZsxYt0FunMSyDU-IM5FBd7d5IIN2WqnoWlIN4rsisKb6TkB1T2Vtihrb1cwlion467AdAFkjFJB0W8RNOrYcPzV4AxC6ZRaXLRxaaQGTnBKBefJ9euUtiL3Og1b5wlK4D5fzzbE60C5corDxoLhmM1f55nSb04jQY92quJIDJ18PxYMnG_Cdc"
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-[#0b1c30] text-lg">
                      김태우 (Kim Tae-woo)
                    </div>
                    <div className="text-[#434655] font-medium">
                      Global Operations CTO @ TechStream Solutions
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 가격 플랜 섹션 ── */}
        <section className="py-32 bg-[#eff4ff]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold">
                비즈니스 규모에 맞는 최적의 플랜
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {/* Professional */}
              <div className="bg-white p-8 rounded-3xl border border-[#c3c6d7]/50 shadow-sm flex flex-col h-full">
                <h3 className="text-xl font-bold mb-2">Professional</h3>
                <p className="text-[#434655] mb-8">중소기업을 위한 효율적인 시작</p>
                <div className="text-2xl font-bold mb-8">
                  ₩120,000{" "}
                  <span className="text-sm font-normal text-[#434655]">
                    /month
                  </span>
                </div>
                <ul className="space-y-2 mb-auto">
                  {["최대 20인 팀원", "기본 분석 대시보드", "이메일 지원"].map(
                    (item) => (
                      <li
                        key={item}
                        className="flex gap-2 text-[#434655]"
                      >
                        <span className="material-symbols-outlined text-[#004ac6] text-[20px]">
                          check
                        </span>
                        {item}
                      </li>
                    )
                  )}
                </ul>
                <button className="mt-8 w-full py-3 border border-[#004ac6] text-[#004ac6] font-bold rounded-xl hover:bg-[#dbe1ff] transition-all">
                  시작하기
                </button>
              </div>

              {/* Enterprise (강조) */}
              <div className="bg-[#004ac6] p-8 rounded-3xl shadow-xl flex flex-col h-full scale-105 relative z-10 text-white">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-[#004ac6] px-4 py-1 rounded-full text-sm font-bold shadow-md whitespace-nowrap">
                  MOST POPULAR
                </div>
                <h3 className="text-xl font-bold mb-2">Enterprise</h3>
                <p className="opacity-80 mb-8">대규모 조직을 위한 커스텀 솔루션</p>
                <div className="text-2xl font-bold mb-8">맞춤 견적</div>
                <ul className="space-y-2 mb-auto">
                  {[
                    "무제한 팀원 및 채널",
                    "전담 계정 매니저 (TAM)",
                    "맞춤형 AI 모델 훈련",
                    "화이트 라벨링 지원",
                    "99.99% 가동 시간 보장",
                  ].map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="material-symbols-outlined text-[20px]">
                        check
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="mt-8 w-full py-3 bg-white text-[#004ac6] font-bold rounded-xl hover:bg-[#eff4ff] transition-all">
                  영업팀에 문의
                </button>
              </div>

              {/* Custom */}
              <div className="bg-white p-8 rounded-3xl border border-[#c3c6d7]/50 shadow-sm flex flex-col h-full">
                <h3 className="text-xl font-bold mb-2">Custom</h3>
                <p className="text-[#434655] mb-8">
                  특수한 요구사항을 위한 맞춤 설계
                </p>
                <div className="text-2xl font-bold mb-8">별도 문의</div>
                <ul className="space-y-2 mb-auto">
                  {[
                    "온프레미스 설치 지원",
                    "프라이빗 클라우드 구성",
                    "무제한 API 호출",
                  ].map((item) => (
                    <li key={item} className="flex gap-2 text-[#434655]">
                      <span className="material-symbols-outlined text-[#004ac6] text-[20px]">
                        check
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="mt-8 w-full py-3 border border-[#004ac6] text-[#004ac6] font-bold rounded-xl hover:bg-[#dbe1ff] transition-all">
                  상담 신청
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── 최종 CTA 섹션 ── */}
        <section className="py-32 px-6">
          <div className="max-w-5xl mx-auto bg-[#213145] rounded-[3rem] p-8 md:p-32 text-center text-[#eaf1ff] relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-5 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                backgroundSize: "48px 48px",
              }}
            />
            <h2 className="text-3xl md:text-4xl font-bold mb-4 relative z-10">
              귀사의 고객 지원 수준을 격상시키세요.
            </h2>
            <p className="text-lg mb-8 opacity-80 max-w-2xl mx-auto relative z-10">
              전 세계 유수의 기업들과 함께하는 SupportFlow와 함께 최고의 고객
              경험을 설계하세요.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
              <button className="bg-[#004ac6] text-white px-8 py-4 rounded-xl text-lg font-bold shadow-lg hover:scale-105 transition-all">
                무료 체험 시작
              </button>
              <button className="bg-white/10 border border-white/20 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/20 transition-all">
                엔터프라이즈 데모 보기
              </button>
            </div>
            <p className="mt-6 text-sm opacity-60 relative z-10">
              복잡한 설정 없이 즉시 도입 가능합니다. 모든 데이터는 안전하게
              보호됩니다.
            </p>
          </div>
        </section>
      </main>

      {/* ── 푸터 ── */}
      <footer className="w-full mt-auto bg-[#dce9ff] border-t border-[#c3c6d7] py-24">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 space-y-4">
            <div className="text-[#004ac6] font-bold text-lg">SupportFlow AI</div>
            <p className="text-[#545f73] leading-relaxed">
              전 세계 500개 이상의 기업이 신뢰하는 글로벌 고객 지원
              플랫폼입니다.
            </p>
            <div className="flex gap-4">
              <a
                className="w-10 h-10 rounded-full bg-[#c3c6d7]/30 flex items-center justify-center hover:bg-[#004ac6]/20 transition-colors"
                href="#"
              >
                <span className="material-symbols-outlined text-[#0b1c30] text-xl">
                  language
                </span>
              </a>
              <a
                className="w-10 h-10 rounded-full bg-[#c3c6d7]/30 flex items-center justify-center hover:bg-[#004ac6]/20 transition-colors"
                href="#"
              >
                <span className="material-symbols-outlined text-[#0b1c30] text-xl">
                  public
                </span>
              </a>
            </div>
          </div>

          {[
            {
              title: "제품",
              links: ["주요 기능", "AI 자동화", "통합 가이드", "업데이트 소식"],
            },
            {
              title: "엔터프라이즈",
              links: ["솔루션 개요", "보안 및 규정 준수", "고객 성공 사례", "데모 요청"],
            },
            {
              title: "지원 및 정책",
              links: ["고객 지원 센터", "개인정보 처리방침", "이용 약관", "SLA 보장"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-bold mb-6 text-[#0b1c30]">{col.title}</h4>
              <ul className="space-y-4 text-[#434655]">
                {col.links.map((link) => (
                  <li key={link}>
                    <a className="hover:text-[#004ac6] transition-colors" href="#">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-8 mt-16 pt-8 border-t border-[#c3c6d7]/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#545f73] text-sm">
            © 2024 SupportFlow AI Enterprise. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-[#545f73]">
            <span>대한민국 서울특별시 강남구</span>
            <span>사업자 등록번호: 000-00-00000</span>
          </div>
        </div>
      </footer>
    </div>
  );
}