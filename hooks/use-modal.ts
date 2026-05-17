"use client";

import { useState, useCallback } from "react";

interface ModalState<T> {
  isOpen: boolean;
  data: T | null;
  open: (data: T) => void;
  close: () => void;
}

export function useModal<T = void>(): ModalState<T> {
  const [state, setState] = useState<{ isOpen: boolean; data: T | null }>({
    isOpen: false,
    data: null,
  });

  const open = useCallback((data: T) => {
    setState({ isOpen: true, data });
  }, []);

  const close = useCallback(() => {
    setState({ isOpen: false, data: null });
  }, []);

  return { isOpen: state.isOpen, data: state.data, open, close };
}
