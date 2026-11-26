import React, { useState, useMemo } from 'react';
import type { BatchRow } from '../../types/analysis';
import { Search, ArrowUpDown, Download, CheckSquare, Square, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { PreservationDecisionBadge } from '../results/PreservationDecisionBadge';
import { sanitizeCsvField } from '../../utils/security';
import Papa from 'papaparse';

interface BatchTableProps {
  rows: BatchRow[];
  onSelectRow?: (row: BatchRow) => void;
  selectedRowId?: string | null;
}

export const BatchTable: React.FC<BatchTableProps> = ({
  rows,
  onSelectRow,
  selectedRowId,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [languageFilter, setLanguageFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<keyof BatchRow>('id');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const pageSize = 8;

  // Filter & Search Logic
  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      // Search
      const searchMatch =
        searchTerm === '' ||
        row.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.original.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.simplified.toLowerCase().includes(searchTerm.toLowerCase());

      // Language filter
      const langMatch = languageFilter === 'all' || row.language === languageFilter;

      // Status filter
      const statusMatch = statusFilter === 'all' || row.status === statusFilter;

      return searchMatch && langMatch && statusMatch;
    });
  }, [rows, searchTerm, languageFilter, statusFilter]);

  // Sort Logic
  const sortedRows = useMemo(() => {
    return [...filteredRows].sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      if (aVal === undefined || aVal === null) return 1;
      if (bVal === undefined || bVal === null) return -1;
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredRows, sortField, sortDirection]);

  // Pagination Logic
  const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedRows.slice(start, start + pageSize);
  }, [sortedRows, currentPage, pageSize]);

  const toggleSort = (field: keyof BatchRow) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSelectAllOnPage = () => {
    const newSelected = new Set(selectedIds);
    const allSelected = paginatedRows.every((r) => newSelected.has(r.id));
    if (allSelected) {
      paginatedRows.forEach((r) => newSelected.delete(r.id));
    } else {
      paginatedRows.forEach((r) => newSelected.add(r.id));
    }
    setSelectedIds(newSelected);
  };

  const toggleSelectRow = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  // Export CSV handler
  const handleExportCsv = () => {
    const exportData = (selectedIds.size > 0 ? rows.filter((r) => selectedIds.has(r.id)) : rows).map(
      (r) => ({
        id: sanitizeCsvField(r.id),
        original: sanitizeCsvField(r.original),
        simplified: sanitizeCsvField(r.simplified),
        language: sanitizeCsvField(r.language),
        domain: sanitizeCsvField(r.domain),
        context: sanitizeCsvField(r.context || ''),
        human_score: r.human_score !== undefined ? r.human_score : '',
        lmp_score: r.prediction?.lmp_score !== undefined && r.prediction?.lmp_score !== null ? r.prediction.lmp_score : 'Awaiting Model',
        decision: sanitizeCsvField(r.prediction?.decision || 'Awaiting Model'),
        error_categories: sanitizeCsvField(r.prediction?.error_types?.join('; ') || 'None'),
        status: sanitizeCsvField(r.status),
      })
    );

    const csv = Papa.unparse(exportData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `legallens_batch_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-surface rounded-legal border border-border shadow-subtle flex flex-col">
      {/* Controls Bar: Search, Filters, Export */}
      <div className="p-4 border-b border-border flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-2.5">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search pairs, clauses, or IDs..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-surface-subtle border border-border rounded-lg text-text-primary focus:outline-none focus:border-primary/50"
            />
          </div>

          {/* Language filter */}
          <select
            value={languageFilter}
            onChange={(e) => {
              setLanguageFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="text-xs bg-surface-subtle border border-border rounded-lg px-2.5 py-1.5 text-text-primary focus:outline-none focus:border-primary/50"
          >
            <option value="all">All Languages</option>
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
          </select>

          {/* Status filter */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="text-xs bg-surface-subtle border border-border rounded-lg px-2.5 py-1.5 text-text-primary focus:outline-none focus:border-primary/50"
          >
            <option value="all">All Statuses</option>
            <option value="Awaiting Model">Awaiting Model</option>
            <option value="Validation Error">Validation Error</option>
          </select>
        </div>

        {/* Right buttons: Export */}
        <div className="flex items-center gap-2 justify-end">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleExportCsv}
            icon={<Download className="w-3.5 h-3.5 text-text-secondary" />}
          >
            Export CSV ({selectedIds.size > 0 ? `${selectedIds.size} Selected` : `${rows.length} Rows`})
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs divide-y divide-border">
          <thead className="bg-surface-subtle/50 text-[11px] font-mono uppercase text-text-muted">
            <tr>
              <th className="py-2.5 px-3 w-8">
                <button
                  type="button"
                  onClick={handleSelectAllOnPage}
                  className="text-text-muted hover:text-text-primary"
                  title="Select all on this page"
                >
                  {paginatedRows.length > 0 &&
                  paginatedRows.every((r) => selectedIds.has(r.id)) ? (
                    <CheckSquare className="w-3.5 h-3.5 text-primary" />
                  ) : (
                    <Square className="w-3.5 h-3.5" />
                  )}
                </button>
              </th>
              <th
                className="py-2.5 px-3 cursor-pointer hover:text-text-primary"
                onClick={() => toggleSort('id')}
              >
                <div className="flex items-center gap-1">
                  <span>Row ID</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="py-2.5 px-3 max-w-xs">Original Text</th>
              <th className="py-2.5 px-3 max-w-xs">Simplified Candidate</th>
              <th className="py-2.5 px-2">Lang</th>
              <th className="py-2.5 px-3 text-right">LMP Score</th>
              <th className="py-2.5 px-3">Decision</th>
              <th className="py-2.5 px-3">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border/60">
            {paginatedRows.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-text-secondary text-xs">
                  No matching batch rows found.
                </td>
              </tr>
            ) : (
              paginatedRows.map((row) => {
                const isSelected = selectedIds.has(row.id);
                const isHighlighted = selectedRowId === row.id;

                return (
                  <tr
                    key={row.id}
                    onClick={() => onSelectRow && onSelectRow(row)}
                    className={`transition-colors cursor-pointer ${
                      isHighlighted
                        ? 'bg-primary-subtle/70 ring-1 ring-primary/30'
                        : isSelected
                        ? 'bg-surface-subtle/80'
                        : 'hover:bg-surface-subtle/40'
                    }`}
                  >
                    <td className="py-2.5 px-3">
                      <button
                        type="button"
                        onClick={(e) => toggleSelectRow(row.id, e)}
                        className="text-text-muted hover:text-text-primary"
                      >
                        {isSelected ? (
                          <CheckSquare className="w-3.5 h-3.5 text-primary" />
                        ) : (
                          <Square className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </td>

                    <td className="py-2.5 px-3 font-mono font-medium text-text-primary whitespace-nowrap">
                      {row.id}
                    </td>

                    <td className="py-2.5 px-3 max-w-xs">
                      <p className="line-clamp-2 text-text-primary font-serif">{row.original}</p>
                    </td>

                    <td className="py-2.5 px-3 max-w-xs">
                      <p className="line-clamp-2 text-text-secondary">{row.simplified}</p>
                    </td>

                    <td className="py-2.5 px-2 font-mono uppercase text-[11px]">
                      <Badge variant="subtle" size="sm">
                        {row.language}
                      </Badge>
                    </td>

                    <td className="py-2.5 px-3 text-right font-mono font-medium">
                      {row.prediction?.lmp_score !== null && row.prediction?.lmp_score !== undefined ? (
                        <span className="text-primary font-semibold">
                          {row.prediction.lmp_score.toFixed(1)}
                        </span>
                      ) : (
                        <span className="text-text-muted text-[11px] italic">--</span>
                      )}
                    </td>

                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <PreservationDecisionBadge
                        decision={row.prediction?.decision ?? null}
                        size="sm"
                      />
                    </td>

                    <td className="py-2.5 px-3 whitespace-nowrap">
                      {row.status === 'Validation Error' ? (
                        <Badge variant="error" size="sm" icon={<AlertCircle className="w-3 h-3" />}>
                          {row.validationError || 'Invalid'}
                        </Badge>
                      ) : (
                        <span className="text-[11px] font-mono text-text-muted bg-surface-subtle px-2 py-0.5 rounded border border-border">
                          Awaiting Model
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-3 border-t border-border flex items-center justify-between text-xs text-text-secondary bg-surface-subtle/20">
        <div>
          Showing {(currentPage - 1) * pageSize + 1} to{' '}
          {Math.min(currentPage * pageSize, sortedRows.length)} of {sortedRows.length} entries
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="!px-2 !py-1"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </Button>
          <span className="px-2 font-mono text-[11px]">
            {currentPage} / {totalPages}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="!px-2 !py-1"
            aria-label="Next page"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
