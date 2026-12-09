import { useEffect, useRef, useState } from 'react';

function HeroBackgroundVideo() {
    const videoRef = useRef<HTMLVideoElement | null>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            video.pause();
            return;
        }

        const handleVisibilityChange = () => {
            if (document.hidden) {
                video.pause();
            } else {
                void video.play().catch(() => {});
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, []);

    return (
        <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/home-video-poster.webp"
        >
            <source src="/media/home-video.webm" type="video/webm" />
            <source src="/media/home-video-1080p.mp4" type="video/mp4" />
        </video>
    );
}

export default function HomePage() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const tooltipRef = useRef<HTMLDivElement | null>(null);
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;
        const tooltip = tooltipRef.current;
        if (!section || !tooltip) return;

        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;
        let rafId: number;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = section.getBoundingClientRect();
            const offsetX = 22;
            const offsetY = 22;

            const tooltipWidth = tooltip.offsetWidth || 280;
            const tooltipHeight = tooltip.offsetHeight || 160;

            const rawX = e.clientX - rect.left + offsetX;
            const rawY = e.clientY - rect.top + offsetY;

            targetX = Math.min(rawX, rect.width - tooltipWidth - 16);
            targetY = Math.min(rawY, rect.height - tooltipHeight - 16);
        };

        const animate = () => {
            currentX += (targetX - currentX) * 0.16;
            currentY += (targetY - currentY) * 0.16;

            tooltip.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
            rafId = requestAnimationFrame(animate);
        };

        section.addEventListener('mousemove', handleMouseMove);
        rafId = requestAnimationFrame(animate);

        return () => {
            section.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            className="relative h-full min-h-140 w-full overflow-hidden rounded-2xl shadow-2xl select-none"
        >
            <HeroBackgroundVideo />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/75 via-black/30 to-black/20"
            />
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
                <h1 className="text-6xl font-bold tracking-tight sm:text-7xl md:text-8xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
                    오테자
                </h1>
                <div className="my-6 h-px w-16 bg-white/40" />
                <p className="max-w-md text-lg font-light tracking-wide text-white/85 sm:text-xl md:text-2xl">
                    당신을 위한 인증 서버
                </p>{' '}
                <span className="absolute top-5 right-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-widest uppercase backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Authezat · Authentication Server
                </span>
            </div>
            <div
                ref={tooltipRef}
                aria-hidden={!isHovering}
                className={`pointer-events-none absolute top-0 left-0 z-20 hidden md:block w-72 rounded-xl border border-white/20 bg-black/55 p-4 text-left text-white shadow-2xl backdrop-blur-md transition-opacity duration-300 will-change-transform ${
                    isHovering ? 'opacity-100' : 'opacity-0'
                }`}
            >
                <div className="flex items-center justify-between border-b border-white/15 pb-2 mb-2.5">
                    <div>
                        <p className="text-xs font-semibold tracking-wider text-emerald-300 uppercase">
                            Origin · France
                        </p>
                        <h2 className="text-base font-bold tracking-tight">
                            Authezat <span className="text-xs font-normal text-white/60">(오테자)</span>
                        </h2>
                    </div>
                    <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] text-white/80">
                        45°38′N 3°11′E
                    </span>
                </div>
                <p className="text-xs leading-relaxed text-white/85">
                    프랑스 중부 오베르뉴론알프 레지옹, <strong>퓌드돔(Puy-de-Dôme)</strong> 데파르트망에 자리한 유서
                    깊은 코뮌입니다.
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-white/65">
                    클레르몽페랑 남쪽의 고지대에 위치하며, 11세기 로마네스크 양식의{' '}
                    <em>생-장-바티스트(Saint-Jean-Baptiste)</em> 교회가 보존된 평온한 마을에서 이름을 따왔습니다.
                </p>
            </div>
        </section>
    );
}
