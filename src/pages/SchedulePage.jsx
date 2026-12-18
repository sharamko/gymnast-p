import Contacts from '@/blocks/Contacts/Contacts';
import Cta from '@/blocks/Cta/Cta';
import Reviews from '@/blocks/Reviews/Reviews';
import Schedule from '@/blocks/Schedule/Schedule';
import Sponsors from '@/blocks/Sponsors/Sponsors';

const SchedulePage = ({ data, scheduleData, page }) => {
  const blocks = data?.blocks;

  function BlockRenderer(block) {
    switch (block.__component) {
      case 'blocks.sponsors':
        return (
          <Sponsors key={`${block.__component}_${block.id}`} data={block} />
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
      <Schedule data={scheduleData} />
      {blocks?.map((block) => BlockRenderer(block))}
    </main>
  );
};

export default SchedulePage;
