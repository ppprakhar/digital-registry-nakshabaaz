import React from 'react';
import type { NakshaData } from '../../types/naksha';

interface NakshaPreviewProps {
  data: NakshaData;
}

export function NakshaPreview({ data }: NakshaPreviewProps) {
  return (
    <div className="aspect-[1/1.414] bg-white border-2 border-gray-800 rounded">
      <p className="text-gray-500 hindi-text p-4">Map preview placeholder</p>
    </div>
  );
}
