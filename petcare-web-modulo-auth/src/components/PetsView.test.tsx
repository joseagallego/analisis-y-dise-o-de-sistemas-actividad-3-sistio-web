import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Pet } from '../types';
import { PetsView } from './PetsView';

const pet = new Pet({ id: 'p1', ownerId: 'u1', name: 'Bruno', species: 'Perro', age: '4', breed: 'Labrador', clinicalHistory: '', createdAt: '' });

describe('PetsView', () => {
  it('muestra el perfil y permite actualizar el peso', async () => {
    const onUpdate = vi.fn().mockResolvedValue(undefined);
    render(
      <MemoryRouter>
        <PetsView pets={[pet]} onUpdate={onUpdate} registerHref="/mascota" />
      </MemoryRouter>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Editar' }));
    await userEvent.type(screen.getByLabelText('Peso (kg)'), '22,5');
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    expect(onUpdate).toHaveBeenCalledWith('p1', expect.objectContaining({ name: 'Bruno', weight: '22.5' }));
  });
});
