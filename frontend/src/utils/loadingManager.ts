type Listener = (type: "show" | "hide") => void;

class LoadingManager {
  private listeners = new Set<Listener>();
  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => { this.listeners.delete(fn); };
  }
  show() { this.emit("show"); }
  hide() { this.emit("hide"); }
  private emit(type: "show" | "hide") { for (const fn of this.listeners) fn(type); }
}

export const loadingManager = new LoadingManager();
