import { getData } from '@/lib/getData';
import ThanksPage from '@/pages/thanks/ThanksPage';

export const metadata = {
  title: 'Thanks',
  robots: {
    index: false,
    follow: false,
  },
};

const Thanks = async () => {
  const document = await getData('en', 'thanks-page');

  return <ThanksPage data={document?.data} />;
};

export default Thanks;
