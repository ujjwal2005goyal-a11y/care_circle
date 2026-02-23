import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("Error caught in ErrorBoundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: "40px",
          margin: "40px",
          background: "#fee2e2",
          border: "2px solid #ef4444",
          borderRadius: "16px",
          color: "#991b1b",
          textAlign: "center",
          fontSize: "1.2rem",
          fontWeight: "600"
        }}>
          ⚠️ Something went wrong loading this section.
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
