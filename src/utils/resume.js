import { PROFILE } from '../data/portfolio';

/**
 * Checks whether /Siddik_M_Resume.pdf actually exists before triggering a download.
 * Prevents fake downloads or SPA HTML fallbacks masquerading as a PDF file.
 */
export async function handleResumeDownload(onNotify) {
  try {
    const response = await fetch(PROFILE.resumePath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';

    if (response.ok && contentType.includes('pdf')) {
      const link = document.createElement('a');
      link.href = PROFILE.resumePath;
      link.download = PROFILE.resumeFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      onNotify?.({
        type: 'success',
        title: 'Downloading Resume',
        message: `${PROFILE.resumeFilename} download has started.`,
      });
      return;
    }

    onNotify?.({
      type: 'warning',
      title: 'Resume PDF Not Yet Uploaded',
      message: `Please add ${PROFILE.resumeFilename} inside the public/ folder to enable direct download.`,
    });
  } catch {
    onNotify?.({
      type: 'warning',
      title: 'Resume Unavailable',
      message: `Could not locate ${PROFILE.resumeFilename}. You can place it in public/${PROFILE.resumeFilename} or reach out via ${PROFILE.email}.`,
    });
  }
}
