import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { NewsTicker } from "@/components/layout/NewsTicker";
import { Footer } from "@/components/layout/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TopBar />
      <Header />
      <NewsTicker />
      <main>{children}</main>
      <Footer />
    </>
  );
}
