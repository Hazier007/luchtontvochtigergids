"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  calculateCapacity,
  type CapacityCalculatorInput,
  type MoistureLoad,
} from "@/lib/capacity-calculator";

const loadOptions: Array<{ value: MoistureLoad; label: string }> = [
  { value: "licht", label: "Licht (slaapkamer of kleine leefruimte)" },
  { value: "gemiddeld", label: "Gemiddeld (standaard woninggebruik)" },
  { value: "hoog", label: "Hoog (kelder, was drogen, schimmelrisico)" },
];

const scenarioLinks: Record<MoistureLoad, { href: string; label: string }> = {
  licht: {
    href: "/categorie/slaapkamer",
    label: "Bekijk stille modellen voor slaapkamers",
  },
  gemiddeld: {
    href: "/categorie/wasruimte",
    label: "Bekijk modellen voor wasruimte",
  },
  hoog: {
    href: "/categorie/kelder",
    label: "Bekijk krachtige modellen voor kelders",
  },
};

const initialValues: CapacityCalculatorInput = {
  areaM2: 35,
  ceilingHeightM: 2.5,
  currentHumidity: 70,
  targetHumidity: 55,
  moistureLoad: "gemiddeld",
};

type NumericField =
  | "areaM2"
  | "ceilingHeightM"
  | "currentHumidity"
  | "targetHumidity";

export function CapacityCalculator() {
  const [values, setValues] = useState<CapacityCalculatorInput>(initialValues);

  const result = useMemo(() => calculateCapacity(values), [values]);
  const scenarioLink = scenarioLinks[values.moistureLoad];

  function updateNumericField(field: NumericField, value: string) {
    const parsedValue = Number(value);

    if (Number.isNaN(parsedValue)) {
      return;
    }

    setValues((previousValues) => ({
      ...previousValues,
      [field]: parsedValue,
    }));
  }

  return (
    <section className="rounded-2xl border border-sky-200 bg-white p-6 shadow-sm md:p-8">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
        Gratis capaciteit calculator
      </h2>
      <p className="mt-2 max-w-3xl text-slate-600">
        Bereken in minder dan 1 minuut welke luchtontvochtiger-capaciteit jij
        nodig hebt op basis van ruimtevolume, huidige luchtvochtigheid en
        vochtbelasting.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Oppervlakte (m²)
          <input
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-base text-slate-900"
            type="number"
            min={5}
            max={250}
            step={1}
            value={values.areaM2}
            onChange={(event) => updateNumericField("areaM2", event.target.value)}
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Plafondhoogte (m)
          <input
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-base text-slate-900"
            type="number"
            min={2}
            max={4}
            step={0.1}
            value={values.ceilingHeightM}
            onChange={(event) =>
              updateNumericField("ceilingHeightM", event.target.value)
            }
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Huidige luchtvochtigheid (%)
          <input
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-base text-slate-900"
            type="number"
            min={35}
            max={90}
            step={1}
            value={values.currentHumidity}
            onChange={(event) =>
              updateNumericField("currentHumidity", event.target.value)
            }
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Gewenste luchtvochtigheid (%)
          <input
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-base text-slate-900"
            type="number"
            min={35}
            max={65}
            step={1}
            value={values.targetHumidity}
            onChange={(event) =>
              updateNumericField("targetHumidity", event.target.value)
            }
          />
        </label>

        <label className="block text-sm font-medium text-slate-700 md:col-span-2">
          Vochtbelasting
          <select
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-base text-slate-900"
            value={values.moistureLoad}
            onChange={(event) =>
              setValues((previousValues) => ({
                ...previousValues,
                moistureLoad: event.target.value as MoistureLoad,
              }))
            }
          >
            {loadOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 rounded-xl border border-sky-200 bg-sky-50 p-5">
        <p className="text-sm font-medium text-sky-800">Aanbevolen capaciteit</p>
        <p className="mt-2 text-3xl font-semibold text-slate-900">
          {result.recommendedLitersPerDay} liter/dag
        </p>
        <p className="mt-2 text-sm text-slate-700">
          Richtbereik: {result.minLitersPerDay} - {result.maxLitersPerDay}
          liter/dag
        </p>
        <div className="mt-3 grid gap-2 text-sm text-slate-700 md:grid-cols-2">
          <p>Ruimtevolume: {result.volumeM3} m³</p>
          <p>Vochtverschil: {result.humidityGap}%</p>
          <p>{result.loadLabel}</p>
          <p>{result.category}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        <Link
          href={scenarioLink.href}
          className="rounded-md bg-sky-700 px-4 py-2 font-medium text-white"
        >
          {scenarioLink.label}
        </Link>
        <Link
          href="/koopgids/beste-luchtontvochtiger-belgie"
          className="rounded-md border border-slate-300 bg-white px-4 py-2 font-medium text-slate-800"
        >
          Bekijk algemene koopgids
        </Link>
      </div>
    </section>
  );
}
