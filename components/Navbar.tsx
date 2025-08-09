import Image from 'next/image';
import Link from 'next/link';
import { SignedIn, UserButton } from '@clerk/nextjs';

import MobileNav from './MobileNav';

const Navbar = () => {
  return (
    <nav className="flex-between fixed z-50 w-full bg-dark-1 pl-0 pr-6 lg:pr-10 py-4">
      <Link href="/" className="flex items-center gap-3">
        <div className="relative w-[200px] h-[60px] shrink-0">
          <Image
            src="/icons/notify.png"
            alt="Notify logo"
            fill
            className="object-contain"
            priority
          />
        </div>
        <p className="text-[26px] font-extrabold text-white max-sm:hidden">
          
        </p>
      </Link>
      <div className="flex-between gap-5">
        <SignedIn>
          <UserButton afterSignOutUrl="/sign-in" />
        </SignedIn>

        <MobileNav />
      </div>
    </nav>
  );
};

export default Navbar;
