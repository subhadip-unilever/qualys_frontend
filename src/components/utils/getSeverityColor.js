const getSeverityColor = (severity) => {
  switch (severity.toLowerCase()) {
    case "critical":
      return "var(--critical)";
    case "high":
      return "var(--high)";
    case "medium":
      return "var(--medium)";
    case "low":
      return "var(--low)";
    default:
      return "var(--primary)";
  }
};

export default getSeverityColor;
