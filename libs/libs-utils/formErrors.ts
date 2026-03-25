import Swal from 'sweetalert2';

export const showError = (error: any) => {
  Swal.fire({
    icon: 'error',
    title: 'Error',
    text: error.message,
    confirmButtonColor: '#3085d6',
  });
};
