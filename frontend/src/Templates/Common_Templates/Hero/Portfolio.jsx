//Common_Templates/Hero/Portfolio.jsx
//
// Optional: pass avatarSrc (from your assets) to show a photo instead of the icon.

import { HiCode, HiDownload, HiMail, HiSparkles } from "react-icons/hi";

function Portfolio({ title, subtitle, buttonText, avatarSrc }) {
    const skills = ["Design", "Development", "Branding", "Strategy"];

    return (
        <section className="@container bg-white">
            <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-14 @2xl:grid-cols-[auto_1fr] @2xl:gap-14 @2xl:py-20">
                {/* Avatar */}
                <div className="mx-auto @2xl:mx-0">
                    <div className="relative">
                        <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-orange-400 via-amber-300 to-rose-400 opacity-80 blur-md" />
                        <div className="relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-orange-100 to-amber-50 shadow-xl @xl:h-52 @xl:w-52">
                            {avatarSrc ? (
                                <img src={avatarSrc} alt="Profile" className="h-full w-full object-cover" />
                            ) : (
                                <HiSparkles className="h-16 w-16 text-orange-500" />
                            )}
                        </div>
                        <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-bold text-white shadow">
                            <span className="h-1.5 w-1.5 rounded-full bg-white" /> Available
                        </span>
                    </div>
                </div>

                {/* Text */}
                <div className="text-center @2xl:text-left">
                    <p className="text-sm font-semibold text-orange-600">Hi, I&apos;m glad you&apos;re here 👋</p>
                    <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 @xl:text-4xl @4xl:text-5xl">
                        {title}
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-600 @xl:text-base @2xl:mx-0">{subtitle}</p>

                    <div className="mt-5 flex flex-wrap justify-center gap-2 @2xl:justify-start">
                        {skills.map((skill) => (
                            <span key={skill} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                                {skill}
                            </span>
                        ))}
                    </div>

                    <div className="mt-7 flex flex-wrap justify-center gap-3 @2xl:justify-start">
                        <button className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-orange-700 cursor-pointer">
                            <HiMail className="h-4 w-4" /> {buttonText}
                        </button>
                        <button className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 cursor-pointer">
                            <HiDownload className="h-4 w-4" /> Resume
                        </button>
                        <button className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-gray-500 transition hover:text-orange-600 cursor-pointer">
                            <HiCode className="h-4 w-4" /> Projects
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Portfolio;