import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Play,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Youtube,
  Linkedin,
  Github,
} from "lucide-react";

import venkateshImg from "./assets/venkatesh.jpeg";
import aboutme from "./assets/aboutme.jpeg";
import avid from "./assets/avid-logo-png.png"
import davinci from "./assets/DaVinci_Resolve_Studio.png"
import fincalcutpro from "./assets/final-cut-pro-logo.png"
import premiere from "./assets/PremierePro.png"
import aftereffects from "./assets/aftereffects-logo.png"
import photoshop from "./assets/photoshop-logo.png"
import insta from "./assets/Instagram_icon.png.webp"
import rentsun from "./assets/retunsun.mp4"
import ventshows from "./assets/ventshows.mp4"
import sentcode from "./assets/sentcode.mp4"
import indian from "./assets/indian.mp4"
import neveenkuchian from "./assets/neveenkuchian.mp4"
import btree from "./assets/btree.jpeg"
import slik from "./assets/slik.jpeg"
import Linked from "./assets/linkedin.png";

// Import the handwritten Hello image
import helloHandwritten from "./assets/hello-handwritten.png";

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);

      // Update active section based on scroll position
      const sections = [
        "home",
        "about",
        "skills",
        "services",
        "portfolio",
        "contact",
      ];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const portfolioItems = {
    reels: [
      // { title: "Raw", gradient: "from-red-400 to-orange-400", type: "Before" },
      { title: "Graded", gradient: "from-cyan-300 to-pink-300 ", type: "After",video: neveenkuchian },
    ],
    podcasts: [
      { title: "Tech Talk", gradient: "from-yellow-300 to-red-400",video:ventshows, },
      { title: "Business Insights", gradient: "from-blue-400 to-blue-600",video:sentcode },
      { title: "Creative Process", gradient: "from-pink-400 to-red-500",video:indian},
      { title: "Industry Trends", gradient: "from-blue-300 to-blue-800",video: rentsun, },
    ],
    thumbnails: [
      {  gradient: "bg-black ",icon: btree },
      {  gradient: "bg-black ",icon: slik },
    ],
  };



  const services = [
    {
      title: "Editing",
      description:
        "Transforming raw footage into powerful visual stories with cinematic cuts and social media edits, all tailored to your brand and message.",
      icon: premiere,
    },
    {
      title: "Motion Graphics",
      description:
        "Creating dynamic animations and visual effects that bring your content to life and capture audience attention.",
      icon: aftereffects,
    },
    {
      title: "Color Grading",
      description:
        "Professional color correction and grading to enhance the mood, tone, and visual appeal of your footage.",
      icon: davinci,
    },
    {
      title: "Social Media Content",
      description:
        "Specialized in creating engaging short-form content optimized for Instagram, YouTube, TikTok, and other platforms.",
      icon: insta,
    },
  ];

  const softwareIcons = [
    { src: avid, alt: "Avid" },
    { src: davinci, alt: "DaVinci Resolve" },
    { src: fincalcutpro, alt: "Final Cut Pro" },
    { src: premiere, alt: "Adobe Premiere Pro" },
    { src: aftereffects, alt: "Adobe After Effects" },
    { src: photoshop, alt: "Adobe Photoshop" },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-red-400 to-cyan-400 z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-40 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0 flex items-center gap-4">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-red-400 to-cyan-400 bg-clip-text text-transparent">
                Venkat
              </h1>
             
            </div>
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {[
                  "About Me",
                  "Skills",
                  "What I Offer",
                  "Portfolio",
                  "Contact me",
                ].map((item, index) => {
                  const sectionId = [
                    "about",
                    
                    "services",
                    "portfolio",
                    "contact",
                  ][index];
                  return (
                    <button
                      key={item}
                      onClick={() => scrollToSection(sectionId)}
                      className={`px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-red-400 ${
                        activeSection === sectionId
                          ? "text-red-400"
                          : "text-gray-300"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
                <a
      href="/VenkatRESUME.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="px-3 py-2 text-lg font-semibold text-gray-300 hover:text-red-400 transition-all duration-300"
      style={{ textDecoration: "none" }}
    >
      Resume
    </a>
              </div>
            </div>
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-gray-300 hover:text-white transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-gray-800">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {[
                "About Me",
                "Skills",
                "What Skills Offer",
                "Portfolio",
                "Contact me",
              ].map((item, index) => {
                const sectionId = [
                  "about",
                  "skills",
                  "services",
                  "portfolio",
                  "contact",
                ][index];
                return (
                  <button
                    key={item}
                    onClick={() => scrollToSection(sectionId)}
                    className="block w-full text-left px-3 py-2 text-base font-medium text-gray-300 hover:text-red-400 transition-colors"
                  >
                    {item}
                  </button>
                );
              })}

           <a
      href="/VenkatRESUME.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="px-3 py-2 text-lg font-semibold text-gray-300 hover:text-red-400 transition-all duration-300"
      style={{ textDecoration: "none" }}
    >
      Resume
    </a>


            </div>
          </div>
        )}
      </nav>
      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 bg-black text-white"
      >
        {/* Radial Gradient Background */}
        <div className="absolute inset-0 bg-gradient-radial from-red-400/20 via-cyan-400/10 to-transparent animate-pulse z-0" />
        {/* Centered Content */}
        <div className="text-center z-10 px-4">
          {/* Main Greeting */}
          <h2
            className="mb-8 text-6xl md:text-8xl lg:text-9xl font-extrabold text-center bg-gradient-to-r from-red-400 to-cyan-400 bg-clip-text text-transparent"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Hello
          </h2>
          {/* Stacked Portrait Cards */}
          <div className="relative w-64 h-96 mx-auto mb-6">
            {/* Background Card Layers */}
            <div className="absolute top-0 left-1 w-full h-full rounded-3xl bg-white/10 backdrop-blur-md transform rotate-[-3deg] scale-95 z-0 shadow-xl" />
            <div className="absolute top-0 left-2 w-full h-full rounded-3xl bg-white/5 backdrop-blur-sm transform rotate-[3deg] scale-95 z-0 shadow-lg" />
            {/* Main Portrait */}
            <img src={venkateshImg} alt="Venkatesh A" className="relative w-full h-full object-cover rounded-3xl grayscale hover:grayscale-0 transition-all duration-700 z-10 shadow-2xl" />
          </div>
          {/* Name Tag */}
          <p className="text-2xl md:text-3xl lg:text-4xl bg-gradient-to-r from-red-400 to-cyan-400 bg-clip-text text-transparent font-semibold animate-fade-in-up animation-delay-1000">
            I AM VENKATESH A
          </p>
          {/* CTA Button */}
          <a
            href="#contact"
            className="inline-block mt-8 px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-full shadow-lg hover:scale-105 transition-transform"
          >
            Let's Work Together
          </a>
        </div>
      </section>
      {/* About Section */}
      <section id="about" className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-red-400 to-cyan-400 bg-clip-text text-transparent">
          ABOUT ME
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* IMAGE SECTION */}
          <div className="relative w-full h-80 rounded-3xl overflow-hidden flex items-center justify-center bg-black/10">
            <div className="w-60 h-60 md:w-72 md:h-72">
              <img
                src={aboutme}
                alt="Venkatesh A"
                className="object-cover w-full h-full rounded-2xl grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl"
              />
            </div>
          </div>
          {/* TEXT SECTION */}
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-gray-300">
              I'm a video editor and visual storyteller, specializing in DaVinci
              Resolve for editing and color grading, and Fusion for motion graphics
              and visual effects. I create engaging content for reels, podcasts,
              YouTube videos, short films, commercials, and corporate projects.
            </p>
            <p className="text-lg leading-relaxed text-gray-300">
              I've completed a Professional Diploma in Film & Video Editing and bring
              a strong mix of creativity, speed, and precision to every project. In
              addition to video, I design posters, banners, and thumbnails—delivering
              complete visual solutions that connect and convert across platforms.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              {softwareIcons.map(({ src, alt }, index) => (
                <div
                  key={index}
                  className="w-14 h-14 bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl flex items-center justify-center hover:scale-110 hover:from-red-400 hover:to-cyan-400 transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={src}
                    alt={alt}
                    className="w-10 h-10 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Skills Section */}
      
      <section id="services" className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-red-400 to-cyan-400 bg-clip-text text-transparent">
          SKILLS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-gray-800 p-10 rounded-2xl border border-gray-700 hover:border-cyan-400 hover:scale-105 transition-all duration-300 text-center group"
            >
              <div className="w-20 h-20 bg-gradient-to-br rounded-2xl mx-auto mb-6 flex items-center justify-center text-3xl">
                <img
                  src={service.icon}
                  alt={service.title}
                  className="w-19 h-19 object-contain"
                />
              </div>
              <h3 className="text-2xl font-semibold mb-4 group-hover:text-cyan-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>
      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-red-400 to-cyan-400 bg-clip-text text-transparent">
          PORTFOLIO
        </h2>
        {/* Retention Reels */}
        <div className="mb-16">
          <h3 className="text-3xl font-semibold mb-4  from-red-400 to-cyan-400">
            Retention Reels
          </h3>
          <p className="text-center text-gray-400 mb-8">
            Expert in editing retention-driven reels, shorts, and videos
            designed to captivate and engage audiences.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-8 ">
            {portfolioItems.reels.map((item, index) => (
              <div
                key={index}
                className="group relative w-full max-w-5xl mx-auto aspect-video bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300"
              >
                <video
                  src={item.video}
                  className="w-full h-full object-contain rounded-lg bg-black "
                  autoPlay
                  muted
                  loop
                  playsInline
                />
                <div
                  className={`w-full h-full bg-gradient-to-br ${item.gradient} flex items-center justify-center text-2xl font-bold text-white`}
                >
                  {item.title}
                </div>
                <div className="absolute inset-0 bg-gradient-to-b opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <div className="text-center">
                    {/* <Play className="w-20 h-20 mx-auto mb-2" /> */}
                    {/* <span className="text-lg font-semibold">View Project</span> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* YouTube Podcast */}
        <div className="mb-16">
          <h3 className="text-3xl font-semibold mb-8 from-red-400 to-cyan-400">
            Instagram Reels 
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-8">
            {portfolioItems.podcasts.map((item, index) => (
              <div
                key={index}
                className="group relative w-full max-w-5xl mx-auto aspect-video bg-gray-900 rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300"
              >
                <video
                  src={item.video}
                  className="w-full h-full object-contain rounded-lg bg-black"
                  autoPlay
                  muted
                  loop
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center rounded-lg">
                  <div className="text-center">
                    {/* <Play className="w-16 h-16 mx-auto mb-2" />
                    <span className="text-lg font-semibold">View Project</span> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Thumbnails and Banners */}
        <div>
          <h3 className="text-3xl font-semibold mb-8 from-red-400 to-cyan-400 ">
            Thumbnails
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 place-items-center">
            {portfolioItems.thumbnails.map((item, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 w-full max-w-lg"
              >
                <div
                  className={`w-full h-full bg-gradient-to-br ${item.gradient} flex flex-col items-center justify-center p-4`}
                >
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-lg mb-4"
                  />
                  <p className="text-lg font-bold text-center text-white">{item.title}</p>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-br  opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  {/* Extra hover content here */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 bg-gradient-to-r from-red-400 to-cyan-400 bg-clip-text text-transparent">
          Let me create what you imagine
        </h2>
        <p className="text-center text-gray-400 mb-12 text-lg max-w-3xl mx-auto">
          Whether you need your video to be edited with simple animation or a
          complex visual effect, I have the skills to bring your project to
          life.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-700">
            <form className="space-y-6">
              <div>
                <label className="block text-cyan-400 mb-2 font-medium">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full p-4 bg-gray-700 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-red-400 focus:ring-1 focus:ring-red-400 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-cyan-400 mb-2 font-medium">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full p-4 bg-gray-700 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-red-400 focus:ring-1 focus:ring-red-400 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-cyan-400 mb-2 font-medium">
                  Project Type
                </label>
                <input
                  type="text"
                  placeholder="e.g., YouTube Video, Commercial, Reel"
                  className="w-full p-4 bg-gray-700 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-red-400 focus:ring-1 focus:ring-red-400 transition-all"
                />
              </div>
              <div>
                <label className="block text-cyan-400 mb-2 font-medium">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full p-4 bg-gray-700 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-red-400 focus:ring-1 focus:ring-red-400 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-400 to-cyan-400 text-white font-semibold py-4 px-8 rounded-2xl hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-red-400/25"
              >
                Send Message
              </button>
            </form>
          </div>
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-gray-700 flex items-center hover:border-cyan-400 hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-cyan-400 rounded-2xl flex items-center justify-center mr-6">
                <Mail className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-1">Email</h4>
                <p className="text-gray-400">balavenkat308@gmail.com</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-gray-700 flex items-center hover:border-cyan-400 hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-cyan-400 rounded-2xl flex items-center justify-center mr-6">
                <MapPin className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-1">Location</h4>
                <p className="text-gray-400">Chennai, Tamil Nadu, India</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-gray-700 flex items-center hover:border-cyan-400 hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-cyan-400 rounded-2xl flex items-center justify-center mr-6">
                <Clock className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-1">Response Time</h4>
                <p className="text-gray-400">Within 24 hours</p>
              </div>
            </div>
          </div>
        </div>
        {/* Social Links */}
        <div className="flex justify-center space-x-6 mt-12">
          {[
            { icon: insta, href: "https://www.instagram.com/_venkatbala_308?igsh=MWtjNmp1cTQ5aHFhZw==" },
           
            { icon: Linked, href: "#" },
            
          ].map((social, index) => (
            <a
              key={index}
              href={social.href}
              className="w-16 h-16 bg-gradient-to-br rounded-2xl flex items-center justify-center hover:scale-110 hover:rotate-12 transition-all duration-300 hover:shadow-lg hover:shadow-red-400/25"
            >
              
              <img src={social.icon} alt="social-icon" className="w-8 h-8 object-contain" />
            </a>
          ))}
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12 text-center">
        <p className="text-gray-400 mb-2">
          &copy; 2025 Venkatesh A. All rights reserved.
        </p>
        <p className="text-gray-600 text-sm">
          Designed with React & Tailwind CSS
        </p>
      </footer>
    </div>
  );
};

export default Portfolio;