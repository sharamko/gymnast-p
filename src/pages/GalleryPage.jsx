import Contacts from '@/blocks/Contacts/Contacts';
import Cta from '@/blocks/Cta/Cta';
import Gallery from '@/blocks/Gallery/Gallery';
import Reviews from '@/blocks/Reviews/Reviews';
import Sponsors from '@/blocks/Sponsors/Sponsors';

const GalleryPage = ({ data, galleryData, page }) => {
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
      <Gallery data={galleryData} />
      {blocks?.map((block) => BlockRenderer(block))}
    </main>
  );
};

export default GalleryPage;
