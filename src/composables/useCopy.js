import {showFailToast, showSuccessToast} from 'vant';

export function useCopy() {
  async function copy(text, {duration = 500} = {}) {
    try {
      await navigator.clipboard.writeText(text);
      showSuccessToast({message: 'Copied', duration});
    } catch {
      showFailToast({message: 'Could not copy', duration});
    }
  }

  return {copy};
}
