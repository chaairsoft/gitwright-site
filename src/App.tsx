import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Steps } from "@/components/Steps";
import { Features } from "@/components/Features";
import { Screenshots } from "@/components/Screenshots";
import { Security } from "@/components/Security";
import { Download } from "@/components/Download";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { I18nProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <div className="min-h-screen">
          <Header />
          <main>
            <Hero />
            <Steps />
            <Features />
            <Screenshots />
            <Security />
            <Download />
            <Faq />
          </main>
          <Footer />
        </div>
      </I18nProvider>
    </ThemeProvider>
  );
}
