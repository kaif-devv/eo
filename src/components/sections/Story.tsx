import { Box, Button, Container, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import restaurant from '../../data/restaurant.json';
import { borders, shadows } from '../../theme/tokens';

const chefImages = import.meta.glob<string>('../../assets/images/chef/*', {
  eager: true,
  import: 'default',
  query: '?url',
});

function getChefImageSrc(filename: string) {
  return chefImages[`../../assets/images/chef/${filename}`] ?? filename;
}

export function Story() {
  return (
    <Box
      id="story"
      component="section"
      sx={{ bgcolor: 'background.default', py: { xs: 9, md: 14 }, scrollMarginTop: 96 }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '0.82fr 1fr' },
            gap: { xs: 5, md: 8, lg: 10 },
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              position: 'relative',
              aspectRatio: { xs: '4 / 5', sm: '5 / 4', md: '4 / 5' },
              border: borders.warm,
              boxShadow: shadows.image,
              overflow: 'hidden',
              bgcolor: 'text.primary',
            }}
          >
            <Box
              component="img"
              src={getChefImageSrc(restaurant.story.image)}
              alt={restaurant.story.imageAlt}
              loading="lazy"
              sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>

          <Box sx={{ maxWidth: 620, justifySelf: { md: 'end' } }}>
            <Typography variant="overline" color="primary.main">
              {restaurant.story.label}
            </Typography>
            <Typography variant="h2" sx={{ mt: 1.5 }}>
              {restaurant.story.title}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 3 }}>
              {restaurant.story.summary}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 2.5 }}>
              {restaurant.story.description}
            </Typography>
            <Button component={RouterLink} to="/about" variant="outlined" sx={{ mt: 4 }}>
              {restaurant.story.ctaLabel}
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
