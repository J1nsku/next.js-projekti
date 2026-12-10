import { getServerSession } from "next-auth"
import { Suspense } from "react"

import { getGoals } from "./services/goals"
import { getBuckets } from "./services/buckets"
import { authOptions } from "@/auth"
import HomeContent from "./HomeContent"

export default async function HomeData() {

    const session = await getServerSession(authOptions);

    const goals = await getGoals();
    const buckets = await getBuckets();

    return (
        <HomeContent goals={goals} buckets={buckets} />
    )
}