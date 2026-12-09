import type { EventHandler, VirtualNode } from "./vdom.ts";

export interface RecordPatch<V> {
  set: Record<string, V>;
  remove: string[];
}

export type Patch =
  | { type: "none" }
  | { type: "text"; content: string }
  | { type: "replace"; node: VirtualNode }
  | { type: "remove" }
  | {
      type: "update";
      attributes: RecordPatch<string>;
      events: RecordPatch<EventHandler>;
      children: Patch[];
      additions: VirtualNode[];
    };
