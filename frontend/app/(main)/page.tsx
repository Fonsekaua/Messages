"use client";

import RedirectComponent from "@/src/components/redirectComponent";

export default function Home() {



  return (
    <>
    {
      (
        true ?
        <RedirectComponent route="/message" time={3000} />
        :
        <RedirectComponent route="/login" time={3000} />
      )
    }
    </>
  )
}