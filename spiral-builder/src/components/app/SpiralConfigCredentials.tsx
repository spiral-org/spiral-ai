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

interface FormFields {
  token: string;
  ownerId: string;
}

export default function SpiralConfigCredentials() {
  const { data } = useSpiralConfigQuery();
  const config = data?.success ? data.data : null;
  const updateMutation = useSpiralConfigUpdateMutation();

  const form = useForm<FormFields>({
    defaultValues: { token: "", ownerId: "" },
  });

  useEffect(() => {
    if (config) {
      form.reset({
        token: "",
        ownerId: config.ownerId || "",
      });
    }
  }, [config, form]);

  const onSubmit = useCallback(
    (data: FormFields) => {
      const payload: Record<string, any> = {};
      if (data.token) payload.token = data.token;
      if (data.ownerId) payload.ownerId = data.ownerId;
      if (!Object.keys(payload).length) return;

      updateMutation.mutate(payload, {
        onSuccess(res: any) {
          if (res.success) {
            toast.success("Credentials saved!");
            form.reset({ token: "", ownerId: data.ownerId });
          } else {
            toast.error(res.error?.message);
          }
        },
      });
    },
    [form, updateMutation]
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Credentials</CardTitle>
        <CardDescription>
          Bot token and owner settings. The token is required to connect to
          Discord.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
          <CardContent className="space-y-5">
            <FormField
              control={form.control}
              name="token"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bot Token</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="Leave blank to keep current" {...field} />
                  </FormControl>
                  <FormDescription>
                    Your Discord bot token from the Developer Portal.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="ownerId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Owner User ID</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormDescription>
                    Discord user ID allowed to access the bot dashboard.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button type="submit" disabled={updateMutation.isPending}>
              Save credentials
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
