import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConfirmButton } from './ConfirmButton';

describe('ConfirmButton', () => {
  it('pide confirmar antes de ejecutar la acción', async () => {
    const onConfirm = vi.fn();
    render(<ConfirmButton label="Eliminar" confirmLabel="Confirmar eliminación" onConfirm={onConfirm} />);
    await userEvent.click(screen.getByRole('button', { name: 'Eliminar' }));
    expect(onConfirm).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Confirmar eliminación' }));
    expect(onConfirm).toHaveBeenCalledOnce();
  });
});
