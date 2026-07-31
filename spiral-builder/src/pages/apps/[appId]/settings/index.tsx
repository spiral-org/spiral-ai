import AppLayout from "@/components/app/AppLayout";
import dynamic from "next/dynamic";

const SpiralConfigGeneral = dynamic(
  () => import("@/components/app/SpiralConfigGeneral"),
  { ssr: false }
);
const SpiralConfigCredentials = dynamic(
  () => import("@/components/app/SpiralConfigCredentials"),
  { ssr: false }
);
const SpiralConfigAdvanced = dynamic(
  () => import("@/components/app/SpiralConfigAdvanced"),
  { ssr: false }
);
const AppSettingsDelete = dynamic(
  () => import("@/components/app/AppSettingsDelete"),
  { ssr: false }
);

const breadcrumbs = [
  {
    label: "Settings",
  },
];

export default function AppSettingsPage() {
  return (
    <AppLayout title="Settings" breadcrumbs={breadcrumbs}>
      <div className="flex flex-col md:flex-row justify-between items-end space-y-5 md:space-y-0">
        <div>
          <h1 className="text-lg font-semibold md:text-2xl mb-1">
            Bot Settings
          </h1>
          <p className="text-muted-foreground text-sm">
            Configure your spiral.json settings here.
          </p>
        </div>
      </div>
      <div className="my-8 h-px bg-border" />
      <div className="grid gap-6">
        <SpiralConfigGeneral />
        <SpiralConfigCredentials />
        <SpiralConfigAdvanced />
        <AppSettingsDelete />
      </div>
    </AppLayout>
  );
}
