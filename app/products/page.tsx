"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import WebGLScrollSpiral from "../ProductPageComponents/WebGLScrollSpiral";
import EmpoweringSection from "../ProductPageComponents/EmpoweringSection";

// Loading placeholder
const LoadingComponent = () => (
  <div className="min-h-screen w-full flex items-center justify-center bg-[#000000]">
    <div className="text-center">
      <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500 mb-4"></div>
      <p className="text-white text-lg">Loading Experience...</p>
    </div>
  </div>
);

export default function Page() {
  // Dynamically import Globe
  const Globe = useMemo(
    () =>
      dynamic(() => import("../ProductPageComponents/Globe"), {
        ssr: false,
        loading: () => <LoadingComponent />,
      }),
    []
  );

  // Dynamically import the WebGL Canvas component
  // const WebGLScrollPage = useMemo(() => dynamic(
  //   () => import('../ProductPageComponents/RestSection'),
  //   {
  //     ssr: false,
  //     loading: () => <LoadingComponent />
  //   }
  // ), []);

  return (
    <main className="relative">
      {/* Uncomment the one you want to use */}
      {/* <Globe /> */}
      {/* <EmpoweringSection /> */}
      <WebGLScrollSpiral />
    </main>
  );
}
