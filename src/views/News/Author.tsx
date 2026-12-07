"use client";

import { Urls } from "@constants";
import Image from "next/image";
import { useEffect, useState } from "react";

import type { LanyardUser } from "@/types";

export default function Author({ ids }: { ids: string[]; }) {
    const [users, setUsers] = useState<LanyardUser["discord_user"][]>([]);

    useEffect(() => {
        Promise.all(
            ids.map(id =>
                fetch(`${Urls.LANYARD_API}/users/${id}`)
                    .then(res => res.json())
                    .then(json => json.success ? json.data.discord_user : null)
                    .catch(() => null),
            ),
        ).then(res => setUsers(res.filter(Boolean)));
    }, [ids]);

    if (users.length === 0) return null;

    const names = users.map(u => u.global_name ?? u.username);

    return (
        <span className="flex items-center gap-2 text-sm font-medium text-neutral-300">
            <span className="flex -space-x-2">
                {users.map((user, i) => (
                    <Image
                        key={user.id}
                        src={user.avatar
                            ? `${Urls.DISCORD_CDN}/avatars/${user.id}/${user.avatar}.${user.avatar.startsWith("a_") ? "gif" : "webp"}?size=64`
                            : `${Urls.DISCORD_CDN}/embed/avatars/0.png`}
                        alt=""
                        width={24}
                        height={24}
                        draggable={false}
                        style={{ zIndex: users.length - i }}
                        className="relative size-6 rounded-full ring-2 ring-neutral-950 select-none"
                        unoptimized
                    />
                ))}
            </span>
            {names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0]}
        </span>
    );
}
