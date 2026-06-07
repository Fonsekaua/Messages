'use client'
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LoadingComponent } from "./loadingComponent";
type Props = {
    time: number,
    route: string
}
function RedirectComponent ({time,route}:Props) {
  const router = useRouter();

      useEffect(() => {
    const timer = setTimeout(() => {
      router.push(route);
    }, time);
    return () => clearTimeout(timer)
  }, [router]);
    return(
        <main className="w-screen h-screen flex items-center justify-center">
          <LoadingComponent text="Redirecionando..." />
        </main>
    )
}

export default RedirectComponent;