import dynamic from 'next/dynamic';
import Contacts from '@/blocks/Contacts/Contacts';
import Cta from '@/blocks/Cta/Cta';
import Events from '@/blocks/Events/Events';
import Transform from '@/blocks/Transform/Transform';
import Reviews from '@/blocks/Reviews/Reviews';
import Sponsors from '@/blocks/Sponsors/Sponsors';

const Faq = dynamic(() => import('@/blocks/Faq/Faq'), { ssr: false });

const EventPage = ({ data, eventData, page }) => {
  const blocks = data?.blocks;

  function BlockRenderer(block) {
    switch (block.__component) {
      case 'blocks.sponsors':
        return (
          <Sponsors key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.transform':
        return (
          <Transform key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.cta':
        return (
          <Cta
            key={`${block.__component}_${block.id}`}
            data={block}
            page={page}
          />
        );
      case 'blocks.reviews':
        return (
          <Reviews key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.faq':
        return <Faq key={`${block.__component}_${block.id}`} data={block} />;
      case 'blocks.contacts':
        return (
          <Contacts key={`${block.__component}_${block.id}`} data={block} />
        );

      default:
        return null;
    }
  }

  if (!blocks) return null;

  return (
    <main>
      <Events data={eventData} />
      {blocks?.map((block) => BlockRenderer(block))}
    </main>
  );
};

export default EventPage;
