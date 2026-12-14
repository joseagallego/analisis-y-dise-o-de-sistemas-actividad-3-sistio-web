import { render, screen } from '@testing-library/react';
import { ReminderCard } from './ReminderCard';

describe('ReminderCard', () => {
  it('muestra hora y descripción', () => {
    render(<ReminderCard reminder={{ id: 'r1', ownerId: 'u1', date: '2026-01-06', time: '09:00', title: 'Cita Veterinaria Bruno', createdAt: '' }} />);
    expect(screen.getByText('09:00')).toBeInTheDocument();
    expect(screen.getByRole('article', { name: 'Cita Veterinaria Bruno' })).toBeInTheDocument();
  });
});
