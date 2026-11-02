import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const features = [
  {
    icon: "🎨",
    color: "bg-purple-100 text-purple-600",
    title: "Beautiful Templates",
    desc: "Choose from professionally designed templates for every industry.",
  },
  {
    icon: "✏️",
    color: "bg-green-100 text-green-600",
    title: "Easy Customization",
    desc: "Edit text, images, colors and layouts with our visual editor. No coding needed.",
  },
  {
    icon: "📦",
    color: "bg-blue-100 text-blue-600",
    title: "Manage Your Products",
    desc: "Add, edit and organize your products, categories, prices and stock.",
  },
  {
    icon: "🚀",
    color: "bg-orange-100 text-orange-600",
    title: "Publish Anywhere",
    desc: "Go live with your own subdomain or connect a custom domain.",
  },
  {
    icon: "🛡️",
    color: "bg-pink-100 text-pink-600",
    title: "Secure & Reliable",
    desc: "Your data and website are protected with enterprise-grade security.",
  },
];

const templates = [
  {
    name: "Fashion Store",
    storeName: "Vogue",
    category: "Clothing, footwear and accessories",
    title: "New Season\nNew Style",
    banner: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80",
    products: [
      { img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=150&q=80", name: "Classic Jacket", price: "$49.00" },
      { img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=150&q=80", name: "Summer Dress", price: "$35.00" },
      { img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=150&q=80", name: "Casual Tee", price: "$22.00" },
      { img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=150&q=80", name: "Denim Jeans", price: "$59.00" },
    ],
  },
  {
    name: "Grocery Store",
    storeName: "Mart",
    category: "Groceries and everyday essentials",
    title: "Fresh & Healthy\nOrganic Products",
    banner: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
    products: [
      { img: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=150&q=80", name: "Fresh Oranges", price: "$4.50" },
      { img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=150&q=80", name: "Ripe Avocados", price: "$6.00" },
      { img: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=150&q=80", name: "Organic Juice", price: "$3.80" },
      { img: "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&w=150&q=80", name: "Artisan Bread", price: "$2.99" },
    ],
  },
  {
    name: "Electronics Store",
    storeName: "Gadget",
    category: "Gadgets and electronic products",
    title: "Latest Tech\nBetter Life",
    banner: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    products: [
      { img: "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=150&q=80", name: "Smart Device", price: "$129.00" },
      { img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=150&q=80", name: "Smart Watch", price: "$89.00" },
      { img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=150&q=80", name: "Pro Headphones", price: "$199.00" },
      { img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=150&q=80", name: "Gaming Controller", price: "$59.00" },
    ],
  },
  {
    name: "Beauty & Skincare",
    storeName: "Beauty",
    category: "Cosmetics and skincare",
    title: "Natural Beauty\nFor You",
    banner: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
    products: [
      { img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=150&q=80", name: "Face Serum", price: "$28.00" },
      { img: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=150&q=80", name: "Night Cream", price: "$32.00" },
      { img: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=150&q=80", name: "Herb Essence", price: "$24.00" },
      { img: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=150&q=80", name: "Natural Oil", price: "$19.50" },
    ],
  },
];

const testimonials = [
  {
    initials: "PS",
    name: "Priya Sharma",
    role: "Fashion Store Owner",
    quote: "Tandav made it so easy to create my online store. The templates are beautiful and the editor is super user-friendly!",
  },
  {
    initials: "RM",
    name: "Rahul Mehta",
    role: "Grocery Store Owner",
    quote: "I love how flexible the platform is. I was able to customize everything and get my website live within an hour.",
  },
  {
    initials: "AV",
    name: "Anjali Verma",
    role: "Beauty Store Owner",
    quote: "The best part is that I don't need to know coding. Tandav gave me the power to build my own brand online.",
  },
];

const faqs = [
  {
    q: "Do I need any coding or technical skills to use Tandav?",
    a: "Not at all! Tandav is built with a powerful visual drag-and-drop editor. You can design pages, add products, and customize themes with zero code.",
  },
  {
    q: "Can I use my own custom domain name?",
    a: "Yes. Every store starts with a free subdomain (e.g., yourstore.tandav.com), but you can easily connect your own custom domain name anytime.",
  },
  {
    q: "How do I add and manage my store products?",
    a: "Our intuitive dashboard lets you upload product images, set prices, manage inventory levels, and organize items into categories effortlessly.",
  },
  {
    q: "Is there a free trial or free tier available?",
    a: "Yes! You can sign up and start building your dream storefront completely free with our starter tools.",
  },
];

function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 no-underline">
      <img
        src="/logo.png"
        alt="Tandav Logo"
        className={`h-9 w-auto object-contain ${light ? "brightness-0 invert" : ""}`}
      />
      <span className="font-bold text-lg tracking-tight text-[#E6B13D]">
        Tandav
      </span>
    </Link>
  );
}

function EditorPreview() {
  return (
    <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col text-left">
      <div className="bg-slate-50 border-b border-slate-200 px-4 py-2.5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <button className="bg-white border border-slate-200 text-slate-600 px-2 py-1 rounded font-medium shadow-2xs hover:bg-slate-100">← Back</button>
          <div className="flex items-center gap-1.5 font-medium text-slate-700">
            <span className="text-slate-400">Tandav Builder</span>
            <span className="text-slate-300">/</span>
            <span className="bg-orange-50 text-orange-700 px-2 py-0.5 rounded border border-orange-100 font-semibold">Acme Boutique</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-emerald-600 font-medium bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Saved
          </div>
          <button className="bg-orange-600 text-white font-medium px-3 py-1.5 rounded-lg shadow-sm hover:bg-orange-700 transition">
            Preview Website
          </button>
        </div>
      </div>

      <div className="bg-white border-b border-slate-100 px-4 py-2 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <div className="flex bg-slate-100 p-0.5 rounded-lg font-medium text-slate-600">
            <button className="bg-white text-slate-900 px-3 py-1 rounded-md shadow-2xs">Sections</button>
            <button className="px-3 py-1 text-slate-500 hover:text-slate-800">Pages 3</button>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-500 text-[11px]">
          <span className="font-medium text-slate-700">ACTIVE PAGE:</span>
          <span className="bg-orange-50 text-orange-600 px-2 py-0.5 rounded font-mono font-semibold border border-orange-100">/home</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-slate-500 text-[11px]">
          <span className="text-slate-400 font-medium">Responsive</span>
          <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-medium">Laptop (1024px)</span>
        </div>
      </div>

      <div className="grid grid-cols-12 bg-slate-50/50 min-h-[320px]">
        <div className="col-span-4 bg-white border-r border-slate-200 p-3 space-y-2 overflow-y-auto max-h-[380px]">
          <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400 px-1 mb-1">Sections for: /home</div>
          {[
            { name: "Navbar", active: false },
            { name: "Hero", active: false },
            { name: "Products", active: true },
            { name: "About", active: false },
            { name: "Reviews", active: false },
            { name: "Footer", active: false },
          ].map((sec, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-between p-2 rounded-xl border text-xs font-medium transition ${
                sec.active 
                  ? "bg-orange-50/60 border-orange-200 text-orange-900 shadow-2xs" 
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-slate-300 cursor-grab">⋮⋮</span>
                <span>📂 {sec.name}</span>
              </div>
              <span className="text-slate-400 text-[10px]">⌄</span>
            </div>
          ))}
          <div className="pt-2">
            <button className="w-full py-1.5 border border-dashed border-slate-300 rounded-lg text-slate-500 text-xs font-medium hover:border-orange-500 hover:text-orange-600 transition">
              + Add New Section
            </button>
          </div>
        </div>

        <div className="col-span-8 bg-slate-100/70 overflow-hidden flex flex-col justify-start p-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3 w-full">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs">
                <span className="text-orange-600"><img src="/favicon-16x16.png" alt="logo" /></span> Tandav
              </div>
              <div className="flex gap-3 text-[10px] text-slate-600 font-medium">
                <span className="text-orange-600 font-bold">Home</span>
                <span>Products</span>
                <span>About</span>
              </div>
              <div className="flex gap-1.5">
                <span className="bg-slate-100 text-slate-800 text-[9px] px-2 py-0.5 rounded font-medium">Login</span>
                <span className="bg-orange-600 text-white text-[9px] px-2 py-0.5 rounded font-medium">Sign Up</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-amber-50/30 p-4 rounded-xl border border-orange-100 space-y-2">
              <span className="inline-block bg-orange-100 text-orange-700 text-[9px] font-semibold px-2 py-0.5 rounded-full">
                ⚡ New Storefront
              </span>
              <h4 className="text-xs font-extrabold text-slate-900 leading-tight">
                Empowering Small Businesses with Custom Digital Storefronts
              </h4>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                Build, customize, and launch your storefront in minutes.
              </p>
              <div className="flex gap-2 pt-1">
                <span className="bg-orange-600 text-white text-[9px] font-medium px-2.5 py-1 rounded shadow-2xs">Get Started Free →</span>
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-800 px-0.5">
                <span>Featured Products</span>
                <span className="text-orange-600 font-medium text-[9px]">View All →</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=150&q=80", name: "Classic Jacket", price: "$49.00" },
                  { img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=150&q=80", name: "Summer Dress", price: "$35.00" },
                  { img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=150&q=80", name: "Casual Tee", price: "$22.00" },
                  { img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=150&q=80", name: "Denim Jeans", price: "$59.00" },
                ].map((product, idx) => (
                  <div key={idx} className="bg-slate-50 rounded-lg p-1.5 border border-slate-100 flex flex-col space-y-1">
                    <div className="h-14 bg-slate-200 rounded-md overflow-hidden">
                      <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[9px] font-semibold text-slate-800 truncate">{product.name}</span>
                    <span className="text-[8px] font-bold text-orange-600">{product.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TemplateCard({ template }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col justify-between group">
      <div className="p-4 bg-slate-50 border-b border-slate-100">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="flex items-center justify-between px-3 py-2 bg-white border-b border-slate-100 text-[9px] text-slate-700">
            <span className="font-bold text-slate-900 flex items-center gap-1">
              <span>✿</span> {template.storeName}
            </span>
            <div className="hidden sm:flex items-center gap-2 text-slate-500 font-medium">
              <span className="text-orange-600 font-bold">Home</span>
              <span>Shop</span>
              <span>About</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 bg-slate-100 rounded text-slate-700 font-medium">Login</span>
              <span className="px-1.5 py-0.5 bg-orange-600 text-white rounded font-medium">Sign Up</span>
            </div>
          </div>

          <div className="relative h-32 p-3 flex flex-col justify-end bg-cover bg-center" style={{ backgroundImage: `url(${template.banner})` }}>
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="relative z-10">
              <h5 className="text-white text-xs font-bold whitespace-pre-line leading-tight">{template.title}</h5>
              <span className="inline-block mt-1.5 text-[9px] bg-white text-slate-900 font-semibold px-2.5 py-0.5 rounded">Shop Now</span>
            </div>
          </div>

          <div className="p-2 bg-white grid grid-cols-4 gap-1.5">
            {template.products.map((prod, idx) => (
              <div key={idx} className="bg-slate-50 rounded-lg p-1 border border-slate-100 flex flex-col space-y-0.5">
                <div className="h-9 bg-slate-100 rounded overflow-hidden">
                  <img src={prod.img} alt={prod.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-[7.5px] font-semibold text-slate-800 truncate">{prod.name}</span>
                <span className="text-[7px] font-bold text-orange-600">{prod.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 flex items-center justify-between">
        <div>
          <h4 className="font-bold text-slate-900 text-base">{template.name}</h4>
          <p className="text-xs text-slate-500">{template.category}</p>
        </div>
        <span className="text-slate-400 group-hover:translate-x-1 transition">→</span>
      </div>
    </div>
  );
}

function LandingPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  const steps = [
    {
      step: "01",
      title: "Create Your Account",
      desc: "Sign up on Tandav in seconds and set up your brand profile.",
      icon: "👤",
    },
    {
      step: "02",
      title: "Pick a Pro Template",
      desc: "Choose from curated industry-specific storefront designs tailored to convert.",
      icon: "🎯",
    },
    {
      step: "03",
      title: "Customize & Add Products",
      desc: "Personalize text, images, and upload products using our easy visual builder.",
      icon: "✨",
    },
    {
      step: "04",
      title: "Launch & Grow",
      desc: "Publish your store instantly to a custom subdomain or your own domain name.",
      icon: "🚀",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">
      {/* HEADER & HERO */}
      <section id="home" className="bg-gradient-to-b from-orange-50/50 to-white pb-20">
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <Logo />
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <a href="#home" className="text-orange-600 font-semibold">Home</a>
              <a href="#templates" className="hover:text-orange-600 transition">Templates</a>
              <a href="#features" className="hover:text-orange-600 transition">Features</a>
              <a href="#about" className="hover:text-orange-600 transition">How It Works</a>
              <a href="#faq" className="hover:text-orange-600 transition">FAQ</a>
            </nav>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-semibold text-slate-700 hover:text-orange-600">Login</Link>
              <Link to="/signup" className="bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl shadow-md transition">Get Started Free</Link>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-6 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-xs font-semibold">
              ⚡ Build Your Business Website in Minutes
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Your Business.<br />Your Website. <span className="text-orange-600">Your Way.</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              Tandav is the ultimate SaaS platform that helps you create, customize and manage your own professional website — without writing a single line of code.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link to="/signup" className="bg-orange-600 hover:bg-orange-700 text-white font-medium px-7 py-3.5 rounded-xl shadow-lg shadow-orange-200 transition">
                Get Started Free →
              </Link>
              <a href="#templates" className="border border-slate-300 bg-white text-slate-700 font-medium px-7 py-3.5 rounded-xl hover:border-slate-400 transition">
                Explore Templates
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-medium text-slate-500">
              <div>✓ No Coding Required</div>
              <div>✓ Fully Customizable</div>
              <div>✓ Secure & Reliable</div>
            </div>
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <EditorPreview />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Why Choose Tandav?</h2>
          <p className="text-slate-600 text-sm">Everything you need to build, customize and grow your online business — all in one place.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {features.map((item, index) => (
            <div key={index} className="bg-slate-50 hover:bg-orange-50/40 border border-slate-100 p-6 rounded-2xl transition space-y-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${item.color}`}>
                {item.icon}
              </div>
              <h3 className="font-semibold text-slate-900 text-base">{item.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEMPLATES */}
      <section id="templates" className="py-24 px-6 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Ready-to-Use Templates</h2>
            <p className="text-slate-600 text-sm">Start with a beautiful template and make it yours. You can customize everything from the layout to the colors, text and products.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {templates.map((tpl) => (
              <TemplateCard key={tpl.name} template={tpl} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">How It Works</h2>
          <p className="text-slate-600 text-sm">Launch your online storefront in 4 simple and intuitive steps.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative bg-slate-50 border border-slate-100 p-8 rounded-3xl space-y-4 hover:border-orange-200 transition group">
              <div className="flex items-center justify-between">
                <span className="text-3xl">{s.icon}</span>
                <span className="text-xs font-mono font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100">Step {s.step}</span>
              </div>
              <h4 className="font-bold text-slate-900 text-lg">{s.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-16">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {testimonials.map((testimony, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-slate-200 space-y-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold text-xs">{testimony.initials}</div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{testimony.name}</h4>
                    <p className="text-xs text-slate-500">{testimony.role}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 italic">"{testimony.quote}"</p>
                <div className="text-orange-400 text-sm">★★★★★</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28">
            <span className="inline-block bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full">
              Got Questions?
            </span>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Frequently Asked <span className="text-orange-600">Questions</span>
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Everything you need to know about setting up your digital storefront, custom subdomains, and managing products with Tandav.
            </p>
            <div className="pt-4">
              <div className="bg-orange-50 border border-orange-100 p-5 rounded-2xl space-y-2">
                <h5 className="font-bold text-slate-900 text-xs">Still have questions?</h5>
                <p className="text-xs text-slate-600">Our support team is available 24/7 to help you launch your store.</p>
                <Link to="/signup" className="inline-block text-xs font-bold text-orange-600 hover:text-orange-700 pt-1">
                  Contact Support →
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index} 
                  className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                    isOpen 
                      ? "bg-white border-orange-300 shadow-md ring-2 ring-orange-50" 
                      : "bg-slate-50/70 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full px-6 py-4 text-left font-bold text-slate-900 text-sm flex items-center justify-between focus:outline-none"
                  >
                    <span className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono transition-colors ${
                        isOpen ? "bg-orange-600 text-white" : "bg-slate-200 text-slate-600"
                      }`}>
                        {index + 1}
                      </span>
                      {faq.q}
                    </span>
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 ${
                      isOpen ? "bg-orange-100 text-orange-600 rotate-180" : "bg-slate-200 text-slate-500"
                    }`}>
                      ↓
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pl-15 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-fadeIn">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-50 text-slate-700 pt-20 pb-12 px-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-slate-200">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Logo />
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Tandav is the ultimate multi-tenant SaaS platform empowering entrepreneurs and small businesses to launch professional online stores effortlessly.
            </p>
          </div>

          {/* Product Links */}
          <div className="md:col-span-2 space-y-4">
            <h5 className="font-bold text-slate-900 text-xs tracking-wider uppercase">Product</h5>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li><a href="#templates" className="hover:text-orange-600 transition">Templates</a></li>
              <li><a href="#features" className="hover:text-orange-600 transition">Features</a></li>
              <li><a href="#about" className="hover:text-orange-600 transition">How It Works</a></li>
              <li><a href="#faq" className="hover:text-orange-600 transition">FAQ</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2 space-y-4">
            <h5 className="font-bold text-slate-900 text-xs tracking-wider uppercase">Company</h5>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li><a href="#" className="hover:text-orange-600 transition">About Us</a></li>
              <li><a href="#" className="hover:text-orange-600 transition">Careers</a></li>
              <li><a href="#" className="hover:text-orange-600 transition">Contact</a></li>
              <li><a href="#" className="hover:text-orange-600 transition">Partners</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="font-bold text-slate-900 text-xs tracking-wider uppercase">Stay Updated</h5>
            <p className="text-xs text-slate-500">Subscribe to our newsletter for product updates and e-commerce tips.</p>
            <div className="flex items-center gap-2 pt-1">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white border border-slate-300 text-xs px-3.5 py-2.5 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 flex-1 shadow-2xs"
              />
              <button className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-medium px-4 py-2.5 rounded-xl transition shadow-sm">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Tandav. All rights reserved.</p>
          <div className="flex items-center gap-6 text-slate-600">
            <a href="#" className="hover:text-orange-600 transition">Privacy Policy</a>
            <a href="#" className="hover:text-orange-600 transition">Terms of Service</a>
            <a href="#" className="hover:text-orange-600 transition">Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;