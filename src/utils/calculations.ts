import type { Dimensions, CalculatedValues } from '../types/naksha';

export function calculateArea(dimensions: Dimensions): CalculatedValues {
  const northLen = typeof dimensions.northLen === 'number' ? dimensions.northLen : 0;
  const southLen = typeof dimensions.southLen === 'number' ? dimensions.southLen : 0;
  const eastWidth = typeof dimensions.eastWidth === 'number' ? dimensions.eastWidth : 0;
  const westWidth = typeof dimensions.westWidth === 'number' ? dimensions.westWidth : 0;

  const avgLength = (northLen + southLen) / 2;
  const avgWidth = (eastWidth + westWidth) / 2;
  const areaSqFt = avgLength * avgWidth;
  const areaSqYard = areaSqFt / 9;

  return {
    areaSqFt,
    areaSqYard,
    avgLength,
    avgWidth,
  };
}
