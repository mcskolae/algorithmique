import type { VirtualNode } from "../types/index.ts";
import { h } from "../framework/index.ts";

export function field(label: string, control: VirtualNode, wide = false): VirtualNode {
  return h("label", { class: wide ? "field wide" : "field" }, h("span", null, label), control);
}

export function select(
  value: string,
  options: { value: string; label: string }[],
  onChange: (value: string) => void,
): VirtualNode {
  return h(
    "select",
    { value, onChange: (event: Event) => onChange((event.target as HTMLSelectElement).value) },
    options.map((option) =>
      h("option", { value: option.value, selected: option.value === value }, option.label),
    ),
  );
}
