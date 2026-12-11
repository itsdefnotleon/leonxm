import { Helmet } from "react-helmet-async";
import clip from "@/assets/hidden-clip.mp4.asset.json";

export default function HiddenVideo() {
  return (
    <>
      <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
      <main className="flex min-h-dvh items-center justify-center bg-black">
        <video aria-label="Video" src={clip.url} controls playsInline preload="metadata" className="max-h-dvh w-full max-w-5xl" />
      </main>
    </>
  );
}