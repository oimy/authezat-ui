import { postSignOut } from '@apis/auth/signin.api';
import BellSvg from '@assets/icon/bell.svg?react';
import { toast } from '@components/toast';
import useRequest from '@hooks/use-request';
import { useSessionStore } from '@hooks/use-session-store';
import { useEffect, useRef, useState } from 'react';

function formatRemainingTime(remainingMs: number): string {
    if (remainingMs <= 0) return '만료됨';
    const totalSeconds = Math.floor(remainingMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    if (minutes > 0) {
        return `${minutes}분 ${String(seconds).padStart(2, '0')}초`;
    }
    return `${seconds}초`;
}

export default function Header({ title }: { title: string }) {
    const session = useSessionStore((state) => state.session);
    const clearSession = useSessionStore((state) => state.clearSession);
    const [nowMs, setNowMs] = useState(() => Date.now());
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSigningOut, setIsSigningOut] = useState(false);
    const profileContainerRef = useRef<HTMLDivElement | null>(null);

    const { fetch: fetchPostSignOut } = useRequest(postSignOut);

    const isLoggedIn = session !== null && session.expiresAtMs > nowMs;
    const activeUserName = isLoggedIn ? session.name : null;
    const avatarInitial = activeUserName ? activeUserName.trim().slice(0, 1) : '';
    const remainingLabel = isLoggedIn ? formatRemainingTime(session.expiresAtMs - nowMs) : null;

    useEffect(() => {
        if (!session) {
            setIsMenuOpen(false);
            return;
        }

        const checkExpiry = () => {
            const currentNow = Date.now();
            setNowMs(currentNow);

            if (session.expiresAtMs <= currentNow) {
                clearSession();
                setIsMenuOpen(false);
            }
        };

        checkExpiry();
        const timerId = window.setInterval(checkExpiry, 1000);

        return () => {
            window.clearInterval(timerId);
        };
    }, [session, clearSession]);

    // 팝오버 외부 클릭 및 ESC 닫기
    useEffect(() => {
        if (!isMenuOpen) return;

        const handleOutsideClick = (e: MouseEvent) => {
            if (profileContainerRef.current && !profileContainerRef.current.contains(e.target as Node)) {
                setIsMenuOpen(false);
            }
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isMenuOpen]);

    const handleSignOut = () => {
        if (isSigningOut) return;
        setIsSigningOut(true);

        fetchPostSignOut({})
            .then(() => toast.success('성공적으로 로그아웃 되었습니다.'))
            .catch((error) => toast.error('로그아웃에 실패했습니다.', error))
            .finally(() => {
                clearSession();
                setIsMenuOpen(false);
                setIsSigningOut(false);
            });
    };

    return (
        <div className="h-15 fixed top-0 left-15 z-30" style={{ width: 'calc(100% - 72px)' }}>
            <div className="w-full grid grid-cols-[auto_auto_30px_50px] items-center gap-2.5 pt-2">
                <p className="w-full h-full pt-2 pl-4 text-gray-777">{title}</p>
                <span></span>
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-eee">
                    <BellSvg width={20} height={20} />
                </span>
                {isLoggedIn ? (
                    <div ref={profileContainerRef} className="relative flex justify-center">
                        <button
                            type="button"
                            onClick={() => setIsMenuOpen((prev) => !prev)}
                            aria-expanded={isMenuOpen}
                            aria-haspopup="menu"
                            title={activeUserName ?? undefined}
                            className="w-8 h-8 flex items-center justify-center rounded-full bg-green-400 text-xs font-semibold text-white select-none cursor-pointer hover:brightness-95 transition"
                        >
                            {avatarInitial}
                        </button>

                        {isMenuOpen && (
                            <div
                                role="menu"
                                className="absolute right-0 top-10 w-56 rounded-2xl border border-gray-200 bg-white p-3 text-left shadow-xl z-40"
                            >
                                {/* 상단: 사용자명 및 남은 세션 시간 */}
                                <div className="border-b border-gray-100 pb-2.5">
                                    <p className="text-xs font-semibold text-gray-900 truncate">{activeUserName}</p>
                                    <div className="mt-1.5 flex items-center justify-between text-xs">
                                        <span className="text-gray-500">남은 세션</span>
                                        <span className="font-medium text-gray-800 tabular-nums">{remainingLabel}</span>
                                    </div>
                                    {session?.expiredAt && (
                                        <p className="mt-1 text-[11px] text-gray-400 truncate">
                                            만료: {new Date(session.expiredAt).toLocaleTimeString('ko-KR')}
                                        </p>
                                    )}
                                </div>

                                {/* 하단: 로그아웃 버튼 */}
                                <div className="pt-2">
                                    <button
                                        type="button"
                                        role="menuitem"
                                        onClick={handleSignOut}
                                        disabled={isSigningOut}
                                        className="w-full rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-100 disabled:opacity-50 transition-colors cursor-pointer"
                                    >
                                        {isSigningOut ? '로그아웃 중...' : '로그아웃'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <a
                        href="/auth/signin"
                        className="h-8 flex flex-center rounded-full bg-gray-900 text-xs font-medium text-white whitespace-nowrap hover:bg-gray-800 transition-colors cursor-pointer"
                    >
                        로그인
                    </a>
                )}
            </div>
        </div>
    );
}
