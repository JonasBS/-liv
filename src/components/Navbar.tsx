'use client';

import { useState, useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { locales, type Locale } from '@/i18n/config';
import { useBooking } from './BookingProvider';

type NavLink = {
  href: string;
  label: string;
};

type NavDropdownItem = {
  label: string;
  children: NavLink[];
};

type NavItem = NavLink | NavDropdownItem;

const isDropdown = (item: NavItem): item is NavDropdownItem => 'children' in item;

type NavbarProps = {
  locale?: Locale;
};

export const Navbar = ({ locale = 'da' }: NavbarProps) => {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openBooking } = useBooking();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: NavItem[] = [
    { href: '/overnatning', label: t('accommodation') },
    {
      label: t('experiences'),
      children: [
        { href: '/oplevelser/leisure', label: t('leisure') },
        { href: '/oplevelser/eventyr', label: t('adventures') },
        { href: '/oplevelser/kunst', label: t('artNav') },
        { href: '/bryggeri', label: t('brewery') },
      ],
    },
    { href: '/dining', label: t('dining') },
    { href: '/events', label: t('events') },
  ];

  const handleToggleDropdown = (label: string) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  return (
    <>
      <nav
        className="fixed top-0 w-full z-50 transition-all duration-500 bg-[#f4f2eb] shadow-sm"
        role="navigation"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link
              href="/"
              className="font-display text-xl lg:text-2xl tracking-[0.15em] uppercase text-[#2d2820] hover:opacity-70 transition-opacity font-medium"
            >
              ØLIV
            </Link>

            <div className="hidden lg:flex items-center gap-10" ref={dropdownRef}>
              {navItems.map((item) =>
                isDropdown(item) ? (
                  <div key={item.label} className="relative">
                    <button
                      type="button"
                      onClick={() => handleToggleDropdown(item.label)}
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      className={`text-[13px] tracking-[0.05em] transition-colors duration-300 font-medium flex items-center gap-1 ${
                        openDropdown === item.label || item.children.some((c) => pathname.startsWith(c.href))
                          ? 'text-[#2d2820]'
                          : 'text-[#5a5a5a] hover:text-[#2d2820]'
                      }`}
                      aria-expanded={openDropdown === item.label}
                      aria-haspopup="true"
                    >
                      {item.label}
                      <svg
                        className={`w-3 h-3 transition-transform duration-200 ${openDropdown === item.label ? 'rotate-180' : ''}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    <div
                      className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-[#f4f2eb] shadow-lg border border-[#e8e4da] min-w-[200px] transition-all duration-200 ${
                        openDropdown === item.label ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                      }`}
                      onMouseLeave={() => setOpenDropdown(null)}
                      role="menu"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block px-5 py-3 text-[13px] tracking-[0.03em] transition-colors ${
                            pathname === child.href
                              ? 'text-[#2d2820] bg-[#e8e4da]'
                              : 'text-[#5a5a5a] hover:text-[#2d2820] hover:bg-[#e8e4da]/50'
                          }`}
                          role="menuitem"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-[13px] tracking-[0.05em] transition-colors duration-300 font-medium ${
                      pathname === item.href
                        ? 'text-[#2d2820]'
                        : 'text-[#5a5a5a] hover:text-[#2d2820]'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>

            <div className="hidden lg:flex items-center gap-5">
              <div className="relative group">
                <button className="text-[12px] tracking-[0.05em] uppercase text-[#8a7a6a] hover:text-[#2d2820] transition-colors px-2 py-1">
                  {locale.toUpperCase()}
                </button>
                <div className="absolute top-full right-0 mt-1 bg-[#f4f2eb] shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  {locales.filter(l => l !== locale).map((loc) => (
                    <Link
                      key={loc}
                      href={pathname || '/'}
                      locale={loc}
                      className="block px-4 py-2 text-[12px] tracking-[0.05em] uppercase text-[#8a7a6a] hover:text-[#2d2820] hover:bg-[#e8e4da] transition-colors whitespace-nowrap"
                    >
                      {loc.toUpperCase()}
                    </Link>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => openBooking()}
                className="text-[12px] tracking-[0.1em] uppercase px-6 py-2.5 bg-[#4a5a42] text-white font-medium hover:bg-[#3d4a35] transition-all duration-300 rounded-full"
              >
                {t('bookStay')}
              </button>
            </div>

            <button
              className="lg:hidden p-2 -mr-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <div className="w-5 h-4 relative flex flex-col justify-between">
                <span className={`w-full h-[1px] bg-[#2d2820] transition-all duration-300 origin-center ${isMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                <span className={`w-full h-[1px] bg-[#2d2820] transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
                <span className={`w-full h-[1px] bg-[#2d2820] transition-all duration-300 origin-center ${isMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#f4f2eb] transition-all duration-500 lg:hidden ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="flex flex-col h-full pt-20 px-6 overflow-y-auto">
          <div className="flex flex-col gap-4 py-8">
            {navItems.map((item, index) =>
              isDropdown(item) ? (
                <div key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleToggleDropdown(item.label)}
                    className={`text-2xl font-display tracking-[0.02em] flex items-center gap-2 transition-all duration-500 ${
                      item.children.some((c) => pathname.startsWith(c.href)) ? 'text-[#2d2820]' : 'text-[#8a7a6a]'
                    }`}
                    style={{
                      opacity: isMenuOpen ? 1 : 0,
                      transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                      transitionDelay: `${index * 80}ms`,
                    }}
                    aria-expanded={openDropdown === item.label}
                  >
                    {item.label}
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${openDropdown === item.label ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openDropdown === item.label ? 'max-h-[300px] mt-2' : 'max-h-0'
                    }`}
                  >
                    <div className="pl-4 flex flex-col gap-3 pb-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`text-lg ${
                            pathname === child.href ? 'text-[#2d2820]' : 'text-[#8a7a6a]'
                          }`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-2xl font-display tracking-[0.02em] transition-all duration-500 ${
                    pathname === item.href ? 'text-[#2d2820]' : 'text-[#8a7a6a]'
                  }`}
                  style={{
                    opacity: isMenuOpen ? 1 : 0,
                    transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                    transitionDelay: `${index * 80}ms`,
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          <div className="mt-auto pb-8">
            <div className="flex items-center gap-4 mb-6">
              {locales.map((loc) => (
                <Link
                  key={loc}
                  href={pathname || '/'}
                  locale={loc}
                  className={`text-sm tracking-[0.05em] uppercase ${loc === locale ? 'text-[#2d2820]' : 'text-[#a09080]'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {loc.toUpperCase()}
                </Link>
              ))}
            </div>
            <button
              type="button"
              onClick={() => { setIsMenuOpen(false); openBooking(); }}
              className="w-full py-4 bg-[#4a5a42] text-white text-[12px] tracking-[0.1em] uppercase font-medium rounded-full"
            >
              {t('bookStay')}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
