import { Box, Button } from '@mui/material';

import type { MenuSection } from '../../types/menu';
import { borders } from '../../theme/tokens';

type MenuNavigationProps = {
  sections: MenuSection[];
  activeSectionId: string;
  onSectionSelect: (sectionId: string) => void;
  onNext: () => void;
  onPrevious: () => void;
};

export function MenuNavigation({
  sections,
  activeSectionId,
  onSectionSelect,
  onNext,
  onPrevious,
}: MenuNavigationProps) {
  return (
    <Box sx={{ display: 'grid', gap: 2.5 }}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: { xs: 'nowrap', md: 'wrap' },
          gap: { xs: 1, md: 1.15 },
          overflowX: 'auto',
          justifyContent: 'flex-start',
          maxWidth: '100%',
          mx: 'auto',
          px: { xs: 0.5, md: 2 },
          py: 1.25,
          borderTop: borders.fine,
          borderBottom: borders.fine,
          scrollbarWidth: 'thin',
        }}
      >
        {sections.map((section) => (
          <Button
            key={section.id}
            type="button"
            variant={section.id === activeSectionId ? 'contained' : 'outlined'}
            onClick={() => onSectionSelect(section.id)}
            sx={{
              flex: '0 0 auto',
              minHeight: 36,
              px: { xs: 1.5, md: 1.8 },
              fontSize: '0.68rem',
              whiteSpace: 'nowrap',
            }}
          >
            {section.title}
          </Button>
        ))}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5 }}>
        <Button type="button" variant="text" onClick={onPrevious}>
          Previous
        </Button>
        <Button type="button" variant="text" onClick={onNext}>
          Next
        </Button>
      </Box>
    </Box>
  );
}
