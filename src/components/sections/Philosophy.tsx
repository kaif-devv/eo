import { Box, Container, Typography } from '@mui/material';

import oliveBranch from '../../assets/svg/decorative/olive-branch-placeholder.svg';
import restaurant from '../../data/restaurant.json';
import { borders } from '../../theme/tokens';

export function Philosophy() {
  return (
    <Box
      id="philosophy"
      component="section"
      aria-labelledby="philosophy-title"
      sx={{
        bgcolor: 'background.default',
        color: 'text.primary',
        py: { xs: 9, md: 15 },
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.72fr) minmax(320px, 1fr)' },
            gap: { xs: 5, md: 8, lg: 12 },
            alignItems: 'start',
          }}
        >
          <Box sx={{ pt: { md: 1.25 } }}>
            <Typography id="philosophy-title" variant="overline" color="primary.main">
              {restaurant.philosophy.label}
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                mt: 3,
                maxWidth: 360,
                borderTop: borders.fine,
                pt: 3,
              }}
            >
              {restaurant.philosophy.description}
            </Typography>
          </Box>

          <Box sx={{ position: 'relative' }}>
            <Box
              component="img"
              src={oliveBranch}
              alt=""
              aria-hidden="true"
              sx={{
                position: { xs: 'relative', md: 'absolute' },
                width: { xs: 210, md: 300 },
                maxWidth: '70vw',
                mb: { xs: 4, md: 0 },
                top: { md: -42 },
                right: { md: 0 },
                opacity: 0.72,
              }}
            />
            <Typography
              component="p"
              variant="h2"
              sx={{
                maxWidth: 760,
                fontSize: 'clamp(2.7rem, 6.7vw, 6.9rem)',
                lineHeight: { xs: 1, md: 0.96 },
              }}
            >
              {restaurant.philosophy.statement.map((line) => (
                <Box component="span" key={line} sx={{ display: 'block' }}>
                  {line}
                </Box>
              ))}
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
