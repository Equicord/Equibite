import DiscordEmbed from "@components/Layout/DiscordEmbed";
import { getPosts } from "@utils/news";
import NewsView from "@views/News";

export const metadata = {
    title: "News",
};

export default async function NewsPage() {
    return (
        <>
            <DiscordEmbed page="news" />
            <NewsView posts={await getPosts()} />
        </>
    );
}
