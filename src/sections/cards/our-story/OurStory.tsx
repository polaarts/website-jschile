'use client';

import React, { useState } from 'react';
import { OurStoryModal } from './OurStoryModal';
import { AnimatedButton } from '@/components/AnimatedButton';

export const OurStory = () => {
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
        Conoce Nuestra Historia
      </AnimatedButton>

      <OurStoryModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
