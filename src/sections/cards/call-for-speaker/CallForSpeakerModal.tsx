import React from 'react';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { MegaphoneIcon, RocketLaunchIcon } from '@heroicons/react/24/solid';
import { AnimatedButton } from '@/components/AnimatedButton';

interface CallForSpeakerModalProps {
  open: boolean;
  onClose: () => void;
}

const modalStyle = {
  position: 'absolute' as const,
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '95%', sm: 500, md: 600 },
  maxHeight: '90vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  borderRadius: 2,
  boxShadow: 24,
  p: { xs: 4, sm: 6 },
  display: 'flex',
  flexDirection: 'column',
  outline: 'none',
  scrollbarWidth: 'thin',
  scrollbarColor: 'rgba(0,0,0,0.35) transparent',
  '&::-webkit-scrollbar': {
    width: '10px',
  },
  '&::-webkit-scrollbar-track': {
    background: 'transparent',
  },
  '&::-webkit-scrollbar-thumb': {
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: '12px',
    border: '2px solid transparent',
    backgroundClip: 'content-box',
  },
  '&::-webkit-scrollbar-thumb:hover': {
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
};

export const CallForSpeakerModalForm: React.FC<CallForSpeakerModalProps> = ({
  open,
  onClose,
}) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby='call-for-speaker-modal-title'
      aria-describedby='call-for-speaker-modal-description'
      disableScrollLock
    >
      <Box sx={modalStyle}>
        <IconButton
          onClick={onClose}
          sx={{ position: 'absolute', right: 16, top: 16 }}
          aria-label='Cerrar modal'
        >
          <CloseIcon />
        </IconButton>

        <Typography
          id='call-for-speaker-modal-title'
          variant='h4'
          component='h2'
          fontWeight='bold'
          gutterBottom
          sx={{
            pr: 3,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <MegaphoneIcon width={28} height={28} />
          Postular como Speaker
        </Typography>

        <Typography
          variant='body1'
          color='text.secondary'
          sx={{ mb: 4, lineHeight: 1.6 }}
        >
          Próximamente abriremos el Call for Speakers para nuestro próximo evento. 
          ¡Mantente atento a nuestras redes sociales para más información!
          <Box component='span' sx={{ display: 'inline-flex', ml: 1, verticalAlign: 'middle' }}>
            <RocketLaunchIcon width={18} height={18} />
          </Box>
        </Typography>

        <AnimatedButton
          variant='contained'
          color='secondary'
          fullWidth
          onClick={onClose}
          sx={{ mt: 2 }}
        >
          Entendido
        </AnimatedButton>
      </Box>
    </Modal>
  );
};
