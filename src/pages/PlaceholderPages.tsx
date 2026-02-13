const Placeholder = ({ title }: { title: string }) => (
  <div>
    <h1 className="text-2xl font-bold text-foreground mb-1">{title}</h1>
    <p className="text-muted-foreground">Halaman ini sedang dalam pengembangan.</p>
  </div>
);

export const Notifications = () => <Placeholder title="Notifications" />;
export const ServiceHistory = () => <Placeholder title="Service History" />;
export const Settings = () => <Placeholder title="Settings" />;
