import dynamic from 'next/dynamic';
import About from '@/blocks/About/About';
import Contacts from '@/blocks/Contacts/Contacts';
import Cta from '@/blocks/Cta/Cta';
import Hero from '@/blocks/Hero/Hero';
import Program from '@/blocks/Program/Program';
import Roadmap from '@/blocks/Roadmap/Roadmap';
import Transform from '@/blocks/Transform/Transform';
import Reviews from '@/blocks/Reviews/Reviews';
import GalleryHome from '@/blocks/GalleryHome/GalleryHome';
import Sponsors from '@/blocks/Sponsors/Sponsors';

const Faq = dynamic(() => import('@/blocks/Faq/Faq'), { ssr: false });

const Mainpage = ({ data, gallery }) => {
  const blocks = data?.blocks;

  function BlockRenderer(block) {
    switch (block.__component) {
      case 'blocks.hero':
        return <Hero key={`${block.__component}_${block.id}`} data={block} />;
      case 'blocks.about':
        return <About key={`${block.__component}_${block.id}`} data={block} />;
      case 'blocks.program':
        return (
          <Program key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.transform':
        return (
          <Transform key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.roadmap':
        return (
          <Roadmap key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.cta':
        return <Cta key={`${block.__component}_${block.id}`} data={block} />;
      case 'blocks.reviews':
        return (
          <Reviews key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.sponsors':
        return (
          <Sponsors key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.faq':
        return <Faq key={`${block.__component}_${block.id}`} data={block} />;
      case 'blocks.gallery-main':
        return (
          <GalleryHome
            key={`${block.__component}_${block.id}`}
            gallery={gallery}
            data={block}
          />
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
  return <main>{blocks?.map((block) => BlockRenderer(block))}</main>;
};

export default Mainpage;
