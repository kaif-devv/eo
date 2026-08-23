import { Box, Button, Container, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 8, md: 10 } }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
        <Typography variant="h1" sx={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}>
          Page not found
        </Typography>
        <Typography color="text.secondary">
          This route is not part of the current foundation.
        </Typography>
        <Button component={RouterLink} to="/" variant="contained">
          Return Home
        </Button>
      </Box>
    </Container>
  );
}
