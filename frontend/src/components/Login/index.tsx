import useAuth from "@/hooks/useAuth";
import { Text } from "@chakra-ui/react"
export default function LoginPage() {
  const { loginMutation } = useAuth();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    loginMutation.mutate({
      username: String(form.get("username")),
      password: String(form.get("password")),
    });
  };

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100dvh",
        backgroundColor: "black",
        color: "white",
      }}
    >
      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem 1rem",
        }}
      >
        <form
          onSubmit={onSubmit}
          style={{
            width: "100%",
            maxWidth: 420,
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            gap: "1rem",
          }}
        >
          {/* Title with same gradient as dashboard */}
          <div
            style={{
              textAlign: "center",
              marginBottom: "0.5rem",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              fontSize: "clamp(2rem, 5vw, 3.25rem)",
              lineHeight: 1.1,
            }}
          >
            <Text>
              LOGIN
            </Text>
          </div>

          {/* Email */}
          <input
            name="username"
            placeholder="Email"
            autoComplete="username"
            style={{
              padding: "0.9rem 0.95rem",
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.15)",
              backgroundColor: "rgba(24,24,24,0.55)",
              color: "white",
              outline: "none",
              transition: "border-color 150ms, box-shadow 150ms, background 150ms",
              boxShadow: "none",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
              e.currentTarget.style.boxShadow = "0 0 0 2px rgba(139,92,246,0.35)";
              e.currentTarget.style.backgroundColor = "rgba(24,24,24,0.7)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.backgroundColor = "rgba(24,24,24,0.55)";
            }}
          />

          {/* Password */}
          <input
            name="password"
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            style={{
              padding: "0.9rem 0.95rem",
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.15)",
              backgroundColor: "rgba(24,24,24,0.55)",
              color: "white",
              outline: "none",
              transition: "border-color 150ms, box-shadow 150ms, background 150ms",
              boxShadow: "none",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
              e.currentTarget.style.boxShadow = "0 0 0 2px rgba(139,92,246,0.35)";
              e.currentTarget.style.backgroundColor = "rgba(24,24,24,0.7)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.backgroundColor = "rgba(24,24,24,0.55)";
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "1.25rem", // space between buttons
              marginTop: "0.5rem",
            }}
          >
            <button
              type="submit"
              disabled={loginMutation.isPending}
              aria-label="Proceed"
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                padding: "0.4rem 0.25rem",
                cursor: loginMutation.isPending ? "default" : "pointer",
                opacity: loginMutation.isPending ? 0.6 : 1,
                transition: "transform 120ms, opacity 120ms",
              }}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <Text>
                {loginMutation.isPending ? "Processing…" : "Proceed"}
              </Text>
            </button>
          </div>

          {loginMutation.isError && (
            <p style={{ color: "salmon", textAlign: "center", marginTop: "0.25rem" }}>
              Login failed. Try again.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
