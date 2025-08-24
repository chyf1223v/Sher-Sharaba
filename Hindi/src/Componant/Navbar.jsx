import React, { useState, useEffect } from 'react';
import { FaBars } from 'react-icons/fa';
import { Outlet } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [openSubSubmenu, setOpenSubSubmenu] = useState(null);

  const toggleSubmenu = (index) => {
    setOpenSubmenu(openSubmenu === index ? null : index);
    setOpenSubSubmenu(null);
  };

  const toggleSubSubmenu = (index) => {
    setOpenSubSubmenu(openSubSubmenu === index ? null : index);
  };

  const leftLinks = [
    { label: "मुख्य पृष्ठ", path: "/" },
    { label: "हमारे बारे में", path: "/about" },
    {
      label: "काव्य दृष्टि",
      path: "/kavya",
      submenu: [
        {
          label: "रचना",
          path: "/HindiPoetsComponent",
          submenu: [
            { label: "सभी कविता", path: "/Sabhikavita" },
            { label: "सभी कहानी", path: "/SabhiKahani" },
            { label: "सभी उपन्यास", path: "/SabhiUpanyas" },
            { label: "सभी गीत", path: "/SabhiGeet" }
          ]
        },
        {
          label: "रचनाकार",
          path: "/HindiStoriesComponent",
          submenu: [
            { label: "सभी कवि", path: "/SabhiKavi" },
            { label: "सभी लेखक", path: "/SabhiLekha" },
            { label: "सभी उपन्यासकार", path: "/SabhiUpanyaskar" },
            { label: "सभी गीतकार", path: "/SabhiGeetkar" }
          ]
        }
      ]
    },
    { label: "शब्दव्य", path: "/shabd" },
    { label: "ब्लॉग", path: "/blog" },
    { label: "संपर्क करें", path: "/contact" }
  ];

  const languageLinks = [
    { label: "हिंदी", path: "/hindi" },
    { label: "English", path: "/english" },
    { label: "اردو", path: "/urdu" }
  ];

  const rightLinks = [
    { label: "ऐप प्राप्त करें", path: "/download", style: "border border-pink-500 text-pink-500 px-3 py-1 rounded-full text-xs sm:text-sm hover:bg-pink-50 hidden sm:flex items-center" },
    { label: "दान करें", path: "/Donate", style: "bg-pink-500 text-white px-4 py-1 rounded-full text-xs sm:text-sm hover:bg-pink-600" },
    { label: "प्रवेश करें", path: "/login", style: "bg-pink-500 text-white px-4 py-1 rounded-full text-xs sm:text-sm hover:bg-pink-600" }
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className={`bg-pink-100 border-b border-pink-300 z-50 sticky top-0 ${scrolled ? 'shadow-sm' : ''}`}>
        <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between px-4 py-2">
          {/* Logo & Brand */}
          <div className="flex items-center gap-2">
            <img src="logo.webp" alt="Logo" className="w-24 sm:w-36 h-auto" />
            <div className="flex flex-col leading-tight">
              <span className="text-[10px] text-gray-600 hidden sm:inline">A MANCH FOR WRITERS</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-4 font-medium text-gray-700">
            {leftLinks.map((link, i) => (
              <div key={i} className="relative group">
                <a href={link.path} className="hover:text-pink-600">{link.label}</a>
                {link.submenu && (
                  <div className="absolute top-full left-0 bg-white border border-pink-200 shadow-lg rounded mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 w-56">
                    {link.submenu.map((sublink, j) => (
                      <div key={j} className="relative group/nested">
                        <a href={sublink.path} className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-600">{sublink.label}</a>
                        {sublink.submenu && (
                          <div className="absolute top-0 left-full bg-white border border-pink-200 shadow-lg rounded ml-1 opacity-0 invisible group-hover/nested:opacity-100 group-hover/nested:visible transition-all duration-200 z-50 w-56">
                            {sublink.submenu.map((subsub, k) => (
                              <a key={k} href={subsub.path} className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-600">{subsub.label}</a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Icons & Menu */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <span className="text-gray-700 cursor-pointer text-lg sm:text-base">🔍</span>
            <div className="hidden sm:flex items-center gap-1 text-gray-700 text-sm">
              <span className="text-lg">🈯</span>
              {languageLinks.map((lang, i) => (
                <a key={i} href={lang.path} className="hover:underline">{lang.label}</a>
              ))}
            </div>
            <span className="text-gray-700 cursor-pointer text-lg sm:text-base">🔲</span>
            {rightLinks.map((btn, i) => (
              <a key={i} href={btn.path} className={btn.style}>{btn.label}</a>
            ))}
            <button onClick={() => setMenuOpen(!isMenuOpen)} className="md:hidden">
              <FaBars className="text-xl text-gray-700" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden px-4 pb-4">
            <div className="flex flex-col gap-2 mt-2 text-gray-700 font-medium">
              {leftLinks.map((link, i) => (
                <div key={i}>
                  <div onClick={() => link.submenu ? toggleSubmenu(i) : setMenuOpen(false)} className="cursor-pointer flex justify-between items-center">
                    <a href={link.path} className="hover:text-pink-600">{link.label}</a>
                    {link.submenu && <span className="text-xl">{openSubmenu === i ? "▲" : "▼"}</span>}
                  </div>
                  {openSubmenu === i && link.submenu && (
                    <div className="ml-4">
                      {link.submenu.map((sub, j) => (
                        <div key={j}>
                          <div onClick={() => sub.submenu ? toggleSubSubmenu(j) : setMenuOpen(false)} className="cursor-pointer flex justify-between items-center text-pink-700">
                            <a href={sub.path} className="block py-1">↳ {sub.label}</a>
                            {sub.submenu && <span>{openSubSubmenu === j ? "▲" : "▶"}</span>}
                          </div>
                          {openSubSubmenu === j && sub.submenu && (
                            <div className="ml-4 text-pink-600">
                              {sub.submenu.map((subsub, k) => (
                                <a key={k} href={subsub.path} onClick={() => setMenuOpen(false)} className="block py-1">↳↳ {subsub.label}</a>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <hr className="my-2" />
              {languageLinks.map((lang, i) => (
                <a key={i} href={lang.path} onClick={() => setMenuOpen(false)} className="hover:text-pink-600">🌐 {lang.label}</a>
              ))}
              <hr className="my-2" />
              {rightLinks.map((btn, i) => (
                <a key={i} href={btn.path} onClick={() => setMenuOpen(false)} className="hover:text-pink-600">{btn.label}</a>
              ))}
            </div>
          </div>
        )}
      </div>

      <Outlet />
    </>
  );
};

export default Navbar;
