import DigitalProductsSection from "@/components/Portfolio/DigitalProductsSection";

export default function DownloadsPage({ params }) {
  const locale = params?.locale || "en";

  return (
    <main className="portfolio-shell dark">
      <DigitalProductsSection locale={locale} />
    </main>
  );
}
