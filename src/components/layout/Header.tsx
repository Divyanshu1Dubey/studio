'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import Logo from './Logo';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/services', label: 'Services' },
  { href: '/recommendations', label: 'AI Recommender' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

const NavLink = ({ href, label }: { href: string; label: string }) => {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <Link
      href={href}
      className={cn(
        'transition-colors hover:text-primary',
        isActive ? 'text-primary font-semibold' : 'text-foreground/80'
      )}
    >
      {label}
    </Link>
  );
};

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Logo />
          <div className="flex flex-col leading-none">
            <span className="font-headline text-2xl font-bold text-gray-800">SS TechFarming</span>
            <span className="text-xs font-normal text-gray-500">FARM SMARTER</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
               <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-8">
                <Logo />
                <div className="flex flex-col leading-none">
                  <span className="font-headline text-xl font-bold">SS TechFarming</span>
                  <span className="text-xs font-normal text-gray-500">FARM SMARTER</span>
                </div>
              </Link>
              <nav className="flex flex-col gap-6 text-lg">
                {navLinks.map((link) => (
                   <Link
                      key={link.href}
                      href={link.href}
                      className="transition-colors hover:text-primary text-foreground/80"
                    >
                      {link.label}
                   </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
