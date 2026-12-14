import { useState } from 'react';
import { Money, type TransportOption } from '../types';
import { ConfirmButton } from './ConfirmButton';
import { ImageSlot } from './ImageSlot';

export interface TransportCardProps {
  option: TransportOption;
  requested: boolean;
  onRequest: (optionId: string, withCrate: boolean) => void;
  /** La solicitud vigente incluye guacal. */
  withCrate?: boolean;
  onCancel?: (optionId: string) => void;
}

/** Tarjeta de transporte (transport-card) con botón "Solicitar" (HU 04). */
export function TransportCard({ option, requested, onRequest, withCrate = false, onCancel }: TransportCardProps) {
  const [wantsCrate, setWantsCrate] = useState(false);
  const offersCrate = option.amenities.includes('Guacal');
  return (
    <article className="transport-card" aria-label={option.description}>
      <div className="transport-card-main">
        <div className="driver-col">
          <ImageSlot className="driver-avatar-slot" src={option.driverImage} alt={option.driverName} />
          <div className="food-rating-row">
            {option.rating.toFixed(1)} <span>★★★★★</span>
          </div>
        </div>
        <div className="transport-mid-col">
          <div className="transport-title">{option.description}</div>
          <div className="food-price-pill">Desde {Money.format(option.priceFrom)}</div>
          {offersCrate ? (
            <label className="crate-option">
              <input type="checkbox" checked={requested ? withCrate : wantsCrate} disabled={requested} onChange={(e) => setWantsCrate(e.target.checked)} />
              Incluir guacal
            </label>
          ) : (
            <span className="crate-option">Sin guacal disponible</span>
          )}
          <button type="button" className="btn-vet-pill" disabled={requested} onClick={() => onRequest(option.id, offersCrate && wantsCrate)}>
            {requested ? '✓ Solicitado' : 'Solicitar'}
          </button>
          {requested && onCancel ? <ConfirmButton label="Cancelar solicitud" confirmLabel="Confirmar cancelación" onConfirm={() => onCancel(option.id)} /> : null}
        </div>
        <ImageSlot className="transport-vehicle-slot" src={option.vehicleImage} alt={option.vehicle === 'van' ? 'Vehículo van' : 'Motocicleta'} />
      </div>
      <div className="transport-amenities">{option.amenities.join(', ')}</div>
    </article>
  );
}
