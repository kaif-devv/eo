import { Box, Typography } from '@mui/material';
import { forwardRef } from 'react';

import restaurant from '../../data/restaurant.json';
import type { MenuSection as MenuSectionType } from '../../types/menu';
import { MenuSection } from './MenuSection';

type MenuPageProps = {
  section: MenuSectionType;
  currency: string;
  pageNumber: number;
};

export const MenuPage = forwardRef<HTMLDivElement, MenuPageProps>(function MenuPage(
  { section, currency, pageNumber },
  ref,
) {
  return (
    <Box
      ref={ref}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        p: { xs: 3, sm: 4 },
        bgcolor: 'background.paper',
        color: 'text.primary',
        border: '1px solid rgba(23, 22, 19, 0.12)',
        backgroundImage:
          'linear-gradient(90deg, rgba(23, 22, 19, 0.035), transparent 14%, transparent 86%, rgba(23, 22, 19, 0.035))',
      }}
    >
      <MenuSection section={section} currency={currency} />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 3,
          color: 'text.secondary',
        }}
      >
        <Typography variant="caption">{restaurant.name}</Typography>
        <Typography variant="caption">{String(pageNumber).padStart(2, '0')}</Typography>
      </Box>
    </Box>
  );
});
