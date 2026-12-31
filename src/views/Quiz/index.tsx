"use client";

import PageBootstrap from "@components/PageBootstrap";
import Button from "@components/UI/Button";
import LoadingState from "@components/UI/LoadingState";
import Switch from "@components/UI/Switch";
import quizQuestions from "@constants/quiz.json";
import { fetchPlugins, Plugin } from "@utils/plugin";
import { Download, ListChecks } from "lucide-react";
import { useEffect, useState } from "react";

export default function Quiz() {
    const [plugins, setPlugins] = useState<Plugin[] | null>(null);
    const [error, setError] = useState<Error | null>(null);
    const [answers, setAnswers] = useState<string[]>([]);
    const [excluded, setExcluded] = useState<string[]>([]);

    useEffect(() => {
        fetchPlugins("all").then(setPlugins).catch(setError);
    }, []);

    const matches = (plugins ?? [])
        .filter(plugin => quizQuestions.some(
            q => answers.includes(q.question) && q.plugins.includes(plugin.name),
        ))
        .sort((a, b) => a.name.localeCompare(b.name));
    const selected = matches.filter(plugin => !excluded.includes(plugin.name));

    const download = () => {
        const preset = {
            name: "Plugin Quiz",
            settings: {
                plugins: Object.fromEntries(selected.map(plugin => [plugin.name, { enabled: true }])),
            },
        };
        const url = URL.createObjectURL(
            new Blob([JSON.stringify(preset, null, 4)], { type: "application/json" }),
        );
        const link = document.createElement("a");
        link.href = url;
        link.download = "equicord-plugin-quiz.json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(url));
    };

    return (
        <PageBootstrap
            meta={{ title: "Plugin Quiz" }}
            icon={<ListChecks />}
            title="Plugin Quiz"
            description="Find plugins that fit how you use Discord."
        >
            <LoadingState
                loading={plugins === null && error === null}
                error={error}
                loadingText="Loading plugins"
                errorText="Failed to load plugins"
                onRetry={() => {
                    setError(null);
                    fetchPlugins("all").then(setPlugins).catch(setError);
                }}
            >
                <div className="flex flex-col divide-y divide-neutral-800 rounded-2xl bg-neutral-900 px-6 py-2">
                    {quizQuestions.map(({ question }) => (
                        <Switch
                            key={question}
                            label={question}
                            className="py-4"
                            onChange={e => {
                                const { checked } = e.currentTarget;
                                setAnswers(prev => checked ? [...prev, question] : prev.filter(q => q !== question));
                            }}
                        />
                    ))}
                </div>

                {matches.length > 0 && (
                    <>
                        <div className="flex items-center justify-between gap-4">
                            <h2 className="text-2xl font-bold">Your plugins</h2>
                            <Button
                                variant="primary"
                                icon={<Download size={18} />}
                                disabled={!selected.length}
                                onClick={download}
                            >
                                Download preset
                            </Button>
                        </div>
                        <p className="font-medium text-neutral-400">
                            Import the file in Equicord's Plugin Presets tab.
                        </p>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {matches.map(plugin => (
                                <div
                                    key={plugin.name}
                                    className="flex min-w-0 flex-col gap-2 rounded-xl border border-neutral-800 p-4"
                                >
                                    <Switch
                                        label={plugin.name}
                                        checked={!excluded.includes(plugin.name)}
                                        onChange={e => {
                                            const { checked } = e.currentTarget;
                                            setExcluded(prev => checked ? prev.filter(p => p !== plugin.name) : [...prev, plugin.name]);
                                        }}
                                    />
                                    <p className="text-sm font-medium text-neutral-400">{plugin.description}</p>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </LoadingState>
        </PageBootstrap>
    );
}
