import { useState } from "react";

import { AppLink } from "@/components/site/AppLink";
import { commonsUrl } from "@/lib/photo";
import type { Video } from "@/content/virtual";

const formatDuration = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

/** A Commons WebM video with a poster, credit, and a fallback when the browser can't play it. */
export function VideoCard({ video }: { video: Video }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
      <div className="relative aspect-video bg-black">
        {failed ? (
          <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm">
            <div>
              <p>Your browser can't play this WebM video.</p>
              <a
                className="mt-1 inline-block text-primary underline"
                href={commonsUrl(video.file)}
                target="_blank"
                rel="noreferrer"
              >
                Watch it on Wikimedia Commons
              </a>
            </div>
          </div>
        ) : (
          <video
            controls
            preload="none"
            poster={video.poster}
            className="absolute inset-0 size-full"
            onError={() => setFailed(true)}
          >
            <source src={video.src} type="video/webm" onError={() => setFailed(true)} />
          </video>
        )}
      </div>
      <figcaption className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-medium tracking-[0.22em] text-primary uppercase">
          Video · {formatDuration(video.duration)}
        </p>
        <p className="mt-1 font-display text-xl">{video.title}</p>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{video.text}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          {video.destinationId ? (
            <AppLink
              link={{ to: "/destinations/$id", params: { id: video.destinationId } }}
              className="text-primary hover:underline"
            >
              About this place →
            </AppLink>
          ) : video.cultureId ? (
            <AppLink
              link={{ to: "/culture/$id", params: { id: video.cultureId } }}
              className="text-primary hover:underline"
            >
              About this art form →
            </AppLink>
          ) : (
            <span />
          )}
          <a
            href={commonsUrl(video.file)}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-primary"
          >
            {video.credit} · {video.license}
          </a>
        </div>
      </figcaption>
    </figure>
  );
}
