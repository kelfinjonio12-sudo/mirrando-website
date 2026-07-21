import React from 'react';

// If cn utility does not exist, use a simple fallback
const clsx = (...classes: (string | undefined | null | false)[]) => 
  classes.filter(Boolean).join(' ');

export default function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx('animate-pulse rounded-md bg-gray-200', className)}
      {...props}
    />
  );
}
