import React from 'react';
import type { Dimensions } from '../../types/naksha';

interface DimensionsFormProps {
  data: Dimensions;
  onChange: (data: Dimensions) => void;
}

export function DimensionsForm({ data, onChange }: DimensionsFormProps) {
  return (
    <div>
      <p className="text-gray-600 hindi-text">Dimensions form placeholder</p>
    </div>
  );
}
