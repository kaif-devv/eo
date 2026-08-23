import { Box, Container, Typography } from '@mui/material';

import featuredDishes from '../../data/featuredDishes.json';
import menu from '../../data/menu.json';
import restaurant from '../../data/restaurant.json';
import { borders, shadows } from '../../theme/tokens';
import type { FeaturedDish } from '../../types/featuredDish';
import { splitMenuDescription } from '../../utils/menuText';

const dishes = featuredDishes as FeaturedDish[];
const foodImages = import.meta.glob<string>('../../assets/images/food/*', {
  eager: true,
  import: 'default',
  query: '?url',
});

function getFoodImageSrc(filename: string) {
  return foodImages[`../../assets/images/food/${filename}`] ?? filename;
}

export function FeaturedDishes() {
  return (
    <Box
      id="featured-dishes"
      component="section"
      aria-labelledby="featured-dishes-title"
      sx={{
        bgcolor: 'background.paper',
        color: 'text.primary',
        py: { xs: 9, md: 14 },
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '0.72fr 1fr' },
            gap: { xs: 2.5, md: 7 },
            alignItems: 'end',
            mb: { xs: 6, md: 9 },
          }}
        >
          <Box sx={{ gridColumn: { md: '1 / -1' } }}>
            <Typography variant="overline" color="primary.main">
              {restaurant.featuredDishes.label}
            </Typography>
            <Typography
              id="featured-dishes-title"
              variant="h2"
              sx={{ mt: 1.5, maxWidth: 760 }}
            >
              {restaurant.featuredDishes.title}
            </Typography>
          </Box>
          <Typography
            variant="subtitle1"
            color="text.secondary"
            sx={{
              gridColumn: { md: '2' },
              maxWidth: 560,
              borderTop: borders.fine,
              pt: 3,
            }}
          >
            {restaurant.featuredDishes.description}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 8, md: 11 } }}>
          {dishes.map((dish, index) => (
            <DishFeature
              key={dish.id}
              dish={dish}
              reversed={index % 2 === 1}
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
}

type DishFeatureProps = {
  dish: FeaturedDish;
  reversed: boolean;
};

function DishFeature({ dish, reversed }: DishFeatureProps) {
  const { description, nutrition } = splitMenuDescription(dish.description);

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: reversed ? '0.78fr 1fr' : '1fr 0.78fr' },
        gap: { xs: 3, md: 6, lg: 8 },
        alignItems: 'center',
      }}
    >
      <Box
        sx={{
          order: { xs: 1, md: reversed ? 2 : 1 },
          justifySelf: reversed ? 'end' : 'start',
          width: '100%',
          maxWidth: { md: reversed ? 560 : 640 },
        }}
      >
        <Box
          sx={{
            position: 'relative',
            aspectRatio: reversed ? { xs: '4 / 5', md: '10 / 11' } : { xs: '3 / 4', md: '11 / 15' },
            border: borders.warm,
            boxShadow: shadows.image,
            overflow: 'hidden',
            bgcolor: 'text.primary',
          }}
        >
          <Box
            component="img"
            src={getFoodImageSrc(dish.image)}
            alt={dish.imageAlt}
            loading="lazy"
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </Box>
      </Box>

      <Box
        sx={{
          order: { xs: 2, md: reversed ? 1 : 2 },
          justifySelf: { md: reversed ? 'start' : 'end' },
          width: '100%',
          maxWidth: 440,
          pl: { md: reversed ? 0 : 2 },
        }}
      >
        <Typography
          component="h3"
          variant="h3"
          sx={{
            fontSize: 'clamp(2.2rem, 5vw, 4.8rem)',
            lineHeight: 0.96,
          }}
        >
          {dish.name}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 2.5 }}>
          {description}
        </Typography>
        {nutrition && (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              display: 'block',
              mt: 1.25,
              fontWeight: 800,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            {nutrition}
          </Typography>
        )}
        <Typography
          variant="h6"
          sx={{
            mt: 3,
            pt: 3,
            borderTop: borders.fine,
            color: 'text.primary',
          }}
        >
          {menu.currency}
          {dish.price}
        </Typography>
      </Box>
    </Box>
  );
}
