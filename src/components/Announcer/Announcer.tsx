'use client';

import { useEffect } from 'react';

const ANNOUNCER_ID = 'announcer';

/**
 * One polite live region for the whole site, in the root layout. A live region must already be in the page before its
 * text changes; content that streams in with a new <Suspense> boundary would otherwise be silent for screen readers.
 */
export const Announcer = () => <p id={ANNOUNCER_ID} role="status" className="sr-only" />;

/** Announces `message` through the site's live region when it mounts or the message changes. Renders nothing. */
export const Announce = ({ message }: { message: string }) => {
  useEffect(() => {
    const region = document.getElementById(ANNOUNCER_ID);
    if (region) region.textContent = message;
  }, [message]);

  return null;
};
