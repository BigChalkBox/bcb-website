import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/seo'
export const metadata = {
    title: { absolute: 'Careers at BCBX Innovations Pvt. Ltd. | BigChalkBox' },
    description: 'Careers at BCBX Innovations Private Limited, the team behind BigChalkBox. Open now: AI Engineering Intern.',
    alternates: {
        canonical: 'https://bigchalkbox.com/careers',
    },
    openGraph: {
        images: OG_IMAGES,
        title: "Careers at BCBX Innovations Pvt. Ltd. | BigChalkBox",
        description: "Careers at BCBX Innovations Private Limited, the team behind BigChalkBox. Open now: AI Engineering Intern.",
        url: 'https://bigchalkbox.com/careers',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        images: TWITTER_IMAGES,
        title: "Careers at BCBX Innovations Pvt. Ltd. | BigChalkBox",
        description: "Careers at BCBX Innovations Private Limited, the team behind BigChalkBox. Open now: AI Engineering Intern.",
    }
}

export default function CareersLayout({ children }) {
    return children
}
