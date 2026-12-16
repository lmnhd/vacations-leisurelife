import { LandingContent } from "@/components/landing-content";
import { LandingHero } from "@/components/landing-hero";
import { LandingNavbar } from "@/components/landing-navbar";
import { LandingValueProps } from "@/components/landing-value-props";
import { LandingExplore } from "@/components/landing-explore";
import { getPublicDealTiles } from "@/lib/cb/deals-system/public-deals";
export const dynamic = 'force-dynamic'

export default async function LandingPage(){
    // Only show the "View Deals" jump button when there is at least one
    // approval-gated, link-valid, bookable Deal to scroll to.
    const dealTiles = await getPublicDealTiles().catch(() => []);
    const hasDeals = dealTiles.length > 0;
    return (
    <div className="flex flex-col min-h-screen">
        <LandingNavbar />

        <LandingHero hasDeals={hasDeals} />
        <LandingValueProps />
        {/* Nav "Deals"/"Specials" anchor here. Live deals when there are any;
            otherwise the destination/advisor section, so this is never empty. */}
        <div id="deals" className="scroll-mt-20">
          {hasDeals ? <LandingContent /> : <LandingExplore />}
        </div>
        {/* Single footer: the layout's CampaignTrustFooter (legal + contact). */}
    </div>
    )
}
