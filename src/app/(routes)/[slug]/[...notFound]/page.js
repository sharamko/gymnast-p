import { notFound } from 'next/navigation';

const NotFoundRoutes = () => {
  return notFound();
};

export const metadata = {
  title: '404',
  description: 'Not Found',
  robots: {
    index: false,
    follow: false,
  },
};

export default NotFoundRoutes;
