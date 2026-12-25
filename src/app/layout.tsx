//==============================================================================================
//  1) DESCRIPTION
//    RootLayout — Next.js root layout; wraps every page in the html/body shell and
//    renders the shared DevLayoutHeader (with the DB-location badge) only when
//    NEXT_PUBLIC_APPENV_ISDEV is 'true'.
//
//    Parameters:
//      children — the page content to render inside the body
//
//  3) CHANGE HISTORY
//    2026-12-25 — browser tab title is now DASHBOARD_TITLE ("RS7 Dashboard")
//==============================================================================================
import type { Metadata } from "next";
import "./globals.css";
import { DevLayoutHeader } from 'rs7-shared/DevLayoutHeader'
import { DASHBOARD_TITLE } from '@/lib/constants'

export const metadata: Metadata = {
  title: DASHBOARD_TITLE,
  description: "App launchpad",
};

const IS_DEV = process.env.NEXT_PUBLIC_APPENV_ISDEV === 'true'
const DB_LOCATION = process.env.POSTGRES_DATABASE_LOCATION ?? 'unknown'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body className='bg-gray-50 min-h-screen antialiased overflow-y-auto'>
        {IS_DEV && <DevLayoutHeader dbLocation={DB_LOCATION} />}
        {children}
      </body>
    </html>
  )
}
