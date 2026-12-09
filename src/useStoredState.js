import { useEffect, useState } from 'react';

const KEY = 'inneklemtedager:v2';

function load() {
  try {
    return JSON.parse(window.localStorage.getItem(KEY)) || {};
  } catch (e) {
    return {};
  }
}

/** Settings kept on this device between visits. */
export default function useStoredState(defaults) {
  const [state, setState] = useState(() => ({ ...defaults, ...load() }));
  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      // Private mode or storage full: settings just aren't remembered.
    }
  }, [state]);
  const update = (patch) => setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  return [state, update];
}
