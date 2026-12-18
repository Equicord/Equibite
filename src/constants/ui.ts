export const StatusLabels: Record<string, string> = {
    online: "Online",
    idle: "Away",
    dnd: "Do Not Disturb",
    offline: "Offline",
};

export const RoleHeaders: Record<string, string> = {
    owner: "text-purple-300",
    team: "text-blue-300",
    moderator: "text-amber-300",
    helper: "text-green-300",
    artist: "text-pink-300",
};

export const ActivityTypes: Record<number, string> = {
    0: "Playing ",
    1: "Streaming ",
    2: "Listening to ",
    3: "Watching ",
    4: "Custom ",
    5: "Competing in ",
};

export const LanguageColors: Record<string, string> = {
    Rust: "bg-orange-300",
    TypeScript: "bg-blue-500",
    Java: "bg-amber-600",
    JavaScript: "bg-amber-300",
    Go: "bg-sky-400",
    default: "bg-neutral-500",
};
