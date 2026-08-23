import { Box, Button, Container, Typography } from '@mui/material';

import restaurant from '../../data/restaurant.json';
import { borders, shadows } from '../../theme/tokens';

export function Visit() {
  return (
    <Box
      id="visit"
      component="section"
      aria-labelledby="visit-title"
      sx={{
        bgcolor: 'background.paper',
        py: { xs: 9, md: 14 },
        scrollMarginTop: 96,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '0.88fr 1fr' },
            gap: { xs: 5, md: 8 },
          }}
        >
          <Box>
            <Typography variant="overline" color="primary.main">
              {restaurant.visitSection.label}
            </Typography>
            <Typography id="visit-title" variant="h2" sx={{ mt: 1.5 }}>
              {restaurant.visitSection.title}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 3, maxWidth: 420 }}>
              {restaurant.location.address}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              {restaurant.contact.phone} / {restaurant.contact.email}
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 0.9fr' },
              gap: 4,
              alignItems: 'stretch',
            }}
          >
            <Box sx={{ borderTop: borders.fine }}>
              {restaurant.openingHours.map((row) => (
                <Box
                  key={row.days}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1fr) auto',
                    gap: 3,
                    py: 2.25,
                    borderBottom: borders.fine,
                  }}
                >
                  <Typography variant="subtitle2">{row.days}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'right' }}>
                    {row.hours}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box
              sx={{
                minHeight: { xs: 260, md: '100%' },
                position: 'relative',
                border: borders.warm,
                boxShadow: shadows.image,
                bgcolor: 'text.primary',
                color: 'background.default',
                overflow: 'hidden',
              }}
            >
              <Box
                component="iframe"
                title={restaurant.visitSection.mapLabel}
                src={restaurant.visitSection.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                sx={{
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  minHeight: { xs: 300, md: 360 },
                  border: 0,
                  filter: 'grayscale(18%) contrast(0.96) sepia(8%)',
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  right: 16,
                  bottom: 16,
                  display: 'flex',
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                  gap: 2,
                  bgcolor: 'rgba(23, 22, 19, 0.82)',
                  color: 'background.default',
                  px: 2,
                  py: 1.25,
                }}
              >
                <Button
                  component="a"
                  href={restaurant.visitSection.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="text"
                  sx={{ color: 'background.default', whiteSpace: 'nowrap' }}
                >
                  {restaurant.visitSection.mapLinkLabel}
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
