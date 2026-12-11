export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        maxWidth: "430px",
        margin: "0 auto",
        padding: "112px 24px 80px",
        position: "relative",
        zIndex: 1,
      }}
    >
      {children}
    </div>
  );
}
