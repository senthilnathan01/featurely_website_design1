import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 pt-32 pb-24">
        <article className="space-y-6 [&_h1]:font-display [&_h1]:text-3xl [&_h1]:font-semibold [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:pt-4 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-muted [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:text-sm [&_ul]:text-muted [&_li]:leading-relaxed [&_a]:text-violet-bright">
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}
