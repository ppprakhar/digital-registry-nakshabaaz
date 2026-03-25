import React from 'react';
import type { DraftsmanProfile } from '../../types/naksha';

interface DraftsmanSettingsProps {
  data: DraftsmanProfile;
  onChange: (data: DraftsmanProfile) => void;
}

export function DraftsmanSettings({ data, onChange }: DraftsmanSettingsProps) {
  return (
    <div>
      <p className="text-gray-600 hindi-text">Draftsman settings placeholder</p>
    </div>
  );
}
