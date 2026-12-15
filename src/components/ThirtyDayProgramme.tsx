import { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import {
  IMAGES,
  PROGRAMME_PILLARS,
  THIRTY_DAY_ACTIVITIES,
} from '../data/handbookData';
import { ResilientImage } from './ResilientImage';

export function ThirtyDayProgramme() {
  const [selectedDay, setSelectedDay] = useState<number>(1);

  const activeDay =
    THIRTY_DAY_ACTIVITIES.find((d) => d.day === selectedDay) ?? THIRTY_DAY_ACTIVITIES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Left column: 5 Programme Focus Pillars + Lifestyle Photo */}
      <div className="lg:col-span-5 space-y-8">
        <div className="space-y-4">
          {PROGRAMME_PILLARS.map((pillar) => {
            const isSelectedPillar = pillar.id === activeDay.pillarId;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedDay(pillar.days[0])}
                className={`w-full text-left p-5 rounded-xl border transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] ${
                  isSelectedPillar
                    ? 'bg-white border-[#0878D1] shadow-sm'
                    : 'bg-white/60 border-[#071B38]/10 hover:bg-white hover:border-[#071B38]/25'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#00A99D]">
                    {pillar.weekLabel}
                  </span>
                  <span className="text-xs text-[#071B38]/55 font-mono tabular-nums">
                    6 daily steps
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#071B38] mt-1">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#071B38]/75 mt-1.5 leading-relaxed">
                  {pillar.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl overflow-hidden border border-[#071B38]/10 bg-white shadow-sm">
          <div className="aspect-square w-full overflow-hidden">
            <ResilientImage
              src={IMAGES.parentBenefits}
              alt="Key Benefits for Parents: Recognize and avoid online dangers, prevent cyberbullying, protect privacy, build healthy screen habits, and respond confidently"
              className="w-full h-full object-cover"
              fallbackTitle="Key Benefits for Parents"
            />
          </div>
          <div className="px-5 py-3.5 text-xs text-[#071B38]/70 border-t border-[#071B38]/10">
            Calm daily routines designed to fit naturally around school and family life.
          </div>
        </div>
      </div>

      {/* Right column: Interactive 30-Day Calendar Matrix & Daily Activity Reader */}
      <div className="lg:col-span-7 bg-white rounded-2xl border border-[#071B38]/12 shadow-sm p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#071B38]/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#0878D1]">
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Interactive 30-Day Calendar</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#071B38]/65">Click any day to preview</span>
            </div>
            <h3 className="text-2xl font-semibold text-[#071B38] mt-1">
              One Practical Action Per Day
            </h3>
          </div>
          <div className="text-right">
            <span className="font-mono text-xs text-[#071B38]/60 tabular-nums">
              Days 01 – 30
            </span>
          </div>
        </div>

        {/* Selected Day Spotlight */}
        <div className="my-6 p-5 sm:p-6 rounded-xl bg-[#071B38] text-white">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#FFD43B] font-mono tabular-nums">
              DAY {String(activeDay.day).padStart(2, '0')} OF 30
            </span>
            <span className="text-white/75 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#00A99D]" aria-hidden="true" />
              <span>Approx. {activeDay.duration}</span>
            </span>
          </div>
          <p className="text-xs text-[#00A99D] font-medium mt-2">{activeDay.pillarTitle}</p>
          <p className="text-lg sm:text-xl font-medium text-white mt-1.5 leading-snug">
            {activeDay.task}
          </p>
        </div>

        {/* 30-Day Grid (5 rows x 6 columns aligned to the 5 focus pillars) */}
        <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5" role="grid" aria-label="30-Day Family Safety Programme Calendar">
          {THIRTY_DAY_ACTIVITIES.map((item) => {
            const isSelected = item.day === activeDay.day;
            const isSamePillar = item.pillarId === activeDay.pillarId;
            return (
              <button
                key={item.day}
                type="button"
                onClick={() => setSelectedDay(item.day)}
                aria-label={`Day ${item.day}: ${item.task}`}
                aria-pressed={isSelected}
                className={`min-h-[48px] rounded-xl border p-2 flex flex-col items-center justify-center transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] ${
                  isSelected
                    ? 'bg-[#0878D1] border-[#0878D1] text-white shadow-sm'
                    : isSamePillar
                      ? 'bg-[#F4F7FA] border-[#0878D1]/35 text-[#071B38] hover:border-[#0878D1]'
                      : 'bg-white border-[#071B38]/12 text-[#071B38]/80 hover:bg-[#F4F7FA] hover:border-[#071B38]/30'
                }`}
              >
                <span className="font-mono text-sm font-semibold tabular-nums">
                  {String(item.day).padStart(2, '0')}
                </span>
                <span
                  className={`text-[10px] leading-tight mt-0.5 truncate max-w-full ${
                    isSelected ? 'text-white/90' : 'text-[#071B38]/55'
                  }`}
                >
                  Day {item.day}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-xs text-[#071B38]/65 leading-relaxed">
          Each day builds steadily from understanding digital platforms to strengthening family
          communication and long-term habits for children aged 7–17.
        </p>
      </div>
    </div>
  );
}
