"use client";

import * as React from "react";

type State = { open: boolean };
type Action = { type: "OPEN" } | { type: "CLOSE" };

const listeners: Array<(state: State) => void> = [];
let memoryState: State = { open: false };

function dispatch(action: Action) {
  memoryState = { open: action.type === "OPEN" };
  listeners.forEach((listener) => listener(memoryState));
}

export function openChangePasswordModal() {
  dispatch({ type: "OPEN" });
}

export function useChangePasswordModal() {
  const [state, setState] = React.useState<State>(memoryState);

  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index !== -1) listeners.splice(index, 1);
    };
  }, []);

  const closeDialog = () => dispatch({ type: "CLOSE" });

  return { ...state, closeDialog };
}
