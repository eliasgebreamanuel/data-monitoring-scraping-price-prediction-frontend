'use client';

import { useState, useCallback } from 'react';

export interface BimUploadResponse {
  qa?: boolean;
  qto?: boolean;
  boq?: boolean;
  message?: string;
  error?: string;
}

export interface BimUploadProgress {
  qa: boolean;
  qto: boolean;
  boq: boolean;
  uploading: boolean;
  error?: string;
}

export const useBimUpload = (projectUuid: string) => {
  const [progress, setProgress] = useState<BimUploadProgress>({
    qa: false,
    qto: false,
    boq: false,
    uploading: false,
  });

  const resetProgress = useCallback(() => {
    setProgress({
      qa: false,
      qto: false,
      boq: false,
      uploading: false,
    });
  }, []);

  const uploadBimFile = useCallback(
    async (file: File): Promise<BimUploadResponse> => {
      setProgress({
        qa: false,
        qto: false,
        boq: false,
        uploading: true,
      });

      const headers = {
        'x-project-uuid': projectUuid,
        'x-project-name': file.name,
      };

      try {
        // POST to check-and-generate endpoint which produces QA/QTO/BOQ and persists links
        const formData = new FormData();
        formData.append('file', file);

        const url = `${process.env.NEXT_PUBLIC_BIM_API}/bim/qa/check-and-generate`;

        let res = await fetch(url, {
          method: 'POST',
          body: formData,
          headers,
        });
        // fallback in case server expects trailing slash
        if (res.status === 405) {
          res = await fetch(`${url}/`, {
            method: 'POST',
            body: formData,
            headers,
          });
        }

        const rawHeader = res.headers.get('X-Response-JSON') || undefined;
        let parsedHeader: any = undefined;
        if (rawHeader) {
          try {
            parsedHeader = JSON.parse(rawHeader);
            if (parsedHeader?.message) {
              setProgress((p) => ({ ...p, error: undefined }));
            }
          } catch {
            // ignore
          }
        }

        if (!res.ok) {
          const text = await res.text();
          const msg = text || `BIM upload failed (${res.status})`;
          setProgress({ qa: false, qto: false, boq: false, uploading: false, error: msg });
          return { error: msg };
        }

        // On success, the backend persists report links when a project UUID header is present.
        // We update progress flags based on header hints if available.
        const reports = parsedHeader?.reports || [];
        const qaOk = reports.includes('qa_report.pdf') || res.headers.get('content-type')?.includes('application/pdf');
        // Business rule: when QA fails, QTO/BOQ should not be considered generated.
        const qtoOk = qaOk && reports.includes('qto_report.pdf');
        const boqOk = qaOk && reports.includes('boq_report.pdf');

        setProgress({ qa: !!qaOk, qto: !!qtoOk, boq: !!boqOk, uploading: false });

        return { qa: !!qaOk, qto: !!qtoOk, boq: !!boqOk, message: parsedHeader?.message };
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
        setProgress({ qa: false, qto: false, boq: false, uploading: false, error: errorMessage });
        return { error: errorMessage };
      }
    },
    [projectUuid]
  );

  const downloadReport = useCallback((blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, []);

  return {
    uploadBimFile,
    // downloadReport kept for backwards compatibility but not used by default
    downloadReport,
    progress,
    resetProgress,
    isUploading: progress.uploading,
  };
};
