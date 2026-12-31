import DiscordEmbed from "@components/Layout/DiscordEmbed";
import QuizView from "@views/Quiz";

export const metadata = {
    title: "Plugin Quiz",
};

export default function QuizPage() {
    return (
        <>
            <DiscordEmbed page="quiz" />
            <QuizView />
        </>
    );
}
