import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar({
  isQuoteOpen: propQuoteOpen,
  setIsQuoteOpen: propSetQuoteOpen,
  isCartOpen: propCartOpen,
  setIsCartOpen: propSetCartOpen,
  theme = 'light'
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState('Home');
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [localCartOpen, setLocalCartOpen] = useState(false);
  const [localQuoteOpen, setLocalQuoteOpen] = useState(false);

  const isCartOpen = propCartOpen !== undefined ? propCartOpen : localCartOpen;
  const setIsCartOpen = propSetCartOpen !== undefined ? propSetCartOpen : setLocalCartOpen;

  const isQuoteOpen = propQuoteOpen !== undefined ? propQuoteOpen : localQuoteOpen;
  const setIsQuoteOpen = propSetQuoteOpen !== undefined ? propSetQuoteOpen : setLocalQuoteOpen;

  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Compostable Grocery Bag (Medium)', qty: 500, price: '₹2.50' },
    { id: 2, name: 'Compostable Garbage Bag (Large)', qty: 100, price: '₹4.80' }
  ]);

  const navItems = [
    { name: 'Home', href: '/#home' },
    { name: 'About Us', href: '/aboutusdetail' },
    { name: 'Products', href: '/#products' },
    { name: 'Sustainability', href: '/#sustainability' },
    { name: 'Certifications', href: '/#certifications' },
    { name: 'Manufacturing', href: '/#manufacturing' },
    { name: 'Contact', href: '/#contact' }
  ];

  // RFQ Form State
  const [rfqName, setRfqName] = useState('');
  const [rfqCompany, setRfqCompany] = useState('');
  const [rfqEmail, setRfqEmail] = useState('');
  const [rfqProduct, setRfqProduct] = useState('Grocery Bags');
  const [rfqQty, setRfqQty] = useState('');
  const [rfqSuccess, setRfqSuccess] = useState(false);

  // Active pill tracking refs
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const itemRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOpenQuote = () => setIsQuoteOpen(true);
    window.addEventListener('openQuoteDrawer', handleOpenQuote);
    return () => window.removeEventListener('openQuoteDrawer', handleOpenQuote);
  }, [setIsQuoteOpen]);

  // Update active/hover sliding pill style
  useEffect(() => {
    const currentIndex = hoveredIndex !== null
      ? hoveredIndex
      : navItems.findIndex(item => item.name === activeItem);

    if (currentIndex !== -1 && itemRefs.current[currentIndex]) {
      const el = itemRefs.current[currentIndex];
      setPillStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
        opacity: hoveredIndex !== null ? 1 : 0.85
      });
    } else {
      setPillStyle(prev => ({ ...prev, opacity: 0 }));
    }
  }, [hoveredIndex, activeItem]);

  // Custom Navigation and Smooth Scroll Handlers
  const handleNavLinkClick = (e, item) => {
    if (item.href === '/aboutusdetail') {
      e.preventDefault();
      setActiveItem(item.name);
      setIsMobileMenuOpen(false);
      navigate('/aboutusdetail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (item.href.startsWith('/#')) {
      e.preventDefault();
      const targetId = item.href.substring(2);
      setActiveItem(item.name);
      setIsMobileMenuOpen(false);

      if (location.pathname === '/') {
        const element = document.getElementById(targetId);
        if (element) {
          const offset = 80;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
        window.history.pushState(null, '', `/#${targetId}`);
      } else {
        navigate('/', { state: { scrollToId: targetId } });
      }
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setActiveItem('Home');
    setIsMobileMenuOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.pushState(null, '', '/');
    } else {
      navigate('/');
    }
  };

  // Set initial active state based on route
  useEffect(() => {
    if (location.pathname === '/aboutusdetail') {
      setActiveItem('About Us');
    } else if (location.pathname === '/') {
      const hash = window.location.hash;
      if (hash) {
        const matchingItem = navItems.find(item => item.href.endsWith(hash));
        if (matchingItem) {
          setActiveItem(matchingItem.name);
          return;
        }
      }
      setActiveItem('Home');
    }
  }, [location.pathname, location.hash]);

  // Scroll to pending target on pathname transition
  useEffect(() => {
    if (location.pathname === '/' && location.state?.scrollToId) {
      const targetId = location.state.scrollToId;
      navigate(location.pathname, { replace: true, state: {} });
      
      const attemptScroll = () => {
        const element = document.getElementById(targetId);
        if (element) {
          const offset = 80;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          setTimeout(() => {
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }, 100);
        } else {
          requestAnimationFrame(attemptScroll);
        }
      };
      setTimeout(attemptScroll, 100);
    }
  }, [location.pathname, location.state, navigate]);

  // Handle direct hash URL entry
  useEffect(() => {
    if (location.pathname === '/' && window.location.hash) {
      const targetId = window.location.hash.substring(1);
      const attemptScroll = () => {
        const element = document.getElementById(targetId);
        if (element) {
          const offset = 80;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          setTimeout(() => {
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }, 100);
        } else {
          requestAnimationFrame(attemptScroll);
        }
      };
      setTimeout(attemptScroll, 150);
    }
  }, [location.pathname]);

  // Scroll Spy Observer for Home page sections
  useEffect(() => {
    if (location.pathname !== '/') return;

    const sectionsToObserve = ['home', 'products', 'sustainability', 'certifications', 'manufacturing', 'contact'];
    const observedElements = [];

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const matchingItem = navItems.find(item => item.href.endsWith(`#${id}`));
          if (matchingItem) {
            setActiveItem(matchingItem.name);
          }
        }
      });
    }, observerOptions);

    sectionsToObserve.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observedElements.push(el);
      }
    });

    return () => {
      observedElements.forEach((el) => observer.unobserve(el));
    };
  }, [location.pathname]);

  const handleRfqSubmit = (e) => {
    e.preventDefault();
    setRfqSuccess(true);
    setTimeout(() => {
      setRfqSuccess(false);
      setIsQuoteOpen(false);
      // Reset form
      setRfqName('');
      setRfqCompany('');
      setRfqEmail('');
      setRfqQty('');
    }, 2000);
  };

  return (
    <>
      {/* Dynamic Background Blur Overlay for Active Drawers */}
      {(isMobileMenuOpen || isSearchOpen || isCartOpen || isQuoteOpen) && (
        <div
          className="fixed inset-0 bg-charcoal/20 backdrop-blur-md z-40 transition-all duration-500 ease-out"
          onClick={() => {
            setIsMobileMenuOpen(false);
            setIsSearchOpen(false);
            setIsCartOpen(false);
            setIsQuoteOpen(false);
          }}
        />
      )}

      {/* Sticky Main Navigation */}
      <nav
        className={`fixed top-0 inset-x-0 z-50 flex items-center justify-center px-6 nav-transition ${
          isScrolled ? 'py-1.5' : 'py-3.5 md:py-4'
        }`}
      >
        <div
          className={`w-full max-w-7xl rounded-full border nav-transition shadow-premium animate-fade-in-down ${
            theme === 'dark'
              ? isScrolled
                ? 'px-5 py-1.5 backdrop-blur-2xl shadow-[0_10px_40px_rgba(46,125,50,0.15)] border-white/10 bg-[#020402]/85 scale-[0.995]'
                : 'px-6 py-2 backdrop-blur-3xl border-white/5 bg-white/[0.04] shadow-[0_6px_24px_rgba(0,0,0,0.3)]'
              : isScrolled
                ? 'px-5 py-1.5 backdrop-blur-2xl shadow-[0_10px_30px_rgba(46,125,50,0.06)] border-green-200/25 bg-[#F2F6F0]/90 scale-[0.995]'
                : 'px-6 py-2 backdrop-blur-3xl border-white/10 bg-white/[0.12] shadow-[0_6px_24px_rgba(0,0,0,0.08)]'
          }`}
        >
          <div className="flex items-center justify-between gap-5">

            {/* Left Side: Logo & Name */}
            <a
              href="/"
              className="flex items-center gap-2.5 group transition-transform duration-300 active:scale-95 shrink-0"
              onClick={handleLogoClick}
            >
              {/* Premium custom SVG Eco Logo */}
              <div className="relative w-8.5 h-8.5 flex items-center justify-center rounded-lg bg-forest text-white transition-all duration-500 group-hover:scale-105 group-hover:rotate-6">
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z" />
                </svg>
                {/* Micro green organic floating leaf */}
                <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-mint rounded-full flex items-center justify-center text-[8px] text-white border border-white font-bold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  🌱
                </div>
              </div>
              <div className="flex flex-col items-start leading-tight">
                <span className={`font-display font-bold text-sm tracking-tight transition-colors duration-300 ${
                  theme === 'dark'
                    ? 'text-white group-hover:text-mint'
                    : isScrolled ? 'text-charcoal group-hover:text-forest' : 'text-white group-hover:text-[#8BC34A]'
                }`}>
                  Maa Shanti
                </span>
                <span className={`font-sans font-bold text-[8px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                  theme === 'dark'
                    ? 'text-white/60'
                    : isScrolled ? 'text-eco-gray' : 'text-white/60'
                }`}>
                  Green Earth
                </span>
              </div>
            </a>

            {/* Center Navigation: Desktop Menu */}
            <div className={`hidden lg:flex items-center gap-1 relative py-0.5 px-1 rounded-full border nav-transition ${
              theme === 'dark'
                ? isScrolled ? 'bg-white/[0.04] border-white/5 shadow-sm' : 'bg-white/5 border-white/10 backdrop-blur-md'
                : isScrolled 
                  ? 'bg-green-50/50 border-green-100/60' 
                  : 'bg-white/5 border-white/10 backdrop-blur-md'
            }`}>
              {/* Sliding Active Pill Background */}
              <div
                className={`absolute rounded-full shadow-sm border h-8 nav-transition z-0 ${
                  theme === 'dark'
                    ? 'bg-forest/20 border-forest/30 shadow-[0_0_15px_rgba(46,125,50,0.15)]'
                    : isScrolled 
                      ? 'bg-forest/10 border-forest/20' 
                      : 'bg-white/15 border-white/20'
                }`}
                style={{
                  transform: `translateX(${pillStyle.left}px)`,
                  width: `${pillStyle.width}px`,
                  opacity: pillStyle.opacity,
                  top: '50%',
                  transformOrigin: 'left center',
                  marginTop: '-16px'
                }}
              />

              {navItems.map((item, idx) => (
                <a
                  key={item.name}
                  ref={el => itemRefs.current[idx] = el}
                  href={item.href}
                  className={`relative z-10 px-4.5 py-1.5 rounded-full text-[12.5px] font-semibold tracking-wide transition-all duration-300 min-h-[36px] flex items-center justify-center ${
                    theme === 'dark'
                      ? activeItem === item.name
                        ? 'text-mint font-bold'
                        : 'text-white/80 hover:text-white'
                      : isScrolled
                        ? activeItem === item.name
                          ? 'text-forest font-bold'
                          : 'text-eco-gray hover:text-forest'
                        : activeItem === item.name
                          ? 'text-white font-bold'
                          : 'text-white/80 hover:text-white'
                  }`}
                  onClick={(e) => handleNavLinkClick(e, item)}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              {/* Search Toggle */}
              <button
                className={`w-8.5 h-8.5 flex items-center justify-center rounded-full transition-all duration-300 active:scale-95 ${
                  theme === 'dark'
                    ? 'text-white/80 hover:bg-white/10 hover:text-white'
                    : isScrolled
                      ? 'text-eco-gray hover:bg-beige/40 hover:text-forest'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search Catalog"
              >
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Cart Toggle */}
              <button
                className={`w-8.5 h-8.5 flex items-center justify-center rounded-full transition-all duration-300 relative active:scale-95 ${
                  theme === 'dark'
                    ? 'text-white/80 hover:bg-white/10 hover:text-white'
                    : isScrolled
                      ? 'text-eco-gray hover:bg-beige/40 hover:text-forest'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
                onClick={() => setIsCartOpen(true)}
                aria-label="Cart"
              >
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-mint text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                    {cartItems.length}
                  </span>
                )}
              </button>

              {/* Login Button */}
              <button className={`px-4 py-1.5 rounded-full text-[12.5px] font-semibold transition-all duration-300 active:scale-95 ${
                theme === 'dark'
                  ? 'text-white/80 hover:text-white hover:bg-white/10'
                  : isScrolled
                    ? 'text-eco-gray hover:text-forest hover:bg-beige/35'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}>
                Login
              </button>

              {/* Get Quote CTA Button */}
              <button
                className="relative overflow-hidden px-5 py-2 rounded-full text-[12.5px] font-bold text-white bg-gradient-to-r from-forest to-mint hover:shadow-[0_4px_18px_rgba(46,125,50,0.25)] transition-all duration-500 hover:scale-[1.03] active:scale-[0.98] group shadow-sm"
                onClick={() => setIsQuoteOpen(true)}
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  Get Quote
                  <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </span>
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </button>
            </div>

            {/* Mobile Actions Overlay Trigger */}
            <div className="flex items-center gap-2 shrink-0 lg:hidden">
              <button
                className={`w-8.5 h-8.5 flex items-center justify-center rounded-full active:bg-beige/40 transition-colors ${
                  theme === 'dark' ? 'text-white' : isScrolled ? 'text-eco-gray' : 'text-white'
                }`}
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search"
              >
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <button
                className={`w-8.5 h-8.5 flex items-center justify-center rounded-full relative active:bg-beige/40 transition-colors ${
                  theme === 'dark' ? 'text-white' : isScrolled ? 'text-eco-gray' : 'text-white'
                }`}
                onClick={() => setIsCartOpen(true)}
                aria-label="Cart"
              >
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartItems.length > 0 && (
                  <span className="absolute top-0 right-0 bg-mint text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </button>

              {/* Hamburger Button */}
              <button
                className={`w-8.5 h-8.5 flex flex-col justify-center items-center rounded-full active:bg-beige/40 transition-colors z-50 ${
                  theme === 'dark' ? 'text-white' : isScrolled ? 'text-eco-gray' : 'text-white'
                }`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Menu"
              >
                <div className="w-4.5 h-3.5 flex flex-col justify-between relative">
                  <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${
                    isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                  }`} />
                  <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0 translate-x-2' : ''
                  }`} />
                  <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${
                    isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                  }`} />
                </div>
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* SEARCH SLIDE DOWN BAR */}
      <div
        className={`fixed top-0 inset-x-0 bg-white/95 backdrop-blur-xl border-b border-beige z-50 nav-transition px-6 py-8 shadow-xl ${isSearchOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
      >
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <svg className="w-6 h-6 text-eco-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search compostable bags, packaging films, thickness..."
            className="flex-grow bg-transparent text-lg font-medium outline-none text-charcoal placeholder-eco-gray"
            autoFocus={isSearchOpen}
          />
          <button
            className="text-xs font-semibold px-3 py-1.5 rounded-full bg-beige hover:bg-beige-dark transition-colors"
            onClick={() => setIsSearchOpen(false)}
          >
            Close (ESC)
          </button>
        </div>
      </div>

      {/* CART SLIDE OVER DRAWER */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl nav-transition border-l border-beige flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="p-6 border-b border-beige flex items-center justify-between bg-beige/10">
          <h3 className="font-display font-bold text-lg text-charcoal flex items-center gap-2">
            📦 E-Store Cart
            <span className="bg-mint/20 text-forest text-xs font-bold px-2 py-0.5 rounded-full">
              {cartItems.length} items
            </span>
          </h3>
          <button
            className="w-8 h-8 rounded-full bg-beige flex items-center justify-center hover:bg-beige-dark transition-colors"
            onClick={() => setIsCartOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* Cart Contents */}
        <div className="flex-grow overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3">
              <span className="text-4xl">🌱</span>
              <p className="text-eco-gray font-medium">Your green cart is empty.</p>
              <button
                className="px-4 py-2 bg-forest text-white text-xs font-bold rounded-full"
                onClick={() => setIsCartOpen(false)}
              >
                Browse Products
              </button>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="p-4 rounded-2xl bg-beige/30 border border-beige/40 flex items-start justify-between">
                <div>
                  <h4 className="font-semibold text-charcoal text-sm">{item.name}</h4>
                  <p className="text-xs text-eco-gray mt-1">Quantity: <span className="font-bold text-forest">{item.qty} units</span></p>
                  <p className="text-xs text-eco-gray">Unit Price: {item.price}</p>
                </div>
                <button
                  className="text-xs font-medium text-red-500 hover:underline"
                  onClick={() => setCartItems(cartItems.filter(i => i.id !== item.id))}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-beige space-y-4 bg-beige/10">
            <div className="flex justify-between font-bold text-charcoal text-sm">
              <span>Estimated Subtotal</span>
              <span className="text-forest">₹1,730.00</span>
            </div>
            <p className="text-[10px] text-eco-gray">
              * GST (18%) and bulk delivery transport charges calculated at checkout.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                className="w-full py-3 bg-beige text-charcoal font-semibold text-xs rounded-full hover:bg-beige-dark transition-colors"
                onClick={() => setIsCartOpen(false)}
              >
                Keep Shopping
              </button>
              <button
                className="w-full py-3 bg-forest text-white font-semibold text-xs rounded-full hover:bg-forest-light transition-colors shadow-md"
                onClick={() => {
                  alert('E-Commerce checkout pipeline simulated successfully! Directing to payment pipeline soon.');
                  setIsCartOpen(false);
                }}
              >
                Checkout Now
              </button>
            </div>
          </div>
        )}
      </div>

      {/* B2B INQUIRY / GET QUOTE SLIDE OVER DRAWER */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-full max-w-lg bg-white z-50 shadow-2xl nav-transition border-l border-beige flex flex-col ${isQuoteOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="p-6 border-b border-beige flex items-center justify-between bg-forest text-white">
          <div className="flex flex-col">
            <h3 className="font-display font-bold text-lg flex items-center gap-2">
              🌱 B2B Request for Quote
            </h3>
            <p className="text-xs text-white/80 mt-0.5">Custom Compostable Packaging & Custom Branding</p>
          </div>
          <button
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-white"
            onClick={() => setIsQuoteOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* RFQ Form */}
        <form onSubmit={handleRfqSubmit} className="flex-grow overflow-y-auto p-6 space-y-5">
          {rfqSuccess ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-mint/20 text-forest rounded-full flex items-center justify-center text-3xl animate-bounce">
                ✓
              </div>
              <h4 className="font-display font-bold text-xl text-charcoal">RFQ Submitted Successfully!</h4>
              <p className="text-sm text-eco-gray max-w-sm">
                Thank you! Our dedicated enterprise sales representative will contact your company within 2 business hours.
              </p>
            </div>
          ) : (
            <>
              <div className="p-4 bg-beige/30 border border-beige/40 rounded-2xl">
                <p className="text-xs text-eco-gray leading-relaxed">
                  Provide your product preferences and custom parameters. We supply CPCB/ISO 17088 certified packaging in customized sizes, thicknesses, and printing colors.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={rfqName}
                    onChange={(e) => setRfqName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-beige-dark outline-none focus:border-forest transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1.5">Company Name *</label>
                    <input
                      type="text"
                      required
                      value={rfqCompany}
                      onChange={(e) => setRfqCompany(e.target.value)}
                      placeholder="e.g. GreenMart Retail"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-beige-dark outline-none focus:border-forest transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1.5">Work Email *</label>
                    <input
                      type="email"
                      required
                      value={rfqEmail}
                      onChange={(e) => setRfqEmail(e.target.value)}
                      placeholder="e.g. purchasing@greenmart.com"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-beige-dark outline-none focus:border-forest transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1.5">Product Category</label>
                    <select
                      value={rfqProduct}
                      onChange={(e) => setRfqProduct(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-beige-dark bg-white outline-none focus:border-forest transition-colors"
                    >
                      <option value="Grocery Bags">Grocery/Carry Bags</option>
                      <option value="Garbage Bags">Garbage Bags</option>
                      <option value="Garment Bags">Garment/Apparel Bags</option>
                      <option value="Packaging Films">Packaging Films</option>
                      <option value="Wrapping Films">Wrapping Films</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1.5">Est. Monthly Qty *</label>
                    <input
                      type="text"
                      required
                      value={rfqQty}
                      onChange={(e) => setRfqQty(e.target.value)}
                      placeholder="e.g. 50,000 units"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-beige-dark outline-none focus:border-forest transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1.5">Custom Requirements / Branding Info</label>
                  <textarea
                    rows="3"
                    placeholder="Specify dimensions (W x H), micron thickness, customized logo printing details, or raw materials (Corn Starch vs. PBAT)..."
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-beige-dark outline-none focus:border-forest transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="p-4 bg-mint/10 border border-mint/20 rounded-2xl flex items-start gap-3">
                <span className="text-lg">🛡️</span>
                <p className="text-[10px] text-eco-gray leading-relaxed">
                  We guarantee full support for Extended Producer Responsibility (EPR) credits and supply genuine ISO 17088 lab reports with every batch shipped.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-forest hover:bg-forest-light text-white font-semibold text-xs rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.01]"
              >
                Submit Request for Quote
              </button>
            </>
          )}
        </form>
      </div>

      {/* MOBILE FULL DRAWER NAVIGATION */}
      <div
        className={`fixed inset-y-0 left-0 w-[80vw] max-w-sm z-50 shadow-2xl nav-transition flex flex-col lg:hidden ${
          theme === 'dark'
            ? 'bg-[#020402] border-r border-white/5 text-white'
            : 'bg-[#F2F6F0] border-r border-green-150 text-charcoal'
        } ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className={`p-6 border-b flex items-center justify-between ${
          theme === 'dark' ? 'border-white/5 bg-white/[0.02]' : 'border-green-150 bg-green-50/30'
        }`}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-forest text-white flex items-center justify-center font-bold text-sm">
              🌱
            </div>
            <span className={`font-display font-bold text-sm ${theme === 'dark' ? 'text-white' : 'text-charcoal'}`}>Maa Shanti</span>
          </div>
          <button
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              theme === 'dark' ? 'bg-white/5 hover:bg-white/10 text-white' : 'bg-green-100 hover:bg-green-200 text-charcoal'
            }`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* Mobile Navigation Links */}
        <div className="flex-grow overflow-y-auto p-6 flex flex-col space-y-4">
          {navItems.map((item, idx) => (
            <a
              key={item.name}
              href={item.href}
              className={`text-base font-semibold py-2 px-3 rounded-xl transition-all duration-300 ${
                activeItem === item.name
                  ? theme === 'dark'
                    ? 'bg-forest/20 text-mint'
                    : 'bg-mint/10 text-forest'
                  : theme === 'dark'
                    ? 'text-white/70 hover:text-white hover:bg-white/5'
                    : 'text-eco-gray hover:text-charcoal hover:bg-green-100/30'
              }`}
              style={{
                animation: isMobileMenuOpen ? `fadeInDown 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.05}s forwards` : 'none',
                opacity: 0
              }}
              onClick={(e) => handleNavLinkClick(e, item)}
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Mobile Sidebar Footer */}
        <div className={`p-6 border-t space-y-4 ${
          theme === 'dark' ? 'border-white/5 bg-white/[0.02]' : 'border-green-150 bg-green-50/30'
        }`}>
          <button
            className={`w-full py-3 text-xs font-semibold rounded-xl transition-colors ${
              theme === 'dark' ? 'bg-white/5 hover:bg-white/10 text-white' : 'bg-green-100 text-charcoal hover:bg-green-200'
            }`}
            onClick={() => {
              setIsMobileMenuOpen(false);
              alert('Please use desktop for regular profile management.');
            }}
          >
            Client Login
          </button>
          <button
            className="w-full py-3 bg-gradient-to-r from-forest to-mint text-white text-xs font-bold rounded-xl shadow-md"
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsQuoteOpen(true);
            }}
          >
            Request B2B Quote
          </button>
        </div>
      </div>
    </>
  );
}
