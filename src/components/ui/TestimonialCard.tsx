import { Star } from 'lucide-react';
import Image from 'next/image';

export interface Testimonial {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  review: string;
  location?: string;
}

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="w-80 min-w-[320px] bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col gap-3 select-none">
      {/* Rating bintang */}
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < testimonial.rating
                ? 'fill-amber-400 text-amber-400'
                : 'fill-gray-200 text-gray-200'
            }`}
          />
        ))}
      </div>

      {/* Teks ulasan */}
      <p className="text-sm text-gray-700 leading-relaxed flex-1">
        &ldquo;{testimonial.review}&rdquo;
      </p>

      {/* Nama + Avatar */}
      <div className="flex items-center gap-3 pt-1 border-t border-gray-50">
        <Image
          src={testimonial.avatar}
          alt={testimonial.name}
          width={36}
          height={36}
          className="rounded-full object-cover flex-shrink-0"
        />
        <div>
          <p className="text-sm font-semibold text-gray-900 leading-tight">{testimonial.name}</p>
          {testimonial.location && (
            <p className="text-xs text-gray-400 mt-0.5">{testimonial.location}</p>
          )}
        </div>
      </div>
    </div>
  );
}
