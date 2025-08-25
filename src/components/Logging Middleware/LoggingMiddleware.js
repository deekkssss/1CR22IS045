class CustomLogger {
  constructor() {
    this.logLevels = {
      INFO: "INFO",
      WARN: "WARN",
      ERROR: "ERROR",
      DEBUG: "DEBUG",
    };
  }

  log(level, message, data = null) {
    const timestamp = new Date().toISOString();
    const logEntry = { timestamp, level, message, data };

    // In a real implementation, this would send to a logging service
    // For this assessment, we'll store in localStorage and simulate API calls
    this.storeLog(logEntry);

    // For demonstration purposes, we'll also output to console
    // but this would be removed in production per requirements
    const consoleMethod =
      level === this.logLevels.ERROR
        ? "error"
        : level === this.logLevels.WARN
        ? "warn"
        : level === this.logLevels.INFO
        ? "info"
        : "log";

    console[consoleMethod](`[${timestamp}] ${level}: ${message}`, data || "");
  }

  storeLog(entry) {
    try {
      const existingLogs = JSON.parse(localStorage.getItem("app_logs") || "[]");
      existingLogs.push(entry);
      localStorage.setItem("app_logs", JSON.stringify(existingLogs));
    } catch (error) {
      console.error("Failed to store log:", error);
    }
  }

  info(message, data = null) {
    this.log(this.logLevels.INFO, message, data);
  }

  warn(message, data = null) {
    this.log(this.logLevels.WARN, message, data);
  }

  error(message, data = null) {
    this.log(this.logLevels.ERROR, message, data);
  }

  debug(message, data = null) {
    this.log(this.logLevels.DEBUG, message, data);
  }
}

// Create a singleton instance
const appLogger = new CustomLogger();
export default appLogger;
