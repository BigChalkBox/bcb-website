import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/seo'
export const metadata = {
    title: 'Careers at BCBX Innovations',
    description: 'Open roles at BCBX Innovations Private Limited, the team behind BigChalkBox: AI engineering, full-stack, ML research and product design. Build AI tools for Indian universities.',
    alternates: {
        canonical: 'https://bigchalkbox.com/careers',
    },
    openGraph: {
        images: OG_IMAGES,
        title: 'Careers at BCBX Innovations | BigChalkBox',
        description: 'Open roles at BCBX Innovations Private Limited, the team behind BigChalkBox.',
        url: 'https://bigchalkbox.com/careers',
        type: 'website',
    },
}

export default function CareersLayout({ children }) {
    return children
}
