import { Link } from '@inertiajs/react';

export default function ResponsiveNavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={`flex w-full items-start border-l-4 py-2 pe-4 ps-3 ${
                active
                    ? 'border-amber-300 bg-amber-300/10 text-amber-100 focus:border-amber-200 focus:bg-amber-300/15 focus:text-white'
                    : 'border-transparent text-slate-300 hover:border-violet-300 hover:bg-white/5 hover:text-white focus:border-violet-300 focus:bg-white/5 focus:text-white'
            } text-base font-medium transition duration-150 ease-in-out focus:outline-none ${className}`}
        >
            {children}
        </Link>
    );
}
