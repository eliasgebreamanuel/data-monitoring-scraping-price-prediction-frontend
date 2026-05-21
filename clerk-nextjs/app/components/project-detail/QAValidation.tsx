'use client';
import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, AlertCircle, List, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import BimUploadDialog from './BimUploadDialog';

export function QAValidation({ project }: { project: any }) {
  const [status, setStatus] = useState<'passed' | 'failed' | 'pending'>('pending');
  const [counts, setCounts] = useState<{ Blocker: number; Major: number; Minor: number; Warning: number; total_failed: number }>({
    Blocker: 0,
    Major: 0,
    Minor: 0,
    Warning: 0,
    total_failed: 0,
  });
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [isModelChecked, setIsModelChecked] = useState(Boolean(Array.isArray(project?.bim_model) ? project.bim_model.length > 0 : project?.bim_model));
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const loadValidation = async () => {
      if (!project?.project_uuid) {
        setStatus('pending');
        return;
      }

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BIM_API}/bim/reports`, { cache: 'no-store' });
        if (!res.ok) {
          setStatus('pending');
          return;
        }
        const data = await res.json();
        const list = Array.isArray(data) ? data : data?.data;
        if (!Array.isArray(list)) {
          setStatus('pending');
          return;
        }

        const filtered = list
          .filter((r: any) => (r.project_id || r.project_uuid) === project.project_uuid)
          .sort((a: any, b: any) => {
            const ta = new Date(a.created_at || a.updated_at || 0).getTime();
            const tb = new Date(b.created_at || b.updated_at || 0).getTime();
            return tb - ta;
          });

        if (!filtered || filtered.length === 0) {
          setStatus('pending');
          return;
        }

        const latest = filtered[0];

        // Load optional QA metadata JSON if present (we store it in consolidation_report[0])
        let metaCounts = { Blocker: 0, Major: 0, Minor: 0, Warning: 0, total_failed: 0 };
        try {
          const metaUrl = Array.isArray(latest.consolidation_report) && latest.consolidation_report.length > 0
            ? latest.consolidation_report[0]
            : null;
          if (metaUrl) {
            const mr = await fetch(metaUrl, { cache: 'no-store' });
            if (mr.ok) {
              const mdata = await mr.json();
              const c = mdata?.counts || {};
              // Direct mapping from backend counts JSON, with no frontend recalculation.
              metaCounts.Blocker = c.BLOCKER ?? c.Blocker ?? 0;
              metaCounts.Major = c.MAJOR ?? c.Major ?? 0;
              metaCounts.Minor = c.MINOR ?? c.Minor ?? 0;
              metaCounts.Warning = c.WARNING ?? c.Warning ?? 0;
              metaCounts.total_failed = mdata?.total_failed ?? 0;
            }
          }
        } catch (err) {
          console.warn('Failed to fetch QA metadata', err);
        }

        setCounts(metaCounts);

        const hasQA = Array.isArray(latest.qa) && latest.qa.length > 0;
        const hasQTO = Array.isArray(latest.qto) && latest.qto.length > 0;
        const hasBOQ = Array.isArray(latest.boq) && latest.boq.length > 0;

        if (hasQA && (!hasQTO || !hasBOQ)) {
          setStatus('failed');
          setCounts(metaCounts); // Ensure counts stay visible for failed QA
          return;
        }

        if (hasQA && hasQTO && hasBOQ) {
          setStatus('passed');
          setCounts(metaCounts);
          return;
        }

        setStatus('pending');
      } catch (err) {
        console.error('Failed to load QA reports', err);
        setStatus('pending');
      }
    };

    loadValidation();
  }, [project?.project_uuid, refreshKey]);

  const isPassed = status === 'passed';
  const isFailed = status === 'failed';

  const stats = [
    { label: 'Blocker', val: String(counts.Blocker || 0), color: 'text-red-500', bg: 'bg-red-50', icon: <XCircle size={16}/> },
    { label: 'Major', val: String(counts.Major || 0), color: 'text-green-600', bg: 'bg-green-50', icon: <CheckCircle2 size={16} className="text-green-600" /> },
    { label: 'Minor', val: String(counts.Minor || 0), color: 'text-blue-500', bg: 'bg-blue-50', icon: <List size={16}/> },
    { label: 'Warning', val: String(counts.Warning || 0), color: 'text-orange-500', bg: 'bg-orange-50', icon: <AlertCircle size={16}/> },
  ];

  const handleModelUpdated = () => {
    setIsModelChecked(true);
    setRefreshKey((current) => current + 1);
    window.dispatchEvent(
      new CustomEvent('bim-model-updated', {
        detail: { projectUuid: project.project_uuid },
      })
    );
  };

  return (
    <div className="flex-1 bg-white rounded-xl border border-[#DFE4EA] p-6 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-[22px] font-semibold text-[#333B69]">QA Validation</h3>
        <button
          type="button"
          onClick={() => setIsUploadDialogOpen(true)}
          className={`px-6 py-1.5 border text-[14px] rounded-lg transition flex items-center gap-2 ${
            isModelChecked
              ? 'border-[#0BAC59] bg-[#ECFAF2] text-[#0BAC59] hover:bg-[#E1F7E9]'
              : 'border-[#DFE4EA] text-[#637381] hover:bg-gray-50'
          }`}
        >
          {isModelChecked ? <CheckCircle2 size={16} /> : <RefreshCw size={16} />}
          Update BIM model
        </button>
      </div>

      <div className={`rounded-2xl p-4 flex items-center gap-4 border mb-8 ${isPassed ? 'bg-[#FAFDFF] border-[#ECFAF2]' : isFailed ? 'bg-[#FFF5F5] border-red-100' : 'bg-orange-50 border-orange-100'}`}>
         {isPassed ? (
           <CheckCircle2 className="text-[#0BAC59]" size={32} />
         ) : isFailed ? (
           <XCircle className="text-red-500" size={32} />
         ) : (
           <AlertCircle className="text-orange-500" size={32} />
         )}
         <div>
            <p className={`text-[20px] font-bold ${isPassed ? 'text-[#0BAC59]' : isFailed ? 'text-red-600' : 'text-orange-600'}`}>
              {isPassed ? 'QA Passed' : isFailed ? 'QA Failed' : 'QA In Progress'}
            </p>
            <p className="text-[14px] text-[#718EBF]">
                {isPassed ? 'No critical issues found in reports' : isFailed ? 'The uploaded IFC failed QA checks or extraction' : 'Validation checks are still running'}
            </p>
         </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center gap-3"
          >
            <div
              className={`w-[52px] h-[52px] rounded-2xl ${s.bg} flex items-center justify-center ${s.color}`}
            >
              {s.icon}
            </div>

            <p className="text-[14px] text-[#637381] font-medium">
              {s.label}
            </p>

            <p className="text-[18px] font-extrabold text-[#1E293B]">
              {s.val}
            </p>
          </div>
        ))}
      </div>

      <BimUploadDialog
        isOpen={isUploadDialogOpen}
        onClose={() => setIsUploadDialogOpen(false)}
        projectUuid={project.project_uuid}
        onSuccess={handleModelUpdated}
      />
    </div>
  );
}

export function MetadataCard({
  project,
}: {
  project: any;
}) {
  const formatDate = (dateStr: string) =>
    dateStr
      ? new Date(dateStr).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })
      : 'N/A';

  const data = [
    {
      k: 'Project Name',
      v: project.project_name,
    },
    {
      k: 'Project Id',
      v: project.project_uuid
        ?.split('-')[0]
        ?.toUpperCase(),
    },
    {
      k: 'Project Type',
      v: project.project_type,
    },
    {
      k: 'Location',
      v: project.site_address,
    },
    {
      k: 'Starting Date',
      v: formatDate(project.start_date),
    },
    {
      k: 'Last Update',
      v: formatDate(project.updated_at),
    },
  ];

  return (
    <div className="flex-1 bg-white rounded-xl border border-[#DFE4EA] p-6 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-[22px] font-semibold text-[#333B69]">Project Metadata</h3>
        <Link
          href={`/projects/edit/${project.project_uuid}`}
          className="px-6 py-1.5 border border-[#DFE4EA] text-[14px] text-[#637381] rounded-lg hover:bg-gray-50 transition"
        >
          Edit
        </Link>
      </div>

      <div className="space-y-4">
        {data.map((item) => (
          <div
            key={item.k}
            className="flex border-b border-[#ECECEC] pb-2 last:border-0"
          >
            <span className="w-1/3 text-[#1E293B]/70 font-medium text-[14px]">
              {item.k}
            </span>

            <span className="w-2/3 text-[#1E293B] font-medium text-[14px] truncate">
              {item.v}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}