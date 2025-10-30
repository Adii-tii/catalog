import React from 'react';
import Navbar from '../Navbar';
// Import icons
import { FaRegGem } from 'react-icons/fa';
import { FiPhone, FiMail } from 'react-icons/fi';

const AboutUs = () => {
    return (
        <div className="bg-white min-h-screen font-sans text-gray-700">
            {/* 1. Navbar */}

            {/* 2. Main Content Area */}
            {/* The text content is in a narrower container for the centered, elegant look */}
            <main className="max-w-3xl mx-auto py-20 px-6">

                {/* Hero Section */}
                <section className="text-center mb-20">
                    <h1 className="font-serif text-5xl text-gray-900 mb-6">
                        A Legacy of Elegance, A Future of Brilliance
                    </h1>
                    <p className="text-base leading-relaxed text-gray-600">
                        At Soni Gems & Jewellers, we believe that true luxury lies in the details — in the deliberate curve
                        of a gold setting, the silent fire of a hand-picked gem, and the story whispered by every piece that
                        graces your skin. We do not simply create jewellery — we craft emotion, preserve legacy, and
                        define sophistication for those who wear our creations.
                    </p>
                </section>

                {/* Our Heritage Section */}
                <section className="mb-14">
                    <h2 className="font-serif text-4xl text-gray-900 mb-5">
                        Our Heritage
                    </h2>
                    <p className="text-base leading-loose text-gray-600">
                        Born from a lineage of master artisans and connoisseurs of fine jewellery, Soni Gems & Jewellers
                        carries forward a tradition of excellence that spans generations. Our house has been synonymous
                        with timeless beauty and flawless craftsmanship — a trusted name among discerning collectors,
                        brides, and visionaries. Every creation begins with reverence — for material, for design, and for
                        meaning. Whether inspired by the grandeur of royal India, the geometry of Art Deco, or the fluidity
                        of modern minimalism, our collections are curated to evoke elegance beyond trends.
                    </p>
                </section>

                {/* Our Philosophy Section */}
                <section className="mb-14">
                    <h2 className="font-serif text-4xl text-gray-900 mb-5">
                        Our Philosophy
                    </h2>
                    <blockquote className="my-6 pl-5 border-l-4 border-pink-500">
                        <p className="font-serif text-xl italic text-gray-700">
                            "Luxury should feel personal, intentional, and unforgettable."
                        </p>
                    </blockquote>
                    <p className="text-base leading-loose text-gray-600">
                        We take pride in offering an intimate design journey — where your story shapes our art. Our
                        bespoke services ensure that every element — from gemstone selection to the final polish —
                        reflects your vision and legacy.
                    </p>
                </section>

                {/* Step Into Our World Section */}
                <section className="mb-20">
                    <h2 className="font-serif text-4xl text-gray-900 mb-5">
                        Step Into Our World
                    </h2>
                    <p className="text-base leading-loose text-gray-600">
                        We invite you to experience jewellery as it was meant to be: immersive, meaningful, and sublime.
                        Whether for a grand celebration or a quiet self-gift, let us help you find the perfect expression
                        of your elegance.
                    </p>
                </section>

                {/* 3. Footer Contact Section */}
                <footer className="pt-10 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-3">
                            Concierge
                        </h3>
                        <a href="tel:+919849822622" className="flex items-center text-gray-700 hover:text-black">
                            <FiPhone className="h-4 w-4" />
                            <span className="ml-2 text-sm">+91 9849822622 - GEMS</span>
                        </a>
                    </div>
                    <div>
                        <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-3">
                            Enquiries
                        </h3>
                        <a href="mailto:info@sonigems.com" className="flex items-center text-gray-700 hover:text-black">
                            <FiMail className="h-4 w-4" />
                            <span className="ml-2 text-sm">info@sonigems.com</span>
                        </a>
                    </div>
                </footer>
            </main>

            {/* 4. Floating 'N' Button */}
            {/* This appears to be a fixed widget */}
            <div className="fixed bottom-6 left-6">
                <button className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    N
                </button>
            </div>
        </div>
    );
};

export default AboutUs;