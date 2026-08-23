import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';
import { X } from 'lucide-react';
import { createContext, useContext, useMemo, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';

import restaurant from '../data/restaurant.json';
import { borders } from '../theme/tokens';

type ReservationContextValue = {
  openReservation: () => void;
};

type ReservationForm = {
  guests: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  otp: string;
};

const ReservationContext = createContext<ReservationContextValue | null>(null);

const initialForm: ReservationForm = {
  guests: '2',
  date: '',
  time: restaurant.reservation.times[2] ?? '',
  name: '',
  phone: '',
  otp: '',
};

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<ReservationForm>(initialForm);
  const [otpSent, setOtpSent] = useState(false);

  const contextValue = useMemo(
    () => ({
      openReservation: () => setOpen(true),
    }),
    [],
  );

  const closeDialog = () => {
    setOpen(false);
  };

  const resetDialog = () => {
    setStep(1);
    setForm(initialForm);
    setOtpSent(false);
  };

  const updateField = (field: keyof ReservationForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const sendOtp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOtpSent(true);
    setStep(2);
  };

  const submitOtp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (/^\d{6}$/.test(form.otp)) {
      setStep(3);
    }
  };

  return (
    <ReservationContext.Provider value={contextValue}>
      {children}
      <Dialog
        open={open}
        onClose={closeDialog}
        fullWidth
        maxWidth="sm"
        onTransitionExited={resetDialog}
        aria-labelledby="reservation-dialog-title"
      >
        <DialogContent sx={{ p: { xs: 3, sm: 5 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
            <Typography id="reservation-dialog-title" variant="overline" color="primary.main">
              {restaurant.reservation.label}
            </Typography>
            <IconButton aria-label="Close reservation dialog" onClick={closeDialog}>
              <X size={20} />
            </IconButton>
          </Box>

          {step === 1 && (
            <Box component="form" onSubmit={sendOtp} sx={{ mt: 3 }}>
              <Typography variant="h3">{restaurant.reservation.dialogTitle}</Typography>
              <Box sx={{ display: 'grid', gap: 2.5, mt: 4 }}>
                <TextField
                  label={restaurant.reservation.nameLabel}
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  required
                  fullWidth
                />
                <TextField
                  label={restaurant.reservation.phoneLabel}
                  type="tel"
                  value={form.phone}
                  onChange={(event) => updateField('phone', event.target.value)}
                  required
                  fullWidth
                />
                <TextField
                  select
                  label={restaurant.reservation.guestLabel}
                  value={form.guests}
                  onChange={(event) => updateField('guests', event.target.value)}
                  fullWidth
                >
                  {['1', '2', '3', '4', '5', '6'].map((guestCount) => (
                    <MenuItem key={guestCount} value={guestCount}>
                      {guestCount}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  label={restaurant.reservation.dateLabel}
                  type="date"
                  value={form.date}
                  onChange={(event) => updateField('date', event.target.value)}
                  slotProps={{ inputLabel: { shrink: true } }}
                  required
                  fullWidth
                />
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    {restaurant.reservation.timeLabel}
                  </Typography>
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' },
                      gap: 1.25,
                      mt: 1.5,
                    }}
                  >
                    {restaurant.reservation.times.map((time) => (
                      <Button
                        key={time}
                        type="button"
                        variant={form.time === time ? 'contained' : 'outlined'}
                        onClick={() => updateField('time', time)}
                      >
                        {time}
                      </Button>
                    ))}
                  </Box>
                </Box>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={!form.date || !form.name.trim() || !form.phone.trim()}
                >
                  {otpSent ? restaurant.reservation.otpSentLabel : restaurant.reservation.sendOtpLabel}
                </Button>
              </Box>
            </Box>
          )}

          {step === 2 && (
            <Box component="form" onSubmit={submitOtp} sx={{ mt: 3 }}>
              <Typography variant="h3">{restaurant.reservation.otpSentLabel}</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
                {restaurant.reservation.phoneLabel}: {form.phone}
              </Typography>
              <Box sx={{ display: 'grid', gap: 2.5, mt: 4 }}>
                <TextField
                  label={restaurant.reservation.otpLabel}
                  value={form.otp}
                  onChange={(event) => updateField('otp', event.target.value.replace(/\D/g, '').slice(0, 6))}
                  slotProps={{
                    htmlInput: {
                      inputMode: 'numeric',
                      pattern: '[0-9]{6}',
                      maxLength: 6,
                    },
                  }}
                  required
                  fullWidth
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Button type="button" variant="text" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button type="submit" variant="contained" disabled={!/^\d{6}$/.test(form.otp)}>
                    {restaurant.reservation.submitOtpLabel}
                  </Button>
                </Box>
              </Box>
            </Box>
          )}

          {step === 3 && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="h3">{restaurant.reservation.confirmationTitle}</Typography>
              <Box sx={{ mt: 4, py: 3, borderTop: borders.fine, borderBottom: borders.fine }}>
                <Typography variant="subtitle1">
                  {form.name} / {form.date} / {form.time} / {form.guests} Guests
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5 }}>
                  {restaurant.reservation.confirmationMessage}
                </Typography>
              </Box>
              <Button type="button" variant="contained" onClick={closeDialog} sx={{ mt: 4 }}>
                Close
              </Button>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </ReservationContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useReservation() {
  const context = useContext(ReservationContext);

  if (!context) {
    throw new Error('useReservation must be used within ReservationProvider');
  }

  return context;
}
