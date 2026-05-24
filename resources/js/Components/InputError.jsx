export default function InputError({ message, className = '', ...props }) {
    return message ? (
        <p
            {...props}
            className={'text-sm font-medium text-rose-300 ' + className}
        >
            {message}
        </p>
    ) : null;
}
