//Common_Templates/Hero/Video.jsx

import { HiArrowRight, HiPlay, HiVolumeOff, HiVolumeUp } from "react-icons/hi";
import { useRef, useState } from "react";
import SmartLink from "../../shared/SmartLink";
import { ITEMS_ALIGN, JUSTIFY_ALIGN, TEXT_ALIGN } from "../../shared/sectionStyles";
import HeroShell from "./HeroShell";

function Video({
    eyebrow, title, subtitle, buttonText, buttonLink, secondaryButtonText, secondaryButtonLink,
    videoSrc, poster, align = "left", height, bgImage, overlay = 60, selectedElement, onSelectElement,
}) {
    const videoRef = useRef(null);
    const [playing, setPlaying] = useState(true);
    const [muted, setMuted] = useState(true);

    const togglePlay = (e) => {
        e.stopPropagation();
        const vid = videoRef.current;
        if (!vid) return;
        if (vid.paused) {
            vid.play();
            setPlaying(true);
        } else {
            vid.pause();
            setPlaying(false);
        }
    };

    const toggleMute = (e) => {
        e.stopPropagation();
        const vid = videoRef.current;
        if (!vid) return;
        vid.muted = !vid.muted;
        setMuted(vid.muted);
    };

    return (
        <HeroShell
            tone="dark"
            baseClass="bg-slate-950"
            bgImage={!videoSrc ? bgImage : undefined}
            overlay={overlay}
            height={height}
            selectedElement={selectedElement}
            onSelectElement={onSelectElement}
            backdrop={
                videoSrc ? (
                    <video
                        ref={videoRef}
                        src={videoSrc}
                        poster={poster || undefined}
                        autoPlay
                        loop
                        muted={muted}
                        playsInline
                        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
                    />
                ) : null
            }
        >
            {videoSrc && (
                <div
                    className="pointer-events-none absolute inset-0 -z-10"
                    style={{
                        background: `rgba(0,0,0,${Math.min(100, Math.max(0, Number(overlay) || 0)) / 100})`,
                    }}
                />
            )}

            <div className={`relative mx-auto flex max-w-5xl flex-col px-6 py-16 @xl:py-24 ${ITEMS_ALIGN[align] || ""} ${TEXT_ALIGN[align] || ""}`}>
                {eyebrow && (
                    <span
                        data-field="eyebrow"
                        data-label="Eyebrow"
                        className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur"
                    >
                        {eyebrow}
                    </span>
                )}

                <h1
                    data-field="title"
                    data-label="Heading / Title"
                    className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white @xl:text-5xl @4xl:text-6xl"
                >
                    {title}
                </h1>

                {subtitle && (
                    <p
                        data-field="subtitle"
                        data-label="Description / Subtitle"
                        className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 @xl:text-lg"
                    >
                        {subtitle}
                    </p>
                )}

                {(buttonText || secondaryButtonText) && (
                    <div className={`mt-8 flex flex-wrap items-center gap-3 ${JUSTIFY_ALIGN[align] || ""}`}>
                        {buttonText && (
                            <SmartLink
                                href={buttonLink}
                                data-field="buttonText"
                                data-label="Primary Button"
                                data-element-name="button"
                                data-element-badge="<>"
                                className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700"
                            >
                                {buttonText}
                                <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </SmartLink>
                        )}
                        {secondaryButtonText && (
                            <SmartLink
                                href={secondaryButtonLink}
                                data-field="secondaryButtonText"
                                data-label="Secondary Button"
                                data-element-name="button"
                                data-element-badge="<>"
                                className="rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                            >
                                {secondaryButtonText}
                            </SmartLink>
                        )}
                    </div>
                )}

                {videoSrc && (
                    <div className={`mt-8 flex items-center gap-2 ${JUSTIFY_ALIGN[align] || ""}`}>
                        <button
                            type="button"
                            onClick={togglePlay}
                            aria-label={playing ? "Pause video" : "Play video"}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur transition hover:bg-black/70"
                        >
                            <HiPlay className="h-3.5 w-3.5" />
                            {playing ? "Pause" : "Play"}
                        </button>
                        <button
                            type="button"
                            onClick={toggleMute}
                            aria-label={muted ? "Unmute video" : "Mute video"}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur transition hover:bg-black/70"
                        >
                            {muted ? <HiVolumeOff className="h-3.5 w-3.5" /> : <HiVolumeUp className="h-3.5 w-3.5" />}
                            {muted ? "Unmute" : "Mute"}
                        </button>
                    </div>
                )}
            </div>
        </HeroShell>
    );
}

export default Video;