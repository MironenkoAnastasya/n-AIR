"use client"

import { ChevronDown } from 'lucide-react';
import React, { ReactNode } from 'react';
import { Slider } from '../ui/slider';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { FacetOption } from '@/types';

const FiltersPanel = () => {
    return (
        <div>
            <FilterSection title="Ціна">
                <Slider min={0} max={1000} step={10} value={[100, 500]} />
            </FilterSection>
        </div>
    );
}

function FilterSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details open className="group border-b py-4 last-of-type:border-b-0">
      <summary className="flex cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        <span className="flex items-center gap-1 text-xs font-normal text-muted-foreground">
          <span className="group-open:hidden">Розгорнути</span>
          <span className="hidden group-open:inline">Згорнути</span>
          <ChevronDown className="size-4 transition group-open:rotate-180" />
        </span>
      </summary>
      <div className="mt-3 space-y-3">{children}</div>
    </details>
  );
}

function CheckboxSection({
  title,
  name,
  options,
  draft,
  patch,
}: {
  title: string;
  name: "";
  options: FacetOption[];
  draft: "";
  patch: () => void;
}) {
  return (
    <FilterSection title={title}>
      <OptionList
        name={name}
        options={options}
        selected={""}
        onChange={(values) => patch()}
      />
    </FilterSection>
  );
}

// Список галочок із кількістю товарів праворуч
function OptionList({
  name,
  options,
  selected,
  onChange,
}: {
  name: string;
  options: FacetOption[];
  selected: string[];
  onChange: (values: string[]) => void;
}) {
  return (
    <ul className="space-y-2.5">
      {options.map((o) => {
        const id = `${name}-${o.value}`;
        const on = selected.includes(o.value);
        return (
          <li key={o.value} className="flex items-center gap-3">
            <Checkbox
              id={id}
              checked={on}
              // Варіант без товарів вимикаємо, але якщо його вже відмічено — даємо зняти
              disabled={o.count === 0 && !on}
              //onCheckedChange={(checked) => onChange(toggleValue(selected, o.value, checked === true))}
            />
            <Label htmlFor={id} className="flex-1 font-normal">
              {o.label}
            </Label>
            <span className="text-xs text-muted-foreground tabular-nums">{o.count}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default FiltersPanel;
