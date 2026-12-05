"use client"

import React, { useEffect } from 'react'
import { NAVBAR_HEIGHT } from '../../src/lib/constants'
import Navbar from '../../src/components/Navbar'
import { useGetAuthUserQuery } from '@/state/api';
import { usePathname, useRouter } from 'next/navigation';


function Layout({ children } : {children: React.ReactNode}) {

  const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();

  const router = useRouter();
  const pathname = usePathname();

  const userRole = authUser?.userRole?.toLowerCase();

    const redirectPath =
        ((userRole === "manager" && pathname.startsWith("/search")) ||
        (userRole === "manager" && pathname === "/")) 
            ? "/managers/properties"
            : null;

  useEffect(() => {
      if (redirectPath) {
          router.push(redirectPath, { scroll: false });
      }
  }, [redirectPath, router]);

  if (authLoading || redirectPath) return <>Loading...</>;
  // if (!authUser?.userRole) return null; 

  return (
    <div className="h-full w-full">
      <Navbar />
      <main
        className={`h-full flex w-full flex-col`}
        style={{ paddingTop: `${NAVBAR_HEIGHT}px` }}
      >
        {children}
      </main>
    </div>
  );
}

export default Layout