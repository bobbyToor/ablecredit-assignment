import { config } from '../config';

export async function hitFileStatusWebhook(
  fileId: string,
  fileName: string,
  status: string,
  message: string | null,
  report: any,
) {
  if (!config.webhookUrl) return;

  await fetch(config.webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fileId, fileName, status, message, report }),
  });
}
