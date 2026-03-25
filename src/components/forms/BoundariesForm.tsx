import React from 'react';
import type { Boundaries } from '../../types/naksha';

interface BoundariesFormProps {
  data: Boundaries;
  onChange: (data: Boundaries) => void;
}

export function BoundariesForm({ data, onChange }: BoundariesFormProps) {
  return (
    <div>
      <p className="text-gray-600 hindi-text">Boundaries form placeholder</p>
    </div>
  );
}
