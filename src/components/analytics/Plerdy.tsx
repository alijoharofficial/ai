'use client'

import Script from 'next/script'
import { usePathname } from 'next/navigation'

interface PlerdyProps {
  isProduction: boolean
}

/**
 * Loads Plerdy on public pages in production only.
 * Excluded from /admin and /login (all locales).
 */
export default function Plerdy({ isProduction }: PlerdyProps) {
  const pathname = usePathname()

  if (!isProduction) return null

  const isExcluded =
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname === '/login' ||
    /^\/[a-z]{2}\/login(\/|$)/.test(pathname)

  if (isExcluded) return null

  return (
    <Script
      id="plerdy"
      strategy="afterInteractive"
      data-plerdy_code="1"
    >{`(function(w,d){
  if(w.__plerdyCode)return;
  w.__plerdyCode=1;
  w._protocol=w.location.protocol=="https:"?"https://":"http://";
  w._site_hash_code="bf53e76f170d579211b3d22c0d67cf3f";
  w._suid=85447;
  var s=d.createElement("script");
  s.async=true;
  s.referrerPolicy="strict-origin-when-cross-origin";
  s.src="https://a.plerdy.com/public/js/click/main.js?v="+Math.floor(Date.now()/300000);
  d.head.appendChild(s);
})(window,document);`}</Script>
  )
}
