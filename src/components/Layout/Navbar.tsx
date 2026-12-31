"use client";

import Button from "@components/UI/Button";
import { faDiscord, faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import classNames from "classnames";
import {
    Book,
    BookMarked,
    ChevronUp,
    CloudFog,
    Code,
    Download,
    DownloadIcon,
    ExternalLink,
    ListChecks,
    Paintbrush,
    Palette,
    Puzzle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import type { BrowseItem, BrowseSection, NavItem } from "@/types";

const BrowseSections: BrowseSection[] = [
    {
        category: "Discover",
        items: [
            {
                icon: () => <Puzzle size={20} />,
                text: "Plugins",
                description: "List of Equicord's third-party plugins",
                href: "/plugins",
            },
            {
                icon: () => <ListChecks size={20} />,
                text: "Plugin Quiz",
                description: "Find plugins that fit you",
                href: "/quiz",
            },
            {
                icon: () => <Palette size={20} />,
                text: "Themes",
                description: "Browse Equicord's theme library",
                href: "https://themes.equicord.org/",
            },
            {
                icon: () => <BookMarked size={20} />,
                text: "Projects",
                description: "List of Equicord's active repositories",
                href: "/projects",
            },
            {
                icon: () => <CloudFog size={20} />,
                text: "Cloud",
                description: "About Equicord's cloud integration",
                href: "/cloud",
            },
        ],
    },
    {
        category: "Resources",
        items: [
            {
                icon: () => <DownloadIcon size={20} />,
                text: "Download",
                description: "Download Equicord's installer Equilotl",
                href: "/download",
            },
            {
                icon: () => <Book size={20} />,
                text: "Documentation",
                description: "Learn how to use Equicord",
                href: "https://docs.equicord.org",
                external: true,
            },
            {
                icon: () => <Code size={20} />,
                text: "Source Code",
                description: "View the Equicord repository",
                href: "https://github.com/Equicord/Equicord",
                external: true,
            },
        ],
    },
    {
        category: "Community",
        items: [
            {
                icon: () => <FontAwesomeIcon icon={faDiscord} className="h-5 w-5" />,
                text: "Discord",
                description: "Join the active community on Discord",
                href: "/discord",
                external: true,
            },
            {
                icon: () => <FontAwesomeIcon icon={faGithub} className="size-5" />,
                text: "GitHub",
                description: "Contribute to Equicord and other projects",
                href: "https://github.com/Equicord",
                external: true,
            },
            {
                icon: () => <Paintbrush size={20} />,
                text: "Icons",
                description: "Custom icons for Equicord",
                href: "/icons",
            },
        ],
    },
];

const NavItems: NavItem[] = [
    {
        text: "News",
        href: "/news",
    },
    {
        text: "Team",
        href: "/team",
    },
    {
        text: "Docs",
        href: "https://docs.equicord.org",
        external: true,
    },
];

function DropdownItem({ item, onClick }: { item: BrowseItem; onClick?: () => void; }) {
    return (
        <Link
            href={item.href}
            target={item.external ? "_blank" : undefined}
            onClick={onClick}
            className="relative group flex items-start gap-3 rounded-xl p-3 text-neutral-300 hover:text-white transition-colors duration-150"
        >
            <div className="flex items-center justify-center pt-2">{item.icon()}</div>

            <div className="flex flex-1 flex-col">
                <h4 className="font-semibold">{item.text}</h4>
                <p className="text-sm font-medium text-neutral-500 group-hover:text-neutral-400 transition-colors duration-150">
                    {item.description}
                </p>
            </div>

            <div className="-z-10 absolute size-full inset-0 rounded-xl bg-neutral-800 opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-95 transition-all duration-150" />
        </Link>
    );
}

function NavLink({ item }: { item: NavItem; }) {
    return (
        <Link
            href={item.href}
            target={item.external ? "_blank" : undefined}
            className="flex cursor-pointer items-center hover:bg-neutral-900 py-2 px-3 rounded-xl gap-1 font-medium text-neutral-400 transition-colors hover:text-white"
        >
            {item.text}

            {item.external && <ExternalLink size={16} />}
        </Link>
    );
}

export default function Navbar() {
    const pathname = usePathname();

    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [hasScrolled, setHasScrolled] = useState(false);

    const [activeBrowse, setActiveBrowse] = useState<number | null>(null);
    const [browseDirection, setBrowseDirection] = useState(1);
    const [popoverLeft, setPopoverLeft] = useState(0);

    const browseNavRef = useRef<HTMLDivElement>(null);

    const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    const toggleMobileMenu = (force?: boolean) => {
        const next = force ?? !showMobileMenu;

        setShowMobileMenu(next);

        document.body.style.overflowY = next ? "hidden" : "auto";
    };

    const openBrowse = (index: number) => {
        if (closeTimeout.current) {
            clearTimeout(closeTimeout.current);
        }

        setActiveBrowse(current => {
            if (current !== null && current !== index) {
                setBrowseDirection(index > current ? 1 : -1);
            }

            return index;
        });

        const trigger = triggerRefs.current[index];

        if (trigger && browseNavRef.current) {
            setPopoverLeft(trigger.offsetLeft + trigger.offsetWidth / 2 - 140);
        }
    };

    const closeBrowse = () => {
        if (closeTimeout.current) {
            clearTimeout(closeTimeout.current);
        }

        closeTimeout.current = setTimeout(() => {
            setActiveBrowse(null);
        }, 150);
    };

    const cancelClose = () => {
        if (closeTimeout.current) {
            clearTimeout(closeTimeout.current);
        }
    };

    const handleScroll = () => {
        setHasScrolled(window.scrollY > 0);
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);

            document.body.style.overflowY = "auto";

            if (closeTimeout.current) {
                clearTimeout(closeTimeout.current);
            }
        };
    }, []);

    useEffect(() => {
        setShowMobileMenu(false);
        setActiveBrowse(null);

        document.body.style.overflowY = "auto";

        if (closeTimeout.current) {
            clearTimeout(closeTimeout.current);
        }
    }, [pathname]);

    const logoSrc =
        Math.random() < 1 / 1_000_000
            ? "/assets/icons/equicord-old.png"
            : "/assets/favicon.png";

    return (
        <>
            {showMobileMenu && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
                    onClick={() => toggleMobileMenu(false)}
                />
            )}

            <div
                className={classNames(
                    "fixed top-0 right-0 z-40 h-dvh w-80 flex-col overflow-y-scroll border-l border-l-neutral-800/50 bg-neutral-900 md:hidden transition-transform duration-300 ease-out",
                    showMobileMenu ? "translate-x-0" : "translate-x-full",
                )}
            >
                <div className="flex flex-col gap-6 p-6 pt-20">
                    {BrowseSections.map(section => (
                        <div key={section.category} className="flex flex-col">
                            <div className="mb-2 font-bold">{section.category}</div>
                            {section.items.map(item => (
                                <DropdownItem
                                    key={item.text}
                                    item={item}
                                    onClick={() => toggleMobileMenu(false)}
                                />
                            ))}
                        </div>
                    ))}

                    <div className="flex flex-col gap-2 border-t border-neutral-800 pt-4">
                        {NavItems.map(item => (
                            <Link
                                key={item.text}
                                href={item.href}
                                target={item.external ? "_blank" : undefined}
                                className="flex items-center gap-1 rounded-xl p-3 font-bold hover:bg-neutral-800/50"
                                onClick={() => toggleMobileMenu(false)}
                            >
                                {item.text}
                                {item.external && <ExternalLink size={16} />}
                            </Link>
                        ))}

                        {pathname !== "/download" && (
                            <Link href="/download" onClick={() => toggleMobileMenu(false)}>
                                <Button
                                    icon={<Download size={16} />}
                                    variant="secondary"
                                    className="w-full justify-center"
                                >
                                    Download
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            <header
                className={classNames(
                    "max-w-eq-lg z-30 mx-auto flex items-center justify-between px-6 py-8 transition-colors",
                    hasScrolled && "sticky top-0 bg-neutral-950/90 backdrop-blur-lg",
                )}
            >
                <div className="flex items-center gap-6">
                    <Link
                        href="/"
                        className="flex items-center gap-3 text-lg font-bold text-white transition-transform active:scale-[.95]"
                    >
                        <Image
                            src={logoSrc}
                            width={32}
                            height={32}
                            className="size-8 select-none"
                            draggable={false}
                            alt="Equicord logo"
                        />
                        Equicord
                    </Link>

                    <div className="hidden items-center gap-3 lg:flex">
                        <div
                            ref={browseNavRef}
                            className="relative flex items-center gap-3"
                            onMouseEnter={cancelClose}
                            onMouseLeave={closeBrowse}
                        >
                            {BrowseSections.map((section, index) => (
                                <button
                                    key={section.category}
                                    ref={el => {
                                        triggerRefs.current[index] = el;
                                    }}
                                    type="button"
                                    onMouseEnter={() => openBrowse(index)}
                                    onFocus={() => openBrowse(index)}
                                    aria-expanded={activeBrowse === index}
                                    className={classNames(
                                        "flex cursor-pointer items-center py-2 px-3 rounded-xl gap-1 font-medium transition-colors",
                                        activeBrowse === index
                                            ? "bg-neutral-900 text-white"
                                            : "text-neutral-400 hover:text-white",
                                    )}
                                >
                                    {section.category}

                                    <ChevronUp
                                        size={16}
                                        className={classNames(
                                            "transition-transform duration-200",
                                            activeBrowse === index && "rotate-180",
                                        )}
                                    />
                                </button>
                            ))}

                            <AnimatePresence>
                                {activeBrowse !== null && (
                                    <motion.div
                                        key="browse-popover"
                                        initial={{
                                            opacity: 0,
                                            y: -6,
                                            left: popoverLeft,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            y: 0,
                                            left: popoverLeft,
                                        }}
                                        exit={{
                                            opacity: 0,
                                            y: -6,
                                        }}
                                        transition={{
                                            left: {
                                                duration: 0.3,
                                                ease: [0.22, 1, 0.36, 1],
                                            },
                                            opacity: {
                                                duration: 0.15,
                                            },
                                            y: {
                                                duration: 0.2,
                                            },
                                        }}
                                        onMouseEnter={cancelClose}
                                        onMouseLeave={closeBrowse}
                                        className="absolute top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 p-3 shadow-lg"
                                    >
                                        <AnimatePresence
                                            mode="popLayout"
                                            initial={false}
                                            custom={browseDirection}
                                        >
                                            <motion.div
                                                key={BrowseSections[activeBrowse].category}
                                                custom={browseDirection}
                                                initial={{
                                                    opacity: 0,
                                                    x: browseDirection * 24,
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    x: 0,
                                                }}
                                                exit={{
                                                    opacity: 0,
                                                    x: browseDirection * -24,
                                                }}
                                                transition={{
                                                    duration: 0.22,
                                                    ease: [0.22, 1, 0.36, 1],
                                                }}
                                                className="flex flex-col gap-2"
                                            >
                                                {BrowseSections[activeBrowse].items.map(item => (
                                                    <DropdownItem key={item.text} item={item} />
                                                ))}
                                            </motion.div>
                                        </AnimatePresence>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {NavItems.map(item => (
                            <NavLink key={item.text} item={item} />
                        ))}
                    </div>
                </div>

                {pathname !== "/download" && (
                    <Link href="/download" className="hidden md:flex">
                        <Button icon={<Download size={16} />} variant="primary">
                            Download
                        </Button>
                    </Link>
                )}

                <button
                    className="z-50 flex size-12 flex-col items-center justify-center gap-1.5 rounded-xl md:hidden focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none"
                    onClick={() => toggleMobileMenu()}
                    aria-label="Toggle menu"
                    aria-expanded={showMobileMenu}
                >
                    <span
                        className={classNames(
                            showMobileMenu && "translate-y-2 rotate-45",
                            "h-0.5 w-5 rounded-full bg-neutral-200 transition-all",
                        )}
                    />
                    <span
                        className={classNames(
                            showMobileMenu && "opacity-0",
                            "h-0.5 w-5 rounded-full bg-neutral-200 transition-all",
                        )}
                    />
                    <span
                        className={classNames(
                            showMobileMenu && "-translate-y-2 -rotate-45",
                            "h-0.5 w-5 rounded-full bg-neutral-200 transition-all",
                        )}
                    />
                </button>
            </header>
        </>
    );
}
