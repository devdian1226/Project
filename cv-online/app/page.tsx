import Script from "next/script";
import { cvMarkup } from "./cv-markup";
import EditorInit from "./editor-init";

export default function Home() {
  return <>
    <div dangerouslySetInnerHTML={{ __html: cvMarkup }} />
    <Script src="/assets/html2canvas.min.js" strategy="afterInteractive" />
    <Script src="/assets/jspdf.umd.min.js" strategy="afterInteractive" />
    <EditorInit />
  </>;
}
