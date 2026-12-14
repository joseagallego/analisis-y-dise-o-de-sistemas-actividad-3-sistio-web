import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { VETERINARIES } from '../services/catalogData';
import { AppointmentsView } from './AppointmentsView';

const vet = VETERINARIES[1]!;
const appointment = { id: 'a1', ownerId: 'u1', vetId: vet.id, date: '2026-01-05', time: '10:00', reason: 'Control', createdAt: '' };
const noop = vi.fn().mockResolvedValue(undefined);

describe('AppointmentsView', () => {
  it('reserva en la veterinaria preseleccionada', async () => {
    const onBook = vi.fn().mockResolvedValue(undefined);
    render(<AppointmentsView veterinaries={VETERINARIES} appointments={[]} initialVetId={vet.id} onBook={onBook} onReschedule={noop} onCancel={vi.fn()} />);
    await userEvent.type(screen.getByLabelText('Fecha de la cita'), '2026-01-05');
    await userEvent.type(screen.getByLabelText('Motivo de la cita'), 'Vacuna');
    await userEvent.click(screen.getByRole('button', { name: 'Reservar' }));
    expect(onBook).toHaveBeenCalledWith({ vetId: vet.id, date: '2026-01-05', time: '09:00', reason: 'Vacuna' });
  });

  it('cancela tras confirmar', async () => {
    const onCancel = vi.fn();
    render(<AppointmentsView veterinaries={VETERINARIES} appointments={[appointment]} onBook={noop} onReschedule={noop} onCancel={onCancel} />);
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar cita' }));
    await userEvent.click(screen.getByRole('button', { name: 'Confirmar cancelación' }));
    expect(onCancel).toHaveBeenCalledWith('a1');
  });
});
