import { Box, Container, Typography } from '@mui/material';

import restaurant from '../../data/restaurant.json';
import { RestaurantLogo } from '../common/RestaurantLogo';

export function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'text.primary', color: 'background.default', py: 6 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <RestaurantLogo tone="light" />
          <Typography variant="body2" color="inherit">
            {restaurant.location.address}
          </Typography>
          <Typography variant="body2" color="inherit">
            {restaurant.contact.email} / {restaurant.contact.phone}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
