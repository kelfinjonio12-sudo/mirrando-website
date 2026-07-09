import Image from 'next/image';
import type { Certification } from '@/types/database';

interface CertificationBadgeProps {
  certification: Certification;
  variant?: 'full' | 'compact';
}

// Konfigurasi visual per nama sertifikasi
const certConfig: Record<string, { emoji: string; color: string; bgColor: string; borderColor: string }> = {
  BPOM: {
    emoji: '🏛️',
    color: 'text-blue-700',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
  },
  'Halal MUI': {
    emoji: '☪️',
    color: 'text-green-700',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
  },
  SNI: {
    emoji: '🏅',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
  },
};

function getConfig(name: string) {
  return (
    certConfig[name] ?? {
      emoji: '✅',
      color: 'text-gray-700',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200',
    }
  );
}

export default function CertificationBadge({
  certification,
  variant = 'full',
}: CertificationBadgeProps) {
  const config = getConfig(certification.name);

  if (variant === 'compact') {
    return (
      <div
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 ${config.bgColor} ${config.borderColor}`}
      >
        <span className="text-base">{config.emoji}</span>
        <span className={`text-sm font-semibold ${config.color}`}>{certification.name}</span>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center gap-4 rounded-2xl border-2 p-6 text-center transition-transform hover:-translate-y-1 ${config.bgColor} ${config.borderColor}`}
    >
      {/* Image or Emoji */}
      {certification.image_url ? (
        <div className="relative h-20 w-20 overflow-hidden rounded-xl">
          <Image
            src={certification.image_url}
            alt={certification.name}
            fill
            className="object-contain"
            sizes="80px"
          />
        </div>
      ) : (
        <div className={`flex h-20 w-20 items-center justify-center rounded-2xl text-4xl ${config.bgColor} border ${config.borderColor}`}>
          {config.emoji}
        </div>
      )}

      {/* Name */}
      <h3 className={`text-xl font-bold ${config.color}`}>{certification.name}</h3>

      {/* Description */}
      {certification.description && (
        <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
          {certification.description}
        </p>
      )}
    </div>
  );
}
