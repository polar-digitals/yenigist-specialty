'use client';
import { BookingPage } from "../../components/Booking";

export default function BookingRoute() {
  return <BookingPage onBack={() => {
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  }} />;
}
