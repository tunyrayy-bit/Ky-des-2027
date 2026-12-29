import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import {
  buildShareCaption,
  getSocialShareUrls,
  SUMMIT_DETAILS,
} from '../lib/campaign';

interface ShareCaptionSectionProps {
  attendeeName: string;
}

export function ShareCaptionSection({ attendeeName }: ShareCaptionSectionProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const caption = buildShareCaption(attendeeName);
  const shareUrls = getSocialShareUrls(attendeeName);

  const handleCopyCaption = async () => {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <>
      <section
        id="details"
        className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-16 pb-14"
        aria-labelledby="details-heading"
      >
        <div className="border-t border-[#c5d9c3] pt-12">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#55715e] uppercase">
                Summit Information
              </p>
              <h2
                id="details-heading"
                className="font-display mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#163022] text-balance"
              >
                {SUMMIT_DETAILS.title}
              </h2>
            </div>
            <p className="text-sm text-[#4a6552] max-w-md leading-relaxed">
              Hosted by the {SUMMIT_DETAILS.organizer} ahead of the 2027 general elections.
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-7 border-y border-[#c5d9c3]">
            <div>
              <dt className="text-xs font-medium text-[#55715e]">Date</dt>
              <dd className="font-display mt-1.5 text-xl font-bold text-[#163022] tabular-nums">
                {SUMMIT_DETAILS.date}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#55715e]">Time</dt>
              <dd className="font-display mt-1.5 text-xl font-bold text-[#163022] tabular-nums">
                {SUMMIT_DETAILS.time}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#55715e]">Format</dt>
              <dd className="font-display mt-1.5 text-xl font-bold text-[#163022]">
                {SUMMIT_DETAILS.format}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#55715e]">Campaign Hashtag</dt>
              <dd className="font-display mt-1.5 text-xl font-bold text-[#20422f]">
                #KYDES2027
              </dd>
            </div>
          </dl>

          <p className="mt-8 text-base sm:text-lg text-[#2c4b37] italic leading-relaxed max-w-3xl">
            “{SUMMIT_DETAILS.theme}”
          </p>
        </div>
      </section>

      <section
        id="share"
        className="mx-auto w-full max-w-6xl px-5 sm:px-8 pb-20"
        aria-labelledby="share-heading"
      >
        <div className="border-t border-[#c5d9c3] pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#55715e] uppercase">
              Amplify Your Voice
            </p>
            <h2
              id="share-heading"
              className="font-display mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#163022] text-balance"
            >
              Pair your flyer with a ready caption
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#466350] leading-relaxed">
              Copy this personalised post after downloading your PNG, then share it directly on
              WhatsApp, X, Facebook, or LinkedIn.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
              <a
                href={shareUrls.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#20422f] hover:text-[#45684d] underline decoration-[#a9c4a7] underline-offset-4 transition-colors whitespace-nowrap"
              >
                WhatsApp
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={shareUrls.x}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#20422f] hover:text-[#45684d] underline decoration-[#a9c4a7] underline-offset-4 transition-colors whitespace-nowrap"
              >
                X (Twitter)
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={shareUrls.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#20422f] hover:text-[#45684d] underline decoration-[#a9c4a7] underline-offset-4 transition-colors whitespace-nowrap"
              >
                Facebook
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={shareUrls.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#20422f] hover:text-[#45684d] underline decoration-[#a9c4a7] underline-offset-4 transition-colors whitespace-nowrap"
              >
                LinkedIn
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#fafcfa] border border-[#c5d9c3] rounded-2xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#dde9da]">
              <span className="text-xs font-medium text-[#55715e]">
                Suggested social caption
              </span>
              <button
                type="button"
                onClick={handleCopyCaption}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#20422f] text-[#f6faf4] hover:bg-[#2d533d] transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy caption
                  </>
                )}
              </button>
            </div>
            <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#254531]">
              {caption}
            </pre>
            {copyError && (
              <p className="mt-3 text-xs text-[#7c3b2b]" role="alert">
                Clipboard access was blocked. Please select and copy the text above.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
