import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import BoltIcon from '@mui/icons-material/Bolt';
import {
  CalendarDaysIcon,
  MapPinIcon,
  TicketIcon,
} from '@heroicons/react/24/solid';
import { AnimatedButton } from '@/components/AnimatedButton';

export const HeroNextEvent = () => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
      }}
    >
      <CardContent
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 3,
        }}
      >
        <Typography
          variant='overline'
          sx={{
            fontWeight: 800,
            color: '#000',
            mb: 1.5,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            letterSpacing: '0.1em',
            fontSize: '0.8rem',
          }}
        >
          <Box
            component='span'
            sx={{ color: 'primary.main', fontSize: '1.2rem' }}
          >
            <BoltIcon />
          </Box>{' '}
          PRÓXIMOS EVENTOS
        </Typography>
        <Typography
          variant='body1'
          sx={{
            fontWeight: 600,
            fontSize: '1rem',
            lineHeight: 1.45,
          }}
        >
          ¿Listo para aprender, conectar y crecer? Descubre nuestros próximos
          eventos y súmate a la comunidad.
        </Typography>

        <Stack spacing={1.5}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              color: 'text.secondary',
              fontSize: '0.9rem',
              fontWeight: 600,
            }}
          >
            <CalendarDaysIcon width={16} height={16} />
            Próximas fechas publicadas en Luma
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              color: 'text.secondary',
              fontSize: '0.9rem',
              fontWeight: 600,
            }}
          >
            <MapPinIcon width={16} height={16} />
            Meetups y actividades en Chile
          </Box>
        </Stack>
      </CardContent>
      <CardActions
        sx={{
          width: '100%',
          px: { xs: 3, md: 4 },
          pb: { xs: 3, md: 4 },
          pt: { xs: 2, md: 2.5 },
          mt: 'auto',
          borderTop: '1px solid',
          borderColor: 'grey.200',
        }}
      >
        <AnimatedButton
          variant='contained'
          fullWidth
          hoverColor='#2A2A2A'
          sx={{
            width: '100%',
            py: 2,
            borderRadius: '16px',
            bgcolor: '#1A1A1A',
            color: '#FFFFFF',
            border: '1px solid #343434',
            boxShadow: 'none',
            '&:hover': {
              color: '#FFFFFF',
              borderColor: '#4A4A4A',
            },
          }}
          href='https://luma.com/jschile'
          target='_blank'
        >
          <Box component='span' sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
            <TicketIcon width={18} height={18} />
            Ver próximos eventos
          </Box>
        </AnimatedButton>
      </CardActions>
    </Card>
  );
};
