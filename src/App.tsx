import { createSignal } from 'solid-js';
import Bars from './components/bars';

function App() {
  const [count, setCount] = createSignal(10);
  const [delay, setDelay] = createSignal(100);
  const [order, setOrder] = createSignal<number[] | undefined>(undefined);
  const [isSorting, setIsSorting] = createSignal<boolean | undefined>(false);
  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  function randomize() {
    //randomize the bars order
    const bars = Array.from({ length: count() }, (_, i) => i);
    for (let i = bars.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bars[i], bars[j]] = [bars[j], bars[i]];
    }
    setOrder(bars);
  }

  async function sort() {
    setIsSorting(true);
    //sort the bars order using bubble sort with a delay of 100ms between each swap
    const bars = order() ? [...order()!] : Array.from({ length: count() }, (_, i) => i);
    for (let i = 0; i < bars.length - 1; i++) {
      for (let j = 0; j < bars.length - i - 1; j++) {
        if (bars[j] > bars[j + 1]) {
          [bars[j], bars[j + 1]] = [bars[j + 1], bars[j]];
          setOrder([...bars]);
          await sleep(delay());
        }
      }
    }
    setIsSorting(false);
  }

  return (
    <>
      <section className="flex flex-col gap-6 place-content-center place-items-center flex-grow m-8 px-5 py-8 lg:px-0 lg:py-0 lg:gap-8">
        <h1 className="font-heading font-semibold text-text-h text-3xl lg:text-5xl -tracking-[0.035em] lg:-tracking-[0.03em] my-8 lg:my-8">
          My Sorting Visualizer
        </h1>
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-end even:bg-gray-200">
            <Bars count={count()} order={order()} />
          </div>
          <input
            type="range"
            min="10"
            max="150"
            value={count()}
            onInput={(e) => setCount(Number(e.currentTarget.value))}
            className="w-64 lg:w-80"
          />
          <p className="text-text">
            bars:{' '}
            <input
              type="number"
              min="10"
              max="150"
              value={count()}
              onInput={(e) => setCount(Number(e.currentTarget.value))}
              className="border border-border rounded px-3 py-1 text-text-h bg-bg"
            />
          </p>
          <button className="px-4 py-2 hover:bg-emerald-600 bg-emerald-500 text-white rounded min-w-30 disabled:opacity-50" onClick={randomize} disabled={isSorting()}>
            Randomize
          </button>
          <textarea className="w-full h-64 p-4 border border-gray-300 rounded-lg resize-none" placeholder="sorting algorithm..."></textarea>
          <span className="flex gap-4">
            <button className="px-4 py-2  hover:bg-emerald-600 bg-emerald-500 text-white rounded min-w-30 disabled:opacity-50" onClick={sort} disabled={isSorting()}>
              Sort
            </button>
            {/* toggle visibility of advanced options (delay, etc.)*/}
            <button className="px-4 py-2  hover:bg-emerald-600 bg-emerald-500 text-white rounded disabled:opacity-50"
              onClick={() => document.getElementById('advanced-options')?.classList.toggle('hidden')}>
              ⚙
            </button>
          </span>
          <div id="advanced-options" className="flex flex-col items-center gap-4 hidden">
            <p className="text-text">delay: {delay()} ms</p>
            <input type="range" min="10" max="1000" value={delay()} onInput={(e) => setDelay(Number(e.currentTarget.value))} className="w-64 lg:w-80" disabled={isSorting()} />
          </div>
        </div>
      </section>
    </>
  )
}

export default App