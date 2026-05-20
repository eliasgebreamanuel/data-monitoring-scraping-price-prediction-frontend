'use client';

import NextLink from 'next/link';
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  List,
} from 'lucide-react';

export function QAValidation({ project }: { project: any }) {
  const isPassed =
    project?.project_status?.toLowerCase() === 'active' ||
    project?.project_status?.toLowerCase() === 'string';

  const stats = [
    {
      label: 'Blocker',
      val: '0',
      color: 'text-red-500',
      bg: 'bg-red-50',
      icon: <XCircle size={16} />,
    },
    {
      label: 'Major',
      val: '0',
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      icon: (
        <div className="bg-purple-500 text-white rounded-full p-1 text-[8px] font-bold uppercase">
          M
        </div>
      ),
    },
    {
      label: 'Minor',
      val: '0',
      color: 'text-blue-500',
      bg: 'bg-blue-50',
      icon: <List size={16} />,
    },
    {
      label: 'Warning',
      val: '0',
      color: 'text-orange-500',
      bg: 'bg-orange-50',
      icon: <AlertCircle size={16} />,
    },
  ];

  return (
    <div className="flex-1 bg-white rounded-xl border border-[#DFE4EA] p-6 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-[22px] font-semibold text-[#333B69]">
          QA Validation
        </h3>

        <button className="px-6 py-1.5 border border-[#DFE4EA] text-[14px] text-[#637381] rounded-lg hover:bg-gray-50 transition">
          Update BIM Model
        </button>
      </div>

      <div
        className={`rounded-2xl p-4 flex items-center gap-4 border mb-8 ${
          isPassed
            ? 'bg-[#FAFDFF] border-[#ECFAF2]'
            : 'bg-orange-50 border-orange-100'
        }`}
      >
        {isPassed ? (
          <CheckCircle2
            className="text-[#0BAC59]"
            size={32}
          />
        ) : (
          <AlertCircle
            className="text-orange-500"
            size={32}
          />
        )}

        <div>
          <p
            className={`text-[20px] font-bold ${
              isPassed
                ? 'text-[#0BAC59]'
                : 'text-orange-600'
            }`}
          >
            {isPassed ? 'QA Passed' : 'QA In Progress'}
          </p>

          <p className="text-[14px] text-[#718EBF]">
            {isPassed
              ? 'No critical issues found in reports'
              : 'Validation checks are still running'}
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
        <h3 className="text-[22px] font-semibold text-[#333B69]">
          Project Metadata
        </h3>

        <NextLink
          href={`/projects/edit/${project.project_uuid}`}
          className="px-6 py-1.5 border border-[#DFE4EA] text-[14px] text-[#637381] rounded-lg hover:bg-gray-50 transition inline-flex items-center justify-center"
        >
          Edit
        </NextLink>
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