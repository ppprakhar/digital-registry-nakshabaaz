import React from 'react';

interface SignaturePadProps {
  signature: string;
  onSignatureChange: (signature: string) => void;
}

export function SignaturePad({ signature, onSignatureChange }: SignaturePadProps) {
  return (
    <div>
      <p className="text-gray-600 hindi-text">Signature pad placeholder</p>
    </div>
  );
}
