import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

// Root HTML for static web pages. Arabic is the default, so the document
// starts right-to-left; the app switches it once the saved language loads.
export default function Root({ children }: PropsWithChildren) {
  // Since SDK 58 a custom root must place the bundle, style and font nodes itself.
  const { headNodes, bodyNodes } = useServerDocumentContext();
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#0F3D2E" />
        <meta
          name="description"
          content="Allo: read, listen and memorize the Quran. Free recitation checking that works offline."
        />
        <ScrollViewStyleReset />
        {headNodes}
      </head>
      <body>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
