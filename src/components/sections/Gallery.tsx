import { Box, Container, Typography } from '@mui/material';

import galleryData from '../../data/gallery.json';
import restaurant from '../../data/restaurant.json';
import { borders, shadows } from '../../theme/tokens';
import type { GalleryItem } from '../../types/gallery';

const galleryItems = galleryData as GalleryItem[];
const galleryImages = import.meta.glob<string>('../../assets/images/gallery/*', {
  eager: true,
  import: 'default',
  query: '?url',
});

function getGalleryImageSrc(filename: string) {
  return galleryImages[`../../assets/images/gallery/${filename}`] ?? filename;
}

export function Gallery() {
  return (
    <Box
      id="gallery"
      component="section"
      aria-labelledby="gallery-title"
      sx={{ bgcolor: 'background.paper', py: { xs: 9, md: 14 }, scrollMarginTop: 96 }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '0.65fr 1fr' },
            gap: { xs: 4, md: 8 },
            mb: { xs: 6, md: 9 },
          }}
        >
          <Typography variant="overline" color="primary.main">
            {restaurant.gallerySection.label}
          </Typography>
          <Box>
            <Typography id="gallery-title" variant="h2">
              {restaurant.gallerySection.title}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 3, maxWidth: 560 }}>
              {restaurant.gallerySection.description}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(6, 1fr)' },
            gap: { xs: 2, md: 2.5 },
          }}
        >
          {galleryItems.map((item, index) => (
            <Box
              key={item.id}
              sx={{
                gridColumn: { lg: index % 3 === 0 ? 'span 3' : 'span 2' },
                minHeight: {
                  xs: item.id === 'open-fire' || item.id === 'chef-pass' ? 430 : 300,
                  md: item.id === 'open-fire' || item.id === 'chef-pass' ? 520 : index % 2 === 0 ? 440 : 340,
                },
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  height: '100%',
                  minHeight: 'inherit',
                  overflow: 'hidden',
                  border: borders.warm,
                  boxShadow: shadows.image,
                  bgcolor: 'text.primary',
                }}
              >
                <Box
                  component="img"
                  src={getGalleryImageSrc(item.image)}
                  alt={item.alt}
                  loading="lazy"
                  sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    left: 18,
                    right: 18,
                    bottom: 16,
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 2,
                    color: 'background.default',
                  }}
                >
                  <Typography variant="subtitle2">{item.title}</Typography>
                  <Typography variant="caption">{item.category}</Typography>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
