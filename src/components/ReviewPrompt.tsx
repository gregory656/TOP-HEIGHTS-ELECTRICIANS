import { useCallback, useEffect, useState } from 'react';
import { Close } from '@mui/icons-material';
import { Box, Button, IconButton, Typography } from '@mui/material';
import { useLocation } from 'react-router-dom';
import { GOOGLE_REVIEW_URL } from '../constants/review';

const STORAGE_KEY = 'top-heights-review-prompt';
const SNOOZE_MS = 30 * 24 * 60 * 60 * 1000;

type ReviewPreference = { snoozedUntil?: number; dismissedForever?: boolean };

function isDismissed(): boolean {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (!value) return false;
    const preference = JSON.parse(value) as ReviewPreference;
    return Boolean(preference.dismissedForever || (preference.snoozedUntil && preference.snoozedUntil > Date.now()));
  } catch {
    return false;
  }
}

function savePreference(preference: ReviewPreference) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preference));
  } catch {
    // The current page still dismisses the prompt when browser storage is unavailable.
  }
}

function isExcludedPath(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return ['/review', '/cart', '/checkout', '/login', '/sign-in', '/signin', '/profile'].some((excluded) => path === excluded || path.startsWith(`${excluded}/`));
}

export default function ReviewPrompt({ suppressed = false }: { suppressed?: boolean }) {
  const { pathname } = useLocation();
  const [ready, setReady] = useState(false);
  const [dismissed, setDismissed] = useState(isDismissed);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 30_000);
    return () => window.clearTimeout(timer);
  }, []);

  const snooze = useCallback(() => {
    savePreference({ snoozedUntil: Date.now() + SNOOZE_MS });
    setDismissed(true);
  }, []);

  const dismissForever = useCallback(() => {
    savePreference({ dismissedForever: true });
    setDismissed(true);
  }, []);

  useEffect(() => {
    if (!ready || dismissed || suppressed || isExcludedPath(pathname)) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') snooze();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [ready, dismissed, suppressed, pathname, snooze]);

  if (!ready || dismissed || suppressed || isExcludedPath(pathname)) return null;

  return <Box className="review-prompt" role="region" aria-labelledby="review-prompt-title">
    <IconButton className="review-prompt-close" aria-label="Close review prompt" onClick={snooze} size="small">
      <Close fontSize="small" />
    </IconButton>
    <Typography id="review-prompt-title" component="h2">Rate us</Typography>
    <Typography className="review-prompt-copy">Share your experience with Top Heights Electricals.</Typography>
    <Box className="review-prompt-actions">
      <Button component="a" href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" onClick={dismissForever} variant="contained">Write a review</Button>
      <Button onClick={snooze} variant="text">Not now</Button>
    </Box>
  </Box>;
}

