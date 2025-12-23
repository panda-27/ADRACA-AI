import { Metadata } from 'next';
import { ReactNode } from 'react';

export const metadata: Metadata = {
    title: {
        template: '%s | ADRACA Insights',
        default: 'Intelligence Transmitted | ADRACA Insights',
    },
    description: 'Insights from the frontlines of enterprise AI automation. Explore articles, whitepapers, and events from ADRACA experts.',
    openGraph: {
        title: 'ADRACA Insights - Intelligence Transmitted',
        description: 'Enterprise AI automation insights, technical guides, and industry analysis',
        images: ['/og-insights.jpg'],
    },
};

export default function InsightsLayout({ children }: { children: ReactNode }) {
    return <>{children}</>;
}
