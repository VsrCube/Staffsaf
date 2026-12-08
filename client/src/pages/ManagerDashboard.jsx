import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Clock,
  GraduationCap,
  CheckCircle2,
  Users,
  FileText,
  RefreshCw,
} from '../components/ui/AnimatedIcons';
import { api } from '../api/client';
import AppShell from '../components/layout/AppShell';
import KpiCard from '../components/ui/KpiCard';
import { useToast } from '../components/ui/Toast';
import ManagerLeavePanel from '../components/manager/ManagerLeavePanel';
import TrainingManagement from '../components/manager/TrainingManagement';

const MANAGER_TABS = [
  { id: 'leaves', label: 'Leave Applications', icon: FileText },
  { id: 'trainings', label: 'Training & Development', icon: GraduationCap },
];

export default function ManagerDashboard() {
  const toast = useToast();
  const [activeTab, setActiveTab] = useState('leaves');
  const [loading, setLoading] = useState(true);

  const [leaves, setLeaves] = useState([]);
  const [trainings, setTrainings] = useState([]);
  const [employees, setEmployees] = useState([]);

  const loadAll = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const [leaveRes, trainingRes, empRes] = await Promise.all([
        api.get('/leaves'),
        api.get('/trainings'),
        api.get('/employees'),
      ]);
      setLeaves(leaveRes.leaves || []);
      setTrainings(trainingRes.trainings || []);
      setEmployees(empRes.employees || []);
    } catch (err) {
      toast.error('Failed to load Manager Hub', err.message || 'Please try again.');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const kpis = useMemo(() => {
    const pendingTeamLeaves = leaves.filter((l) => l.status === 'Pending').length;
    const approvedLeaves = leaves.filter((l) => l.status === 'Approved').length;
    return {
      pendingTeamLeaves,
      activeTrainings: trainings.length,
      approvedLeaves,
      teamMembers: employees.length,
    };
  }, [leaves, trainings, employees]);

  const handleLeaveUpdated = (updatedLeave) => {
    if (!updatedLeave?._id) return;
    setLeaves((prev) =>
      prev.map((item) => (item._id === updatedLeave._id ? updatedLeave : item))
    );
  };

  return (
    <AppShell tabs={MANAGER_TABS} activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Manager Hub</h1>
          <p className="page-subtitle">
            Review team leave requests and coordinate training & development programs.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => loadAll()}
          disabled={loading}
        >
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>

      <section className="kpi-grid" aria-label="Manager Key Metrics">
        <KpiCard
          label="Pending Team Leaves"
          value={kpis.pendingTeamLeaves}
          hint="Needs your decision"
          icon={Clock}
        />
        <KpiCard
          label="Active Trainings"
          value={kpis.activeTrainings}
          hint="Scheduled programs"
          icon={GraduationCap}
        />
        <KpiCard
          label="Approved Leaves"
          value={kpis.approvedLeaves}
          hint="Total approved requests"
          icon={CheckCircle2}
        />
        <KpiCard
          label="Team Members"
          value={kpis.teamMembers}
          hint="In organization directory"
          icon={Users}
        />
      </section>

      <div key={activeTab} className="tab-panel" role="tabpanel">
        {activeTab === 'leaves' && (
          <ManagerLeavePanel
            leaves={leaves}
            loading={loading}
            onLeaveUpdated={handleLeaveUpdated}
          />
        )}

        {activeTab === 'trainings' && (
          <TrainingManagement
            trainings={trainings}
            employees={employees}
            loading={loading}
            onRefresh={() => loadAll(true)}
          />
        )}
      </div>
    </AppShell>
  );
}
