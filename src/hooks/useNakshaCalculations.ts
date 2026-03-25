import { useMemo } from 'react';
import type { Dimensions, CalculatedValues } from '../types/naksha';
import { calculateArea } from '../utils/calculations';

export function useNakshaCalculations(dimensions: Dimensions): CalculatedValues {
  return useMemo(() => calculateArea(dimensions), [dimensions]);
}
