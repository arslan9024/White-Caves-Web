import dynamic from 'next/dynamic';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/Hero';
import { RegulatoryTrustStrip } from '@/components/TrustStrip';
import { DeveloperPartnersStrip } from '@/components/TrustStrip/DeveloperPartnersStrip';
import { PressMentionsStrip } from '@/components/TrustStrip/PressMentionsStrip';
import { CurrencyUnitBar } from '@/components/CurrencyUnitBar';
import { StatsBanner, MarketPulseLiveTicker } from '@/components/MarketStats';
import { CommunityPriceBenchmarks } from '@/components/MarketStats/CommunityPriceBenchmarks';
import { PropertyGrid } from '@/components/Properties';
import { RentalsSpotlight } from '@/components/Properties/RentalsSpotlight';
import { FeaturesSection } from '@/components/Features';
import { PrivateClientDesk } from '@/components/Features/PrivateClientDesk';
import { GlobalInvestorDesks } from '@/components/Features/GlobalInvestorDesks';
import { AreaGuideGrid } from '@/components/AreaGuides';
import { MobileAppBanner } from '@/components/MobileAppBanner';
import { TestimonialsSection } from '@/components/Testimonials';
import { TeamGrid } from '@/components/Team';
import { ContactCTA } from '@/components/ContactCTA';
import { Footer } from '@/components/Footer';
import { WhatsAppConciergePill } from '@/components/Concierge';
import { ScrollLeadCaptureBanner } from '@/components/Concierge/ScrollLeadCaptureBanner';
import { fetchPublicRentals, fetchVerifiedInventory } from '@/lib/inventoryApi';
import { MARKET_STATS } from '@/data/market.data';
import { TEAM_MEMBERS } from '@/data/team.data';

const InteractiveMap = dynamic(() => import('@/components/Map').then((m) => m.InteractiveMap));
const InterestWizard = dynamic(() => import('@/components/InterestWizard').then((m) => m.InterestWizard));
const DubaiSunsetGallery = dynamic(() => import('@/components/Gallery').then((m) => m.DubaiSunsetGallery));
const ToolsDashboard = dynamic(() => import('@/components/Tools').then((m) => m.ToolsDashboard));
const QuickSearchModal = dynamic(() => import('@/components/QuickSearch').then((m) => m.QuickSearchModal));

export const instant = false;

export default async function Home() {
  const [featuredProperties, availableRentals] = await Promise.all([
    fetchVerifiedInventory({ featuredOnly: true }),
    fetchPublicRentals(),
  ]);
  return (
    <div className="relative min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white selection:bg-[#E31E24] selection:text-white transition-colors">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <MarketPulseLiveTicker />
        <RegulatoryTrustStrip />
        <DeveloperPartnersStrip />

        <RentalsSpotlight rentals={availableRentals} />

        <CurrencyUnitBar />
        <StatsBanner stats={MARKET_STATS} />
        <CommunityPriceBenchmarks />
        <PropertyGrid properties={featuredProperties} />
        <PrivateClientDesk />
        <GlobalInvestorDesks />
        <FeaturesSection />
        <AreaGuideGrid />
        <InteractiveMap />
        <InterestWizard />
        <DubaiSunsetGallery />
        <ToolsDashboard />
        <MobileAppBanner />
        <TestimonialsSection />
        <PressMentionsStrip />
        <TeamGrid members={TEAM_MEMBERS} />
        <ContactCTA />
      </main>
      <Footer />
      <WhatsAppConciergePill />
      <ScrollLeadCaptureBanner />
      <QuickSearchModal />
    </div>
  );
}
