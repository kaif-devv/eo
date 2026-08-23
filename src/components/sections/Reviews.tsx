import { Box, Container, Typography } from '@mui/material';

import restaurant from '../../data/restaurant.json';
import reviewsData from '../../data/reviews.json';
import { borders } from '../../theme/tokens';
import type { Review } from '../../types/review';

const reviews = reviewsData as Review[];

export function Reviews() {
  return (
    <Box
      id="reviews"
      component="section"
      sx={{ bgcolor: 'background.default', py: { xs: 9, md: 14 }, scrollMarginTop: 96 }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '0.5fr 1fr' },
            gap: { xs: 5, md: 8 },
          }}
        >
          <Box>
            <Typography variant="overline" color="primary.main">
              {restaurant.reviewsSection.label}
            </Typography>
            <Typography variant="h2" sx={{ mt: 1.5 }}>
              {restaurant.reviewsSection.title}
            </Typography>
          </Box>

          <Box sx={{ borderTop: borders.fine }}>
            {reviews.map((review) => (
              <Box key={review.id} sx={{ py: { xs: 4, md: 5 }, borderBottom: borders.fine }}>
                <Typography
                  component="blockquote"
                  variant="h3"
                  sx={{
                    m: 0,
                    fontSize: 'clamp(2rem, 4.5vw, 4.4rem)',
                    lineHeight: 1.02,
                  }}
                >
                  {review.quote}
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 2,
                    mt: 3,
                    color: 'text.secondary',
                  }}
                >
                  <Typography variant="subtitle2">{review.source}</Typography>
                  <Typography variant="caption">{review.rating}/5</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
