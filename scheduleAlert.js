function scheduleAlert(message, delayMs) {
  if (delayMs < 0) {
    console.error("Invalid delay value");
    return;
  }
  setTimeout(() => console.log(message), delayMs);
}

// Test cases
console.log("Starting tests...");
scheduleAlert("High CPU Usage", 2000);
scheduleAlert("Memory Leak Detected", 1000);
scheduleAlert("Disk Full", 0);
scheduleAlert("Invalid Alert", -500);
