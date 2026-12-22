import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  CLINIC_INFO,
  SERVICE_DROPDOWN_OPTIONS,
} from '../data/clinicData';
import {
  formatIsoDateForMessage,
  getNextAvailableDateIso,
  getSessionAvailabilityForDate,
  getTodayIstIso,
  isIsoDateSunday,
} from '../utils/clinicHours';

interface AppointmentSectionProps {
  preselectedService: string;
  onServiceConsumed?: () => void;
}

const SESSION_OPTIONS = [
  {
    id: 'morning',
    value: 'Morning: 10:00 AM – 1:00 PM',
    label: 'Morning Session',
    time: '10:00 AM – 1:00 PM',
  },
  {
    id: 'evening',
    value: 'Evening: 6:00 PM – 9:00 PM',
    label: 'Evening Session',
    time: '6:00 PM – 9:00 PM',
  },
] as const;

interface FormErrors {
  patientName?: string;
  mobileNumber?: string;
  service?: string;
  date?: string;
  timeSlot?: string;
}

interface SubmittedPayload {
  patientName: string;
  mobileNumber: string;
  service: string;
  dateFormatted: string;
  timeSlot: string;
  message: string;
  whatsappText: string;
  whatsappUrl: string;
}

function normalizePhoneDigits(value: string): string {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function AppointmentSection({
  preselectedService,
  onServiceConsumed,
}: AppointmentSectionProps) {
  const todayIso = useMemo(() => getTodayIstIso(), []);
  const [patientName, setPatientName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [service, setService] = useState('Dental Implants');
  const [date, setDate] = useState(() => getNextAvailableDateIso());
  const [timeSlot, setTimeSlot] = useState<string>(() => {
    const initialDate = getNextAvailableDateIso();
    const { morningPast, eveningPast } =
      getSessionAvailabilityForDate(initialDate);
    if (!morningPast) return SESSION_OPTIONS[0].value;
    if (!eveningPast) return SESSION_OPTIONS[1].value;
    return SESSION_OPTIONS[0].value;
  });
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedPayload | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedService) return;
    if (SERVICE_DROPDOWN_OPTIONS.includes(preselectedService)) {
      setService(preselectedService);
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSubmitted(null);
    }
    onServiceConsumed?.();
  }, [preselectedService, onServiceConsumed]);

  const sessionAvailability = useMemo(
    () => getSessionAvailabilityForDate(date),
    [date]
  );

  const selectedDateIsSunday = isIsoDateSunday(date);
  const selectedDateIsPast = Boolean(date && date < todayIso);

  const handleDateChange = (nextDate: string) => {
    setDate(nextDate);
    setSubmitted(null);

    if (!nextDate) {
      setErrors((prev) => ({ ...prev, date: 'Please select an appointment date.' }));
      return;
    }
    if (nextDate < todayIso) {
      setErrors((prev) => ({
        ...prev,
        date: 'Past dates cannot be selected. Please choose today or an upcoming date.',
      }));
      return;
    }
    if (isIsoDateSunday(nextDate)) {
      setErrors((prev) => ({
        ...prev,
        date: 'Trimurti Dental Clinic is closed on Sundays. Please choose Monday to Saturday.',
      }));
      return;
    }

    setErrors((prev) => ({ ...prev, date: undefined }));
    const avail = getSessionAvailabilityForDate(nextDate);
    if (timeSlot === SESSION_OPTIONS[0].value && avail.morningPast && !avail.eveningPast) {
      setTimeSlot(SESSION_OPTIONS[1].value);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = patientName.trim();
    const digits = normalizePhoneDigits(mobileNumber);

    if (trimmedName.length < 2) {
      next.patientName = 'Please enter the patient’s full name.';
    }

    if (!/^[6-9]\d{9}$/.test(digits)) {
      next.mobileNumber = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!service) {
      next.service = 'Please select a dental service.';
    }

    if (!date) {
      next.date = 'Please choose a preferred appointment date.';
    } else if (date < todayIso) {
      next.date = 'Past dates cannot be selected. Please choose today or later.';
    } else if (isIsoDateSunday(date)) {
      next.date = 'The clinic is closed on Sundays. Please select Monday to Saturday.';
    }

    if (!timeSlot) {
      next.timeSlot = 'Please select a preferred clinic session.';
    } else if (
      timeSlot === SESSION_OPTIONS[0].value &&
      sessionAvailability.morningPast
    ) {
      next.timeSlot =
        'Today’s morning session has ended. Please select the evening session or another date.';
    } else if (
      timeSlot === SESSION_OPTIONS[1].value &&
      sessionAvailability.eveningPast
    ) {
      next.timeSlot =
        'Today’s clinic sessions have ended. Please choose the next working day.';
    }

    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const cleanName = patientName.trim();
    const cleanPhone = mobileNumber.trim();
    const dateFormatted = formatIsoDateForMessage(date);
    const cleanNotes = notes.trim() || 'No additional message provided.';

    const whatsappText = [
      'Hello Trimurti Dental Clinic,',
      '',
      'I would like to book a dental appointment.',
      '',
      `Patient Name: ${cleanName}`,
      '',
      `Mobile Number: ${cleanPhone}`,
      '',
      `Dental Service: ${service}`,
      '',
      `Appointment Date: ${dateFormatted}`,
      '',
      `Preferred Time: ${timeSlot}`,
      '',
      `Additional Message: ${cleanNotes}`,
      '',
      'Please confirm my appointment.',
      '',
      'Thank you.',
    ].join('\n');

    const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappDigits}?text=${encodeURIComponent(
      whatsappText
    )}`;

    setSubmitted({
      patientName: cleanName,
      mobileNumber: cleanPhone,
      service,
      dateFormatted,
      timeSlot,
      message: cleanNotes,
      whatsappText,
      whatsappUrl,
    });
    setCopied(false);

    // Open WhatsApp via a standard anchor click with target="_blank" to avoid window.open issues in sandboxes.
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopyMessage = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.whatsappText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="book-appointment"
      className="py-16 sm:py-24 bg-[#083A3F] text-white relative overflow-hidden"
    >
      {/* Subtle architectural accent lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 20%, #D7B676 0, transparent 42%), radial-gradient(circle at 86% 80%, #2B8D96 0, transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Context & Reassurance Column */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#E5CFA0] mb-3">
              WhatsApp Appointment Booking
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-white leading-[1.16] tracking-tight text-balance">
              Book Your Dental Appointment
            </h2>
            <p className="mt-4 text-base text-white/80 leading-relaxed max-w-md">
              Schedule your visit with {CLINIC_INFO.doctorName}. Our team will
              assist you with your appointment.
            </p>

            <div className="mt-8 space-y-5 border-t border-white/15 pt-7">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-[#E5CFA0] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-white">
                    Clinic Sessions (Monday – Saturday)
                  </h3>
                  <p className="text-sm text-white/75 mt-1 tabular-nums">
                    Morning: 10:00 AM – 1:00 PM
                  </p>
                  <p className="text-sm text-white/75 tabular-nums">
                    Evening: 6:00 PM – 9:00 PM
                  </p>
                  <p className="text-xs text-[#E5CFA0] mt-1">
                    Closed on Sundays
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-[#E5CFA0] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-white">
                    Direct Review Before Sending
                  </h3>
                  <p className="text-sm text-white/75 mt-1 leading-relaxed">
                    Submitting prepares a pre-filled WhatsApp message to{' '}
                    <span className="tabular-nums text-white font-medium">
                      {CLINIC_INFO.whatsappDisplay}
                    </span>
                    . You always review and press Send yourself.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-[#E5CFA0] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-white">
                    Confirmation Policy
                  </h3>
                  <p className="text-sm text-white/75 mt-1 leading-relaxed">
                    Your preferred slot is finalized only once Trimurti Dental
                    Clinic replies to confirm your appointment.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-4">
              <a
                href={CLINIC_INFO.phoneTel}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#E5CFA0] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E5CFA0]" aria-hidden="true" />
                <span>Prefer to call? {CLINIC_INFO.phoneRaw}</span>
              </a>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white text-[#112124] rounded-[28px] p-6 sm:p-8 lg:p-9 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.35)]">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* 1. Patient Full Name */}
                  <div>
                    <label
                      htmlFor="patientName"
                      className="block text-xs font-semibold text-[#083A3F] mb-1.5"
                    >
                      Patient Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="patientName"
                      type="text"
                      value={patientName}
                      onChange={(e) => {
                        setPatientName(e.target.value);
                        if (errors.patientName) {
                          setErrors((prev) => ({
                            ...prev,
                            patientName: undefined,
                          }));
                        }
                      }}
                      placeholder="e.g. Rohan Kulkarni"
                      autoComplete="name"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#112124] bg-[#F9FBFB] focus:bg-white transition-colors ${
                        errors.patientName
                          ? 'border-red-500'
                          : 'border-[#D4E2E3] focus:border-[#0B4F55]'
                      }`}
                    />
                    {errors.patientName && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.patientName}</span>
                      </p>
                    )}
                  </div>

                  {/* 2. Mobile Number */}
                  <div>
                    <label
                      htmlFor="mobileNumber"
                      className="block text-xs font-semibold text-[#083A3F] mb-1.5"
                    >
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="mobileNumber"
                      type="tel"
                      inputMode="tel"
                      value={mobileNumber}
                      onChange={(e) => {
                        setMobileNumber(e.target.value);
                        if (errors.mobileNumber) {
                          setErrors((prev) => ({
                            ...prev,
                            mobileNumber: undefined,
                          }));
                        }
                      }}
                      placeholder="10-digit mobile number"
                      autoComplete="tel"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#112124] bg-[#F9FBFB] focus:bg-white transition-colors tabular-nums ${
                        errors.mobileNumber
                          ? 'border-red-500'
                          : 'border-[#D4E2E3] focus:border-[#0B4F55]'
                      }`}
                    />
                    {errors.mobileNumber && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.mobileNumber}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* 3. Select Dental Service */}
                  <div>
                    <label
                      htmlFor="dentalService"
                      className="block text-xs font-semibold text-[#083A3F] mb-1.5"
                    >
                      Select Dental Service{' '}
                      <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="dentalService"
                      value={service}
                      onChange={(e) => {
                        setService(e.target.value);
                        if (errors.service) {
                          setErrors((prev) => ({ ...prev, service: undefined }));
                        }
                      }}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#112124] bg-[#F9FBFB] focus:bg-white transition-colors ${
                        errors.service
                          ? 'border-red-500'
                          : 'border-[#D4E2E3] focus:border-[#0B4F55]'
                      }`}
                    >
                      {SERVICE_DROPDOWN_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  {/* 4. Preferred Appointment Date */}
                  <div>
                    <label
                      htmlFor="appointmentDate"
                      className="block text-xs font-semibold text-[#083A3F] mb-1.5"
                    >
                      Preferred Appointment Date{' '}
                      <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="appointmentDate"
                        type="date"
                        min={todayIso}
                        value={date}
                        onChange={(e) => handleDateChange(e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-[#112124] bg-[#F9FBFB] focus:bg-white transition-colors tabular-nums ${
                          errors.date || selectedDateIsSunday || selectedDateIsPast
                            ? 'border-red-500'
                            : 'border-[#D4E2E3] focus:border-[#0B4F55]'
                        }`}
                      />
                    </div>
                    {errors.date ? (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.date}</span>
                      </p>
                    ) : (
                      <p className="mt-1.5 text-[11px] text-[#667B80] flex items-center gap-1">
                        <CalendarDays className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>Monday – Saturday only (closed on Sundays)</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* 5. Preferred Appointment Time */}
                <div>
                  <span className="block text-xs font-semibold text-[#083A3F] mb-2">
                    Preferred Appointment Time{' '}
                    <span className="text-red-600">*</span>
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SESSION_OPTIONS.map((slot) => {
                      const isPast =
                        slot.id === 'morning'
                          ? sessionAvailability.morningPast
                          : sessionAvailability.eveningPast;
                      const isDisabled = isPast || selectedDateIsSunday;
                      const isSelected = timeSlot === slot.value;

                      return (
                        <button
                          key={slot.id}
                          type="button"
                          disabled={isDisabled}
                          onClick={() => {
                            setTimeSlot(slot.value);
                            if (errors.timeSlot) {
                              setErrors((prev) => ({
                                ...prev,
                                timeSlot: undefined,
                              }));
                            }
                          }}
                          className={`text-left px-4 py-3.5 rounded-xl border transition-all duration-150 ${
                            isDisabled
                              ? 'bg-[#F2F5F5] border-[#E4ECEC] text-[#90A2A6] cursor-not-allowed'
                              : isSelected
                              ? 'bg-[#EDF5F5] border-[#0B4F55] text-[#083A3F] ring-1 ring-[#0B4F55]/20 cursor-pointer'
                              : 'bg-[#F9FBFB] border-[#D4E2E3] text-[#31474B] hover:border-[#0B4F55]/50 cursor-pointer'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold">
                              {slot.label}
                            </span>
                            {isSelected && !isDisabled && (
                              <CheckCircle2
                                className="w-4 h-4 text-[#0B4F55]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <p className="text-sm font-medium tabular-nums mt-0.5">
                            {slot.time}
                          </p>
                          {isPast && !selectedDateIsSunday && (
                            <p className="text-[11px] mt-1 text-[#8A6D3B]">
                              Ended for today
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeSlot && (
                    <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.timeSlot}</span>
                    </p>
                  )}
                </div>

                {/* 6. Additional Message / Dental Problem */}
                <div>
                  <label
                    htmlFor="dentalMessage"
                    className="block text-xs font-semibold text-[#083A3F] mb-1.5"
                  >
                    Additional Message / Dental Problem{' '}
                    <span className="text-[#667B80] font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="dentalMessage"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly describe your dental concern, tooth sensitivity, or preferred timing notes..."
                    className="w-full px-4 py-3 rounded-xl border border-[#D4E2E3] focus:border-[#0B4F55] text-sm text-[#112124] bg-[#F9FBFB] focus:bg-white transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-full bg-[#15803D] hover:bg-[#116932] text-white text-sm font-semibold tracking-wide inline-flex items-center justify-center gap-2.5 transition-colors duration-200 shadow-sm cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>CONFIRM APPOINTMENT ON WHATSAPP</span>
                </button>

                <p className="text-[11px] text-[#667B80] text-center leading-relaxed">
                  Opens WhatsApp with your details pre-filled for your review.
                  Your appointment is not confirmed until our clinic replies.
                </p>
              </form>

              {/* Post-Submit Confirmation Panel */}
              {submitted && (
                <div
                  role="status"
                  className="mt-6 p-5 sm:p-6 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#064E3B] animate-fade-up"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#059669] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-sans text-sm font-semibold text-[#064E3B]">
                        WhatsApp Has Opened With Your Request
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#065F46] mt-1 leading-relaxed">
                        Please review your appointment details inside WhatsApp
                        and press <strong>Send</strong>. Your visit is confirmed
                        only once Trimurti Dental Clinic responds to confirm the
                        time slot.
                      </p>

                      <pre className="mt-3 p-3.5 rounded-xl bg-white/85 border border-[#BBF7D0] text-xs text-[#112124] whitespace-pre-wrap font-sans leading-relaxed">
                        {submitted.whatsappText}
                      </pre>

                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        <a
                          href={submitted.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#15803D] hover:bg-[#116932] text-white text-xs font-semibold transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Open WhatsApp Again</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#86EFAC] hover:bg-[#F0FDF4] text-[#065F46] text-xs font-semibold transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Message Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
