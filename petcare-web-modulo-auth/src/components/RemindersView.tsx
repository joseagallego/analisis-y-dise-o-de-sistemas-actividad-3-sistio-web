import { useMemo, useState } from 'react';
import { IMAGES } from '../styles/assets';
import { MonthCalendar, type Reminder, type ReminderInput } from '../types';
import { ImageSlot } from './ImageSlot';
import { ReminderCalendar } from './ReminderCalendar';
import { ReminderCard } from './ReminderCard';
import { ReminderForm } from './ReminderForm';

export interface RemindersViewProps {
  reminders: Reminder[];
  onAdd: (input: ReminderInput) => Promise<void>;
  onUpdate?: (id: string, input: ReminderInput) => Promise<void>;
  onRemove?: (id: string) => void;
  /** Fecha inicial (inyectable para pruebas). */
  today?: Date;
}

/** Contenido de "Calendario y Recordatorios" (calendario.html — HU 06). */
export function RemindersView({ reminders, onAdd, onUpdate, onRemove, today }: RemindersViewProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [initialDay] = useState(() => today ?? new Date());
  const [calendar, setCalendar] = useState(() => MonthCalendar.fromDate(initialDay));
  const [selectedDate, setSelectedDate] = useState(() => MonthCalendar.toIso(initialDay));
  const markedDates = useMemo(() => reminders.map((r) => r.date), [reminders]);
  const ofDay = reminders.filter((r) => r.date === selectedDate);

  return (
    <>
      <section className="transport-banner">
        <div className="transport-banner-title">
          Calendario y<br />
          Recordatorios
        </div>
        <ImageSlot className="cal-banner-pet" src={IMAGES.remindersBanner} alt="Mascota en el baño" />
      </section>
      <section style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <ReminderCalendar
          calendar={calendar}
          selectedDate={selectedDate}
          markedDates={markedDates}
          onSelect={setSelectedDate}
          onPrevious={() => setCalendar((c) => c.previous())}
          onNext={() => setCalendar((c) => c.next())}
        />
        <div className="reminder-list" aria-label="Recordatorios del día">
          {ofDay.map((reminder) =>
            onUpdate && reminder.id === editingId ? (
              <ReminderForm
                key={reminder.id}
                date={reminder.date}
                initial={reminder}
                onCancel={() => setEditingId(null)}
                onSubmit={async (input) => {
                  await onUpdate(reminder.id, input);
                  setEditingId(null);
                  // Si cambió la fecha, el calendario sigue al recordatorio.
                  setSelectedDate(input.date);
                  setCalendar(MonthCalendar.fromDate(new Date(`${input.date}T00:00`)));
                }}
              />
            ) : (
              <ReminderCard key={reminder.id} reminder={reminder} onEdit={onUpdate ? (r) => setEditingId(r.id) : undefined} onRemove={onRemove} />
            ),
          )}
        </div>
        {ofDay.some((r) => r.id === editingId) ? null : <ReminderForm key={selectedDate} date={selectedDate} onSubmit={onAdd} />}
      </section>
    </>
  );
}
