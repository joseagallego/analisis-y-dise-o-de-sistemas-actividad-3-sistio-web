import { IMAGES } from '../styles/assets';
import type { Reminder } from '../types';
import { ConfirmButton } from './ConfirmButton';
import { ImageSlot } from './ImageSlot';

export interface ReminderCardProps {
  reminder: Reminder;
  onEdit?: (reminder: Reminder) => void;
  onRemove?: (id: string) => void;
}

/** Tarjeta gris de recordatorio (reminder-figma-card) con editar y eliminar (RQF 07). */
export function ReminderCard({ reminder, onEdit, onRemove }: ReminderCardProps) {
  return (
    <article className="reminder-figma-card" aria-label={reminder.title}>
      <div className="driver-col" style={{ alignItems: 'flex-start' }}>
        <ImageSlot className="driver-avatar-slot" src={IMAGES.remindersBanner} alt="" />
        <div className="reminder-time-label">{reminder.time}</div>
      </div>
      <div className="reminder-right-col">
        <div className="transport-title">{reminder.title}</div>
        <div className="card-actions-row">
          {onEdit ? (
            <button type="button" className="btn-vet-pill" onClick={() => onEdit(reminder)}>
              Editar
            </button>
          ) : null}
          {onRemove ? <ConfirmButton label="Eliminar" confirmLabel="Confirmar eliminación" onConfirm={() => onRemove(reminder.id)} /> : null}
        </div>
      </div>
    </article>
  );
}
