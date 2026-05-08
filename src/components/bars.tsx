import { createMemo, For } from 'solid-js';

function Bars(props: { count: number, order?: number[] }) {
const order = createMemo(() => {
    const currentCount = props.count;
    const customOrder = props.order;

    if (!customOrder || customOrder.length !== currentCount) {
      return Array.from({ length: currentCount }, (_, i) => i);
    }

    return customOrder;
  });

return (
  <For each={order()}>
    {(i) => (
      <div
        className="h-[200px] bg-stone-200 even:bg-emerald-500"
        id={`bar-${i}`}
        style={{
          width: `${600 / props.count}px`,
          height: `${400 - (props.count - 1 - i) * (400 / props.count)}px`,
        }}
      />
    )}
  </For>
)
}

export default Bars;