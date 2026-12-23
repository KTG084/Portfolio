import useWindowStore, { type WindowKey } from "@/store/window";

const WindowControl = ({ target }: { target: WindowKey }) => {
  const { closeWindow, minimizeWindow, toggleMaximize } = useWindowStore.getState();

  return (
    <div className="window-controls">
      <button type="button" className="close" aria-label="Close" onClick={() => closeWindow(target)}>
        <span aria-hidden>×</span>
      </button>
      <button type="button" className="minimize" aria-label="Minimize" onClick={() => minimizeWindow(target)}>
        <span aria-hidden>–</span>
      </button>
      <button type="button" className="maximize" aria-label="Full screen" onClick={() => toggleMaximize(target)}>
        <span aria-hidden>+</span>
      </button>
    </div>
  );
};

export default WindowControl;
