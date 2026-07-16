import AdminClient from './AdminClient';

export const metadata = {
  title: 'Admin Dashboard',
  description: 'Manage orders, tables, menu, and analytics for Royal Restaurant.',
};

export default function AdminPage() {
  return <AdminClient />;
}
