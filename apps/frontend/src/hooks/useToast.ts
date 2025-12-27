export const useToast = () => {
  const showToast = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
    // Simple implementation - can be enhanced later with a toast library
    console.log(`[${type.toUpperCase()}] ${message}`)
    
    // Optionally show browser alert for errors
    if (type === 'error') {
      // Could use browser alert for now, but better to implement proper toast
      // alert(message)
    }
  }

  return {
    showToast,
  }
}
