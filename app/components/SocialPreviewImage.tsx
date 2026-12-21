const stops = ["2021", "2022", "2023", "2024", "2025", "2026"];

export function SocialPreviewImage() {
  return (
    <div
      style={{
        width: "1200px",
        height: "630px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#07100d",
        color: "#edf7f1",
        fontFamily: "Arial, Helvetica, sans-serif",
        padding: "64px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 84, fontWeight: 900, letterSpacing: -2, lineHeight: 1 }}>Nicholas Fortune</div>
        <div style={{ color: "#7ef7b9", fontSize: 38, fontWeight: 700 }}>
          Full Stack Engineer · builds with AI coding agents
        </div>
        <div style={{ display: "flex", maxWidth: 1000, color: "#9fb5ab", fontSize: 30, lineHeight: 1.4 }}>
          LioJastip at Lion Parcel: planned for four months, shipped in about three weeks, live at IMBEX 2026. Open
          to remote, hybrid and onsite roles.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
        {stops.map((stop, index) => (
          <div
            key={stop}
            style={{ display: "flex", alignItems: "center", flex: index === stops.length - 1 ? "0 0 auto" : "1 1 auto" }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 4,
                  backgroundColor: index === stops.length - 1 ? "#f5b94a" : "#7ef7b9",
                }}
              />
              <div style={{ color: "#9fb5ab", fontSize: 22 }}>{stop}</div>
            </div>
            {index < stops.length - 1 ? (
              <div style={{ flex: 1, height: 3, marginBottom: 34, backgroundColor: "#1e2f29" }} />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
