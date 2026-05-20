'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Download, FileText, RefreshCw } from 'lucide-react';

type ProjectLike = {
  project_uuid?: string;
  bim_model?: string | string[];
};

type ReportLike = {
  report_url?: string;
  file_url?: string;
  url?: string;
  report_type?: string;
  type?: string;
  name?: string;
  title?: string;
  project_id?: string;
  project_uuid?: string;
};

const ReportCard = ({
  title,
  onDownload,
  disabled,
  isLoading,
  secondaryLabel,
  onSecondaryAction,
  secondaryDisabled,
  secondaryLoading,
  secondaryIconOnly,
}: {
  title: string;
  onDownload?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  secondaryLabel?: string;
  onSecondaryAction?: () => void;
  secondaryDisabled?: boolean;
  secondaryLoading?: boolean;
  secondaryIconOnly?: boolean;
}) => (
  <div className="flex items-center justify-between border border-[#DFE4EA] p-4 rounded-lg bg-white hover:shadow-md transition">
    <div className="flex items-center gap-4">
      <div className="w-[44px] h-[44px] bg-[#F4F4F5] rounded-xl flex items-center justify-center text-[#1E293B]">
        <FileText size={20} />
      </div>
      <div>
        <p className="text-[14px] font-medium text-[#1E293B]">{title}</p>
        <p className="text-[12px] text-[#8899A8]">
          {disabled && !isLoading ? 'PDF file' : 'PDF file'}
        </p>
      </div>
    </div>
    <div className="flex items-center gap-2">
      {secondaryLabel && onSecondaryAction ? (
        <button
          onClick={onSecondaryAction}
          disabled={secondaryDisabled}
          className={`border border-[#C5CED8] text-[#1E293B] rounded-lg bg-white hover:bg-[#F8FAFC] transition disabled:opacity-40 disabled:cursor-not-allowed ${secondaryIconOnly ? 'p-2' : 'px-3 py-2 text-[13px] font-medium'}`}
        >
          {secondaryIconOnly ? (
            <RefreshCw size={16} className={secondaryLoading ? 'animate-spin' : ''} />
          ) : secondaryLoading ? (
            'Refreshing...'
          ) : (
            secondaryLabel
          )}
        </button>
      ) : null}
      <button
        onClick={onDownload}
        disabled={disabled}
        className="p-2 border border-[#C5CED8] text-[#1E293B] rounded-lg bg-[#F8FAFC] hover:bg-[#EEF2F7] transition disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Download size={16} />
      </button>
    </div>
  </div>
);

export default function ReportsGrid({ project }: { project: ProjectLike }) {
  const [reports, setReports] = useState<ReportLike[]>([]);
  const [designId, setDesignId] = useState('');
  const [localReports, setLocalReports] = useState<Record<string, boolean>>({
    qa: false,
    qto: false,
    boq: false,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [interiorLoading, setInteriorLoading] = useState(false);

  const projectUuid = project?.project_uuid || '';

  const loadReports = useCallback(async () => {
    setIsLoading(true);
    if (!projectUuid) {
      setIsLoading(false);
      return;
    }
    try {
      // Check localStorage for uploaded reports
      const storedReports = localStorage.getItem(`bim_reports_${projectUuid}`);
      if (storedReports) {
        const parsed = JSON.parse(storedReports);
        setLocalReports(parsed);
      }

      // Fetch reports from BIM API
      const res = await fetch(`${process.env.NEXT_PUBLIC_BIM_API}/bim/reports`, {
        cache: 'no-store',
      });
      if (!res.ok) {
        setIsLoading(false);
        return;
      }
      const data = await res.json();
      const list = Array.isArray(data) ? data : data?.data;
      if (!Array.isArray(list)) {
        setIsLoading(false);
        return;
      }
      // Filter reports for this project and pick the latest
      const filtered = list
        .filter((r: any) => (r.project_id || r.project_uuid) === projectUuid)
        .sort((a: any, b: any) => {
          const ta = new Date(a.created_at || a.updated_at || 0).getTime();
          const tb = new Date(b.created_at || b.updated_at || 0).getTime();
          return tb - ta;
        });
      setReports(filtered);
    } catch (error) {
      console.error('Error loading reports:', error);
      setReports([]);
    } finally {
      setIsLoading(false);
    }
  }, [projectUuid]);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const bimModelUrl = Array.isArray(project?.bim_model)
    ? project.bim_model[0]
    : project?.bim_model;

  const findReportUrl = (keyword: string) => {
    // Use the latest report row for direct stored QA/QTO/BOQ URLs
    if (!reports || reports.length === 0) return '';
    const latest = reports[0] as any;
    const key = keyword.toLowerCase();
    if (key === 'qa' && Array.isArray(latest.qa) && latest.qa.length > 0) return latest.qa[0];
    if (key === 'qto' && Array.isArray(latest.qto) && latest.qto.length > 0) return latest.qto[0];
    if (key === 'boq' && Array.isArray(latest.boq) && latest.boq.length > 0) return latest.boq[0];

    // Fallback: search generic url fields
    const lower = keyword.toLowerCase();
    const match = reports.find((r) => {
      const type = (r.report_type || r.type || '').toLowerCase();
      const name = (r.name || r.title || '').toLowerCase();
      return type.includes(lower) || name.includes(lower);
    });
    return match?.report_url || match?.file_url || match?.url || '';
  };

  const links = useMemo(
    () => ({
      qa: findReportUrl('qa'),
      qto: findReportUrl('qto'),
      boq: findReportUrl('boq'),
      interior: findReportUrl('interior'),
      consolidation: findReportUrl('consolidation'),
    }),
    [reports]
  );

  const openLink = (url?: string) => {
    if (!url) return;
    // open in new tab as a fallback; preferred is downloading via fetch
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const downloadFromUrl = async (url: string, filename?: string) => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Failed to fetch report: ${res.status}`);
      const blob = await res.blob();
      const aUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = aUrl;
      a.download = filename || 'report.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(aUrl);
    } catch (err) {
      console.error('Download failed', err);
      // fallback to opening link
      openLink(url);
    }
  };

  const handleDownload = async (reportType: string) => {
    // Prefer local in-memory stored reports (uploaded during session)
    if (localReports[reportType as keyof typeof localReports]) {
      const stored = localStorage.getItem(
        `bim_report_${projectUuid}_${reportType}`
      );
      if (stored) {
        const blob = new Blob([stored], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${reportType}-report.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
      return;
    }

    // Use persisted report links fetched from BIM service
    const url = links[reportType as keyof typeof links] as string | undefined;
    if (url) {
      await downloadFromUrl(url, `${reportType.toUpperCase()}.pdf`);
      return;
    }

    // No direct link: try to find via generic report rows
    const fallback = findReportUrl(reportType);
    if (fallback) {
      await downloadFromUrl(fallback, `${reportType.toUpperCase()}.pdf`);
    }
  };

  const generateInteriorDataPack = async () => {
    if (!designId || !designId.trim()) return '';
    setInteriorLoading(true);
    try {
      const urlPath = `${process.env.NEXT_PUBLIC_PROJECT_API}/projects/${projectUuid}/interior-data-pack?design_id=${encodeURIComponent(
        designId.trim()
      )}`;
      const res = await fetch(urlPath, { method: 'POST' });
      const payload = await res.json();
      if (!res.ok) {
        console.error('Interior data pack generation failed', payload);
        return '';
      }
      return payload?.data?.url || payload?.data?.download_url || payload?.data?.file_url || '';
    } catch (err) {
      console.error('Interior data pack error', err);
      return '';
    } finally {
      setInteriorLoading(false);
    }
  };

  const handleInteriorRefresh = async () => {
    await generateInteriorDataPack();
    await loadReports();
  };

  const handleInteriorDownload = async () => {
    if (links.interior) {
      await downloadFromUrl(links.interior, `INTERIOR_BOM_${projectUuid}.json`);
      return;
    }
    const generatedUrl = await generateInteriorDataPack();
    if (generatedUrl) {
      await downloadFromUrl(generatedUrl, `INTERIOR_BOM_${projectUuid}.json`);
    }
  };

  const onDownloadAll = () => {
    if (bimModelUrl) openLink(bimModelUrl);
    Object.entries(links).forEach(([, url]) => {
      if (url) openLink(url);
    });

    // Download local reports
    Object.entries(localReports).forEach(([reportType, hasReport]) => {
      if (hasReport) {
        handleDownload(reportType);
      }
    });
  };

  return (
    <div className="mt-12 space-y-10">
      <div>
        <div className="flex justify-between items-center mb-6">
          <div className="space-y-1">
            <h3 className="text-[22px] font-bold text-[#333B69]">
              Reports and Downloads
            </h3>
            <p className="text-[#718EBF] text-[16px]">
              Download the latest generated reports
            </p>
          </div>
          <button
            onClick={onDownloadAll}
            disabled={isLoading}
            className="flex items-center gap-2 px-6 py-3 border border-[#0F172A] bg-[#1E293B] text-white rounded-lg font-medium hover:bg-[#0F172A] transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download size={16} /> Download All
          </button>
        </div>

        <p className="font-bold text-[#333B69] mb-4">BIM Model</p>
        <div className="grid grid-cols-3 gap-6">
          <ReportCard
            title="QA Report"
            onDownload={() => handleDownload('qa')}
            disabled={!links.qa && !localReports.qa}
            isLoading={isLoading}
            secondaryLabel="Refresh"
            onSecondaryAction={loadReports}
            secondaryDisabled={isLoading}
            secondaryLoading={isLoading}
            secondaryIconOnly
          />
          <ReportCard
            title="QTO Report"
            onDownload={() => handleDownload('qto')}
            disabled={!links.qto && !localReports.qto}
            isLoading={isLoading}
            secondaryLabel="Refresh"
            onSecondaryAction={loadReports}
            secondaryDisabled={isLoading}
            secondaryLoading={isLoading}
            secondaryIconOnly
          />
          <ReportCard
            title="BOQ Report"
            onDownload={() => handleDownload('boq')}
            disabled={!links.boq && !localReports.boq && !bimModelUrl}
            isLoading={isLoading}
            secondaryLabel="Refresh"
            onSecondaryAction={loadReports}
            secondaryDisabled={isLoading}
            secondaryLoading={isLoading}
            secondaryIconOnly
          />
        </div>
      </div>

      <div>
        <p className="font-bold text-[#333B69] mb-4">Interior Reports</p>
        <div className="mb-5">
          <label htmlFor="design-id" className="block text-[13px] font-semibold text-[#333B69] mb-2">
            Design ID <span className="text-red-600">*</span>
          </label>
          <div className="flex items-center gap-2">
            <input
              id="design-id"
              value={designId}
              onChange={(e) => setDesignId(e.target.value)}
              placeholder="Project ID or URL"
              className="h-[44px] flex-1 max-w-[360px] rounded-lg border border-[#DFE4EA] px-4 text-[14px] text-[#1E293B] placeholder:text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#1E293B]/10"
            />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-6">
          <ReportCard
            title="Interior Model Data Pack"
            onDownload={handleInteriorDownload}
            disabled={!links.interior && !designId}
            isLoading={isLoading}
            secondaryLabel="Refresh"
            onSecondaryAction={handleInteriorRefresh}
            secondaryDisabled={!designId || interiorLoading}
            secondaryLoading={interiorLoading}
            secondaryIconOnly
          />
        </div>
      </div>

      <div>
        <p className="font-bold text-[#333B69] mb-4">Consolidation Report</p>
        <div className="grid grid-cols-3 gap-6">
          <ReportCard
            title="Consolidation report"
            onDownload={() => openLink(links.consolidation)}
            disabled={!links.consolidation}
            isLoading={isLoading}
            secondaryLabel="Refresh"
            onSecondaryAction={loadReports}
            secondaryDisabled={isLoading}
            secondaryLoading={isLoading}
            secondaryIconOnly
          />
        </div>
      </div>
    </div>
  );
}
