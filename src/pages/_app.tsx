
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Toaster } from "@/components/ui/toaster";
import AppointmentWidgetScript from "@/components/scheduling/AppointmentWidgetScript";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <Toaster />
      <AppointmentWidgetScript />
    </>
  );
}
