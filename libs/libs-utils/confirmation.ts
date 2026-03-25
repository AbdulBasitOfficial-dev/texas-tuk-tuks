import Swal from 'sweetalert2';
export const showSuccess = (message: string, handleSuccess?: () => void) => {
    Swal.fire({
        icon: 'success',
        title: 'Success',
        text: message,
        allowOutsideClick: false,
        confirmButtonColor: '#3085d6',
    }).then((result) => {
        if (result.isConfirmed) {
            handleSuccess?.();
        }
    });
};

export const showDeleteConfirmation = (
    handleDelete: (id?: number) => void,
    dialogText?: string,
    id?: number
) => {
    const primaryColor = getComputedStyle(
        document.documentElement
    ).getPropertyValue('--primary-color');

    Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: primaryColor === '' ? '#3085d6' : primaryColor,
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
        if (result.isConfirmed) {
            handleDelete(id);
            Swal.fire({
                title: 'Deleted!',
                text: dialogText || 'Your file has been deleted.',
                icon: 'success',
                confirmButtonColor: '#3085d6',
            });
        }
    });
};