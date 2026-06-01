import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import HomePage from '@/app/page';

// Mock next/font/google
vi.mock('next/font/google', () => ({
  Inter: () => ({ variable: '--font-inter' }),
  Playfair_Display: () => ({ variable: '--font-playfair' }),
}));

describe('HomePage', () => {
  it('renders headline', () => {
    render(<HomePage />);
    expect(screen.getByText(/Move to the Philippines/i)).toBeInTheDocument();
  });

  it('renders CTA buttons', () => {
    render(<HomePage />);
    expect(screen.getByText(/Find Properties/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Explore Cities/i).length).toBeGreaterThan(0);
  });
});
