export function Section({ id, className, children, ...props }) {
  return (
    <section
      id={id}
      className={`w-full ${className || ''}`.trim()}
      {...props}
    >
      <div className="mx-auto max-w-7xl">
        {children}
      </div>
    </section>
  );
}
