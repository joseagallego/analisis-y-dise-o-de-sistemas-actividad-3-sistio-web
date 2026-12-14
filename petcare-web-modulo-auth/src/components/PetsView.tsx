import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { Pet, type PetFieldErrors, type PetInput } from '../types';
import { FormAlert } from './FormAlert';
import { TextAreaField } from './TextAreaField';
import { TextField } from './TextField';

export interface PetsViewProps {
  pets: Pet[];
  onUpdate: (petId: string, input: PetInput) => Promise<void>;
  registerHref: string;
}

/** Contenido de "Mis mascotas": consulta y actualización del perfil (RQF 02). */
export function PetsView({ pets, onUpdate, registerHref }: PetsViewProps) {
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <section className="account-section">
      <h1 className="account-title">Mis mascotas</h1>
      {pets.length === 0 ? <p className="empty-state">Aún no has registrado mascotas.</p> : null}
      {pets.map((pet) =>
        pet.id === editingId ? (
          <PetEditForm key={pet.id} pet={pet} onUpdate={onUpdate} onClose={() => setEditingId(null)} />
        ) : (
          <article key={pet.id} className="account-card" aria-label={pet.name}>
            <div>{pet.summary}</div>
            {pet.toJSON().clinicalHistory ? <div>{pet.toJSON().clinicalHistory}</div> : null}
            <div className="card-actions-row">
              <button type="button" className="btn-vet-pill" onClick={() => setEditingId(pet.id)}>
                Editar
              </button>
            </div>
          </article>
        ),
      )}
      <Link className="btn-vet-pill" to={registerHref}>
        Registrar otra mascota
      </Link>
    </section>
  );
}

interface PetEditFormProps {
  pet: Pet;
  onUpdate: PetsViewProps['onUpdate'];
  onClose: () => void;
}

function PetEditForm({ pet, onUpdate, onClose }: PetEditFormProps) {
  const [values, setValues] = useState<PetInput>(() => {
    const { name, species, age, breed, clinicalHistory, weight = '' } = pet.toJSON();
    return { name, species, age, breed, clinicalHistory, weight };
  });
  const [errors, setErrors] = useState<PetFieldErrors>({});
  const submit = useAsyncAction(async (input: PetInput) => {
    await onUpdate(pet.id, input);
    onClose();
  });

  const set = (field: keyof PetInput, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const found = Pet.validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    await submit.run(values);
  };

  return (
    <form className="account-card" onSubmit={handleSubmit} noValidate aria-label={`Editar a ${pet.name}`}>
      <TextField label="Nombre" value={values.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
      <TextField label="Tipo de Mascota" value={values.species} onChange={(e) => set('species', e.target.value)} error={errors.species} />
      <TextField label="Raza" value={values.breed} onChange={(e) => set('breed', e.target.value)} error={errors.breed} />
      <TextField label="Edad" inputMode="numeric" value={values.age} onChange={(e) => set('age', e.target.value.replace(/[^\d]/g, ''))} error={errors.age} />
      <TextField label="Peso (kg)" inputMode="decimal" value={values.weight ?? ''} onChange={(e) => set('weight', e.target.value.replace(',', '.').replace(/[^\d.]/g, ''))} error={errors.weight} />
      <TextAreaField label="Breve Historia Clínica" maxLength={500} value={values.clinicalHistory} onChange={(e) => set('clinicalHistory', e.target.value)} error={errors.clinicalHistory} />
      <FormAlert message={submit.error?.message} />
      <div className="card-actions-row">
        <button type="submit" className="btn-vet-pill" disabled={submit.isPending}>
          {submit.isPending ? 'Guardando…' : 'Guardar cambios'}
        </button>
        <button type="button" className="btn-vet-pill" onClick={onClose}>
          Descartar
        </button>
      </div>
    </form>
  );
}
