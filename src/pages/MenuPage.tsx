import { Box, Container, Typography } from '@mui/material';

import { MenuBook } from '../components/menu-book/MenuBook';
import menu from '../data/menu.json';

export function MenuPage() {
  return (
    <Box sx={{ bgcolor: 'background.default', pt: { xs: 14, md: 17 }, pb: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gap: 2, textAlign: 'center', mb: { xs: 5, md: 7 } }}>
          <Typography variant="overline" color="primary.main">
            {menu.season}
          </Typography>
          <Typography variant="h1" sx={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}>
            {menu.page.title}
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 560, mx: 'auto' }}>
            {menu.page.description}
          </Typography>
        </Box>
        <MenuBook />
      </Container>
    </Box>
  );
}
