import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Staff from '@/sections/staff/Staff';
import { HeroInfo } from '@/sections/hero/HeroInfo';
import { HeroNextEvent } from '@/sections/hero/HeroNextEvent';

const bentoCellSx = {
  transition: 'transform 0.2s ease, filter 0.2s ease',
  '&:hover': {
    transform: 'scale(1.01)',
    filter: 'brightness(1.02)',
  },
};

export default function Home() {
  return (
    <Container
      component='main'
      maxWidth='xl'
      sx={{ px: { xs: 2, sm: 4, md: 8, lg: 12 }, py: { xs: 3, md: 5 } }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
          gap: 2.5,
        }}
      >
        <Box
          id='hero'
          sx={{
            ...bentoCellSx,
            gridColumn: { xs: 'span 1', sm: 'span 2', lg: 'span 3' },
            gridRow: { lg: 'span 2' },
            minHeight: { xs: 360, md: 460 },
          }}
        >
          <HeroInfo />
        </Box>

        <Box
          id='upcoming-events'
          sx={{
            ...bentoCellSx,
            gridColumn: { xs: 'span 1', sm: 'span 2', lg: 'span 1' },
            gridRow: { lg: 'span 2' },
          }}
        >
          <HeroNextEvent />
        </Box>

        <Box
          id='staff'
          sx={{
            gridColumn: { xs: 'span 1', sm: 'span 2', lg: 'span 4' },
          }}
        >
          <Staff />
        </Box>
      </Box>
    </Container>
  );
}
