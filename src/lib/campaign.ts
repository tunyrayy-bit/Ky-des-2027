export const CAMPAIGN_MESSAGE =
  "Don't just attend. Be part of the movement. Generate your KY-DES 2027 attendance flyer, share it with your network and let everyone know that you are part of the conversation shaping Kwara's democratic future!";

export const SUMMIT_DETAILS = {
  acronym: 'KY-DES 2027',
  organizer: 'Kwara Progressive Youth Forum',
  title: 'Kwara Youth Democratic Engagement Summit',
  theme:
    'Constructive Youth Engagement in the Democratic Process Ahead of the 2027 General Elections',
  date: '6 January 2027',
  time: '10:00 AM WAT',
  format: 'Virtual Summit',
  tagline: "DON'T JUST ATTEND. BE PART OF THE MOVEMENT.",
  footerTagline: 'Together for a Greater Kwara',
  hashtags: '#KYDES2027 #KPYF #KwaraYouth #Kwara2027',
} as const;

export function buildShareCaption(attendeeName: string): string {
  const cleanName = attendeeName.trim();
  const opener = cleanName
    ? `I, ${cleanName}, am attending the Kwara Youth Democratic Engagement Summit (KY-DES 2027)!`
    : `I am attending the Kwara Youth Democratic Engagement Summit (KY-DES 2027)!`;

  return `${opener}\n\n${CAMPAIGN_MESSAGE}\n\nTheme: ${SUMMIT_DETAILS.theme}\nDate: ${SUMMIT_DETAILS.date} | ${SUMMIT_DETAILS.time} (${SUMMIT_DETAILS.format})\n\n${SUMMIT_DETAILS.hashtags}`;
}

export function getSocialShareUrls(attendeeName: string) {
  const caption = buildShareCaption(attendeeName);
  const encodedText = encodeURIComponent(caption);
  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://kydes2027.vercel.app';
  const encodedUrl = encodeURIComponent(pageUrl);

  return {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${caption}\n\nCreate your flyer: ${pageUrl}`)}`,
    x: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
  };
}
