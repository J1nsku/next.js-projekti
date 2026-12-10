"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Goal } from "./services/goals";
import { Bucket } from "./services/buckets";
import GoalList from "./components/GoalList";
import QuickActions from "./components/QuickActions";
import MotivationCard from "./components/MotivationCard";
import YearProgress from "./components/YearProgress";
import LifeStats from "./components/LifeStats";
import TopPriorities from "./components/TopPriorities";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { redirect } from "next/navigation";
import TopPriorityButton from "./TopPriorityButton";
import CompletedButton from "./CompletedButton";
import InspirationCard from "./components/InspirationCard";
import NewGoalButton from "./components/NewGoalButton";

export default function HomeContent({
    goals,
    buckets,
}: {
    goals: Goal[];
    buckets: Bucket[];
}) {
    // if (!session) {
    //     redirect("/login");
    // }

    // const buckets = await getBuckets();
    // const goals = await getGoals();
    const router = useRouter();

    const [isEditing, setIsEditing] = useState(false);
    const [editingGoalId, setEditingGoalId] = useState<number | null>(null);
    const [editContent, setEditContent] = useState<string>("");
    const [editImage, setEditImage] = useState<File | null>(null);
    const [editCategory, setEditCategory] = useState<string>("");
    const [editTargetDate, setEditTargetDate] = useState<string>("");

    return (
        <div className="flex flex-col gap-4 w-full px-8">

            <h1 className="md:col-span-3 text-center font-(family-name:--font-caveat) 
            text-[51px] text-[#9c745f] font-medium uppercase leading-none tracking-[0.13em] sm:text-[64px]"> Dashboard </h1>

            <div className="grid grid-cols-1 md:grid-cols-[2fr_5fr_2fr] gap-x-6">

                <div className="flex flex-col items-stretch mx-auto gap-4 w-full">
                    <QuickActions buckets={buckets} />
                    <GoalList goals={goals} buckets={buckets} />
                    <MotivationCard />
                    <YearProgress />
                </div>

                <div className="flex flex-col gap-4">

                    <div className="px-5 pt-5 pb-15 items-center bg-[#efebe9] rounded-xl">
                        <div className="flex flex-row justify-between items-center gap-4">
                            <p className="self-start px-4 py-1 w-fit mb-4 text-2sm bg-[#DED9D7] rounded-xl"> Dreams </p>
                            <NewGoalButton buckets={buckets} />
                        </div>

                        <div
                            className="grid gap-4 sm:grid-cols-3">

                            {goals.map((goal) => (
                                <div key={goal.id} className="flex flex-col border border-[#D9D9D9] rounded-lg bg-[#ffffff]"
                                >
                                    {/* {isEditing && editingGoalId === goal.id ? (
                                        <div>
                                            <form>
                                                <input value={editContent} onChange={(e) => setEditContent(e.target.value)} />
                                                <input type="file" accept="image/*" onChange={(e) => setEditImage(e.target.files?.[0] ?? null)} />
                                                <input type="date" value={editTargetDate} onChange={(e) => setEditTargetDate(e.target.value)} />
                                                <input type="text" value={editCategory} onChange={(e) => setEditCategory(e.target.value)} />
                                            </form>
                                        </div>
                                    ) : (
                                        <div
                                            key={goal.id}
                                            className="flex flex-col border border-[#D9D9D9] rounded-lg bg-[#ffffff]"
                                        >
                                        </div>
                                    )} */}

                                    <div className="relative h-[130px] overflow-hidden"
                                    >
                                        <img className={`goal ${goal.is_completed ? "grayscale" : ""} rounded-t-lg border-t border-t-[#D9D9D9] 
                                            border-l border-l-[#bdbdbd] border-r border-r-[#D9D9D9] h-full w-full object-cover transition duration-500 group-hover:scale-105 `}
                                            src={goal.image_url} alt={goal.content}
                                        />
                                        {goal.is_completed && <span className="absolute top-2 right-2 px-2 py-1 text-xs
                                       text-[#808080] bg-[#ffffff] rounded-xl">DONE</span>}
                                    </div>

                                    <div className="p-3">
                                        <div className="flex flex-row items-center gap-1">
                                            <h2 className={`goal ${goal.is_completed ? "line-through text-[#808080]" : ""} text-[16px] leading-tight`}> {goal.content} </h2>
                                        </div>
                                        <div className="flex items-center justify-center gap-3">
                                            <TopPriorityButton id={goal.id} is_top_priority={goal.is_top_priority} />
                                            <CompletedButton id={goal.id} is_completed={goal.is_completed} />
                                        </div>
                                        <h3 className="self-start text-xs font-bold px-2 py-0.5 w-fit text-2sm bg-[#B0D1D4] text-[#47595C] rounded-lg"> {goal.category} </h3>
                                        {new Date(goal.created_at).toLocaleDateString("en-US", {
                                            month: "long",
                                            day: "numeric",
                                            year: "numeric",
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <TopPriorities goals={goals.filter((goal) => goal.is_top_priority === true)} buckets={buckets} />
                </div>

                <div className="flex flex-col items-stretch mx-auto gap-4 w-full">
                    <img src="/images/coffee.jpg" 
                    alt="coffee"
                    className="w-full h-[250px] object-cover"
                    />

                    <LifeStats goals={goals} />
                    <InspirationCard />
                </div>
            </div>
        </div>
    )
}

//   onClick={() => { setIsEditing(true); setEditingGoalId(goal.id) }}