import Header from '../components/Header'
import Footer from '../components/Footer'
import MobileBar from '../components/MobileBar'
import WhatsAppButton from '../components/WhatsAppButton'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="min-h-[70vh]">{children}</div>
      <Footer />
      <MobileBar />
      <WhatsAppButton />
    </>
  )
}
