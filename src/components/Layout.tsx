import type { ReactNode } from 'react'
import Header from './Header.tsx'
import Footer from './Footer.tsx'

type LayoutProps = {
  antalFavoriter: number // Layout skickar bara vidare till Header
  onNollstall: () => void
  children: ReactNode
}

export default function Layout({
  antalFavoriter,
  onNollstall,
  children
}: LayoutProps) {
  return (
    <>
      <Header antalFavoriter={antalFavoriter} onNollstall={onNollstall} />
      <main id="start">{children}</main>
      <Footer />
    </>
  )
}
