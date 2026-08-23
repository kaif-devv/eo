import { Box, Button, Container, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import restaurant from '../data/restaurant.json';
import { borders, shadows } from '../theme/tokens';

const chefImages = import.meta.glob<string>('../assets/images/chef/*', {
  eager: true,
  import: 'default',
  query: '?url',
});

function getChefImageSrc(filename: string) {
  return chefImages[`../assets/images/chef/${filename}`] ?? filename;
}

export function AboutPage() {
  return (
    <Box component="article" sx={{ bgcolor: 'background.default' }}>
      <Box
        component="header"
        sx={{
          bgcolor: 'text.primary',
          color: 'background.default',
          pt: { xs: 14, md: 18 },
          pb: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: 'rgba(244, 239, 230, 0.68)' }}>
            {restaurant.story.label}
          </Typography>
          <Typography
            variant="h1"
            sx={{ mt: 2, maxWidth: 940, fontSize: 'clamp(3.4rem, 8vw, 8rem)' }}
          >
            {restaurant.story.title}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 13 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '0.78fr 1fr' },
            gap: { xs: 5, md: 8, lg: 10 },
            alignItems: 'start',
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
              sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>

          <Box>
            <Typography variant="subtitle1" color="text.secondary">
              {restaurant.story.summary}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 3 }}>
              {restaurant.story.description}
            </Typography>
            <Typography
              variant="h2"
              sx={{
                mt: { xs: 6, md: 8 },
                maxWidth: 720,
                fontSize: 'clamp(2.6rem, 6vw, 6rem)',
              }}
            >
              {restaurant.philosophy.statement.map((line) => (
                <Box component="span" key={line} sx={{ display: 'block' }}>
                  {line}
                </Box>
              ))}
            </Typography>
            <Button component={RouterLink} to="/#visit" variant="outlined" sx={{ mt: 5 }}>
              {restaurant.visitSection.label}
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
