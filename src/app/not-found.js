import { getData } from '@/lib/getData';
import NotFoundPage from '@/pages/not-found/NotFoundPage';
import React from 'react';

export default async function NotFound() {
  const document = await getData('en', 'not-found-page');

  return <NotFoundPage data={document?.data} />;
}
