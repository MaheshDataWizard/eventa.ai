import { useCallback } from 'react';
import toast from 'react-hot-toast';

export const useContactForm = () => {
  const onSubmit = useCallback(async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    formData.append('access_key', import.meta.env.VITE_API_KEY_WEB3);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Thank you for submission');
        event.target.reset();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }, []);

  return { onSubmit };
};
