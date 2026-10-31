//Common_Templates/About.jsx
//
// layout: "image-left" | "image-right" | "centered"

import { HiPhotograph } from "react-icons/hi";

function About({ heading, description, image, layout = "image-left" }) {
    const centered = layout === "centered";
    const imageRight = layout === "image-right";

    const picture = (
        <div className={`relative overflow-hidden rounded-3xl shadow-xl ${centered ? "aspect-[16/8] w-full" : "aspect-[4/3]"}`}>
            {image ? (
                <img src={image} alt={heading} className="h-full w-full object-cover" />
            ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-200 via-amber-100 to-rose-100">
                    <HiPhotograph className="h-16 w-16 text-orange-400/80" />
                </div>
            )}
        </div>
    );

    const text = (
        <div className={centered ? "mx-auto max-w-2xl" : ""}>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600">Our story</p>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-gray-900 @xl:text-4xl">{heading}</h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-gray-600 @xl:text-base">{description}</p>
        </div>
    );

    return (
        <section className="@container bg-gray-50">
            {centered ? (
                <div className="mx-auto flex max-w-4xl flex-col items-center gap-10 px-6 py-14 text-center @xl:py-20">
                    {picture}
                    {text}
                </div>
            ) : (
                <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 @2xl:grid-cols-2 @2xl:gap-14 @xl:py-20">
                    <div className={imageRight ? "@2xl:order-2" : ""}>{picture}</div>
                    {text}
                </div>
            )}
        </section>
    );
}

export default About;