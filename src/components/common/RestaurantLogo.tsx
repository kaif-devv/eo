import { Box, Typography } from '@mui/material';

import restaurant from '../../data/restaurant.json';

type RestaurantLogoProps = {
  tone?: 'light' | 'dark';
  compact?: boolean;
  markOnly?: boolean;
};

export function RestaurantLogo({
  tone = 'dark',
  compact = false,
  markOnly = false,
}: RestaurantLogoProps) {
  const color = tone === 'light' ? 'background.default' : 'text.primary';
  const markColor = tone === 'light' ? 'background.default' : 'primary.main';

  return (
    <Box
      aria-label={restaurant.name}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? 1 : 1.25,
        color,
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: 'relative',
          width: compact ? 16 : 20,
          height: compact ? 16 : 20,
          border: '1px solid',
          borderColor: markColor,
          rotate: '45deg',
          transition: (theme) =>
            theme.transitions.create(['border-color', 'transform'], {
              duration: theme.transitions.duration.shorter,
            }),
          '&::after': {
            content: '""',
            position: 'absolute',
            inset: '50% auto auto 50%',
            width: compact ? 5 : 6,
            height: compact ? 5 : 6,
            borderRadius: '50%',
            bgcolor: markColor,
            transform: 'translate(-50%, -50%)',
          },
        }}
      />
      {!markOnly && (
        <Typography
          component="span"
          sx={{
            color: 'inherit',
            fontFamily: (theme) => theme.typography.h1.fontFamily,
            fontSize: compact ? '1rem' : { xs: '1.05rem', md: '1.24rem' },
            letterSpacing: '0.1em',
            lineHeight: 1,
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          {restaurant.name}
        </Typography>
      )}
    </Box>
  );
}
