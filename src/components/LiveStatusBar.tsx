import { useEffect, useState } from 'react';
import { Clock, Lock } from 'lucide-react';
import { getClinicLiveStatus, type ClinicLiveStatus } from '../utils/clinicHours';

export function LiveStatusBar() {
  const [status, setStatus] = useState<ClinicLiveStatus>(() =>
    getClinicLiveStatus()
  );

  useEffect(() => {
    const update = () => setStatus(getClinicLiveStatus());
    const interval = window.setInterval(update, 10000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-[#083A3F] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 text-xs">
        <div className="flex items-center justify-center sm:justify-start gap-2.5 flex-wrap">
          <span className="inline-flex items-center gap-2 font-semibold tracking-wide whitespace-nowrap">
            <span
              className={`inline-block h-2.5 w-2.5 rounded-full shrink-0 ${
                status.isOpen
                  ? 'bg-emerald-400 live-dot-open'
                  : 'bg-red-400 live-dot-closed'
              }`}
              aria-hidden="true"
            />
            <span className={status.isOpen ? 'text-emerald-200' : 'text-red-200'}>
              {status.statusHeadline}
            </span>
          </span>
          <span className="text-white/40" aria-hidden="true">
            –
          </span>
          <span className="text-white/95 font-medium inline-flex items-center gap-1.5 whitespace-nowrap">
            {status.isSunday && <Lock className="w-3 h-3 text-[#D7B676]" aria-hidden="true" />}
            {status.detailLine}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-4 text-white/80 tabular-nums shrink-0">
          <span className="whitespace-nowrap">
            {status.currentDayName}: {status.todayHoursLabel}
          </span>
          <span className="text-white/30" aria-hidden="true">
            |
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#E5CFA0] font-medium whitespace-nowrap">
            <Clock className="w-3 h-3" aria-hidden="true" />
            <span>
              {status.currentDateFormatted} · {status.currentTimeFormatted} IST
            </span>
          </span>
        </div>

        <div className="flex md:hidden items-center justify-center gap-2 text-[11px] text-white/75 tabular-nums">
          <span>{status.todayHoursLabel}</span>
          <span className="text-white/30" aria-hidden="true">
            ·
          </span>
          <span className="text-[#E5CFA0]">{status.currentTimeFormatted} IST</span>
        </div>
      </div>
    </div>
  );
}
