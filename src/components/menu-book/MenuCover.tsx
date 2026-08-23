import { Box, Typography } from '@mui/material';
import { forwardRef } from 'react';

import { RestaurantLogo } from '../common/RestaurantLogo';
import restaurant from '../../data/restaurant.json';
import menu from '../../data/menu.json';
import { borders } from '../../theme/tokens';

type MenuCoverProps = {
  back?: boolean;
};

export const MenuCover = forwardRef<HTMLDivElement, MenuCoverProps>(function MenuCover(
  { back = false },
  ref,
) {
  return (
    <Box
      ref={ref}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        p: 4,
        border: borders.dark,
        bgcolor: 'text.primary',
        color: 'background.default',
        textAlign: 'center',
      }}
    >
      <RestaurantLogo tone="light" markOnly />
      <Typography variant="h3" sx={{ mt: 5, textTransform: 'uppercase' }}>
        {restaurant.name}
      </Typography>
      <Typography variant="overline" sx={{ mt: 2, color: 'rgba(244, 239, 230, 0.66)' }}>
        {back ? restaurant.location.city : menu.page.title}
      </Typography>
      <Typography variant="caption" sx={{ mt: 1, color: 'rgba(244, 239, 230, 0.58)' }}>
        {menu.season}
      </Typography>
    </Box>
  );
});
