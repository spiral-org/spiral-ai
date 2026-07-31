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
import { useSpiralConfigQuery, useSpiralConfigUpdateMutation } from "@/lib/api/queries";
import { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const ALL_INTENTS = [
  "Guilds",
  "GuildMembers",
  "GuildModeration",
  "GuildBans",
  "GuildEmojisAndStickers",
  "GuildIntegrations",
  "GuildWebhooks",
  "GuildInvites",
  "GuildVoiceStates",
  "GuildPresences",
  "GuildMessages",
  "GuildMessageReactions",
  "GuildMessageTyping",
  "DirectMessages",
  "DirectMessageReactions",
  "DirectMessageTyping",
  "MessageContent",
  "GuildScheduledEvents",
  "AutoModerationConfiguration",
  "AutoModerationExecution",
];

interface FormFields {
  name: string;
  prefix: string;
  clientId: string;
  intents: string[];
}

export default function SpiralConfigGeneral() {
  const { data } = useSpiralConfigQuery();
  const config = data?.success ? data.data : null;
  const updateMutation = useSpiralConfigUpdateMutation();

  const form = useForm<FormFields>({
    defaultValues: { name: "", prefix: "!", clientId: "", intents: [] },
  });

  useEffect(() => {
    if (config) {
      form.reset({
        name: config.name || "",
        prefix: config.prefix || "!",
        clientId: config.clientId || "",
        intents: config.intents || [],
      });
    }
  }, [config, form]);

  const onSubmit = useCallback(
    (data: FormFields) => {
      updateMutation.mutate(data, {
        onSuccess(res: any) {
          toast.success(res.success ? "Settings saved!" : res.error?.message);
        },
      });
    },
    [updateMutation]
  );

  const toggleIntent = (intent: string) => {
    const current = form.getValues("intents");
    form.setValue(
      "intents",
      current.includes(intent)
        ? current.filter((i) => i !== intent)
        : [...current, intent]
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>General</CardTitle>
        <CardDescription>
          Basic bot configuration for SpiralCord.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
          <CardContent className="space-y-5">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bot Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="prefix"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Command Prefix</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormDescription>
                    The prefix for text commands (e.g. !help).
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="clientId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Client ID</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormDescription>
                    Discord application client ID from the Developer Portal.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="intents"
              render={() => (
                <FormItem>
                  <FormLabel>Gateway Intents</FormLabel>
                  <FormDescription>
                    Select the gateway intents your bot needs.
                  </FormDescription>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {ALL_INTENTS.map((intent) => {
                      const active = form.watch("intents").includes(intent);
                      return (
                        <Button
                          key={intent}
                          type="button"
                          variant={active ? "default" : "outline"}
                          size="sm"
                          onClick={() => toggleIntent(intent)}
                        >
                          {intent}
                        </Button>
                      );
                    })}
                  </div>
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
