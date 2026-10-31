// src/Editor/WebsitePreview.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

// Import your template components to render the full preview
import Navbar from '../Templates/Common_Templates/Navbar';
import HeroSection from '../Templates/Common_Templates/Hero/HeroSection';
import Products from '../Templates/Common_Templates/Products';
import About from '../Templates/Common_Templates/About';
import Testimonials from '../Templates/Common_Templates/Testimonials';
import Footer from '../Templates/Common_Templates/Footer';

export default function WebsitePreview() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [siteData, setSiteData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPreviewData = async () => {
            try {
                const token = localStorage.getItem("token");
                if (!token) {
                    navigate("/login");
                    return;
                }

                const response = await axios.get(`http://localhost:5000/api/config?storeId=${id}`, {
                    headers: { "Authorization": `Bearer ${token}` }
                });

                if (response.data.success && response.data.data) {
                    setSiteData(response.data.data);
                } else {
                    setError('Store configuration not found.');
                }
            } catch (err) {
                console.error("Preview load error:", err);
                setError('Failed to load the website preview.');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchPreviewData();
        }
    }, [id, navigate]);

    if (loading) return <div className="text-center p-10 font-medium">Loading live preview...</div>;
    if (error) return <div className="text-center text-red-500 p-10">{error}</div>;
    if (!siteData) return <div className="text-center p-10">No template data found.</div>;

    // Use sectionsOrder from MongoDB or default sequence
    const sections = siteData.sectionsOrder || [
        { id: "navbar" },
        { id: "hero" },
        { id: "products" },
        { id: "about" },
        { id: "testimonials" },
        { id: "footer" }
    ];

    return (
        <div className="preview-container min-h-screen bg-white">
            {sections.map((sec) => {
                switch (sec.id) {
                    case "navbar":
                        return siteData.navbar ? (
                            <Navbar
                                key={sec.id}
                                {...siteData.navbar}
                                announcementText={siteData.navbar.enableAnnouncement ? siteData.navbar.announcementText : ""}
                            />
                        ) : null;
                    case "hero":
                        return siteData.hero ? <HeroSection key={sec.id} {...siteData.hero} /> : null;

                    case "products":
                        return siteData.products?.visible ? <Products key={sec.id} {...siteData.products} /> : null;

                    case "about":
                        return siteData.about?.visible ? <About key={sec.id} {...siteData.about} /> : null;

                    case "testimonials":
                        return siteData.testimonials?.visible ? <Testimonials key={sec.id} {...siteData.testimonials} /> : null;

                    case "footer":
                        return siteData.footer?.visible ? (
                            <Footer
                                key={sec.id}
                                {...siteData.footer}
                                logoName={siteData.footer.useNavbarLogo ? siteData.navbar?.logoName : siteData.footer.logoName}
                                logoImg={siteData.footer.useNavbarLogo ? siteData.navbar?.logoImg : siteData.footer.logoImg}
                            />
                        ) : null;

                    default:
                        return (
                            <div key={sec.id} className="py-12 px-6 text-center border-b border-gray-100 bg-gray-50/50">
                                <h3 className="text-sm font-bold text-gray-700">{sec.label || sec.id} Section</h3>
                                <p className="text-xs text-gray-400 mt-1">Custom section preview</p>
                            </div>
                        );
                }
            })}
        </div>
    );
}