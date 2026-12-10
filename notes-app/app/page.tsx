import { Suspense } from "react"
import HomeData from "./HomeData"

export default async function Home() {

  return (
    <div>
      <Suspense fallback={<LoadingPage />}>
        <HomeData />
      </Suspense>
    </div>
  )
}

function LoadingPage() {
  return <p>Loading data...</p>
}