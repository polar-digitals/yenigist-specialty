'use client';
import StaffPage from "../../components/StaffPortal";

export default function AdminRoute() {
  return <StaffPage onClose={() => {
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  }} />;
}
