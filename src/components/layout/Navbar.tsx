import { AppBar, Box, Button, Container, IconButton, Modal, Typography } from '@mui/material';
import { Menu, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link as RouterLink, NavLink, useLocation } from 'react-router-dom';

import { useReservation } from '../../contexts/ReservationContext';
import restaurant from '../../data/restaurant.json';
import { semanticColors } from '../../theme/palette';
import { borders, shadows, transitions } from '../../theme/tokens';
import { RestaurantLogo } from '../common/RestaurantLogo';

type NavigationItem = {
  label: string;
  to: string;
};

const reserveLabel = restaurant.hero.secondaryButton;

function isHashRoute(to: string) {
  return to.includes('#');
}

function getRouteTarget(to: string) {
  const [pathname, hash] = to.split('#');

  return {
    pathname: pathname || '/',
    hash: hash ? `#${hash}` : '',
  };
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openReservation } = useReservation();
  const location = useLocation();

  const navItems = useMemo<NavigationItem[]>(() => restaurant.navigation, []);
  const transparent = location.pathname === '/' && !isScrolled && !mobileOpen;
  const navTone = transparent ? 'light' : 'dark';

  useEffect(() => {
    const updateScrolledState = () => {
      setIsScrolled(window.scrollY > 24);
    };

    updateScrolledState();
    window.addEventListener('scroll', updateScrolledState, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScrolledState);
    };
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: transparent ? 'transparent' : 'rgba(244, 239, 230, 0.88)',
        borderBottom: transparent ? '1px solid transparent' : borders.fine,
        backdropFilter: transparent ? 'none' : 'blur(18px)',
        boxShadow: transparent ? shadows.none : shadows.low,
        color: transparent ? 'background.default' : 'text.primary',
        transition: `background-color ${transitions.standard}, border-color ${transitions.standard}, backdrop-filter ${transitions.standard}, box-shadow ${transitions.standard}, color ${transitions.standard}`,
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Container maxWidth="lg">
        <Box
          component="nav"
          aria-label="Primary navigation"
          sx={{
            minHeight: {
              xs: transparent ? 76 : 64,
              md: transparent ? 88 : 68,
            },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transition: `min-height ${transitions.standard}`,
          }}
        >
          <Box
            component={RouterLink}
            to="/"
            aria-label={`${restaurant.name} home`}
            sx={{
              display: 'inline-flex',
              '&:focus-visible': {
                outline: `2px solid ${semanticColors.accent}`,
                outlineOffset: 6,
              },
            }}
          >
            <RestaurantLogo tone={navTone} compact={!transparent} />
          </Box>

          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              gap: { md: 3, lg: 4 },
            }}
          >
            {navItems.map((item) => (
              <DesktopNavLink key={item.to} item={item} scrolled={isScrolled} />
            ))}
            <Button
              type="button"
              variant={transparent ? 'outlined' : 'contained'}
              onClick={openReservation}
              sx={{
                ml: 1,
                borderColor: transparent ? 'currentColor' : undefined,
                color: transparent ? 'background.default' : undefined,
                '&:hover': {
                  borderColor: transparent ? 'currentColor' : undefined,
                  bgcolor: transparent ? 'rgba(244, 239, 230, 0.1)' : undefined,
                  color: transparent ? 'background.default' : undefined,
                },
              }}
            >
              {reserveLabel}
            </Button>
          </Box>

          <IconButton
            type="button"
            aria-label="Open navigation menu"
            aria-controls={mobileOpen ? 'mobile-navigation' : undefined}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            sx={{
              display: { xs: 'inline-flex', md: 'none' },
              width: 44,
              height: 44,
              color: 'inherit',
              border: '1px solid currentColor',
              borderRadius: '50%',
              '&:hover': {
                bgcolor: transparent ? 'rgba(244, 239, 230, 0.12)' : 'rgba(23, 22, 19, 0.05)',
              },
            }}
          >
            <Menu size={20} strokeWidth={1.7} />
          </IconButton>
        </Box>
      </Container>

      <MobileNavigation
        open={mobileOpen}
        items={navItems}
        onClose={() => setMobileOpen(false)}
        onReserve={openReservation}
      />
    </AppBar>
  );
}

type DesktopNavLinkProps = {
  item: NavigationItem;
  scrolled: boolean;
};

function DesktopNavLink({ item, scrolled }: DesktopNavLinkProps) {
  const target = getRouteTarget(item.to);
  const sharedSx = {
    position: 'relative',
    color: 'inherit',
    fontSize: '0.76rem',
    fontWeight: 800,
    letterSpacing: '0.12em',
    lineHeight: 1,
    py: 1,
    textTransform: 'uppercase',
    '&::after': {
      content: '""',
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 2,
      height: '1px',
      bgcolor: scrolled ? 'primary.main' : 'currentColor',
      transform: 'scaleX(0)',
      transformOrigin: 'right',
      transition: `transform ${transitions.standard}`,
    },
    '&:hover::after, &:focus-visible::after, &.active::after': {
      transform: 'scaleX(1)',
      transformOrigin: 'left',
    },
    '&:focus-visible': {
      outline: `2px solid ${semanticColors.accent}`,
      outlineOffset: 6,
    },
  } as const;

  if (isHashRoute(item.to)) {
    return (
      <Box component={RouterLink} to={target} sx={sharedSx}>
        {item.label}
      </Box>
    );
  }

  return (
    <Box component={NavLink} to={item.to} sx={sharedSx}>
      {item.label}
    </Box>
  );
}

type MobileNavigationProps = {
  open: boolean;
  items: NavigationItem[];
  onClose: () => void;
  onReserve: () => void;
};

function MobileNavigation({ open, items, onClose, onReserve }: MobileNavigationProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      closeAfterTransition
      aria-labelledby="mobile-navigation-title"
      slotProps={{
        backdrop: {
          sx: {
            bgcolor: 'rgba(23, 22, 19, 0.36)',
            backdropFilter: 'blur(10px)',
          },
        },
      }}
    >
      <Box
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        sx={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          bgcolor: 'background.default',
          color: 'text.primary',
          px: { xs: 2.5, sm: 4 },
          py: { xs: 2.25, sm: 3 },
          outline: 0,
          opacity: open ? 1 : 0,
          transform: open ? 'translateY(0)' : 'translateY(-8px)',
          transition: `opacity ${transitions.standard}, transform ${transitions.standard}`,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <RestaurantLogo compact />
          <IconButton
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
            autoFocus
            sx={{
              width: 46,
              height: 46,
              color: 'text.primary',
              border: borders.fine,
              borderRadius: '50%',
              '&:hover': {
                bgcolor: 'rgba(23, 22, 19, 0.05)',
              },
            }}
          >
            <X size={20} strokeWidth={1.7} />
          </IconButton>
        </Box>

        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: { xs: 2.5, sm: 3 },
          }}
        >
          <Typography
            id="mobile-navigation-title"
            variant="overline"
            color="primary.main"
          >
            Navigation
          </Typography>

          {items.map((item) => {
            const target = getRouteTarget(item.to);
            const linkProps = isHashRoute(item.to) ? { to: target } : { to: item.to };

            return (
              <Typography
                key={item.to}
                component={RouterLink}
                {...linkProps}
                onClick={onClose}
                sx={{
                  color: 'text.primary',
                  fontFamily: (theme) => theme.typography.h1.fontFamily,
                  fontSize: 'clamp(2.35rem, 13vw, 5.5rem)',
                  lineHeight: 0.96,
                  transition: `color ${transitions.quick}, transform ${transitions.quick}`,
                  '&:hover, &:focus-visible': {
                    color: 'primary.main',
                    transform: 'translateX(4px)',
                  },
                  '&:focus-visible': {
                    outline: `2px solid ${semanticColors.accent}`,
                    outlineOffset: 6,
                  },
                }}
              >
                {item.label}
              </Typography>
            );
          })}
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'stretch', sm: 'center' },
            justifyContent: 'space-between',
            gap: 2,
            pt: 3,
            borderTop: borders.fine,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            {restaurant.location.area} / {restaurant.location.city}
          </Typography>
          <Button
            type="button"
            variant="contained"
            onClick={() => {
              onClose();
              onReserve();
            }}
          >
            {reserveLabel}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
