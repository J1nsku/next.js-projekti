"use client"

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { toggleTopPriorityAction } from "./actions/goals";

const TopPriorityButton = ({ id, is_top_priority }: { id: number, is_top_priority: boolean }) => {

    const router = useRouter();

    const { data: session } = useSession()
    const [isPriority, setIsPriority] = useState(is_top_priority)

    return (
        <div>
            <button title="Top Priority" className="flex text-2xl text-[#9c745f] cursor-pointer items-center justify-center" type="button"
                onClick={async () => {
                    if (session) {
                        await toggleTopPriorityAction(id, !is_top_priority);
                        router.refresh();
                    } else {
                        setIsPriority(!is_top_priority)
                    }
                }}>
                {is_top_priority ? "★" : "☆"}
            </button>
        </div >
    )
}

export default TopPriorityButton