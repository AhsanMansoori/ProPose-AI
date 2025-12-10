'use client';

import { useState, useCallback, memo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NAV_LINKS } from '@/lib/constants';

const NavLink = memo(function NavLink({ 
  href, 
  children, 
  onClick 
}: { 
  href: string; 
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Link
        href={href}
        onClick={onClick}
        className="text-foreground/80 hover:text-foreground transition-colors font-medium"
      >
        {children}
      </Link>
    </motion.div>
  );
});

const MobileMenu = memo(function MobileMenu({ 
  isOpen, 
  onClose 
}: { 
  isOpen: boolean; 
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="md:hidden mt-2 glass rounded-2xl p-4"
        >
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-foreground/80 hover:text-foreground transition-colors font-medium py-2"
                onClick={onClose}
              >
                {link.name}
              </Link>
            ))}
            <Link href="/sign-up" onClick={onClose}>
              <Button className="w-full bg-gradient-to-r from-[#4cc9f0] to-[#4361ee] text-white border-0">
                Get Started
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

function HomeNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  const toggleMenu = useCallback(() => setIsOpen(prev => !prev), []);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="glass rounded-2xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold gradient-text neon-glow">
              Propose AI
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.name} href={link.href}>
                {link.name}
              </NavLink>
            ))}
            <Link href="/sign-up">
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(76, 201, 240, 0.5)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="bg-gradient-to-r from-[#4cc9f0] to-[#4361ee] text-white border-0 hover:opacity-90">
                  Get Started
                </Button>
              </motion.div>
            </Link>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden p-2"
            onClick={toggleMenu}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </div>

        <MobileMenu isOpen={isOpen} onClose={closeMenu} />
      </div>
    </motion.nav>
  );
}

export default memo(HomeNavbar);
