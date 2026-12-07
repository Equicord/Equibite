import type { NextConfig } from "next"

const nextConfig: NextConfig = {
    redirects: async () => [
        {
            source: "/discord",
            destination: "https://discord.gg/wKgT9j2xfN",
            permanent: false,
        },
        ...[
            ["/assets/icons/equicord/modified.png", "/assets/icons/modified.png"],
            ["/assets/icons/vencord/icon-light.png", "/assets/icons/vencord.png"],
            ["/assets/icons/misc/userplugin.png", "/assets/icons/userplugin.png"],
        ].map(([source, destination]) => ({ source, destination, permanent: true })),
    ],
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "cdn.discordapp.com",
            },
            {
                protocol: "https",
                hostname: "raw.githubusercontent.com",
            },
        ],
    },
    turbopack: {
        root: __dirname,
    }
}

export default nextConfig
