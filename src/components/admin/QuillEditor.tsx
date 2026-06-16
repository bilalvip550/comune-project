"use client";

import { useMemo, useRef, useCallback } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

interface Props {
  value: string;
  onChange: (content: string) => void;
  bucket?: string;
}

export default function QuillEditor({ value, onChange, bucket = "general" }: Props) {
  const reactQuillRef = useRef<ReactQuill>(null);

  const imageHandler = useCallback(() => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files ? input.files[0] : null;
      if (!file) return;

      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", bucket);

      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        
        if (res.ok) {
          const data = await res.json();
          const quill = reactQuillRef.current?.getEditor();
          if (quill) {
            const range = quill.getSelection();
            const position = range ? range.index : 0;
            quill.insertEmbed(position, "image", data.path);
            quill.setSelection({ index: position + 1, length: 0 });
          }
        } else {
          console.error("Failed to upload image");
          alert("فشل رفع الصورة");
        }
      } catch (err) {
        console.error(err);
      }
    };
  }, [bucket]);

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline", "strike", "blockquote"],
          [{ list: "ordered" }, { list: "bullet" }],
          [{ align: [] }],
          [{ direction: "rtl" }],
          ["link", "image", "video"],
          ["clean"],
        ],
        handlers: {
          image: imageHandler,
        },
      },
    }),
    [imageHandler]
  );

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "blockquote",
    "list",
    "bullet",
    "align",
    "direction",
    "link",
    "image",
    "video",
  ];

  return (
    <div className="bg-white rounded-md border border-gray-200">
      <div dir="rtl" className="[&_.ql-editor]:min-h-[300px] [&_.ql-editor]:text-base [&_.ql-editor]:leading-relaxed">
        <ReactQuill
          ref={reactQuillRef}
          theme="snow"
          value={value}
          onChange={onChange}
          modules={modules}
          formats={formats}
        />
      </div>
    </div>
  );
}
