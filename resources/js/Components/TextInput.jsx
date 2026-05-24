import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export default forwardRef(function TextInput(
    { type = 'text', className = '', isFocused = false, ...props },
    ref,
) {
    const localRef = useRef(null);

    useImperativeHandle(ref, () => ({
        focus: () => localRef.current?.focus(),
    }));

    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus();
        }
    }, [isFocused]);

    return (
        <input
            {...props}
            type={type}
            className={
                'rounded-md border-white/10 bg-white/[0.07] text-sm text-white shadow-sm placeholder:text-slate-500 focus:border-amber-300/70 focus:bg-white/[0.1] focus:ring-amber-300/30 ' +
                className
            }
            ref={localRef}
        />
    );
});
