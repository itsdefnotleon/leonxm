import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Schedule from "./pages/Schedule";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AudioPlayerProvider, useAudioPlayerContext } from "@/contexts/AudioPlayerContext";
import { useTimeTheme } from "@/hooks/use-time-theme";
import { PlayerBar } from "@/components/PlayerBar";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import ChannelPage from "./pages/ChannelPage.tsx";
import About from "./pages/About.tsx";
import News from "./pages/News.tsx";
import Terms from "./pages/Terms.tsx";
import Privacy from "./pages/Privacy.tsx";
import Channels from "./pages/Channels.tsx";
import Originals from "./pages/Originals.tsx";
import Survey from "./pages/Survey.tsx";
import SurveyConfirmation from "./pages/SurveyConfirmation.tsx";
import Auth from "./pages/Auth.tsx";
import Moderator from "./pages/Moderator.tsx";
import ResetPassword from "./pages/ResetPassword.tsx";
import Account from "./pages/Account.tsx";
import HiddenVideo from "./pages/HiddenVideo.tsx";
import { PolicyAcceptanceGate } from "@/components/PolicyAcceptanceGate";

const queryClient = new QueryClient();

import { usePreviousPathTracker } from "@/hooks/use-previous-path";
import { GeoBlockProvider } from "@/contexts/GeoBlockContext";

function GlobalPlayerBar() {
  const { currentChannel, isPlaying, volume, togglePlayPause, stop, changeVolume } = useAudioPlayerContext();
  return (
    <PlayerBar
      channel={currentChannel}
      isPlaying={isPlaying}
      volume={volume}
      onTogglePlayPause={togglePlayPause}
      onStop={stop}
      onVolumeChange={changeVolume}
    />
  );
}

function RouteTracker() {
  usePreviousPathTracker();
  return null;
}

const App = () => {
  useTimeTheme();
  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <PolicyAcceptanceGate>
      <AudioPlayerProvider>
        <BrowserRouter>
          <RouteTracker />
          <GeoBlockProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/channel/:id" element={<ChannelPage />} />
              <Route path="/channel/:id/schedule" element={<Schedule />} />
              <Route path="/about" element={<About />} />
              <Route path="/news" element={<News />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/channels" element={<Channels />} />
              <Route path="/originals" element={<Originals />} />
              <Route path="/survey" element={<Survey />} />
              <Route path="/survey/thanks" element={<SurveyConfirmation />} />
              <Route path="/moderator" element={<Moderator />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/account" element={<Account />} />
              <Route path="/v/7c2f9a6e4b81" element={<HiddenVideo />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            <GlobalPlayerBar />
          </GeoBlockProvider>
        </BrowserRouter>
      </AudioPlayerProvider>
      </PolicyAcceptanceGate>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;
