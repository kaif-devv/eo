import { Box, Button, Container, Typography } from '@mui/material';
import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';

import menuData from '../../data/menu.json';
import { borders, shadows, transitions } from '../../theme/tokens';
import type { Menu, MenuPreviewCategory } from '../../types/menu';
import { splitMenuDescription } from '../../utils/menuText';

const menu = menuData as Menu;

export function MenuPreview() {
  const [activeCategoryId, setActiveCategoryId] = useState(
    menu.preview.categories[0]?.id ?? '',
  );
  const activeCategory =
    menu.preview.categories.find((category) => category.id === activeCategoryId) ??
    menu.preview.categories[0];

  return (
    <Box
      id="menu-preview"
      component="section"
      aria-labelledby="menu-preview-title"
      sx={{
        bgcolor: 'background.default',
        color: 'text.primary',
        py: { xs: 9, md: 14 },
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '0.72fr 1fr' },
            gap: { xs: 5, md: 8, lg: 10 },
            alignItems: 'start',
          }}
        >
          <Box sx={{ maxWidth: 520 }}>
            <Typography variant="overline" color="primary.main">
              {menu.preview.label}
            </Typography>
            <Typography id="menu-preview-title" variant="h2" sx={{ mt: 1.5 }}>
              {menu.preview.title}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 3 }}>
              {menu.preview.description}
            </Typography>
            <Button
              component={RouterLink}
              to="/menu"
              variant="outlined"
              sx={{ mt: 4 }}
            >
              {menu.preview.ctaLabel}
            </Button>
          </Box>

          <Box
            sx={{
              borderTop: borders.fine,
              borderBottom: borders.fine,
              bgcolor: 'rgba(255, 249, 239, 0.54)',
              boxShadow: shadows.low,
              mx: { xs: -0.5, sm: 0 },
            }}
          >
            <CategoryTabs
              categories={menu.preview.categories}
              activeCategoryId={activeCategoryId}
              onChange={setActiveCategoryId}
            />
            {activeCategory && (
              <Box
                key={activeCategory.id}
                sx={{
                  px: { xs: 2.25, sm: 2.5, md: 4 },
                  py: { xs: 3, md: 4 },
                  opacity: 1,
                  transition: `opacity ${transitions.standard}`,
                }}
              >
                {activeCategory.items.map((item) => {
                  const { description, nutrition } = splitMenuDescription(item.description);

                  return (
                    <Box
                      key={item.name}
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: 'minmax(0, 1fr) auto',
                        gap: { xs: 2, sm: 3 },
                        py: { xs: 2.5, md: 3 },
                        borderTop: borders.fine,
                        '&:first-of-type': {
                          borderTop: 0,
                        },
                      }}
                    >
                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          component="h3"
                          variant="h5"
                          sx={{
                            fontFamily: (theme) => theme.typography.h1.fontFamily,
                            fontSize: { xs: '1.55rem', md: '1.9rem' },
                            fontWeight: 400,
                            lineHeight: 1.05,
                          }}
                        >
                          {item.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            mt: 0.75,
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
                            sx={{ display: 'block', mt: 0.55, opacity: 0.72 }}
                          >
                            {nutrition}
                          </Typography>
                        )}
                      </Box>
                      <Typography
                        variant="subtitle2"
                        sx={{
                          pt: 0.35,
                          color: 'text.primary',
                          textAlign: 'right',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {menu.currency}
                        {item.price}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

type CategoryTabsProps = {
  categories: MenuPreviewCategory[];
  activeCategoryId: string;
  onChange: (categoryId: string) => void;
};

function CategoryTabs({ categories, activeCategoryId, onChange }: CategoryTabsProps) {
  return (
    <Box
      role="tablist"
      aria-label={menu.preview.label}
      sx={{
        display: 'flex',
        gap: { xs: 1, md: 1.5 },
        px: { xs: 2.25, sm: 2.5, md: 4 },
        py: 2,
        overflowX: 'auto',
        borderBottom: borders.fine,
      }}
    >
      {categories.map((category) => {
        const selected = category.id === activeCategoryId;

        return (
          <Box
            key={category.id}
            component="button"
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(category.id)}
            sx={{
              position: 'relative',
              flex: '0 0 auto',
              border: 0,
              borderRadius: 0,
              bgcolor: 'transparent',
              color: selected ? 'primary.main' : 'text.secondary',
              cursor: 'pointer',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.12em',
              px: 0.5,
              py: 1,
              textTransform: 'uppercase',
              transition: `color ${transitions.quick}`,
              '&::after': {
                content: '""',
                position: 'absolute',
                left: 4,
                right: 4,
                bottom: 2,
                height: '1px',
                bgcolor: 'primary.main',
                transform: selected ? 'scaleX(1)' : 'scaleX(0)',
                transformOrigin: 'left',
                transition: `transform ${transitions.standard}`,
              },
              '&:hover, &:focus-visible': {
                color: 'primary.main',
              },
            }}
          >
            {category.label}
          </Box>
        );
      })}
    </Box>
  );
}
