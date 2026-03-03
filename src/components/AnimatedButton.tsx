'use client';

import * as React from 'react';
import Button, { ButtonProps } from '@mui/material/Button';

type AnimatedButtonProps = ButtonProps & {
  hoverColor?: string;
  target?: string;
  rel?: string;
};

export const AnimatedButton = ({
  children,
  hoverColor = '#F0DB4F',
  sx,
  ...props
}: AnimatedButtonProps) => {
  return (
    <Button
      {...props}
      sx={[
        {
          backgroundColor: '#111111',
          color: '#F0DB4F',
          border: '2px solid #F0DB4F',
          boxShadow: '0 0 0 1px rgba(240, 219, 79, 0.2)',
          transition: 'all 0.2s ease',
          transform: 'scale(1)',
          '&:hover': {
            backgroundColor: hoverColor,
            color: '#000000',
            borderColor: '#000000',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.22)',
            transform: 'scale(1.02)',
          },
          '&:focus-visible': {
            outline: '2px solid #F0DB4F',
            outlineOffset: 2,
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Button>
  );
};
