import {
  AppWindow,
  Braces,
  Building2,
  Cable,
  Globe,
  LifeBuoy,
  PenTool,
  Smartphone,
  Webhook,
  Workflow,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/content/services";

const map = {
  globe: Globe,
  app: AppWindow,
  mobile: Smartphone,
  code: Braces,
  enterprise: Building2,
  design: PenTool,
  api: Webhook,
  integration: Cable,
  automation: Workflow,
  support: LifeBuoy,
} satisfies Record<IconName, unknown>;

export function ServiceIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const I = map[name];
  return <I strokeWidth={1.4} {...props} />;
}

