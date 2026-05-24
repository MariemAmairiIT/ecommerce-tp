export default function ApplicationLogo({ className = '', ...props }) {
    return (
        <img
            {...props}
            src="/images/mariebiblio_logo.png"
            alt="mariebiblio"
            className={className}
        />
    );
}
