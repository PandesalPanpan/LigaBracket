import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import ShareCard from '../ShareCard';

describe('ShareCard', () => {
  it('renders the public live URL based on slug', () => {
    render(<ShareCard slug="abc1234567" tournamentName="Spring Open" />);
    expect(screen.getByText(/\/live\/abc1234567/)).toBeInTheDocument();
  });

  it('copies URL to clipboard on click', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(<ShareCard slug="abc1234567" tournamentName="Spring Open" />);
    await userEvent.click(screen.getByRole('button', { name: /copy/i }));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('/live/abc1234567'));
  });
});
