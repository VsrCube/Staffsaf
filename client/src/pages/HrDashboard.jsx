import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Users,
  Clock,
  CheckCircle2,
  Megaphone,
  FileText,
  CalendarCheck,
  RefreshCw,
} from '../components/ui/AnimatedIcons';
import { api } from '../api/client';
import AppShell from '../components/layout/AppShell';
import KpiCard from '../components/ui/KpiCard';
import { useToast } from '../components/ui/Toast';
import LeaveApplicationsTable from '../components/hr/LeaveApplicationsTable';
import EmployeeCRUD from '../components/hr/EmployeeCRUD';
import AnnouncementsManager from '../components/hr/AnnouncementsManager';
import AttendanceSummary from '../components/hr/AttendanceSummary';

const HR_TABS = [
  { id: 'leaves', label: 'Leave Applications', icon: FileText },
  { id: 'employees', label: 'Employee Management', icon: Users },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
];

export default function HrDashboard() {
  const toast = useToast();
  const [activeTab, setActiveTab] = useState('leaves');
  const [loading, setLoading] = useState(true);

  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const loadAll = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const [empRes, leaveRes, annRes, attRes] = await Promise.all([
        api.get('/employees'),
        api.get('/leaves'),
        api.get('/announcements'),
        api.get('/attendance'),
      ]);
      setEmployees(empRes.employees || []);
      setLeaves(leaveRes.leaves || []);
      setAnnouncements(annRes.announcements || []);
      setAttendance(attRes.attendance || []);
    } catch (err) {
      toast.error('Failed to load HR data', err.message || 'Please try again.');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const kpis = useMemo(() => {
    const pendingLeaves = leaves.filter((l) => l.status === 'Pending').length;
    const todayUtc = new Date().toISOString().slice(0, 10);
    const presentToday = attendance.filter((a) => {
      if (a.status !== 'Present' || !a.date) return false;
      const d = new Date(a.date);
      return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === todayUtc;
    }).length;

    return {
      totalEmployees: employees.length,
      pendingLeaves,
      presentToday,
      activeAnnouncements: announcements.length,
    };
  }, [employees, leaves, attendance, announcements]);

  const handleLeaveUpdated = (updatedLeave) => {
    if (!updatedLeave?._id) return;
    setLeaves((prev) =>
      prev.map((item) => (item._id === updatedLeave._id ? updatedLeave : item))
    );
  };

  return (
    <AppShell tabs={HR_TABS} activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="page-header">
        <div>
          <h1 className="page-title">HR Operations</h1>
          <p className="page-subtitle">
            Manage leave approvals, employee directory, announcements, and attendance.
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

      <section className="kpi-grid" aria-label="HR Key Metrics">
        <KpiCard
          label="Total Employees"
          value={kpis.totalEmployees}
          hint="Active directory records"
          icon={Users}
        />
        <KpiCard
          label="Pending Leaves"
          value={kpis.pendingLeaves}
          hint="Awaiting review"
          icon={Clock}
        />
        <KpiCard
          label="Present Today"
          value={kpis.presentToday}
          hint="Checked in today (UTC)"
          icon={CheckCircle2}
        />
        <KpiCard
          label="Active Announcements"
          value={kpis.activeAnnouncements}
          hint="Published notices"
          icon={Megaphone}
        />
      </section>

      <div key={activeTab} className="tab-panel" role="tabpanel">
        {activeTab === 'leaves' && (
          <LeaveApplicationsTable
            leaves={leaves}
            loading={loading}
            onLeaveUpdated={handleLeaveUpdated}
          />
        )}

        {activeTab === 'employees' && (
          <EmployeeCRUD
            employees={employees}
            loading={loading}
            onRefresh={() => loadAll(true)}
          />
        )}

        {activeTab === 'announcements' && (
          <AnnouncementsManager
            announcements={announcements}
            loading={loading}
            onRefresh={() => loadAll(true)}
          />
        )}

        {activeTab === 'attendance' && (
          <AttendanceSummary attendance={attendance} loading={loading} />
        )}
      </div>
    </AppShell>
  );
}
