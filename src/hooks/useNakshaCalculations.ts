import { useMemo } from "react";
import type { Dimensions, CalculatedValues } from "../types/naksha";

export function useNakshaCalculations(dimensions: Dimensions): CalculatedValues {
  return useMemo(() => {
    const north = typeof dimensions.northLen === "number" ? dimensions.northLen : 0;
    const south = typeof dimensions.southLen === "number" ? dimensions.southLen : 0;
    const east = typeof dimensions.eastWidth === "number" ? dimensions.eastWidth : 0;
    const west = typeof dimensions.westWidth === "number" ? dimensions.westWidth : 0;

    const avgLength = (north + south) / 2;
    const avgWidth = (east + west) / 2;
    const areaSqFt = avgLength * avgWidth;
    const areaSqMeter = areaSqFt * 0.092903;
    const areaSqYard = areaSqFt / 9;

    return { areaSqFt, areaSqMeter, areaSqYard, avgLength, avgWidth };
  }, [dimensions]);
}
