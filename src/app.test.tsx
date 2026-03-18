import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './app';

describe('App', () => {
  it('renderiza o título', () => {
    render(<App />);
    expect(
      screen.getByText(/react \+ vite \+ vitest \+ tailwind/i),
    ).toBeInTheDocument();
  });
});
