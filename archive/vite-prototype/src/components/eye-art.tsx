export function EyeArt({ className = "" }: { className?: string }) {
  return (
    <span className={`eye-art ${className}`} aria-hidden="true">
      <img
        src="/images/khojj-eye.png"
        alt=""
        draggable="false"
        width="1080"
        height="1350"
      />
    </span>
  );
}
