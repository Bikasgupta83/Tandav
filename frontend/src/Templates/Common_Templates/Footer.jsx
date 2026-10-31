//Common_Templates/Footer.jsx
//
// backgroundColor: white | gray | black | slate | orange | indigo | emerald | rose
// text colors are picked automatically so they stay readable on any background

import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";

const light = (bg) => ({
    bg: `${bg} border-t border-gray-200`,
    text: "text-gray-600",
    heading: "text-gray-900",
    divider: "border-gray-200",
    icon: "bg-black/5 text-gray-600 hover:bg-orange-600 hover:text-white",
    link: "hover:text-orange-600",
});

const dark = (bg) => ({
    bg,
    text: "text-white/70",
    heading: "text-white",
    divider: "border-white/15",
    icon: "bg-white/10 text-white hover:bg-white hover:text-gray-900",
    link: "hover:text-white",
});

const THEMES = {
    white: light("bg-white"),
    gray: light("bg-gray-100"),
    black: dark("bg-neutral-900"),
    slate: dark("bg-slate-800"),
    orange: dark("bg-orange-600"),
    indigo: dark("bg-indigo-700"),
    emerald: dark("bg-emerald-700"),
    rose: dark("bg-rose-700"),
};

const SOCIAL_ICONS = {
    twitter: FaTwitter,
    facebook: FaFacebookF,
    instagram: FaInstagram,
    linkedin: FaLinkedinIn,
    youtube: FaYoutube,
};

function Footer({ logoName, logoImg, description, links = [], socials = [], backgroundColor = "black", copyright }) {
    const t = THEMES[backgroundColor] || THEMES.black;

    return (
        <footer className={`@container ${t.bg}`}>
            <div className="mx-auto max-w-6xl px-6 py-12 @xl:py-16">
                <div className="grid gap-10 @2xl:grid-cols-[1.6fr_1fr_1fr]">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2.5">
                            {logoImg && <img src={logoImg} alt="Logo" className="h-8 w-8 object-contain" />}
                            <span className={`text-lg font-bold tracking-tight ${t.heading}`}>{logoName}</span>
                        </div>
                        {description && <p className={`mt-4 max-w-sm text-sm leading-relaxed ${t.text}`}>{description}</p>}
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className={`text-xs font-bold uppercase tracking-widest ${t.heading}`}>Quick links</h4>
                        <ul className="mt-4 space-y-2.5">
                            {links.map((link, i) => (
                                <li key={i}>
                                    <Link to={link.href || "/"} className={`text-sm transition ${t.text} ${t.link}`}>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className={`text-xs font-bold uppercase tracking-widest ${t.heading}`}>Follow us</h4>
                        <div className="mt-4 flex flex-wrap gap-2.5">
                            {socials.map((social, i) => {
                                const Icon = SOCIAL_ICONS[social.platform];
                                if (!Icon) return null;
                                return (
                                    <a
                                        key={i}
                                        href={social.url || "#"}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={social.platform}
                                        className={`flex h-9 w-9 items-center justify-center rounded-full transition ${t.icon}`}
                                    >
                                        <Icon className="h-4 w-4" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className={`mt-10 border-t pt-6 text-center text-xs ${t.divider} ${t.text}`}>{copyright}</div>
            </div>
        </footer>
    );
}

export default Footer;