export async function simulateVirusScan() {
  const delay = Math.random() * 2000 + 1000;
  await new Promise((resolve) => setTimeout(resolve, delay));

  const clean = Math.random() > 0.25;

  return { clean, scannedAt: new Date().toISOString() };
}
