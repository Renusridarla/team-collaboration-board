import DashboardLayout from '../components/DashboardLayout';
import ActivityTimeline from '../components/ActivityTimeline';

export default function ActivityPage() {
  return (
    <DashboardLayout title="Activity">
      <div className="card-simple p-6">
        <h2 className="text-lg font-semibold text-main">Activity Timeline</h2>
        <div className="mt-4">
          <ActivityTimeline />
        </div>
      </div>
    </DashboardLayout>
  );
}
