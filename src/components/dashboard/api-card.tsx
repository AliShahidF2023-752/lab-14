import type { ReactNode } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type ApiCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
};

export function ApiCard({ title, description, icon, children }: ApiCardProps) {
  return (
    <Card className="flex flex-col shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="font-headline text-2xl">{title}</CardTitle>
            <CardDescription className="mt-1">{description}</CardDescription>
          </div>
          {icon}
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        {children}
      </CardContent>
    </Card>
  );
}
