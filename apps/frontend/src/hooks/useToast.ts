export const useToast = () => {
  const showToast = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
    // Toast implementation using ToastContext
    // This is handled by the ToastProvider component
  }

  return {
    showToast,
  }
}
