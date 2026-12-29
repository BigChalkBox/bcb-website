// Canonical host: http:// and www. go to https://bigchalkbox.com with a 301.
// Every other request is served from the static export (ASSETS applies _redirects and _headers).
const CANONICAL = 'bigchalkbox.com'
const OUR_HOSTS = new Set([CANONICAL, `www.${CANONICAL}`])

export default {
    async fetch(request, env) {
        const url = new URL(request.url)
        if (OUR_HOSTS.has(url.hostname) && (url.protocol === 'http:' || url.hostname !== CANONICAL)) {
            return Response.redirect(`https://${CANONICAL}${url.pathname}${url.search}`, 301)
        }
        return env.ASSETS.fetch(request)
    },
}
