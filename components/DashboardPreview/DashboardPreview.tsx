import {
  Server,
  Users,
  ShieldCheck,
  Activity,
} from "lucide-react";

import styles from "./DashboardPreview.module.css";

export default function DashboardPreview() {
  return (
    <div className={styles.dashboard}>

      <div className={styles.header}>
        <h3>Operations Overview</h3>
        <span className={styles.live}>LIVE</span>
      </div>

      <div className={styles.cards}>

        <div className={styles.card}>
          <Server size={28} />
          <h4>Servers</h4>
          <strong>99.98%</strong>
        </div>

        <div className={styles.card}>
          <Users size={28} />
          <h4>Users</h4>
          <strong>1,284</strong>
        </div>

        <div className={styles.card}>
          <ShieldCheck size={28} />
          <h4>Security</h4>
          <strong>Protected</strong>
        </div>

      </div>

      <div className={styles.activity}>

        <h4>
          <Activity size={18}/>
          Recent Activity
        </h4>

        <ul>
          <li>✔ Patch Deployment Completed</li>
          <li>✔ Active Directory Sync Successful</li>
          <li>✔ Backup Completed</li>
          <li>✔ Endpoint Scan Finished</li>
        </ul>

      </div>

    </div>
  );
}