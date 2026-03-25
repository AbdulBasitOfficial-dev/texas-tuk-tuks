import moment from 'moment';
export function classNames(...classes: any) {
    return classes.filter(Boolean).join(' ');
}


export function formatDate(inputDate: string) {
    const date = moment(inputDate);
    return date.format('YYYY/MM/DD [at] h:mm a');
}