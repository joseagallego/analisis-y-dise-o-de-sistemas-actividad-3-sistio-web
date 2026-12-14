import { useState, type FormEvent } from 'react';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { Money, VeterinarySearch, type AppointmentInput, type Veterinary } from '../types';
import { FormAlert } from './FormAlert';

export interface AppointmentFormProps {
  veterinaries: Veterinary[];
  onSubmit: (input: AppointmentInput) => Promise<void>;
  initialVetId?: string;
  /** Si se indica, el formulario reprograma esa cita. */
  initial?: AppointmentInput;
  onCancel?: () => void;
}

/** Formulario para reservar o reprogramar una cita (RQF 08). */
export function AppointmentForm({ veterinaries, onSubmit, initialVetId, initial, onCancel }: AppointmentFormProps) {
  const [vetId, setVetId] = useState(initial?.vetId ?? initialVetId ?? '');
  const [date, setDate] = useState(initial?.date ?? '');
  const [time, setTime] = useState(initial?.time ?? '09:00');
  const [reason, setReason] = useState(initial?.reason ?? '');
  const submit = useAsyncAction(async (input: AppointmentInput) => {
    await onSubmit(input);
    if (!initial) {
      setDate('');
      setReason('');
    }
  });
  const vet = veterinaries.find((v) => v.id === vetId) ?? veterinaries[0];

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await submit.run({ vetId: vet?.id ?? '', date, time, reason });
  };

  return (
    <form className="account-card" onSubmit={handleSubmit} noValidate aria-label={initial ? 'Reprogramar cita' : 'Reservar cita'}>
      <select className="figma-input" aria-label="Veterinaria" value={vet?.id ?? ''} onChange={(e) => setVetId(e.target.value)}>
        {veterinaries.map((v) => (
          <option key={v.id} value={v.id}>
            {v.name}
          </option>
        ))}
      </select>
      {vet ? (
        <div>
          {VeterinarySearch.scheduleLabel(vet)} · Consulta: {Money.format(vet.consultPrice)}
        </div>
      ) : null}
      <input type="date" className="figma-input" aria-label="Fecha de la cita" value={date} onChange={(e) => setDate(e.target.value)} />
      <input type="time" className="figma-input" aria-label="Hora de la cita" value={time} onChange={(e) => setTime(e.target.value)} />
      <input className="figma-input" aria-label="Motivo de la cita" placeholder="Motivo (ej: control de Bruno)" value={reason} onChange={(e) => setReason(e.target.value)} />
      <FormAlert message={submit.error?.message} />
      <div className="card-actions-row">
        <button type="submit" className="btn-vet-pill" disabled={submit.isPending}>
          {initial ? 'Guardar cambios' : 'Reservar'}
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
