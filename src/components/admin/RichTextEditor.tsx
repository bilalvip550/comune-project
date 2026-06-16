"use client";

import dynamic from "next/dynamic";

const QuillEditor = dynamic(() => import("./QuillEditor"), {
  ssr: false,
  loading: () => <p className="text-gray-500">جاري تحميل المحرر...</p>,
});

interface Props {
  value: string;
  onChange: (content: string) => void;
  bucket?: string;
}

export function RichTextEditor(props: Props) {
  return <QuillEditor {...props} />;
}
