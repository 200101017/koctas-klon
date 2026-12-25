export function useToast() {
  const ui = useUiStore()
  return { showToast: ui.showToast }
}
