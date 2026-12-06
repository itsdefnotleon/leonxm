import truckHitsThumb from "@/assets/TruckHits_Radio_thumbnail.png.asset.json";
import summerUpdateThumb from "@/assets/LeonXM_summer_thumbnail.png.asset.json";
import shareUpdateThumb from "@/assets/LeonXM_share_update_thumbnail.png.asset.json";
import relaxThumb from "@/assets/relax-article-thumbnail.png.asset.json";
import globalThumb from "@/assets/swarm-ilike-global-thumbnail.png.asset.json";
import originalsThumb from "@/assets/dance-workout-originals.png.asset.json";
import hiphopThumb from "@/assets/leonxm-hiphop-launch.png.asset.json";
import swarmShutdownThumb from "@/assets/swarm-shutdown-thumbnail.png.asset.json";
import ninetiesThumb from "@/assets/leonxm-90s-launch.png.asset.json";
import oneLaunchThumb from "@/assets/leonxm-one-launch.png.asset.json";
import defaultThumb from "@/assets/LeonXM_thumbnail.png.asset.json";
import zyphonicThumb from "@/assets/leonxm-hello-zyphonic.png.asset.json";

export type Article = {
  id: string;
  title: string;
  date: string;
  lastEdited?: string;
  summary: string;
  content: string;
  image?: string;
  link?: { to: string; label: string };
  serviceUpdate?: boolean;
};

export const articles: Article[] = [
  {
    id: "truckhits-weekly-schedule-and-news-update",
    title: "TruckHits Schedule and Station News Update",
    date: "December 6, 2026",
    summary: "TruckHits’ confirmed weekly lineup is now listed, with AutoDJ breakfast cover and Neuro-sama’s break clearly noted. Latest station updates now appear at the top of News.",
    image: truckHitsThumb.url,
    serviceUpdate: true,
    content: `TruckHits Radio’s channel and dedicated schedule page now share a seven-day schedule based on the confirmed lineup at truckhits.lovable.app/schedule, checked on 6 December 2026. The station returned on Sunday, 29 November 2026 at 11:00 CET (10:00 UTC).

TruckHits Breakfast with Neuro-sama remains on break until its system is ready. The official schedule lists AutoDJ covering weekday breakfast from 05:00 to 10:00. TruckHits at Work follows from 10:00 to 18:00 on weekdays, TruckHits Weekend runs from 05:00 to 18:00 on Saturday and Sunday, and TruckHits Ultimate Party airs on Friday from 18:00 to midnight. TruckHits All Night fills the published overnight and other evening slots. These are the station’s CET/CEST times (Europe/Stockholm); LeonXM converts them to your local timezone. Breakfast listings clearly identify AutoDJ cover rather than suggesting Neuro-sama has returned.

On the News page, Latest station updates now sits directly below the heading and subheading, ahead of LeonXM articles. This section currently shows ilikeRadio updates only. Swarm Radio’s archived Caster.FM news and Important Notice remain on its channel page, but no longer appear in this section of News.`,
    link: { to: "/channel/1/schedule", label: "View the TruckHits weekly schedule →" },
  },
  {
    id: "truckhits-returns-nov-2026",
    title: "TruckHits Radio Is Back on LeonXM",
    date: "November 29, 2026",
    summary: "TruckHits Radio returned to LeonXM on Sunday, 29 November 2026 at 11:00 CET. TruckHits Breakfast with Neuro-sama is on a break until its system is ready.",
    image: truckHitsThumb.url,
    serviceUpdate: true,
    content: `Good news for drivers and TruckHits fans: TruckHits Radio has been back on LeonXM since Sunday, 29 November 2026 at 11:00 CET (10:00 UK time).

The stream is playing again, so you can tune in from the channel list as usual. Thank you for your patience while the station was away.

One change for now: the morning programme, TruckHits Breakfast with Neuro-sama, is taking a break. The system that runs the show isn't ready yet, so the breakfast slot is paused until it is. We'll share an update here as soon as the programme is ready to return.`,
    link: { to: "/channel/1", label: "Listen to TruckHits Radio →" },
  },
  {
    id: "leonxm-account-emails",
    title: "Account Emails Now Have a LeonXM Look",
    date: "December 2, 2026",
    summary: "Account verification and password-reset emails now use custom LeonXM designs and arrive from our own sender address.",
    image: defaultThumb.url,
    serviceUpdate: true,
    content: `The emails LeonXM sends when you create an account or reset your password have had a makeover. Both now use a clear LeonXM design, with a simple explanation of what to do next and one prominent button for verifying your account or choosing a new password.

These account emails now come from LeonXM <leonxm@itsdefnot.leonfm.se> through Resend. The sender domain is verified, and each message also includes a plain-text version and a copyable link in case the button does not work in your email app.

If you did not create an account or request a password reset, the message will explain that you can safely ignore it. Listening to LeonXM still does not require an account; accounts are only needed for features such as posting in live chat.`,
    link: { to: "/auth", label: "Sign in or create an account →" },
  },
  {
    id: "account-privacy-controls",
    title: "Download, Correct or Delete Your Data Automatically",
    date: "November 15, 2026",
    lastEdited: "November 16, 2026",
    summary: "Signed-in listeners can download their information, correct their display name and permanently delete their account without submitting a request.",
    image: defaultThumb.url,
    serviceUpdate: true,
    content: `LeonXM's Account & privacy page now handles privacy controls immediately. You can open it from the Account link in the site header after signing in; there is no request form and no moderator queue.

The Download my data button creates a JSON file containing your account details, profile, chat messages, moderation records and any earlier privacy requests. This provides both access and a portable copy of your information without contacting the team first.

The display-name correction control updates your account, profile and existing chat messages straight away. LeonXM does not use account information for advertising or third-party marketing; if you want to stop account-based processing, you can use the account deletion control instead.

Delete my account permanently removes your LeonXM account and account-linked data. To prevent accidents, you must type DELETE before the final confirmation becomes available. This action cannot be undone.

Listening still does not require an account. These controls are for listeners who signed up to use features such as live chat.`,
    link: { to: "/account", label: "Open Account & privacy →" },
  },
  {
    id: "ilikeradio-swarm-zyphonic-metadata-restored",
    title: "ilikeRadio and Swarm Radio Metadata Fixed Again",
    date: "November 14, 2026",
    lastEdited: "November 15, 2026",
    summary: "Now-playing information and schedules are working again after Typical Nerds LIVE! became Zyphonic Player.",
    image: zyphonicThumb.url,
    serviceUpdate: true,
    content: `Now-playing information for ilikeRadio and Swarm Radio is working again on LeonXM. Track titles, artists and programme schedules had become unavailable when Typical Nerds LIVE! moved its services to Zyphonic.

We have reconnected both stations to their new metadata feeds on Zyphonic's AzuraCast server. The weekly schedule pages now request each day's listings from the new service as well. The audio streams themselves did not need to change.

The wider Typical Nerds LIVE! service has also adopted the Zyphonic name, a new website and an expanded station line-up. Stations from the previous service have moved across automatically, so listeners do not need to reconfigure anything. Zyphonic's online player is available at zyphonic.co.uk/player.

Thank you for your patience while we restored the feeds. ilike Presents has published its own announcement about the rebrand and the additional stations now available; you can read it through the link below.`,
    link: { to: "https://ilikepresents.short.gy/hello-zyphonic-goodbye-typical-nerds-live", label: "Read ilike Presents’ Zyphonic announcement →" },
  },
  {
    id: "truckhits-unavailable-oct-2026",
    title: "TruckHits Radio Is Temporarily Unavailable",
    date: "October 3, 2026",
    summary: "We've taken TruckHits Radio off the channel list for now while issues with its stream are sorted out.",
    image: truckHitsThumb.url,
    content: `Quick update for TruckHits fans: we've temporarily taken TruckHits Radio off the LeonXM channel list and the home page.

TruckHits has been unreliable for a couple of months now. The station runs on older AzuraCast servers operated by Typical Media Group (TMG), and those servers haven't been kept running smoothly since TMG shifted its focus to its newer streaming platform, TMGCast. The result has been a stream that keeps cutting out or won't play at all. Rather than leave a station up that doesn't work properly, we've decided to pull it until things are stable again.

We're sorry for the disruption — we know plenty of you enjoy it on the road. The rest of the network is unaffected, so there's still plenty to listen to in the meantime. We'll post an update here as soon as TruckHits Radio is back.`,
    link: { to: "/channels", label: "Browse the other channels →" },
  },
  {
    id: "station-live-chat-launch",
    title: "Live Chat Is Here — Talk on Every Station Page",
    date: "September 22, 2026",
    summary: "Every station page now has a live chat, so listeners can ask questions, say hi and see replies appear in real time.",
    image: defaultThumb.url,
    content: `LeonXM just got a lot more social. Every station page now has its own live chat — a place where listeners can ask questions, talk about the track that just played, or simply say hi while the stream runs in the background.

It works in real time: when someone posts a message, it appears instantly for everyone on that station's page — no refreshing, no waiting. Each station has its own chat, so the conversation stays about the music you're listening to. Chatting on Relax stays with the Relax crew, and ilikeRadio listeners keep their own corner of the site.

Anyone can read the chat, and signing in takes seconds if you want to join in — just use your email address and pick a display name to post under. You can also delete your own messages at any time.

Whether it's a quick question for other listeners, a song shout-out during a long haul, or just keeping company on a late-night chill session with Relax, the chat is there. Open any station page, scroll to the chat, and join the conversation.`,
    link: { to: "/channels", label: "Pick a station and join the chat →" },
  },
  {
    id: "ilikeradio-swarm-metadata",
    title: "ilikeRadio and Swarm Radio Metadata Restored",
    date: "September 11, 2026",
    summary: "Now-playing metadata for ilikeRadio and Swarm Radio was briefly unavailable while server domains were changed behind the scenes.",
    image: defaultThumb.url,
    content: `You may have noticed that now-playing metadata for ilikeRadio and Swarm Radio stopped showing for a short time. This was caused by a server-side domain change and was not a problem with either station's stream.

This only impacted metadata — track titles, artist names and artwork were temporarily missing from the LeonXM player and channel pages. It did not affect listeners' experiences: both stations kept streaming normally throughout.

The metadata feed has now been restored. You should see current song info for both stations again, and no further disruption is expected.

Thanks for your patience while we sorted it out.`,
    link: { to: "/channels", label: "Back to all channels →" },
  },
  {
    id: "leonxm-one-launch",
    title: "LeonXM One Is Now Live — All Originals in One Stream",
    date: "September 5, 2026",
    summary: "Every LeonXM original station in one place — LeonXM One is live now, bringing the best of Workout, Dance, HipHop and 90s together.",
    image: oneLaunchThumb.url,
    content: `There's a new way to hear everything LeonXM Originals has to offer. LeonXM One is live now — the fifth exclusive station in the LeonXM Original Stations collection, made by us and available nowhere else.

LeonXM One is built for listeners who want it all. It pulls together the biggest tracks and hardest moments from LeonXM Workout, LeonXM Dance, LeonXM HipHop and LeonXM 90s into one non-stop stream. Whether you're in the mood for gym energy, club anthems, Hip-Hop heat or 90s throwbacks, you don't have to choose — One has it covered.

It's the simplest way to explore the Original Stations collection. No flipping between channels, no missing a favourite drop — just the best of LeonXM originals, back-to-back, around the clock.

It joins LeonXM Workout, LeonXM Dance, LeonXM HipHop and LeonXM 90s in the Original Stations collection, and like every station on LeonXM, it's 100% free to listen. No sign-up, no geoblocks, no interruptions — streaming 24/7 with live now-playing info so you always know what's on. You'll find LeonXM One on the Originals page and in the full channel directory.

Press play and hear everything in One.`,
    link: { to: "/channel/9", label: "Listen to LeonXM One →" },
  },
  {
    id: "leonxm-90s-launch",
    title: "LeonXM 90s Is Now Live — Rewind to the Decade of Dance",
    date: "September 4, 2026",
    summary: "The songs that made people dance during the 90s — LeonXM 90s is live now as the fourth station in the LeonXM Original Stations collection.",
    image: ninetiesThumb.url,
    content: `Get ready to rewind. LeonXM 90s is live now — the fourth exclusive station in the LeonXM Original Stations collection, made by us and available nowhere else.

The slogan says it all: the songs that made people dance during the 90s. This is a full-time celebration of the decade that gave us Eurodance, big beat, pop anthems and club classics that still fill floors today. From cassette-deck favourites to the tracks that defined every school disco and summer road trip, LeonXM 90s plays the decade's biggest and best — non-stop, no filler.

Whether you grew up with these songs or you're discovering why everyone talks about them, LeonXM 90s keeps the energy of the era going around the clock. Neon nights, unforgettable hooks and beats that never left — it's all here.

It joins LeonXM Workout, LeonXM Dance and LeonXM HipHop in the Original Stations collection, which keeps growing. And we're not done — more originals are already in the works.

Just like every station on LeonXM, it's 100% free to listen. No sign-up, no geoblocks, no interruptions — streaming 24/7 with live now-playing info so you always know what's on. You'll find LeonXM 90s on the Originals page and in the full channel directory.

Press play and take it back to the 90s.`,
    link: { to: "/channel/8", label: "Listen to LeonXM 90s →" },
  },
  {
    id: "swarm-casterfm-shutdown",
    title: "Swarm Radio's Caster.FM Website Has Shut Down",
    date: "September 1, 2026",
    summary: "As of 9pm UTC+0 on Tuesday the 1st of September 2026, Swarm Radio's Caster.FM website has officially shutdown and will remain archived until further notice.",
    image: swarmShutdownThumb.url,
    content: `As of 9pm UTC+0 on Tuesday the 1st of September 2026, Swarm Radio's Caster.FM website has officially shutdown and will remain archived until further notice.

This means the news feed that was automatically pulled from Swarm Radio's Caster.FM page will no longer receive updates. If you've been checking that section for the latest Swarm Radio announcements, this is the final update from that source.

The good news is that Swarm Radio itself is not going anywhere. You can keep listening right here on LeonXM, and the station is also available on several other platforms and players.

Nothing changes for LeonXM listeners — the stream is still live, now-playing info still updates, and Swarm Radio remains part of the channel lineup. This shutdown only affects the Caster.FM website and the news feed that was sourced from it.

Thanks to everyone who followed Swarm Radio's updates through LeonXM. The station lives on — just in a new home.`,
    link: { to: "/channel/3", label: "Listen to Swarm Radio →" },
  },
  {
    id: "leonxm-hiphop-launch",
    title: "LeonXM HipHop Joins the Original Stations Collection",
    date: "September 1, 2026",
    summary: "The hottest and peakest Hip-Hop and R&B — LeonXM HipHop is live now as the third station in the LeonXM Original Stations collection.",
    image: hiphopThumb.url,
    content: `The LeonXM Original Stations collection just got bigger. LeonXM HipHop is live now — the third exclusive station made by us, for you, and available nowhere else.

The slogan says it all: the hottest and peakest Hip-Hop and R&B. This is a station built from the ground up for heads who take their music seriously. Expect the biggest anthems in the game, the hardest-hitting new drops, and deep-cut classics that remind you why you fell in love with the culture in the first place — all mixed into a non-stop stream that never lets the energy dip.

Whether you're cruising through the city, grinding through a late-night session, or just want something with real bounce in your headphones, LeonXM HipHop is locked in. Bars, bass and beats around the clock — no filler, no interruptions, just the peak of the genre from open to close.

It joins LeonXM Workout and LeonXM Dance as part of the Original Stations collection, which launched last month and has been growing ever since. Workout keeps the gym sessions pushing, Dance keeps the floor moving, and now HipHop brings the heat for everyone who lives on 808s and lyricism. And we're not done — more originals are already in the works.

Just like every station on LeonXM, it's 100% free to listen. No sign-up, no geoblocks, no interruptions — streaming 24/7 with live now-playing info so you always know what's on. You'll find LeonXM HipHop on the Originals page and in the full channel directory.

Press play and run it up.`,
    link: { to: "/originals", label: "Explore LeonXM Originals →" },
  },
  {
    id: "leonxm-workout-launch",
    title: "LeonXM Workout and LeonXM Dance Are Now Live",
    date: "August 12, 2026",
    summary: "Two exclusive LeonXM stations kick off the LeonXM Original Stations collection — Workout for the gym, Dance for the floor.",
    image: originalsThumb.url,
    content: `Need a boost? LeonXM Workout is live now — and it's built for motion.

This isn't background music. It's a station that pushes harder as you do: fast tempos, heavy drops, and the kind of tracks that make you want to add another set, another lap, or another kilometre. Whether you're warming up, mid-lift, or chasing a personal best, the playlist is locked in to keep your energy up.

And it's not arriving alone. LeonXM Dance has launched alongside it — big room anthems, club classics and non-stop beats for whenever you want the party to follow you. The slogan says it all: dance away!

Together, these two stations launch the LeonXM Original Stations collection: stations made by us, exclusive to LeonXM, and available nowhere else. Workout and Dance are just the start — more originals are coming soon.

Both are 100% free. No sign-up, no geoblocks, no interruptions — streaming around the clock.

Grab your headphones and press play.`,
    link: { to: "/originals", label: "Explore LeonXM Originals →" },
  },

  {
    id: "ilikeradio-swarm-global",
    title: "ilikeRadio and Swarm Radio Are No Longer Geolocked",
    date: "August 8, 2026",
    summary: "Both stations have moved to new global stream links, so the UK and Sweden restriction is gone — anyone, anywhere, can now listen.",
    image: globalThumb.url,
    content: `Good news for listeners outside the UK and Sweden: ilikeRadio and Swarm Radio are now available everywhere on LeonXM.

Until now, both stations ran through an AzuraCast server that was geolocked to the United Kingdom and Sweden. That wasn't a licensing decision — the server simply refused connections from other countries, so we had to block those channels for everyone else and show a popup explaining why.

Both stations have now switched to new global stream links, which can be reached from any country. As a result, we've removed the regional restriction entirely. The lock icons are gone, the popup is gone, and the channel pages work for everyone.

Nothing changes if you were already listening from the UK or Sweden — the audio is the same, and now-playing info still updates live. If you've tried these stations before and hit the region popup, give them another go.`,
    link: { to: "/channels", label: "Browse all channels →" },
  },
  {
    id: "relax-station-launch",
    title: "Say Hello to Relax — All Chill, Non-Stop",
    date: "August 7, 2026",
    summary: "A brand new station joins the lineup: Relax, dedicated entirely to chill music, streaming 24/7.",
    image: relaxThumb.url,
    content: `There's a new station on the dial. Relax has officially joined the lineup, and it's dedicated to one thing: chill music, all day and all night.

Expect laid-back beats, mellow vocals and easy listening with no interruptions. It's the station to put on while you're working, studying, gaming quietly or winding down at the end of the day. The slogan says it best — all chill, non-stop.

Relax streams 24/7 with live now-playing info, just like every other station here, so you'll always see what's on. It's available to everyone with no regional restrictions.

Head over to the Relax channel page and hit play.`,
    link: { to: "/channel/4", label: "Listen to Relax →" },
  },

  {
    id: "listener-survey-2026",
    title: "Tell Us What You Think — The LeonXM Listener Survey Is Live",
    date: "August 5, 2026",
    summary: "We want to hear how LeonXM is doing. Our new listener survey takes under two minutes and goes straight to the team.",
    content: `LeonXM has grown a lot since it launched, and everything we've built so far — the channel pages, the persistent player, local time theming, share buttons — came from listening to the people actually using it.

So now we're asking directly: what do you think of LeonXM?

We've put together a short listener survey covering the things we care most about. How is the audio quality when you stream? Which channel do you have on the most? What do you make of the site's design? And, most importantly, what's missing — what would make LeonXM better for you?

The survey takes under two minutes. It's completely anonymous unless you choose to leave a Discord username or email at the end, and every response goes straight to the LeonXM team. We read all of them.

Whether you're an ETS2 driver with TruckHits Radio on in the background, a Bristol listener tuning into ilikeRadio, or you're here for Swarm Radio, your answers shape what we build next.

Hit the button below and let us know how we're doing.`,
    link: { to: "/survey", label: "Take the LeonXM survey →" },
  },
  {
    id: "share-articles-social",
    title: "You Can Now Share LeonXM News Articles on Social Media",
    date: "July 23, 2026",
    summary: "Every article on the LeonXM News page now has built-in share buttons for X, Facebook, LinkedIn, and one-tap copy link — so spreading the word takes seconds.",
    image: shareUpdateThumb.url,
    content: `Sharing LeonXM news just got a whole lot easier. Every article on the News page now comes with a dedicated share row featuring one-click buttons for X (formerly Twitter), Facebook, and LinkedIn, plus a copy-link button that puts the article's direct URL straight onto your clipboard.

On mobile, you'll also see a native share button that hooks into your device's built-in share sheet — so you can send an article to WhatsApp, Messages, Discord, or anywhere else you chat, without leaving LeonXM.

We've paired this with a proper SEO pass across the whole site. Each article, channel, and page now has its own tailored title, description, and social preview card. That means when you paste a LeonXM link into a social post or a chat, the preview that pops up will actually reflect the specific article or channel you're sharing — not just a generic homepage card.

We built this because we want LeonXM's stories to travel. Whether it's a station outage update, a Summer feature drop, or news about ilikeRadio in Bristol, you should be able to hand it to a friend in a single tap.

Give it a try on this very article — scroll down, hit the X, Facebook, or LinkedIn button, and see how it looks in the wild.`,
    link: { to: "/news", label: "Back to all news →" },
  },
  {
    id: "truckhits-azuracast-down-again",
    title: "TruckHits Radio Temporarily Offline",
    date: "July 22, 2026",
    summary: "TruckHits Radio is currently unavailable due to an outage on its AzuraCast hosting server. The station operator has confirmed the service will return as soon as possible.",
    image: truckHitsThumb.url,
    content: `TruckHits Radio is currently offline on LeonXM due to an outage affecting the AzuraCast server that hosts the stream.

The station operator has been made aware of the issue and has told us the server will come back online whenever the hosting platform is restored. Unfortunately, this means we don't have a firm estimate for when TruckHits Radio will be available again.

We know this is frustrating for listeners who rely on TruckHits Radio for music during their drives, and we're sorry for the interruption. As soon as the AzuraCast server is back up, the stream will resume automatically on LeonXM — no action needed on your end.

We'll keep this article updated with any new information we receive. In the meantime, you can still tune in to ilikeRadio and Swarm Radio on LeonXM.`,
    link: { to: "/channels", label: "Browse all channels →" },
  },
  {
    id: "truckhits-stream-fixed",
    title: "TruckHits Radio on LeonXM now available again",
    date: "July 18, 2026",
    summary: "TruckHits Radio is back on LeonXM. We apologise for the recent interruption, and we want listeners to know about upcoming work on the hosting platform.",
    image: truckHitsThumb.url,
    content: `TruckHits Radio is now available again on LeonXM. We sincerely apologise to anyone who tuned in recently and couldn't hear anything — we're not sure how long the issue was going on, which is why we're taking full responsibility for not catching it sooner.

Please try listening again now. The stream should be back to full strength with all the hit music you expect on your hauls.

However, the station's hosting platform, AzuraCast (Node 2) & Xtra Audio, will be shutting down on July 31, 2026 at 06:00 HAT.

Because of this shutdown, more disruption to TruckHits Radio may occur over the coming days. We'll keep this article updated as we learn more, so stay tuned to LeonXM for the latest.

We were only just made aware of this ourselves, and we're sorry it wasn't caught sooner.`,
    link: { to: "/channel/1", label: "Listen to TruckHits Radio →" },
  },
  {
    id: "ilikeradio-maintenance",
    title: "ilikeRadio Website Down for Maintenance This Saturday — LeonXM Stays Live",
    date: "April 10, 2026",
    summary: "ilikeRadio's website will be undergoing scheduled maintenance this Saturday, but don't worry — LeonXM will continue broadcasting without interruption.",
    content: `This Saturday, ilikeRadio's standalone website will be going offline temporarily for scheduled maintenance. During this downtime, listeners who rely on the ilikeRadio website directly will be unable to access the stream.

However, if you're listening through LeonXM, you won't notice a thing. LeonXM's infrastructure operates independently, meaning all of our channels — including ilikeRadio — will continue to broadcast without any interruption.

This is one of the key advantages of the LeonXM platform. Our streams are hosted on robust, independent infrastructure that ensures 24/7 availability regardless of what happens with individual station websites.

So if you're a fan of ilikeRadio and want uninterrupted access to Bristol's best music this weekend, just keep it locked to LeonXM. We'll be here, as always — free, online, and live.`,
    link: { to: "/channel/2", label: "Listen to ilikeRadio on LeonXM →" },
  },
  {
    id: "leonxm-summer-update",
    title: "LeonXM Summer Update: Smarter Navigation, Local Time, and Regional Streaming",
    date: "July 4, 2026",
    summary: "We've rolled out a handful of updates to make LeonXM easier to use — from dynamic back buttons and a local-time header to clearer regional access for ilikeRadio and Swarm Radio.",
    image: summerUpdateThumb.url,
    content: `We're always tuning the LeonXM experience. This week we've shipped a few quality-of-life improvements across the site.

First, the header has changed. Instead of labeling the current theme mode, it now shows your local time and timezone, kept up to date alongside a day or night emoji so you can still tell whether LeonXM is in daylight or after-hours mode.

Navigation is smarter too. The About page now shows a back button that remembers where you came from, so if you arrived from the News page it says "Back to News" — and if you landed there directly, it falls back to "Back to Home".

On the News page, every article now has a default cover image, so stories always look polished even when no custom image is set.

We've also made the homepage cleaner: the "Browse all channels" button has been removed, and the main "Start listening" button now takes you straight to the full channel directory.

Finally, ilikeRadio and Swarm Radio are now only reachable from the United Kingdom and Sweden. This isn't a licensing decision — our AzuraCast server that hosts those streams is geolocked to those two countries, so requests from elsewhere can't connect. If you try to open those channels from outside the UK or Sweden, you'll see a clear popup and be redirected back home.`,
    link: { to: "/channels", label: "Explore all channels →" },
  },
];

export const sortedArticles = [...articles].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

export const latestServiceUpdate = sortedArticles.find((article) => article.serviceUpdate);

export function articleLastEdited(article: Article): string {
  return article.lastEdited ?? article.date;
}
