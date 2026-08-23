import { Box, Button, Container, Typography } from '@mui/material';

import { useReservation } from '../../contexts/ReservationContext';
import restaurant from '../../data/restaurant.json';
import { borders } from '../../theme/tokens';

export function ReservationCTA() {
  const { openReservation } = useReservation();

  return (
    <Box
      id="reservations"
      component="section"
      sx={{
        bgcolor: 'text.primary',
        color: 'background.default',
        py: { xs: 9, md: 13 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr auto' },
            gap: { xs: 4, md: 8 },
            alignItems: 'end',
            borderTop: borders.dark,
            pt: { xs: 5, md: 7 },
          }}
        >
          <Box>
            <Typography variant="overline" sx={{ color: 'rgba(244, 239, 230, 0.64)' }}>
              {restaurant.reservation.label}
            </Typography>
            <Typography
              variant="h2"
              sx={{
                mt: 1.5,
                maxWidth: 780,
                fontSize: 'clamp(3rem, 8vw, 7.6rem)',
                textTransform: 'uppercase',
              }}
            >
              {restaurant.reservation.title}
            </Typography>
            <Typography variant="body1" sx={{ mt: 3, color: 'rgba(244, 239, 230, 0.74)' }}>
              {restaurant.reservation.description}
            </Typography>
          </Box>
          <Button
            type="button"
            variant="outlined"
            onClick={openReservation}
            sx={{
              borderColor: 'rgba(244, 239, 230, 0.78)',
              color: 'background.default',
              '&:hover': {
                bgcolor: 'rgba(244, 239, 230, 0.08)',
                borderColor: 'background.default',
                color: 'background.default',
              },
            }}
          >
            {restaurant.reservation.buttonLabel}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
