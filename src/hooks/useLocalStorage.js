import { useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const storedValue = JSON.parse(localStorage.getItem(key));

  const [value, setValue] = useState(storedValue || initialValue);

  const setStoredValue = (val) => {
    setValue(val);
    localStorage.setItem(key, JSON.stringify(val));
  };

  return [value, setStoredValue];
}
