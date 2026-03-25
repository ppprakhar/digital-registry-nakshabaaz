interface SignaturePadProps {
  signature: string;
  onSignatureChange: (signature: string) => void;
}

export function SignaturePad(_props: SignaturePadProps) {
  return (
    <div>
      <p className="text-gray-600 hindi-text">Signature pad placeholder</p>
    </div>
  );
}
