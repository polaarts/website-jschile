'use client';

import React, { useState } from 'react';
import { CodeOfConductModal } from './CodeOfConductModal';
import { AnimatedButton } from '@/components/AnimatedButton';

export const CodeOfConduct = () => {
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
        Lee Nuestros Valores
      </AnimatedButton>

      <CodeOfConductModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};
