import { useState, type FormEvent } from 'react';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { IMAGES } from '../styles/assets';
import type { ReminderInput } from '../types';
import { FormAlert } from './FormAlert';
import { ImageSlot } from './ImageSlot';

export interface ReminderFormProps {
  date: string;
  onSubmit: (input: ReminderInput) => Promise<void>;
  /** Si se indica, el formulario edita ese recordatorio (permite cambiar la fecha). */
  initial?: ReminderInput;
  onCancel?: () => void;
}

/** Tarjeta "Agregar Recordatorio" del prototipo, convertida en formulario para crear o editar (RQF 07). */
export function ReminderForm({ date, onSubmit, initial, onCancel }: ReminderFormProps) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [time, setTime] = useState(initial?.time ?? '09:00');
  const [day, setDay] = useState(initial?.date ?? date);
  const submit = useAsyncAction(onSubmit);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await submit.run({ date: initial ? day : date, time, title });
  };

  return (
    <form className="reminder-figma-card" onSubmit={handleSubmit} noValidate aria-label={initial ? 'Editar recordatorio' : 'Agregar recordatorio'}>
      <div className="driver-col" style={{ alignItems: 'flex-start' }}>
        <ImageSlot className="driver-avatar-slot" src={IMAGES.remindersBanner} alt="" />
        <label className="sr-only" htmlFor="reminder-time">
          Hora
        </label>
        <input id="reminder-time" type="time" className="figma-input" style={{ height: 30, fontSize: '0.66rem', padding: '0 6px' }} value={time} onChange={(e) => setTime(e.target.value)} />
      </div>
      <div className="reminder-right-col">
        <label className="sr-only" htmlFor="reminder-title">
          Descripción del recordatorio
        </label>
        <input
          id="reminder-title"
          className="figma-input"
          style={{ height: 34, fontSize: '0.7rem' }}
          placeholder="Ej: Cita Veterinaria Bruno en veterinaria Perritos"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {initial ? (
          <input type="date" className="figma-input" aria-label="Fecha" style={{ height: 34, fontSize: '0.7rem' }} value={day} onChange={(e) => setDay(e.target.value)} />
        ) : null}
        <FormAlert message={submit.error?.message} />
        <button type="submit" className="btn-vet-pill" style={{ padding: '6px 18px' }} disabled={submit.isPending}>
          {submit.isPending ? 'Guardando…' : initial ? 'Guardar cambios' : 'Agregar Recordatorio'}
        </button>
        {onCancel ? (
          <button type="button" className="btn-vet-pill" onClick={onCancel}>
            Descartar
          </button>
        ) : null}
      </div>
    </form>
  );
}
