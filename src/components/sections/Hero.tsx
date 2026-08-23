import { Box, Button, Container, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

import { useReservation } from "../../contexts/ReservationContext";
import restaurant from "../../data/restaurant.json";
import { semanticColors } from "../../theme/palette";
import { borders } from "../../theme/tokens";

const heroImages = import.meta.glob<string>("../../assets/images/hero/*", {
  eager: true,
  import: "default",
  query: "?url",
});

function getHeroImageSrc(filename: string) {
  return heroImages[`../../assets/images/hero/${filename}`] ?? filename;
}

export function Hero() {
  const { openReservation } = useReservation();

  return (
    <Box
      id="home"
      component="section"
      aria-labelledby="hero-title"
      sx={{
        position: "relative",
        minHeight: { xs: "auto", md: "100svh" },
        overflow: "hidden",
        bgcolor: "text.primary",
        color: "background.default",
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(115deg, rgba(23, 22, 19, 0.98) 0%, rgba(23, 22, 19, 0.88) 42%, rgba(23, 22, 19, 0.34) 100%)",
          zIndex: 1,
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
          minHeight: { xs: "auto", md: "100svh" },
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "minmax(0, 0.95fr) minmax(320px, 0.72fr)",
          },
          alignItems: { xs: "start", md: "center" },
          gap: { xs: 5, md: 6, lg: 9 },
          pt: { xs: 13, md: 14 },
          pb: { xs: 7, md: 5 },
        }}
      >
        <Box
          sx={{
            maxWidth: 760,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <Typography
            variant="overline"
            sx={{
              mt: { xs: 5, md: 7 },
              color: "rgba(244, 239, 230, 0.76)",
            }}
          >
            {restaurant.hero.eyebrow}
          </Typography>

          <Typography
            id="hero-title"
            variant="h1"
            sx={{
              mt: 2,
              maxWidth: 880,
              fontSize: "clamp(3.35rem, 9.8vw, 8.6rem)",
              lineHeight: { xs: 0.94, md: 0.9 },
            }}
          >
            {restaurant.hero.titleLine1}
            <Box component="span" sx={{ display: "block" }}>
              {restaurant.hero.titleLine2}
            </Box>
          </Typography>

          <Typography
            variant="subtitle1"
            sx={{
              mt: { xs: 3, md: 4 },
              maxWidth: 560,
              color: "rgba(244, 239, 230, 0.78)",
            }}
          >
            {restaurant.hero.description}
          </Typography>

          <Box
            sx={{
              mt: { xs: 4, md: 5 },
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "stretch", sm: "center" },
              gap: 2,
              width: { xs: "100%", sm: "auto" },
            }}
          >
            <Button component={RouterLink} to="/menu" variant="contained">
              {restaurant.hero.primaryButton}
            </Button>
            <Button
              type="button"
              variant="outlined"
              onClick={openReservation}
              sx={{
                borderColor: "rgba(244, 239, 230, 0.78)",
                color: "background.default",
                "&:hover": {
                  bgcolor: "rgba(244, 239, 230, 0.08)",
                  borderColor: "background.default",
                  color: "background.default",
                },
              }}
            >
              {restaurant.hero.secondaryButton}
            </Button>
          </Box>

          <Typography
            variant="caption"
            sx={{
              mt: { xs: 5, md: 7 },
              color: "rgba(244, 239, 230, 0.68)",
              textTransform: "uppercase",
            }}
          >
            {restaurant.location.area}
            {" \u00b7 "}
            {restaurant.location.city}
          </Typography>
        </Box>

        <Box
          sx={{
            position: "relative",
            justifySelf: { xs: "stretch", md: "end" },
            width: "100%",
            maxWidth: { xs: "none", md: 430, lg: 500 },
            aspectRatio: { xs: "4 / 5", md: "4 / 5" },
            border: borders.dark,
            boxShadow: "0 36px 110px rgba(0, 0, 0, 0.58), 0 12px 34px rgba(0, 0, 0, 0.32)",
            overflow: "hidden",
            bgcolor: semanticColors.text,
          }}
        >
          <Box
            component="img"
            src={getHeroImageSrc(restaurant.hero.image)}
            alt={restaurant.hero.imageAlt}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(23, 22, 19, 0.06), rgba(23, 22, 19, 0.42))",
            }}
          />
        </Box>
      </Container>
    </Box>
  );
}
