'use client';

import { useRef, type ReactNode } from 'react';
import { useSectionFocus } from '@/hooks/useSectionFocus';
import { ChronobiologyDial } from '../viz/ChronobiologyDial';
import { ClearanceDecayCurve } from '../viz/ClearanceDecayCurve';
import { ThermalComfortSlider } from '../viz/ThermalComfortSlider';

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
      <p className="mt-3 mb-8 max-w-xl text-[15px] leading-relaxed text-alabaster/70">{takeaway}</p>
      {children}
      <p className="mt-6 border-t border-white/8 pt-4 text-[11px] leading-relaxed text-alabaster/40">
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
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-alabaster/70">
          Some differences are easier to feel than to chart. Move the dials and watch where the two
          lines part company, and where they never do.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Panel
          eyebrow="The chronobiology dial"
          title="Everyone runs on a daily clock. Half of us run a monthly one as well."
          takeaway="The inner ring is one day, and both sexes ride it almost identically. The outer ring is one menstrual cycle: it lifts women’s temperature by a few tenths of a degree in its second half and has no counterpart in men."
          source="Stylised curves after Baker & Driver (2007), Sleep Medicine, and Duffy et al. (2011), PNAS. Twenty-eight days is a convention: measured cycles average 29.3 days and only 13% last exactly 28 (Bull et al., 2019, npj Digital Medicine)."
        >
          <ChronobiologyDial />
        </Panel>

        <div className="flex flex-col gap-8">
          <Panel
            eyebrow="The office thermostat"
            title="The ideal temperature is shared. The tolerance is not."
            takeaway="Slide the room colder or warmer. Both groups are most comfortable at the same point, but women’s discomfort climbs faster on either side."
            source="Karjalainen (2012), Indoor Air; Kingma & van Marken Lichtenbelt (2015), Nature Climate Change. In one experiment each extra degree raised women’s maths scores by 1.76% (Chang & Kajackaite, 2019, PLOS ONE)."
          >
            <ThermalComfortSlider />
          </Panel>
          <Panel
            eyebrow="The morning after"
            title="Same pill, same dose, different morning."
            takeaway="Drag through the night to follow a sleeping pill leaving the blood. At eight hours, one woman in seven is still over the line for safe driving. Halve the dose and almost no one is."
            source="Farkas, Unger & Temple (2013), New England Journal of Medicine; Greenblatt et al. (2014), Journal of Clinical Pharmacology."
          >
            <ClearanceDecayCurve />
          </Panel>
        </div>
      </div>
    </section>
  );
}
