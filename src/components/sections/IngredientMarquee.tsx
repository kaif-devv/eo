import { Box, Container, Typography } from '@mui/material';

import restaurant from '../../data/restaurant.json';
import { borders } from '../../theme/tokens';

export function IngredientMarquee() {
  return (
    <Box
      id="ingredients"
      component="section"
      sx={{
        bgcolor: 'text.primary',
        color: 'background.default',
        borderTop: borders.dark,
        borderBottom: borders.dark,
        py: { xs: 2.5, md: 3 },
        overflow: 'hidden',
      }}
    >
      <Container maxWidth={false}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: { xs: 1.5, md: 2.5 },
          }}
        >
          {restaurant.marquee.items.map((item) => (
            <Typography
              key={item}
              variant="h6"
              sx={{ color: 'rgba(244, 239, 230, 0.82)', whiteSpace: 'nowrap' }}
            >
              {item}
            </Typography>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
