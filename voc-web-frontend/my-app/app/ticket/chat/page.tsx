'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// ─── 타입 정의 ─────────────────────────────────────────────────────
interface ChatSession {
    id: string;
    name: string;
    avatar?: string;
    initials?: string;
    lastMessage: string;
    time: string;
    isActive?: boolean;
    hasUnread?: boolean;
    avatarBg?: string;
}

interface Message {
    id: string;
    type: 'customer' | 'agent' | 'ai-suggestion';
    content: string;
    time: string;
    avatar?: string;
}

// ─── 목업 데이터 ────────────────────────────────────────────────────
const CHAT_SESSIONS: ChatSession[] = [
    {
        id: '1',
        name: '김지수',
        avatar:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuD2MvVLW6qMZkaVahspv-RcyL1fBmKyU39x3_SHOuRxOVf16F-gq7KLh1hIn-bEIdrA2MZlLLhZv1fM6xwbuB7Pj_reDmndqn2_rgP8KcBtS6rh4dlFTsALVSyhRFXJFI6B0qJt-IGg2XPxluQDDKxFixZRhaV9Gi1X9SV2yzxkVFpkDxbQR1hGu--U359aT1PqtkcP-hALUeJaphvrwq5-d9f3M-hraZk2woPk2J8e6xVIxtbEO6kD95oqn7t3ySBsTwjeMPqVxcY',
        lastMessage: '배송 상태를 확인하고 싶어요.',
        time: '방금 전',
        isActive: true,
    },
    {
        id: '2',
        name: '이영희',
        initials: '이',
        avatarBg: 'bg-secondary-container text-on-secondary-container',
        lastMessage: '환불 정책에 대해 궁금한 점이 있습니다.',
        time: '5분 전',
    },
    {
        id: '3',
        name: '박준호',
        avatar:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAgPXxanHGcPt8KXH11xmhogslEULOKd3DAcKl0r6dID8H9TkdRYmOMQeTxM925zmkxlGMKi7k3XsdQlkmyZn8DpyxCAVDBQhUYcXJLjL1w6Y8g5t4o0w9YAxUJcLIKeokT8GrKcegdQLETJVhPWobIvG7_uBLXSenZ9qrwp8A87QG7uuQrisxYOFvQyT8emCbqOQy8JAkjbTW743RzbOLJ41OLb6dg0vm8e6gMDcSbZ1G7pXBXzKTkWH_ol-I6LbmFGXMhXVCKeZM',
        lastMessage: '감사합니다! 해결되었습니다.',
        time: '12분 전',
        hasUnread: true,
    },
    {
        id: '4',
        name: '최민수',
        initials: '최',
        avatarBg: 'bg-tertiary-container text-on-tertiary-container',
        lastMessage: '로그인 오류가 계속 발생합니다.',
        time: '28분 전',
    },
];

const INITIAL_MESSAGES: Message[] = [
    {
        id: '1',
        type: 'customer',
        content: '안녕하세요. 어제 주문한 상품의 배송 상태를 확인하고 싶어서 연락드렸습니다.',
        time: '오후 2:15',
        avatar:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBJoV7NrWjoiPCJzIPsQ1F2FkDhTbvXcwB1gK2Db0vCpxKL61PAkZeKnP4egPw5UFYybiOX00Cv1WDGuYKz15v65itmeJdtKU56LArDFL5-95hy2_9KEh9rWWC31TmErEXQpAlQlZgbJo02R0XGl1H-LrD8-f1_6552QDrn-vniQ11JSWVumHJ77lk6NIogdP8Oqc1VscXZHtJZU50_-ZtqWNcjzQBSIfKuqOpP_dfxt_qZwuwhxgt8V-x-4C245N_IzTD4yaR-m-I',
    },
    {
        id: '2',
        type: 'agent',
        content:
            '안녕하세요 김지수 고객님! 서포트플로우 상담원 박세진입니다. 주문 정보를 확인해 드릴 테니 잠시만 기다려 주시겠습니까?',
        time: '오후 2:16',
    },
    {
        id: '3',
        type: 'customer',
        content: '네, 알겠습니다. 주문 번호는 #123456 입니다.',
        time: '오후 2:17',
        avatar:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBDk8vbK8_u8jx9hLzx798iQXDq8OjMrE1t8QpEb_BdatfYWIuKj3vGS4_BMhg6yKuYixtfnC9PcGfv8mFVQcqBosSSEMhwQp9VYbZ49s-a6-H6AoWdHuFJl5WE1sgxQbgp_axjhdvSugvSnQKh52J4iR5cuhTcmUjNN2NputGOoIECffIs9VWUtwboJ5trIo11QvPJcZ9H8CQbEw6RChzGnP6z3T_2PfQ8C94S0XjEaE-IxuhYhxJAso1-X81KH792XKoIoHTwYWY',
    },
    {
        id: '4',
        type: 'ai-suggestion',
        content:
            '고객님의 주문 #123456은 현재 CJ대한통운(송장: 987654321)으로 배송 중이며, 내일 오후 중 도착 예정입니다.',
        time: '오후 2:17',
    },
];

const NAV_ITEMS = [
    { icon: 'dashboard', label: 'Dashboard', href: '/', active: false },
    { icon: 'chat', label: 'Active Chats', href: '/ticket', active: true },
    { icon: 'confirmation_number', label: 'Tickets', href: '#', active: false },
    { icon: 'analytics', label: 'Analytics', href: '#', active: false },
    { icon: 'settings', label: 'Settings', href: '#', active: false },
];

// ─── SideNavBar 컴포넌트 ────────────────────────────────────────────
function SideNavBar() {
    return (
        <aside className="fixed left-0 h-full w-60 bg-surface-container-lowest flex flex-col p-md gap-sm shadow-md z-50">
            {/* 브랜드 */}
            <div className="mb-xl px-sm">
                <h1 className="text-headline-md font-bold text-on-surface">SupportFlow</h1>
            </div>

            {/* 네비게이션 */}
            <nav className="flex flex-col gap-sm flex-grow">
                {NAV_ITEMS.map((item) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        className={`flex items-center gap-md rounded-lg p-md transition-all ${item.active
                                ? 'bg-primary-container text-on-primary-container scale-[0.98]'
                                : 'text-on-surface-variant hover:bg-surface-variant'
                            }`}
                    >
                        <span
                            className="material-symbols-outlined"
                            style={item.active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                        >
                            {item.icon}
                        </span>
                        <span className="text-label-md font-semibold">{item.label}</span>
                    </Link>
                ))}
            </nav>

            {/* 하단 프로필 */}
            <div className="mt-auto border-t border-outline-variant pt-md flex flex-col gap-xs">
                <div className="flex items-center gap-md p-sm mb-md">
                    <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary">person</span>
                    </div>
                    <div>
                        <p className="text-label-md font-semibold text-on-surface">Agent Profile</p>
                        <p className="text-[10px] text-primary flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" /> Online
                        </p>
                    </div>
                </div>
                <Link
                    href="#"
                    className="flex items-center gap-md text-on-surface-variant hover:bg-surface-variant rounded-lg p-sm transition-colors"
                >
                    <span className="material-symbols-outlined">help</span>
                    <span className="text-label-md font-semibold">Help Center</span>
                </Link>
                <Link
                    href="#"
                    className="flex items-center gap-md text-error hover:bg-surface-variant rounded-lg p-sm transition-colors"
                >
                    <span className="material-symbols-outlined">logout</span>
                    <span className="text-label-md font-semibold">Logout</span>
                </Link>
            </div>
        </aside>
    );
}

// ─── ChatSessionItem 컴포넌트 ───────────────────────────────────────
function ChatSessionItem({
    session,
    isSelected,
    onClick,
}: {
    session: ChatSession;
    isSelected: boolean;
    onClick: () => void;
}) {
    return (
        <div
            onClick={onClick}
            className={`p-md cursor-pointer transition-colors border-b border-outline-variant/30 ${isSelected
                    ? 'bg-surface-container-high border-l-4 border-l-primary'
                    : 'hover:bg-surface-container-highest'
                }`}
        >
            <div className="flex gap-md items-start">
                {session.avatar ? (
                    <Image
                        src={session.avatar}
                        alt={session.name}
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                        unoptimized
                    />
                ) : (
                    <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold flex-shrink-0 ${session.avatarBg}`}
                    >
                        {session.initials}
                    </div>
                )}
                <div className="flex-grow min-w-0">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-label-md font-semibold text-on-surface truncate">{session.name}</span>
                        <span className="text-[10px] text-outline">{session.time}</span>
                    </div>
                    <p className="text-body-md text-on-surface-variant truncate">{session.lastMessage}</p>
                </div>
                {session.hasUnread && (
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                )}
            </div>
        </div>
    );
}

// ─── MessageBubble 컴포넌트 ────────────────────────────────────────
function MessageBubble({ message }: { message: Message }) {
    // AI 추천 카드
    if (message.type === 'ai-suggestion') {
        return (
            <div className="flex flex-col gap-1 items-start max-w-[80%] ml-12">
                <div className="glass-card p-md rounded-2xl border-l-4 border-secondary shadow-lg">
                    <div className="flex items-center gap-2 mb-2 text-primary">
                        <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                        <span className="text-label-md font-semibold">AI 추천 답변</span>
                    </div>
                    <p className="text-body-md text-on-surface-variant mb-md">{message.content}</p>
                    <button className="text-primary text-label-md font-semibold hover:underline">
                        이 답변 사용하기
                    </button>
                </div>
            </div>
        );
    }

    // 상담원 메시지 (오른쪽)
    if (message.type === 'agent') {
        return (
            <div className="flex flex-col gap-1 items-end self-end max-w-[80%]">
                <div className="bg-primary text-on-primary p-md rounded-2xl rounded-br-none shadow-md">
                    <p className="text-body-md">{message.content}</p>
                </div>
                <span className="text-[10px] text-outline mr-1">{message.time}</span>
            </div>
        );
    }

    // 고객 메시지 (왼쪽)
    return (
        <div className="flex gap-md max-w-[80%]">
            {message.avatar && (
                <Image
                    src={message.avatar}
                    alt="고객"
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full self-end mb-1 flex-shrink-0"
                    unoptimized
                />
            )}
            <div className="flex flex-col gap-1">
                <div className="bg-surface-container-highest text-on-surface-variant p-md rounded-2xl rounded-bl-none shadow-sm">
                    <p className="text-body-md">{message.content}</p>
                </div>
                <span className="text-[10px] text-outline ml-1">{message.time}</span>
            </div>
        </div>
    );
}

// ─── 메인 페이지 컴포넌트 ──────────────────────────────────────────
export default function TicketPage() {
    const [selectedId, setSelectedId] = useState<string>('1');
    const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
    const [inputValue, setInputValue] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // 새 메시지 도착 시 자동 스크롤
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // textarea 높이 자동 조절
    const handleTextareaInput = () => {
        const el = textareaRef.current;
        if (!el) return;
        el.style.height = 'auto';
        el.style.height = `${el.scrollHeight}px`;
    };

    // 메시지 전송
    const handleSend = () => {
        if (!inputValue.trim()) return;
        const newMsg: Message = {
            id: Date.now().toString(),
            type: 'agent',
            content: inputValue.trim(),
            time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, newMsg]);
        setInputValue('');
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
        }
    };

    // Enter 전송 (Shift+Enter는 줄바꿈)
    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    // 검색 필터
    const filteredSessions = CHAT_SESSIONS.filter(
        (s) => s.name.includes(searchQuery) || s.lastMessage.includes(searchQuery)
    );

    const activeSession = CHAT_SESSIONS.find((s) => s.id === selectedId) ?? CHAT_SESSIONS[0];

    return (
        <div className="bg-background text-on-background h-screen flex overflow-hidden">
            {/* 사이드바 */}
            <SideNavBar />

            {/* 메인 컨텐츠 */}
            <main className="ml-60 flex-grow flex overflow-hidden">

                {/* ── 채팅 세션 목록 ── */}
                <section className="w-80 border-r border-outline-variant bg-surface-container-low flex flex-col flex-shrink-0">
                    <div className="p-lg border-b border-outline-variant">
                        <h2 className="text-headline-md font-semibold text-on-surface">활성 채팅</h2>
                        <div className="mt-md relative">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                                search
                            </span>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="채팅 검색..."
                                className="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex-grow overflow-y-auto">
                        {filteredSessions.map((session) => (
                            <ChatSessionItem
                                key={session.id}
                                session={session}
                                isSelected={selectedId === session.id}
                                onClick={() => setSelectedId(session.id)}
                            />
                        ))}
                    </div>
                </section>

                {/* ── 채팅 영역 ── */}
                <section className="flex-grow flex flex-col relative overflow-hidden">

                    {/* 채팅 헤더 */}
                    <header className="h-20 border-b border-outline-variant bg-surface px-lg flex items-center justify-between z-10 flex-shrink-0">
                        <div className="flex items-center gap-md">
                            {activeSession.avatar ? (
                                <Image
                                    src={activeSession.avatar}
                                    alt={activeSession.name}
                                    width={40}
                                    height={40}
                                    className="w-10 h-10 rounded-full object-cover shadow-sm"
                                    unoptimized
                                />
                            ) : (
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${activeSession.avatarBg}`}
                                >
                                    {activeSession.initials}
                                </div>
                            )}
                            <div>
                                <h3 className="text-headline-md font-semibold text-on-surface leading-tight">
                                    {activeSession.name}
                                    <span className="text-label-sm text-outline ml-2 font-normal">#UID-8829</span>
                                </h3>
                                <div className="flex items-center gap-2">
                                    <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-[10px] font-bold">
                                        VIP
                                    </span>
                                    <span className="text-label-md text-on-surface-variant">서울, 대한민국</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-md">
                            <button
                                className="p-2 text-on-surface-variant hover:bg-surface-variant rounded-full transition-colors"
                                aria-label="전화 연결"
                            >
                                <span className="material-symbols-outlined">call</span>
                            </button>
                            <button
                                className="p-2 text-on-surface-variant hover:bg-surface-variant rounded-full transition-colors"
                                aria-label="영상 통화"
                            >
                                <span className="material-symbols-outlined">video_call</span>
                            </button>
                            <button
                                className="p-2 text-on-surface-variant hover:bg-surface-variant rounded-full transition-colors"
                                aria-label="더보기"
                            >
                                <span className="material-symbols-outlined">more_vert</span>
                            </button>
                            <button className="ml-2 px-md py-sm bg-primary text-on-primary rounded-xl text-label-md font-semibold shadow-md hover:opacity-90 active:scale-95 transition-all">
                                티켓 종료
                            </button>
                        </div>
                    </header>

                    {/* 메시지 목록 */}
                    <div className="flex-grow overflow-y-auto p-lg space-y-lg flex flex-col">
                        <div className="text-center">
                            <span className="px-3 py-1 bg-surface-container text-outline text-[11px] rounded-full uppercase tracking-wider">
                                오늘
                            </span>
                        </div>

                        {messages.map((msg) => (
                            <MessageBubble key={msg.id} message={msg} />
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* 메시지 입력 영역 */}
                    <div className="p-lg bg-surface border-t border-outline-variant flex-shrink-0">
                        <div className="flex items-end gap-md bg-surface-container-lowest border border-outline-variant rounded-2xl p-md shadow-sm focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all">
                            <button
                                className="p-2 text-outline hover:text-primary transition-colors"
                                aria-label="파일 첨부"
                            >
                                <span className="material-symbols-outlined">attach_file</span>
                            </button>
                            <button
                                className="p-2 text-outline hover:text-primary transition-colors"
                                aria-label="이모지"
                            >
                                <span className="material-symbols-outlined">sentiment_satisfied</span>
                            </button>
                            <textarea
                                ref={textareaRef}
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onInput={handleTextareaInput}
                                onKeyDown={handleKeyDown}
                                className="flex-grow bg-transparent border-none focus:ring-0 resize-none max-h-32 text-body-md py-2 outline-none"
                                placeholder="메시지를 입력하세요... (Enter로 전송)"
                                rows={1}
                            />
                            <button
                                onClick={handleSend}
                                className="w-12 h-12 bg-primary text-on-primary rounded-xl flex items-center justify-center shadow-md hover:opacity-90 active:scale-95 transition-all flex-shrink-0"
                                aria-label="메시지 전송"
                            >
                                <span className="material-symbols-outlined">send</span>
                            </button>
                        </div>
                    </div>

                    {/* 오른쪽 고객 정보 패널 (xl 이상) */}
                    <div className="absolute right-0 top-20 bottom-0 w-72 bg-surface-container-lowest border-l border-outline-variant hidden xl:flex flex-col overflow-y-auto">
                        <div className="p-lg">
                            <h4 className="text-label-md font-semibold text-outline uppercase mb-md tracking-wide">
                                고객 정보
                            </h4>
                            <div className="space-y-md">
                                <div className="flex flex-col gap-1">
                                    <span className="text-[11px] text-outline">이메일</span>
                                    <span className="text-body-md text-on-surface">jisoo.kim@email.com</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-[11px] text-outline">연락처</span>
                                    <span className="text-body-md text-on-surface">010-1234-5678</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-[11px] text-outline">가입일</span>
                                    <span className="text-body-md text-on-surface">2023년 5월 12일</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-lg border-t border-outline-variant/30">
                            <h4 className="text-label-md font-semibold text-outline uppercase mb-md tracking-wide">
                                최근 주문 내역
                            </h4>
                            <div className="space-y-sm">
                                <div className="p-sm bg-surface-container rounded-lg">
                                    <div className="flex justify-between">
                                        <span className="text-label-md font-semibold text-on-surface">#123456</span>
                                        <span className="text-[10px] text-primary">배송 중</span>
                                    </div>
                                    <p className="text-[11px] text-on-surface-variant">울트라 게이밍 모니터 외 1건</p>
                                </div>
                                <div className="p-sm bg-surface-container rounded-lg">
                                    <div className="flex justify-between">
                                        <span className="text-label-md font-semibold text-on-surface">#123455</span>
                                        <span className="text-[10px] text-outline">배송 완료</span>
                                    </div>
                                    <p className="text-[11px] text-on-surface-variant">무선 기계식 키보드</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-lg mt-auto">
                            <button className="w-full py-md border border-outline text-on-surface-variant text-label-md font-semibold rounded-xl hover:bg-surface-variant transition-colors">
                                내역 전체보기
                            </button>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
