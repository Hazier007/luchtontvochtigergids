export type MoistureLoad = "licht" | "gemiddeld" | "hoog";

export type CapacityCalculatorInput = {
  areaM2: number;
  ceilingHeightM: number;
  currentHumidity: number;
  targetHumidity: number;
  moistureLoad: MoistureLoad;
};

export type CapacityCalculatorResult = {
  volumeM3: number;
  humidityGap: number;
  recommendedLitersPerDay: number;
  minLitersPerDay: number;
  maxLitersPerDay: number;
  category: string;
  loadLabel: string;
};

const moistureLoadMultipliers: Record<MoistureLoad, number> = {
  licht: 0.95,
  gemiddeld: 1.15,
  hoog: 1.35,
};

const moistureLoadLabels: Record<MoistureLoad, string> = {
  licht: "Lichte vochtbelasting",
  gemiddeld: "Gemiddelde vochtbelasting",
  hoog: "Hoge vochtbelasting",
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function resolveCategory(recommendedLitersPerDay: number): string {
  if (recommendedLitersPerDay <= 12) {
    return "Compact model (8-12 liter/dag)";
  }

  if (recommendedLitersPerDay <= 20) {
    return "Middenklasse model (12-20 liter/dag)";
  }

  if (recommendedLitersPerDay <= 30) {
    return "Krachtig model (20-30 liter/dag)";
  }

  return "Zwaar model (30+ liter/dag)";
}

export function calculateCapacity(
  input: CapacityCalculatorInput,
): CapacityCalculatorResult {
  const areaM2 = clamp(input.areaM2, 5, 250);
  const ceilingHeightM = clamp(input.ceilingHeightM, 2, 4);
  const currentHumidity = clamp(input.currentHumidity, 35, 90);
  const targetHumidity = clamp(input.targetHumidity, 35, 65);

  const volumeM3 = Number((areaM2 * ceilingHeightM).toFixed(1));
  const humidityGap = Math.max(5, currentHumidity - targetHumidity);

  const baseLitersPerDay = volumeM3 * humidityGap * 0.008;
  const recommendedLitersPerDay = Math.max(
    8,
    Math.round(
      baseLitersPerDay * moistureLoadMultipliers[input.moistureLoad] * 1.1,
    ),
  );

  const minLitersPerDay = Math.max(
    8,
    Math.round(recommendedLitersPerDay * 0.85),
  );
  const maxLitersPerDay = Math.max(
    minLitersPerDay + 2,
    Math.round(recommendedLitersPerDay * 1.2),
  );

  return {
    volumeM3,
    humidityGap,
    recommendedLitersPerDay,
    minLitersPerDay,
    maxLitersPerDay,
    category: resolveCategory(recommendedLitersPerDay),
    loadLabel: moistureLoadLabels[input.moistureLoad],
  };
}
