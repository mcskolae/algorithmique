import type { VirtualNode } from "./vdom.ts";

export type Params = Record<string, string>;

export interface Navigator {
  navigate(path: string): void;
  back(): void;
  replace(path: string): void;
  readonly stack: readonly string[];
  readonly pathname: string;
}

export interface RouteContext {
  params: Params;
  query: URLSearchParams;
  router: Navigator;
}

export type View = (context: RouteContext) => VirtualNode;

export interface Route {
  path: string;
  title: string;
  view: View;
}

export interface RouteMatch {
  route: Route;
  params: Params;
}

export interface HistoryState {
  stack: string[];
}
