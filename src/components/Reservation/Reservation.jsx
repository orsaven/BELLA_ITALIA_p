import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import useModal from '../../hooks/useModal.js';
import {
  OPENING_HOURS,
  RESERVATION_STEP,
  formatClock,
  formatReservationDate,
  getReservationDateRange,
  getReservationWindow,
  parseClock,
} from '../../openingHours.js';
import './Reservation.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  guests: '2',
  date: '',
  time: '',
};

function guestLabel(count) {
  if (count === 1) return '1 osoba';
  return `${count} ${count < 5 ? 'osoby' : 'osób'}`;
}

function validateReservation(formData, now) {
  const errors = {};

  const name = formData.name.trim();
  if (!name) {
    errors.name = 'Imię i nazwisko są wymagane.';
  } else if (name.split(/\s+/).length < 2) {
    errors.name = 'Podaj imię i nazwisko, np. Jan Testowy.';
  }

  const phone = formData.phone.replace(/[\s()-]/g, '');
  if (!phone) {
    errors.phone = 'Numer telefonu jest wymagany.';
  } else if (!/^(?:\+48)?[0-9]{9}$/.test(phone)) {
    errors.phone = 'Wpisz 9 cyfr. Możesz dodać prefiks +48.';
  }

  const email = formData.email.trim();
  if (!email) {
    errors.email = 'Adres e-mail jest wymagany.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Wpisz adres w formacie gosc@example.test.';
  }

  const dateRange = getReservationDateRange(now);
  if (!formData.date) {
    errors.date = 'Wybierz datę rezerwacji.';
  } else if (formData.date < dateRange.min) {
    errors.date = 'Wybierz dzisiejszą lub późniejszą datę.';
  } else if (formData.date > dateRange.max) {
    errors.date = 'Wybierz datę w ciągu najbliższych 6 miesięcy.';
  }

  if (errors.date) return errors;

  const reservationWindow = getReservationWindow(formData.date, now);
  const time = parseClock(formData.time);
  if (!reservationWindow) {
    errors.date = 'Na ten dzień nie ma dostępnych godzin. Wybierz inną datę.';
  } else if (time === null) {
    errors.time = 'Wybierz godzinę rezerwacji.';
  } else if (time < reservationWindow.min || time > reservationWindow.max) {
    errors.time = `Wybierz godzinę od ${formatClock(reservationWindow.min)} do ${formatClock(reservationWindow.max)}.`;
  } else if (time % RESERVATION_STEP !== 0) {
    errors.time = 'Wybierz pełny kwadrans, np. 18:15.';
  }

  return errors;
}

export default function Reservation() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const now = new Date();
  const dateRange = getReservationDateRange(now);
  const dateIsAllowed = formData.date >= dateRange.min && formData.date <= dateRange.max;
  const reservationWindow = dateIsAllowed ? getReservationWindow(formData.date, now) : null;
  const availableTimes = reservationWindow ? Array.from(
    { length: (reservationWindow.max - reservationWindow.min) / RESERVATION_STEP + 1 },
    (_, index) => formatClock(reservationWindow.min + index * RESERVATION_STEP),
  ) : [];

  function getTimeHint() {
    if (reservationWindow) {
      const { min, max } = reservationWindow;
      if (min === max) return `Ostatni dostępny termin to ${formatClock(max)}.`;
      return `Godziny od ${formatClock(min)} do ${formatClock(max)}, co ${RESERVATION_STEP} minut.`;
    }
    if (!dateIsAllowed) return 'Najpierw wybierz datę.';
    return 'Na ten dzień nie ma dostępnych godzin.';
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => {
      const next = { ...previous, [name]: value };
      if (name === 'date') next.time = '';
      return next;
    });

    if (errors[name] || (name === 'date' && errors.time)) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[name];
        if (name === 'date') delete next.time;
        return next;
      });
    }
  }

  function handleCloseModal() {
    setSubmitted(false);
    setFormData(INITIAL_FORM);
    setErrors({});
  }

  const modalRef = useModal(submitted, handleCloseModal);

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateReservation(formData, new Date());
    const firstError = ['date', 'time', 'name', 'email', 'phone'].find((name) => validationErrors[name]);
    setErrors(validationErrors);

    if (firstError) {
      const firstField = event.currentTarget.elements.namedItem(firstError);
      requestAnimationFrame(() => firstField?.focus());
      return;
    }

    setSubmitted(true);
  }

  function fieldProps(name, hintId) {
    const invalid = Boolean(errors[name]);
    const description = [hintId, invalid && `reservation-${name}-error`].filter(Boolean).join(' ');
    return {
      className: invalid ? 'input-error' : undefined,
      'aria-invalid': invalid || undefined,
      'aria-describedby': description || undefined,
    };
  }

  function renderError(name) {
    return errors[name] && (
      <span className="field-error-msg" id={`reservation-${name}-error`}>{errors[name]}</span>
    );
  }

  return (
    <section id="reservation" className="reservation-section" aria-labelledby="reservation-title">
      <div className="container reservation-layout">
        <div className="reservation-context">
          <h2 id="reservation-title">Zarezerwuj stolik</h2>

          <div className="reservation-hours">
            <h3>Godziny otwarcia</h3>
            <dl>
              {OPENING_HOURS.map(({ label, opensAt, closesAt }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{formatClock(opensAt)}–{formatClock(closesAt)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <form className="reservation-form" onSubmit={handleSubmit} autoComplete="off" noValidate>
          {Object.keys(errors).length > 0 && (
            <p className="reservation-validation-summary" role="alert">Sprawdź zaznaczone pola.</p>
          )}

          <fieldset className="reservation-group">
            <legend>Termin</legend>
            <div className="reservation-fields reservation-fields--slot">
              <div className="reservation-field">
                <label htmlFor="date">Data</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  min={dateRange.min}
                  max={dateRange.max}
                  value={formData.date}
                  onChange={handleChange}
                  required
                  {...fieldProps('date')}
                />
                {renderError('date')}
              </div>

              <div className="reservation-field">
                <label htmlFor="time">Godzina</label>
                <select
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  disabled={!reservationWindow}
                  required
                  {...fieldProps('time', 'reservation-time-hint')}
                >
                  <option value="" disabled>Wybierz godzinę</option>
                  {availableTimes.map((time) => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
                <p className="reservation-field-hint" id="reservation-time-hint" aria-live="polite">{getTimeHint()}</p>
                {renderError('time')}
              </div>

              <div className="reservation-field">
                <label htmlFor="guests">Liczba gości</label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={num}>{guestLabel(num)}</option>
                  ))}
                </select>
              </div>
            </div>
          </fieldset>

          <fieldset className="reservation-group">
            <legend>Dane kontaktowe</legend>
            <div className="reservation-fields reservation-fields--contact">
              <div className="reservation-field reservation-field--wide">
                <label htmlFor="name">Imię i nazwisko</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  {...fieldProps('name')}
                />
                {renderError('name')}
              </div>

              <div className="reservation-field">
                <label htmlFor="email">E-mail</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  spellCheck={false}
                  required
                  {...fieldProps('email')}
                />
                {renderError('email')}
              </div>

              <div className="reservation-field">
                <label htmlFor="phone">Numer telefonu</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  {...fieldProps('phone')}
                />
                {renderError('phone')}
              </div>
            </div>
          </fieldset>

          <div className="reservation-actions">
            <button type="submit" className="reservation-submit">
              Zarezerwuj stolik <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>

      {submitted && (
        <div className="reservation-modal-overlay" onClick={handleCloseModal}>
          <div
            className="reservation-modal"
            onClick={(event) => event.stopPropagation()}
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reservation-preview-title"
            tabIndex={-1}
          >
            <button type="button" className="reservation-modal-close" onClick={handleCloseModal} aria-label="Zamknij podgląd rezerwacji">
              <X size={20} aria-hidden="true" />
            </button>
            <h3 id="reservation-preview-title">Podgląd rezerwacji</h3>
            <dl className="reservation-summary">
              <div>
                <dt>Termin</dt>
                <dd>{formatReservationDate(formData.date)} o {formData.time}</dd>
              </div>
              <div>
                <dt>Liczba gości</dt>
                <dd>{guestLabel(Number(formData.guests))}</dd>
              </div>
              <div>
                <dt>Gość</dt>
                <dd>{formData.name.trim()}</dd>
              </div>
            </dl>
            <button type="button" onClick={handleCloseModal} className="reservation-modal-btn">Zamknij podgląd</button>
          </div>
        </div>
      )}
    </section>
  );
}
