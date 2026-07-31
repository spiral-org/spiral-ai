import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useSpiralConfigQuery, useSpiralConfigUpdateMutation } from "@/lib/api/queries";
import { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface FormFields {
  perGuildSlash: boolean;
  disabledCommands: string;
  loggingLevel: string;
}

export default function SpiralConfigAdvanced() {
  const { data } = useSpiralConfigQuery();
  const config = data?.success ? data.data : null;
  const updateMutation = useSpiralConfigUpdateMutation();

  const form = useForm<FormFields>({
    defaultValues: {
      perGuildSlash: false,
      disabledCommands: "",
      loggingLevel: "info",
    },
  });

  useEffect(() => {
    if (config) {
      form.reset({
        perGuildSlash: config.perGuildSlash || false,
        disabledCommands: (config.disabledCommands || []).join(", "),
        loggingLevel: config.logging?.level || "info",
      });
    }
  }, [config, form]);

  const onSubmit = useCallback(
    (data: FormFields) => {
      updateMutation.mutate(
        {
          perGuildSlash: data.perGuildSlash,
          disabledCommands: data.disabledCommands
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          logging: { level: data.loggingLevel || "info" },
        },
        {
          onSuccess(res: any) {
            toast.success(res.success ? "Settings saved!" : res.error?.message);
          },
        }
      );
    },
    [updateMutation]
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Advanced</CardTitle>
        <CardDescription>
          Slash command registration, disabled commands, and logging.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
          <CardContent className="space-y-5">
            <FormField
              control={form.control}
              name="perGuildSlash"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                  <div className="space-y-0.5">
                    <FormLabel>Per-Guild Slash Commands</FormLabel>
                    <FormDescription>
                      Register slash commands per-guild instead of globally.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="disabledCommands"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Disabled Commands</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. ban, kick"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Comma-separated list of command names to disable.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="loggingLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Log Level</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormDescription>
                    Log verbosity: debug, info, warn, error.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button type="submit" disabled={updateMutation.isPending}>
              Save settings
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
