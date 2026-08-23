import { Box, Container, Typography } from '@mui/material';

import restaurant from '../../data/restaurant.json';

const interiorImages = import.meta.glob<string>('../../assets/images/interior/*', {
  eager: true,
  import: 'default',
  query: '?url',
});

function getInteriorImageSrc(filename: string) {
  return interiorImages[`../../assets/images/interior/${filename}`] ?? filename;
}

export function VisualInterlude() {
  return (
    <Box
      id="visual-interlude"
      component="section"
      sx={{
        position: 'relative',
        minHeight: { xs: 520, md: 680 },
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        bgcolor: 'text.primary',
        color: 'background.default',
      }}
    >
      <Box
        component="img"
        src={getInteriorImageSrc(restaurant.visualInterlude.image)}
        alt={restaurant.visualInterlude.imageAlt}
        loading="lazy"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          bgcolor: 'rgba(23, 22, 19, 0.46)',
        }}
      />
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Typography
          variant="h2"
          sx={{
            maxWidth: 940,
            fontSize: 'clamp(3.3rem, 10vw, 9rem)',
            lineHeight: 0.88,
            textTransform: 'uppercase',
          }}
        >
          {restaurant.visualInterlude.statement.map((line) => (
            <Box component="span" key={line} sx={{ display: 'block' }}>
              {line}
            </Box>
          ))}
        </Typography>
      </Container>
    </Box>
  );
}
