import { cn } from "@/data/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-10", className)}>
      {children}
    </div>
  );
}
