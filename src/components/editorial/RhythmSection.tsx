'use client';

import { useRef, type ReactNode } from 'react';
import { useSectionFocus } from '@/hooks/useSectionFocus';
import { ClockDrift } from '../viz/ClockDrift';
import { CycleBar } from '../viz/CycleBar';
import { MorningAfter } from '../viz/MorningAfter';
import { TemperatureEffect } from '../viz/TemperatureEffect';

interface PanelProps {
  eyebrow: string;
  title: string;
  takeaway: string;
  source: string;
  children: ReactNode;
}

function Panel({ eyebrow, title, takeaway, source, children }: PanelProps) {
  return (
    <article className="hairline flex flex-col rounded-sm bg-basalt/90 p-6 lg:p-9">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h3 className="font-display text-3xl leading-tight text-balance lg:text-4xl">{title}</h3>
      <p className="mt-3 mb-8 max-w-xl text-[15px] leading-relaxed text-alabaster/80">{takeaway}</p>
      {children}
      <p className="mt-6 border-t border-white/8 pt-4 text-[12px] leading-relaxed text-alabaster/60">
        {source}
      </p>
    </article>
  );
}

export function RhythmSection() {
  const section = useRef<HTMLElement>(null);
  useSectionFocus(section, 'ambient');

  return (
    <section
      ref={section}
      id="rhythms"
      className="relative mx-auto max-w-[1440px] scroll-mt-10 px-6 py-32 lg:px-12"
    >
      <header className="mb-14 max-w-3xl">
        <p className="eyebrow mb-5">Rhythms and thresholds</p>
        <h2 className="font-display text-5xl leading-[1.04] text-balance lg:text-7xl">
          Two clocks, one thermostat, one pill.
        </h2>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-alabaster/80">
          Three differences you can feel in a normal week, drawn only from the published figures.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Panel
          eyebrow="The body clock"
          title="Without daylight, the average woman’s clock drifts more slowly."
          takeaway="Each thin hand is one person, from fastest to slowest clock in their group; the bold hands are the averages. Women’s internal day averages 24 h 05 min, men’s 24 h 11 min. Watch how quickly the spread inside each group outgrows the gap between them."
          source="Duffy et al. (2011), PNAS: 52 women and 105 men studied without time cues. Cycle figures: Bull et al. (2019), npj Digital Medicine, 612,613 cycles."
        >
          <ClockDrift />
          <div className="mt-8 border-t border-white/8 pt-6">
            <p className="eyebrow mb-3">The monthly clock</p>
            <CycleBar />
          </div>
        </Panel>

        <div className="flex flex-col gap-8">
          <Panel
            eyebrow="The office thermostat"
            title="A warmer room helped women’s scores. Men’s barely moved."
            takeaway="In a Berlin experiment, 543 students sat tests in rooms between 16 and 33 °C. Pooling many studies, women are also 1.74 times as likely as men to call a given room uncomfortable."
            source="Chang & Kajackaite (2019), PLOS ONE; Karjalainen (2012), Indoor Air."
          >
            <TemperatureEffect />
          </Panel>
          <Panel
            eyebrow="The morning after"
            title="Same pill, same dose, different morning."
            takeaway="The same sleeping pill lingers longer in women. These are the measured shares that led the US regulator to change the label."
            source="FDA Drug Safety Communication (2013), summarised in Farkas, Unger & Temple (2013), New England Journal of Medicine."
          >
            <MorningAfter />
          </Panel>
        </div>
      </div>
    </section>
  );
}
