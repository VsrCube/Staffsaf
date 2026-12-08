import { useMemo, useState } from 'react';
import { Plus, Search, Pencil, Trash2 } from '../ui/AnimatedIcons';
import { api } from '../../api/client';
import DataTable from '../ui/DataTable';
import ModalDrawer from '../ui/ModalDrawer';
import { useToast } from '../ui/Toast';

const EMPTY_FORM = {
  name: '',
  email: '',
  department: '',
  position: '',
  salary: '',
  joinDate: new Date().toISOString().slice(0, 10),
  phone: '',
  address: '',
};

function formatCurrency(value) {
  const num = Number(value);
  if (Number.isNaN(num)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(num);
}

function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function EmployeeCRUD({
  employees = [],
  loading = false,
  onRefresh,
}) {
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const [deletingEmployee, setDeletingEmployee] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const departments = useMemo(() => {
    const set = new Set(employees.map((e) => e.department).filter(Boolean));
    return ['All', ...Array.from(set).sort()];
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    const q = search.trim().toLowerCase();
    return employees.filter((emp) => {
      if (deptFilter !== 'All' && emp.department !== deptFilter) return false;
      if (!q) return true;
      return (
        emp.name?.toLowerCase().includes(q) ||
        emp.email?.toLowerCase().includes(q) ||
        emp.department?.toLowerCase().includes(q) ||
        emp.position?.toLowerCase().includes(q)
      );
    });
  }, [employees, search, deptFilter]);

  const openCreate = () => {
    setEditingEmployee(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setDrawerOpen(true);
  };

  const openEdit = (emp) => {
    setEditingEmployee(emp);
    setForm({
      name: emp.name || '',
      email: emp.email || '',
      department: emp.department || '',
      position: emp.position || '',
      salary: emp.salary !== undefined && emp.salary !== null ? String(emp.salary) : '',
      joinDate: emp.joinDate ? new Date(emp.joinDate).toISOString().slice(0, 10) : '',
      phone: emp.phone || '',
      address: emp.address || '',
    });
    setFormError('');
    setDrawerOpen(true);
  };

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setFormError('');

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.department.trim() ||
      !form.position.trim() ||
      form.salary === '' ||
      !form.joinDate
    ) {
      setFormError('Please fill in all required fields.');
      return;
    }

    const numericSalary = Number(form.salary);
    if (Number.isNaN(numericSalary) || numericSalary < 0) {
      setFormError('Salary must be a valid non-negative number.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        department: form.department.trim(),
        position: form.position.trim(),
        salary: numericSalary,
        joinDate: form.joinDate,
        phone: form.phone.trim(),
        address: form.address.trim(),
      };

      if (editingEmployee) {
        await api.put(`/employees/${editingEmployee._id}`, payload);
        toast.success('Employee updated', `${payload.name}'s profile has been saved.`);
      } else {
        await api.post('/employees', payload);
        toast.success('Employee added', `${payload.name} has been added to the directory.`);
      }

      setDrawerOpen(false);
      await onRefresh?.();
    } catch (err) {
      setFormError(err.message || 'Failed to save employee.');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingEmployee) return;
    setDeleting(true);
    try {
      await api.del(`/employees/${deletingEmployee._id}`);
      toast.success('Employee removed', `${deletingEmployee.name} was deleted.`);
      setDeletingEmployee(null);
      await onRefresh?.();
    } catch (err) {
      toast.error('Delete failed', err.message || 'Could not delete employee.');
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Employee',
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{row.email}</div>
        </div>
      ),
    },
    {
      key: 'department',
      header: 'Department',
    },
    {
      key: 'position',
      header: 'Position',
    },
    {
      key: 'salary',
      header: 'Salary',
      align: 'right',
      className: 'tabular-nums',
      render: (row) => (
        <span style={{ fontWeight: 600 }}>{formatCurrency(row.salary)}</span>
      ),
    },
    {
      key: 'joinDate',
      header: 'Join Date',
      className: 'tabular-nums',
      render: (row) => formatDate(row.joinDate),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div style={{ display: 'inline-flex', gap: 6 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={(e) => {
              e.stopPropagation();
              openEdit(row);
            }}
            aria-label={`Edit ${row.name}`}
          >
            <Pencil size={13} />
            Edit
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={(e) => {
              e.stopPropagation();
              setDeletingEmployee(row);
            }}
            aria-label={`Delete ${row.name}`}
          >
            <Trash2 size={13} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div
        className="card"
        style={{
          padding: '14px 16px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, flex: '1 1 320px' }}>
          <div style={{ position: 'relative', flex: '1 1 220px', maxWidth: 320 }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 11,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
                pointerEvents: 'none',
              }}
            />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: 34 }}
              placeholder="Search name, email, position..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search employees"
            />
          </div>

          <select
            className="form-select"
            style={{ width: 'auto', minWidth: 160 }}
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            aria-label="Filter by department"
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept === 'All' ? 'All Departments' : dept}
              </option>
            ))}
          </select>
        </div>

        <button type="button" className="btn btn-primary" onClick={openCreate}>
          <Plus size={16} />
          Add Employee
        </button>
      </div>

      <DataTable
        columns={columns}
        data={filteredEmployees}
        loading={loading}
        emptyMessage="No employees match your search criteria."
      />

      <ModalDrawer
        open={drawerOpen}
        onClose={() => !saving && setDrawerOpen(false)}
        variant="drawer"
        title={editingEmployee ? 'Edit Employee' : 'Add New Employee'}
        subtitle={
          editingEmployee
            ? 'Update directory details and compensation.'
            : 'Create an employee record and linked account.'
        }
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={saving}
              onClick={() => setDrawerOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="employee-crud-form"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving
                ? 'Saving...'
                : editingEmployee
                  ? 'Save Changes'
                  : 'Create Employee'}
            </button>
          </>
        }
      >
        <form
          id="employee-crud-form"
          onSubmit={handleSave}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          {formError && <div className="alert-banner error">{formError}</div>}

          <div className="form-group">
            <label className="form-label" htmlFor="emp-name">
              Full Name *
            </label>
            <input
              id="emp-name"
              type="text"
              className="form-input"
              value={form.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="emp-email">
              Work Email *
            </label>
            <input
              id="emp-email"
              type="email"
              className="form-input"
              value={form.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              required
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="emp-dept">
                Department *
              </label>
              <input
                id="emp-dept"
                type="text"
                className="form-input"
                placeholder="e.g. Engineering"
                value={form.department}
                onChange={(e) => handleFieldChange('department', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="emp-position">
                Position *
              </label>
              <input
                id="emp-position"
                type="text"
                className="form-input"
                placeholder="e.g. Product Designer"
                value={form.position}
                onChange={(e) => handleFieldChange('position', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="emp-salary">
                Annual Salary (USD) *
              </label>
              <input
                id="emp-salary"
                type="number"
                min="0"
                step="100"
                className="form-input tabular-nums"
                value={form.salary}
                onChange={(e) => handleFieldChange('salary', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="emp-joinDate">
                Join Date *
              </label>
              <input
                id="emp-joinDate"
                type="date"
                className="form-input tabular-nums"
                value={form.joinDate}
                onChange={(e) => handleFieldChange('joinDate', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="emp-phone">
              Phone
            </label>
            <input
              id="emp-phone"
              type="text"
              className="form-input tabular-nums"
              placeholder="+1 (555) 010-2000"
              value={form.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="emp-address">
              Address
            </label>
            <textarea
              id="emp-address"
              className="form-textarea"
              placeholder="Street, City, State"
              value={form.address}
              onChange={(e) => handleFieldChange('address', e.target.value)}
            />
          </div>
        </form>
      </ModalDrawer>

      <ModalDrawer
        open={Boolean(deletingEmployee)}
        onClose={() => !deleting && setDeletingEmployee(null)}
        variant="modal"
        maxWidth={420}
        title="Delete Employee"
        subtitle="This action permanently removes the employee record."
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={deleting}
              onClick={() => setDeletingEmployee(null)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-danger"
              disabled={deleting}
              onClick={handleConfirmDelete}
            >
              {deleting ? 'Deleting...' : 'Delete Employee'}
            </button>
          </>
        }
      >
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
          Are you sure you want to delete{' '}
          <strong style={{ color: 'var(--text-primary)' }}>
            {deletingEmployee?.name}
          </strong>{' '}
          ({deletingEmployee?.email})?
        </p>
      </ModalDrawer>
    </div>
  );
}
