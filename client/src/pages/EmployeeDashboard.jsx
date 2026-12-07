import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CalendarCheck,
  CalendarDays,
  Clock,
  GraduationCap,
  Megaphone,
  RefreshCw,
  User,
} from 'lucide-react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ui/Toast';
import AppShell from '../components/layout/AppShell';
import KpiCard from '../components/ui/KpiCard';
import AnnouncementsFeed from '../components/employee/AnnouncementsFeed';
import LeaveApplyForm from '../components/employee/LeaveApplyForm';
import LeaveHistory from '../components/employee/LeaveHistory';
import AttendancePanel from '../components/employee/AttendancePanel';
import ProfileEditor from '../components/employee/ProfileEditor';

const TABS = [
  { id: 'announcements', label: 'Announcements & Trainings', icon: Megaphone },
  { id: 'leaves', label: 'Leaves', icon: CalendarDays },
  { id: 'attendance', label: 'Attendance', icon: Clock },
  { id: 'profile', label: 'Profile', icon: User },
];

function getTodayUtcKey() {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
    .toISOString()
    .slice(0, 10);
}

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState('announcements');
  const [loading, setLoading] = useState(true);
  const [leaves, setLeaves] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [trainings, setTrainings] = useState([]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [leavesRes, attendanceRes, announcementsRes, trainingsRes] = await Promise.all([
        api.get('/leaves/my'),
        api.get('/attendance/my'),
        api.get('/announcements'),
        api.get('/trainings'),
      ]);

      setLeaves(leavesRes?.leaves || []);
      setAttendance(attendanceRes?.attendance || []);
      setAnnouncements(announcementsRes?.announcements || []);
      setTrainings(trainingsRes?.trainings || []);
    } catch (err) {
      toast.error('Failed to load workspace', err.message || 'Please try refreshing.');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const todayStatus = useMemo(() => {
    const todayKey = getTodayUtcKey();
    const rec = attendance.find(
      (item) => item.date && new Date(item.date).toISOString().slice(0, 10) === todayKey
    );
    if (!rec) return 'Not Checked In';
    if (rec.checkOutTime) return 'Completed';
    return rec.status || 'Present';
  }, [attendance]);

  const pendingLeavesCount = useMemo(
    () => leaves.filter((l) => l.status === 'Pending').length,
    [leaves]
  );

  function handleLeaveCreated(newLeave) {
    setLeaves((prev) => [newLeave, ...prev]);
  }

  function handleAttendanceUpdated(updatedRecord) {
    if (!updatedRecord) {
      fetchData();
      return;
    }
    setAttendance((prev) => {
      const idx = prev.findIndex((item) => item._id === updatedRecord._id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = updatedRecord;
        return next;
      }
      return [updatedRecord, ...prev];
    });
  }

  return (
    <AppShell tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome, {user?.name || 'Employee'}</h1>
          <p className="page-subtitle">
            {user?.department ? `${user.department} Department` : 'Employee Self-Service Portal'}
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={fetchData}
          disabled={loading}
        >
          <RefreshCw size={14} />
          <span>{loading ? 'Refreshing...' : 'Refresh'}</span>
        </button>
      </div>

      <div className="kpi-grid">
        <KpiCard
          label="Attendance Status"
          value={todayStatus}
          hint="Today (UTC)"
          icon={CalendarCheck}
        />
        <KpiCard
          label="Pending Leaves"
          value={pendingLeavesCount}
          hint={`${leaves.length} total requests`}
          icon={CalendarDays}
        />
        <KpiCard
          label="Assigned Trainings"
          value={trainings.length}
          hint="Active curriculum"
          icon={GraduationCap}
        />
        <KpiCard
          label="Announcements"
          value={announcements.length}
          hint="Company & team updates"
          icon={Megaphone}
        />
      </div>

      {activeTab === 'announcements' && (
        <AnnouncementsFeed
          announcements={announcements}
          trainings={trainings}
          loading={loading}
        />
      )}

      {activeTab === 'leaves' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 20,
            alignItems: 'start',
          }}
        >
          <LeaveApplyForm onSuccess={handleLeaveCreated} />
          <LeaveHistory leaves={leaves} loading={loading} />
        </div>
      )}

      {activeTab === 'attendance' && (
        <AttendancePanel
          attendance={attendance}
          loading={loading}
          onAttendanceUpdated={handleAttendanceUpdated}
        />
      )}

      {activeTab === 'profile' && <ProfileEditor />}
    </AppShell>
  );
}
