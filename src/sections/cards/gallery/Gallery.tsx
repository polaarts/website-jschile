'use client';

import React, { useState } from 'react';
import { GalleryModal } from './GalleryModal';
import { AnimatedButton } from '@/components/AnimatedButton';

export const Gallery = () => {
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
        }}
      >
        Revive los Momentos
      </AnimatedButton>

      <GalleryModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
