import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/seo'
export const metadata = {
    title: { absolute: 'Careers at BCBX Innovations Pvt. Ltd. | BigChalkBox' },
    description: 'Careers at BCBX Innovations Private Limited, the team behind BigChalkBox. Open now: AI Engineering Intern.',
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
