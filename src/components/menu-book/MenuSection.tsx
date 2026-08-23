import { Box, Typography } from '@mui/material';

import type { MenuSection as MenuSectionType } from '../../types/menu';
import { borders } from '../../theme/tokens';
import { MenuItem } from './MenuItem';

type MenuSectionProps = {
  section: MenuSectionType;
  currency: string;
};

export function MenuSection({ section, currency }: MenuSectionProps) {
  return (
    <Box>
      <Typography
        component="h2"
        variant="h4"
        sx={{ textAlign: 'center', textTransform: 'uppercase' }}
      >
        {section.title}
      </Typography>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: 'block', mt: 1, textAlign: 'center', textTransform: 'uppercase' }}
      >
        {section.subtitle}
      </Typography>
      {section.description && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 1.5,
            mx: 'auto',
            maxWidth: 320,
            textAlign: 'center',
            fontSize: '0.74rem',
            lineHeight: 1.45,
            display: '-webkit-box',
            overflow: 'hidden',
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: 2,
          }}
        >
          {section.description}
        </Typography>
      )}
      <Box sx={{ mt: 2.25, borderTop: borders.fine }}>
        {section.items.map((item) => (
          <Box key={item.name} sx={{ borderBottom: borders.fine }}>
            <MenuItem item={item} currency={currency} />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
