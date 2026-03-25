import React from 'react';
import type { PropertyDetails } from '../../types/naksha';

interface PropertyFormProps {
  data: PropertyDetails;
  onChange: (data: PropertyDetails) => void;
}

export function PropertyForm({ data, onChange }: PropertyFormProps) {
  return (
    <div>
      <p className="text-gray-600 hindi-text">Property form placeholder</p>
    </div>
  );
}
