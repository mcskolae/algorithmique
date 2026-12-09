export type Attributes = Record<string, string>;

export type EventHandler = (event: Event) => void;

export type EventHandlers = Record<string, EventHandler>;

export interface VirtualString {
  type: "string";
  content: string;
}

export interface VirtualElement {
  type: "element";
  name: string;
  attributes: Attributes;
  events: EventHandlers;
  children: VirtualNode[];
}

export type VirtualNode = VirtualElement | VirtualString;

export type Child = VirtualNode | string | number | boolean | null | undefined | Child[];

export type Props = Record<string, string | number | boolean | EventHandler | null | undefined>;

export interface Root {
  render(virtualNode: VirtualNode): void;
}
