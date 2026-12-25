import DigitalProductsSection from "@/components/Portfolio/DigitalProductsSection";
import PortfolioSiteFrame from "@/components/Portfolio/PortfolioSiteFrame";

export default function DownloadsPage({ params }) {
  const locale = params?.locale || "en";

  return (
    <PortfolioSiteFrame locale={locale}>
      <DigitalProductsSection locale={locale} />
    </PortfolioSiteFrame>
  );
}
