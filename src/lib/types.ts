import type { LucideIcon } from "lucide-react";

export interface Product {
  id: string;
  name: string;
  description: string;
  imageId: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  imageId: string;
  icon: LucideIcon;
}
