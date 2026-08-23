import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import HTMLFlipBook from 'react-pageflip';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { TouchEvent as ReactTouchEvent } from 'react';

import menuData from '../../data/menu.json';
import { shadows } from '../../theme/tokens';
import type { Menu } from '../../types/menu';
import type { MenuSection as MenuSectionType } from '../../types/menu';
import { MenuCover } from './MenuCover';
import { MenuNavigation } from './MenuNavigation';
import { MenuPage } from './MenuPage';

type FlipBookRef = {
  pageFlip: () => {
    flipNext: () => void;
    flipPrev: () => void;
    flip: (pageIndex: number) => void;
  };
};

type FlipEvent = {
  data: number;
};

const menu = menuData as Menu;
const itemsPerBookPage = 4;

type BookPageSection = MenuSectionType & {
  sourceSectionId: string;
};

function createBookPages(sections: MenuSectionType[]) {
  return sections.flatMap((section) => {
    const pages: BookPageSection[] = [];

    for (let index = 0; index < section.items.length; index += itemsPerBookPage) {
      const pageNumber = Math.floor(index / itemsPerBookPage);

      pages.push({
        ...section,
        id: pageNumber === 0 ? section.id : `${section.id}-${pageNumber + 1}`,
        sourceSectionId: section.id,
        title: section.title,
        items: section.items.slice(index, index + itemsPerBookPage),
      });
    }

    return pages;
  });
}

export function MenuBook() {
  const bookRef = useRef<FlipBookRef | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const bookPages = useMemo(() => createBookPages(menu.sections), []);

  const activeSectionId = useMemo(() => {
    const pageIndex = Math.max(0, Math.min(bookPages.length - 1, currentPage - 1));
    return bookPages[pageIndex]?.sourceSectionId ?? menu.sections[0]?.id ?? '';
  }, [bookPages, currentPage]);

  const flipTo = (pageIndex: number) => {
    bookRef.current?.pageFlip().flip(pageIndex);
    setCurrentPage(pageIndex);
  };

  const flipToSection = (sectionId: string) => {
    const bookPageIndex = bookPages.findIndex((page) => page.sourceSectionId === sectionId);
    flipTo(bookPageIndex === -1 ? 1 : bookPageIndex + 1);
  };

  if (isMobile) {
    return <MobileMenuBook bookPages={bookPages} />;
  }

  return (
    <Box
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          bookRef.current?.pageFlip().flipNext();
        }

        if (event.key === 'ArrowLeft') {
          bookRef.current?.pageFlip().flipPrev();
        }
      }}
      tabIndex={0}
      sx={{ outline: 0 }}
    >
      <MenuNavigation
        sections={menu.sections}
        activeSectionId={activeSectionId}
        onSectionSelect={flipToSection}
        onNext={() => bookRef.current?.pageFlip().flipNext()}
        onPrevious={() => bookRef.current?.pageFlip().flipPrev()}
      />

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mt: { xs: 4, md: 6 },
          filter: `drop-shadow(${shadows.book})`,
        }}
      >
        <HTMLFlipBook
          ref={bookRef}
          className="menu-book"
          style={{ margin: '0 auto' }}
          startPage={0}
          size="stretch"
          width={isMobile ? 320 : 420}
          height={isMobile ? 500 : 620}
          minWidth={280}
          maxWidth={460}
          minHeight={430}
          maxHeight={660}
          drawShadow
          flippingTime={700}
          usePortrait
          startZIndex={0}
          autoSize
          maxShadowOpacity={0.28}
          showCover
          mobileScrollSupport
          clickEventForward
          useMouseEvents
          swipeDistance={24}
          showPageCorners
          disableFlipByClick={false}
          renderOnlyPageLengthChange
          onFlip={(event: FlipEvent) => setCurrentPage(event.data)}
        >
          <MenuCover />
          {bookPages.map((section, index) => (
            <MenuPage
              key={section.id}
              section={section}
              currency={menu.currency}
              pageNumber={index + 1}
            />
          ))}
          <MenuCover back />
        </HTMLFlipBook>
      </Box>

      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: 'block', mt: 3, textAlign: 'center' }}
      >
        {menu.page.hint}
      </Typography>
    </Box>
  );
}

type MobileMenuBookProps = {
  bookPages: BookPageSection[];
};

function MobileMenuBook({ bookPages }: MobileMenuBookProps) {
  const bookSurfaceRef = useRef<HTMLDivElement | null>(null);
  const isTouchingBookRef = useRef(false);
  const previousBodyOverflowRef = useRef('');
  const previousOverscrollRef = useRef('');
  const [pageIndex, setPageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const [touchDeltaX, setTouchDeltaX] = useState(0);
  const maxPageIndex = bookPages.length + 1;
  const visibleSection = bookPages[pageIndex - 1];
  const activeSectionId = visibleSection?.sourceSectionId ?? menu.sections[0]?.id ?? '';

  const goToPage = (nextPageIndex: number) => {
    setPageIndex(Math.max(0, Math.min(maxPageIndex, nextPageIndex)));
  };

  const goToSection = (sectionId: string) => {
    const nextBookPageIndex = bookPages.findIndex((page) => page.sourceSectionId === sectionId);
    goToPage(nextBookPageIndex === -1 ? 1 : nextBookPageIndex + 1);
  };

  const unlockPageScroll = () => {
    if (!isTouchingBookRef.current) {
      return;
    }

    isTouchingBookRef.current = false;
    document.body.style.overflow = previousBodyOverflowRef.current;
    document.documentElement.style.overscrollBehavior = previousOverscrollRef.current;
  };

  useEffect(() => {
    const bookSurface = bookSurfaceRef.current;

    if (!bookSurface) {
      return undefined;
    }

    const preventGestureScroll = (event: globalThis.TouchEvent) => {
      if (isTouchingBookRef.current) {
        event.preventDefault();
      }
    };

    bookSurface.addEventListener('touchmove', preventGestureScroll, { passive: false });

    return () => {
      bookSurface.removeEventListener('touchmove', preventGestureScroll);
      unlockPageScroll();
    };
  }, []);

  const lockPageScrollForBookGesture = () => {
    if (isTouchingBookRef.current) {
      return;
    }

    isTouchingBookRef.current = true;
    previousBodyOverflowRef.current = document.body.style.overflow;
    previousOverscrollRef.current = document.documentElement.style.overscrollBehavior;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overscrollBehavior = 'none';
  };

  const resetTouch = () => {
    setTouchStart(null);
    setTouchDeltaX(0);
    unlockPageScroll();
  };

  const handleTouchMove = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (!touchStart) {
      return;
    }

    const touch = event.touches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      event.preventDefault();
    }

    setTouchDeltaX(Math.max(-72, Math.min(72, deltaX)));
  };

  const handleTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (!touchStart) {
      return;
    }

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;

    if (Math.abs(deltaX) > 54 && Math.abs(deltaX) > Math.abs(deltaY)) {
      goToPage(deltaX < 0 ? pageIndex + 1 : pageIndex - 1);
    }

    resetTouch();
  };

  return (
    <Box sx={{ display: 'grid', gap: 2.5 }}>
      <MenuNavigation
        sections={menu.sections}
        activeSectionId={activeSectionId}
        onSectionSelect={goToSection}
        onNext={() => goToPage(pageIndex + 1)}
        onPrevious={() => goToPage(pageIndex - 1)}
      />

      <Box
        ref={bookSurfaceRef}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          lockPageScrollForBookGesture();
          setTouchStart({ x: touch.clientX, y: touch.clientY });
          setTouchDeltaX(0);
        }}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={resetTouch}
        sx={{
          width: 'min(100%, 360px)',
          height: 540,
          mx: 'auto',
          mt: 2,
          filter: `drop-shadow(${shadows.book})`,
          touchAction: 'none',
          overscrollBehavior: 'contain',
          userSelect: 'none',
          overflow: 'hidden',
          WebkitUserSelect: 'none',
          '& *': {
            touchAction: 'none',
          },
        }}
      >
        <Box
          sx={{
            height: '100%',
            transform: `translateX(${touchDeltaX}px)`,
            transition: touchStart ? 'none' : 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {pageIndex === 0 && <MenuCover />}
          {pageIndex > 0 && pageIndex <= bookPages.length && visibleSection && (
            <MenuPage
              section={visibleSection}
              currency={menu.currency}
              pageNumber={pageIndex}
            />
          )}
          {pageIndex === maxPageIndex && <MenuCover back />}
        </Box>
      </Box>

      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: 'block', textAlign: 'center' }}
      >
        Swipe left or right, use the buttons, or jump to a category.
      </Typography>
    </Box>
  );
}
