'use client';

import React, { useState } from 'react';
import { CallForSpeakerModalForm } from './CallForSpeakerModal';
import { AnimatedButton } from '@/components/AnimatedButton';

export const CallForSpeaker = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <AnimatedButton
        variant='contained'
        fullWidth
        onClick={() => setIsModalOpen(true)}
        sx={{
          width: '100%',
          height: '100%',
          minHeight: 80,
          borderRadius: '999px',
          px: 3,
          py: 3,
          fontSize: { xs: '1rem', md: '1.05rem' },
        }}
      >
        Envía tu Propuesta
      </AnimatedButton>

      <CallForSpeakerModalForm
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};
