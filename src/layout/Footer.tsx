'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import GitHubIcon from '@mui/icons-material/GitHub';
import MailIcon from '@mui/icons-material/Mail';
import Link from '@mui/material/Link';

const Footer = () => {
  return (
    <Box
      id='contacto'
      component='footer'
      sx={{
        bgcolor: 'transparent',
        color: '#FFFFFF',
        py: { xs: 2, md: 3 },
        px: { xs: 0, md: 0 },
        borderRadius: 0,
        borderTop: '1px solid rgba(255,255,255,0.14)',
        display: 'flex',
        flexDirection: { xs: 'column', lg: 'row' },
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: { xs: 1.5, md: 2 },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <Typography
          sx={{
            fontWeight: 950,
            color: '#F0DB4F',
            fontSize: { xs: '1rem', md: '1.2rem' },
            letterSpacing: '-0.04em',
          }}
        >
          JavaScript
        </Typography>
        <Typography
          sx={{
            fontWeight: 950,
            color: '#FFFFFF',
            fontSize: { xs: '1rem', md: '1.2rem' },
            letterSpacing: '-0.04em',
          }}
        >
          Chile
        </Typography>
      </Box>

      <Typography
        variant='body2'
        sx={{
          fontWeight: 500,
          color: 'rgba(255,255,255,0.7)',
          fontSize: '0.8rem',
        }}
      >
        Comunidad de JavaScript • Desde 2013
      </Typography>

      <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
        <IconButton 
          size='small'
          href='https://github.com/jschile'
          target='_blank'
          rel='noopener noreferrer'
          component='a'
          sx={{ color: 'rgba(255,255,255,0.8)', '&:hover': { color: '#F0DB4F' } }}
        >
          <GitHubIcon sx={{ fontSize: 18 }} />
        </IconButton>
        <IconButton 
          size='small'
          href='https://linkedin.com/company/jscriptchile'
          target='_blank'
          rel='noopener noreferrer'
          component='a'
          sx={{ color: 'rgba(255,255,255,0.8)', '&:hover': { color: '#F0DB4F' } }}
        >
          <LinkedInIcon sx={{ fontSize: 18 }} />
        </IconButton>
        <IconButton 
          size='small'
          href='https://twitter.com/jscriptchile'
          target='_blank'
          rel='noopener noreferrer'
          component='a'
          sx={{ color: 'rgba(255,255,255,0.8)', '&:hover': { color: '#F0DB4F' } }}
        >
          <TwitterIcon sx={{ fontSize: 18 }} />
        </IconButton>
        <IconButton 
          size='small'
          href='mailto:contacto@jschile.org'
          component='a'
          sx={{ color: 'rgba(255,255,255,0.8)', '&:hover': { color: '#F0DB4F' } }}
        >
          <MailIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>

      <Typography
        variant='caption'
        sx={{
          fontWeight: 500,
          color: 'rgba(255,255,255,0.55)',
          fontSize: '0.7rem',
          textAlign: { xs: 'center', lg: 'right' },
        }}
      >
        © 2026 JavaScript Chile • Desarrollado por{' '}
        <Link
          href='https://www.armandorivasv.dev/'
          target='_blank'
          rel='noopener noreferrer'
          color='rgba(255,255,255,0.72)'
          underline='hover'
        >
          ArmandoRivasV
        </Link>
      </Typography>
    </Box>
  );
};

export default Footer;
