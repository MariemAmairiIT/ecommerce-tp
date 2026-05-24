export default function PrimaryButton({
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            className={
                `shadow-violet-glow hover:shadow-gold-glow inline-flex items-center justify-center rounded-md border border-amber-200/20 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-amber-500 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition duration-200 ease-in-out hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2 focus:ring-offset-slate-950 active:translate-y-0 ${
                    disabled && 'opacity-25'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
