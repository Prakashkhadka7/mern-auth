// Small store behind the snackbars and the confirmation dialog, so any code
// can call notify.success("...") or await confirmAction({...}).
let state = { toasts: [], dialog: null };
let nextId = 1;
const listeners = new Set();

function update(patch) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

export const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const getSnapshot = () => state;

const push = (type) => (title, text) => {
  // One at a time: a new message replaces the last, so nothing stale lingers.
  update({ toasts: [{ id: nextId++, type, title, text }] });
};

export const notify = {
  success: push("success"),
  error: push("error"),
  info: push("info"),
};

export const dismissToast = (id) =>
  update({ toasts: state.toasts.filter((toast) => toast.id !== id) });

export const confirmAction = (options) =>
  new Promise((resolve) => update({ dialog: { ...options, resolve } }));

export const closeDialog = (confirmed) => {
  state.dialog?.resolve(confirmed);
  update({ dialog: null });
};
