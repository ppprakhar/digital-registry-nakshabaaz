import type { NakshaData } from '../../types/naksha';

interface NakshaPreviewProps {
  data: NakshaData;
}

export function NakshaPreview(_props: NakshaPreviewProps) {
  return (
    <div className="aspect-[1/1.414] bg-white border-2 border-gray-800 rounded flex items-center justify-center">
      <p className="text-gray-500 hindi-text text-center">नक्शा यहाँ दिखेगा</p>
    </div>
  );
}
