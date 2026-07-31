import { useRouter } from "next/router";
import { useEffect } from "react";
import {
  useAppEmojisQuery,
  useAppEntitiesQuery,
  useAppQuery,
  useAppsQuery,
  useCommandQuery,
  useCommandsQuery,
  useEventListenerQuery,
  useEventListenersQuery,
  useMessageInstancesQuery,
  useMessageQuery,
  useMessagesQuery,
  useUserQuery,
  useVariableQuery,
  useVariablesQuery,
  usePluginsQuery,
  usePluginInstanceQuery,
  usePluginInstancesQuery,
} from "../api/queries";
import { useAppId, usePluginId } from "./params";

export function useResponseData(
  {
    data,
  }: {
    data?: any;
  },
  callback?: (res: any) => void
): any {
  useEffect(() => {
    if (data !== undefined && callback) {
      callback(data);
    }
  }, [data, callback]);

  return data?.success ? data.data : undefined;
}

export function useUser(callback?: (res: any) => void) {
  const query = useUserQuery();
  return useResponseData(query, callback);
}

export function useApps(callback?: (res: any) => void) {
  const query = useAppsQuery();
  return useResponseData(query, callback);
}

export function useApp(callback?: (res: any) => void) {
  const router = useRouter();
  const query = useAppQuery(router.query.appId as string);
  return useResponseData(query, callback);
}

export function useAppEntities(callback?: (res: any) => void) {
  const router = useRouter();
  const query = useAppEntitiesQuery(router.query.appId as string);
  return useResponseData(query, callback);
}

export function useAppEmojis(callback?: (res: any) => void) {
  const router = useRouter();
  const query = useAppEmojisQuery(router.query.appId as string);
  return useResponseData(query, callback);
}

export function useCommands(callback?: (res: any) => void) {
  const router = useRouter();
  const query = useCommandsQuery(router.query.appId as string);
  return useResponseData(query, callback);
}

export function useCommand(callback?: (res: any) => void) {
  const router = useRouter();
  const query = useCommandQuery(
    router.query.appId as string,
    router.query.cmdId as string
  );
  return useResponseData(query, callback);
}

export function useEventListeners(callback?: (res: any) => void) {
  const router = useRouter();
  const query = useEventListenersQuery(router.query.appId as string);
  return useResponseData(query, callback);
}

export function useEventListener(callback?: (res: any) => void) {
  const router = useRouter();
  const query = useEventListenerQuery(
    router.query.appId as string,
    router.query.eventId as string
  );
  return useResponseData(query, callback);
}

export function useVariables(callback?: (res: any) => void) {
  const router = useRouter();
  const query = useVariablesQuery(router.query.appId as string);
  return useResponseData(query, callback);
}

export function useVariable(callback?: (res: any) => void) {
  const router = useRouter();
  const query = useVariableQuery(
    router.query.appId as string,
    router.query.variableId as string
  );
  return useResponseData(query, callback);
}

export function useMessages(callback?: (res: any) => void) {
  const router = useRouter();
  const query = useMessagesQuery(router.query.appId as string);
  return useResponseData(query, callback);
}

export function useMessage(callback?: (res: any) => void) {
  const router = useRouter();
  const query = useMessageQuery(
    router.query.appId as string,
    router.query.messageId as string
  );
  return useResponseData(query, callback);
}

export function useMessageInstances(callback?: (res: any) => void) {
  const router = useRouter();
  const query = useMessageInstancesQuery(
    router.query.appId as string,
    router.query.messageId as string
  );
  return useResponseData(query, callback);
}

export function usePlugins(callback?: (res: any) => void) {
  const query = usePluginsQuery();
  return useResponseData(query, callback);
}

export function usePlugin(callback?: (res: any) => void) {
  const plugins = usePlugins(callback);
  const pluginId = usePluginId();
  return plugins?.find((p: any) => p!.id === pluginId);
}

export function usePluginInstances(callback?: (res: any) => void) {
  const query = usePluginInstancesQuery(useAppId());
  return useResponseData(query, callback);
}

export function usePluginInstance(callback?: (res: any) => void) {
  const query = usePluginInstanceQuery(useAppId(), usePluginId());
  return useResponseData(query, callback);
}

export function useAppStateGuildChannels(_guildId?: string | null): any[] {
  return [];
}

export function useAppStateGuilds(): any[] {
  return [];
}

export function useAppStateGuild(_guildId?: string | null): any {
  return undefined;
}

export function useAppStateGuildChannel(_guildId?: string | null, _channelId?: string | null): any {
  return undefined;
}
