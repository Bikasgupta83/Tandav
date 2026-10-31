//Common_Templates/Hero/Video.jsx
//
// Pass a video from your assets folder, e.g.
//   import heroVideo from "../../assets/hero.mp4";
//   <Video videoSrc={heroVideo} poster={heroPoster} ... />
// Without videoSrc it falls back to an animated gradient so it never looks empty.

import { HiArrowRight, HiPlay } from "react-icons/hi";

function Video({ title, subtitle, buttonText, videoSrc, poster }) {
    return (
        <section className="@container relative isolate flex min-h-[420px] items-center overflow-hidden bg-neutral-900 @xl:min-h-[560px]">
            {videoSrc ? (
                <video
                    className="absolute inset-0 -z-20 h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={poster}
                >
                    <source src={videoSrc} type="video/mp4" />
                </video>
            ) : (
                <div className="absolute inset-0 -z-20 animate-pulse bg-gradient-to-br from-orange-700 via-neutral-900 to-indigo-900" />
            )}

            {/* readability overlay */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />

            <div className="mx-auto w-full max-w-5xl px-6 py-14">
                <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white @xl:text-5xl @4xl:text-6xl">
                    {title}
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-200 @xl:text-lg">{subtitle}</p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button className="group inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-orange-700 cursor-pointer">
                        {buttonText}
                        <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <button className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-orange-300 cursor-pointer">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                            <HiPlay className="h-5 w-5" />
                        </span>
                        Watch story
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Video;