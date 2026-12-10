"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { toggleCompletedAction } from "./actions/goals";

const CompletedButton = ({ id, is_completed }: { id: number, is_completed: boolean }) => {

    const router = useRouter();

    const { data: session } = useSession()
    const [isComplete, setIsComplete] = useState(is_completed)

    return (
        <div>
            <button title="Mark as completed" className={`${is_completed ? "bg-[#9c745f]" : "bg-transparent"} flex translate-y-0.5 cursor-pointer shrink-0 aspect-square items-center justify-center text-2xl rounded-full border-1 
            border-[#9a8065] w-4 h-4"`}
                type="button"
                onClick={async () => {
                    if (session) {
                        await toggleCompletedAction(id, !is_completed);
                        router.refresh();
                    } else {
                        setIsComplete(!is_completed)
                    }
                }}>
                {is_completed ? true : false}
                {is_completed && <span className="text-xs text-[#ffffff]">✓</span>}
            </button>
        </div>
    )
}

export default CompletedButton