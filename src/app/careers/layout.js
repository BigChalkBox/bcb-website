import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/seo'
export const metadata = {
    title: { absolute: 'Careers at BCBX Innovations Pvt. Ltd.: AI Engineering Intern' },
    description: 'Open now: AI Engineering Intern (Deep Tech, Gurgaon / NCR, on-site, 6-month full-time) at BCBX Innovations Private Limited, the team behind BigChalkBox.',
    alternates: {
        canonical: 'https://bigchalkbox.com/careers',
    },
    openGraph: {
        images: OG_IMAGES,
        title: "Careers at BCBX Innovations Pvt. Ltd.: AI Engineering Intern",
        description: "Open now: AI Engineering Intern (Deep Tech, Gurgaon / NCR, on-site, 6-month full-time) at BCBX Innovations Private Limited, the team behind BigChalkBox.",
        url: 'https://bigchalkbox.com/careers',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        images: TWITTER_IMAGES,
        title: "Careers at BCBX Innovations Pvt. Ltd.: AI Engineering Intern",
        description: "Open now: AI Engineering Intern (Deep Tech, Gurgaon / NCR, on-site, 6-month full-time) at BCBX Innovations Private Limited, the team behind BigChalkBox.",
    }
}

export default function CareersLayout({ children }) {
    return children
}
