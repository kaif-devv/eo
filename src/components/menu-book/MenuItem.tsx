import { Box, Typography } from '@mui/material';

import type { MenuItem as MenuItemType } from '../../types/menu';
import { splitMenuDescription } from '../../utils/menuText';

type MenuItemProps = {
  item: MenuItemType;
  currency: string;
};

export function MenuItem({ item, currency }: MenuItemProps) {
  const { description, nutrition } = splitMenuDescription(item.description);

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) auto',
        gap: 2,
        py: 1.6,
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant="subtitle2"
          sx={{ color: 'text.primary', letterSpacing: '0.06em' }}
        >
          {item.name}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 0.4,
            fontSize: '0.78rem',
            lineHeight: 1.45,
            display: '-webkit-box',
            overflow: 'hidden',
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: 2,
          }}
        >
          {description}
        </Typography>
        {nutrition && (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: 'block', mt: 0.45, fontSize: '0.68rem', opacity: 0.76 }}
          >
            {nutrition}
          </Typography>
        )}
      </Box>
      <Typography variant="subtitle2" sx={{ color: 'text.primary', whiteSpace: 'nowrap' }}>
        {currency}
        {item.price}
      </Typography>
    </Box>
  );
}
