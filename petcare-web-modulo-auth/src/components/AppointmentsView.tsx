import { useState } from 'react';
import type { Appointment, AppointmentInput, Veterinary } from '../types';
import { AppointmentForm } from './AppointmentForm';
import { ConfirmButton } from './ConfirmButton';

export interface AppointmentsViewProps {
  veterinaries: Veterinary[];
  appointments: Appointment[];
  initialVetId?: string;
  onBook: (input: AppointmentInput) => Promise<void>;
  onReschedule: (id: string, input: AppointmentInput) => Promise<void>;
  onCancel: (id: string) => void;
}

/** Contenido de "Mis citas": reservar, ver, reprogramar y cancelar (RQF 08). */
export function AppointmentsView({ veterinaries, appointments, initialVetId, onBook, onReschedule, onCancel }: AppointmentsViewProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const vetName = (id: string) => veterinaries.find((v) => v.id === id)?.name ?? 'Veterinaria';

  return (
    <section className="account-section">
      <h1 className="account-title">Mis citas</h1>
      <p className="empty-state">Las citas se guardan en este dispositivo; confírmalas por teléfono con la veterinaria.</p>
      {appointments.map((appointment) =>
        appointment.id === editingId ? (
          <AppointmentForm
            key={appointment.id}
            veterinaries={veterinaries}
            initial={appointment}
            onCancel={() => setEditingId(null)}
            onSubmit={async (input) => {
              await onReschedule(appointment.id, input);
              setEditingId(null);
            }}
          />
        ) : (
          <article key={appointment.id} className="account-card" aria-label={appointment.reason}>
            <div>{vetName(appointment.vetId)}</div>
            <div>
              {appointment.date} · {appointment.time}
            </div>
            <div>{appointment.reason}</div>
            <div className="card-actions-row">
              <button type="button" className="btn-vet-pill" onClick={() => setEditingId(appointment.id)}>
                Reprogramar
              </button>
              <ConfirmButton label="Cancelar cita" confirmLabel="Confirmar cancelación" onConfirm={() => onCancel(appointment.id)} />
            </div>
          </article>
        ),
      )}
      {editingId ? null : <AppointmentForm veterinaries={veterinaries} initialVetId={initialVetId} onSubmit={onBook} />}
    </section>
  );
}
