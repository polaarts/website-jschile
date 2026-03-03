'use client';

import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Link from 'next/link';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import { AnimatedButton } from '@/components/AnimatedButton';
import { CommunityJoinModal } from '@/components/CommunityJoinModal';
import { CallForSpeakerModalForm } from '@/sections/cards/call-for-speaker/CallForSpeakerModal';
import { OurStoryModal } from '@/sections/cards/our-story/OurStoryModal';
import { CodeOfConductModal } from '@/sections/cards/code-of-conduct/CodeOfConductModal';
import { GalleryModal } from '@/sections/cards/gallery/GalleryModal';

const DRAWER_WIDTH = 250;

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isCommunityModalOpen, setIsCommunityModalOpen] = React.useState(false);
  const [isSpeakerModalOpen, setIsSpeakerModalOpen] = React.useState(false);
  const [isStoryModalOpen, setIsStoryModalOpen] = React.useState(false);
  const [isValuesModalOpen, setIsValuesModalOpen] = React.useState(false);
  const [isMomentsModalOpen, setIsMomentsModalOpen] = React.useState(false);

  const navLinks = [
    {
      label: 'Envía tu Propuesta',
      onClick: () => setIsSpeakerModalOpen(true),
    },
    {
      label: 'Conoce Nuestra Historia',
      onClick: () => setIsStoryModalOpen(true),
    },
    {
      label: 'Lee Nuestros Valores',
      onClick: () => setIsValuesModalOpen(true),
    },
    {
      label: 'Revive los Momentos',
      onClick: () => setIsMomentsModalOpen(true),
    },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const drawer = (
    <Box
      sx={{
        textAlign: 'center',
        bgcolor: '#0B0B0B',
        height: '100%',
        color: 'white',
        pt: 4,
      }}
    >
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center', gap: 0.5 }}>
        <Typography
          sx={{
            fontWeight: 950,
            color: '#F0DB4F',
            fontSize: '1rem',
            letterSpacing: '-0.04em',
          }}
        >
          JavaScript
        </Typography>
        <Typography
          sx={{
            fontWeight: 950,
            color: 'white',
            fontSize: '1rem',
            letterSpacing: '-0.04em',
          }}
        >
          Chile
        </Typography>
      </Box>
      <List>
        {navLinks.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton
              onClick={() => {
                item.onClick();
                setMobileOpen(false);
              }}
              sx={{ textAlign: 'center' }}
            >
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  color: '#FFFFFF',
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box sx={{ mt: 4 }}>
        <AnimatedButton
          onClick={() => setIsCommunityModalOpen(true)}
          variant='contained'
          hoverColor='rgba(240, 219, 79, 0.12)'
          disableElevation
          sx={{
            fontWeight: 700,
            px: 3,
            py: 1,
            borderRadius: 2,
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            color: '#FFFFFF',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: 'rgba(240, 219, 79, 0.12)',
              color: '#F0DB4F',
              borderColor: 'rgba(240, 219, 79, 0.6)',
              boxShadow: 'none',
            },
          }}
        >
          Unirse a la Comunidad
        </AnimatedButton>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position='sticky'
        color='transparent'
        elevation={0}
        sx={{
          top: 0,
          zIndex: 1100,
          borderBottom: '2px solid rgba(255,255,255,0.15)',
          bgcolor: 'rgba(25, 25, 25, 0.6)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          py: 1,
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)',
        }}
      >
        <Container maxWidth={false}>
          <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Link href='/' style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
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
                      color: 'white',
                      fontSize: { xs: '1rem', md: '1.2rem' },
                      letterSpacing: '-0.04em',
                    }}
                  >
                    Chile
                  </Typography>
                </Box>
              </Link>
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
              {navLinks.map((item) => (
                <Button
                  key={item.label}
                  onClick={item.onClick}
                  sx={{
                    color: '#FFFFFF',
                    fontWeight: 700,
                    textTransform: 'none',
                    borderRadius: 999,
                    px: 2,
                    py: 1,
                    '&:hover': {
                      color: '#F0DB4F',
                      bgcolor: 'rgba(240, 219, 79, 0.12)',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>

            {/* Action Buttons & Mobile Menu Toggle */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <AnimatedButton
                onClick={() => setIsCommunityModalOpen(true)}
                variant='contained'
                hoverColor='rgba(240, 219, 79, 0.12)'
                disableElevation
                sx={{
                  display: { xs: 'none', sm: 'block' },
                  fontWeight: 700,
                  px: 3,
                  py: 1,
                  borderRadius: 2,
                  fontSize: '0.95rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  boxShadow: 'none',
                  '&:hover': {
                    backgroundColor: 'rgba(240, 219, 79, 0.12)',
                    color: '#F0DB4F',
                    borderColor: 'rgba(240, 219, 79, 0.6)',
                    boxShadow: 'none',
                  },
                }}
              >
                Unirse a la Comunidad
              </AnimatedButton>

              <IconButton
                color='inherit'
                aria-label='abrir menú'
                edge='start'
                onClick={handleDrawerToggle}
                sx={{ display: { md: 'none' }, color: 'white' }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <nav>
        <Drawer
          variant='temporary'
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: DRAWER_WIDTH,
              bgcolor: '#0B0B0B',
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>

      <CommunityJoinModal
        open={isCommunityModalOpen}
        onClose={() => setIsCommunityModalOpen(false)}
      />
      <CallForSpeakerModalForm
        open={isSpeakerModalOpen}
        onClose={() => setIsSpeakerModalOpen(false)}
      />
      <OurStoryModal
        open={isStoryModalOpen}
        onClose={() => setIsStoryModalOpen(false)}
      />
      <CodeOfConductModal
        open={isValuesModalOpen}
        onClose={() => setIsValuesModalOpen(false)}
      />
      <GalleryModal
        open={isMomentsModalOpen}
        onClose={() => setIsMomentsModalOpen(false)}
      />
    </>
  );
};

export default Navbar;
