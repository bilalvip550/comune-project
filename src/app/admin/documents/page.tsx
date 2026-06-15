import { getAllDocumentsAdmin } from "@/lib/db/queries";
import { DOCUMENT_TYPES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { DocumentType } from "@/lib/db/types";
import { AddDocumentButton, DeleteDocumentButton } from "./DocumentActions";

export default async function AdminDocumentsPage() {
  const documents = await getAllDocumentsAdmin();

  function formatFileSize(bytes: number | null): string {
    if (!bytes) return "—";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-green-dark">إدارة الوثائق</h1>
          <p className="mt-1 text-sm text-gray-500">{documents.length} وثيقة مسجلة</p>
        </div>
        <AddDocumentButton />
      </div>

      {/* Table */}
      <div className="card-sharp overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-right font-semibold text-gray-600">العنوان</th>
              <th className="p-3 text-right font-semibold text-gray-600">النوع</th>
              <th className="p-3 text-right font-semibold text-gray-600">السنة</th>
              <th className="p-3 text-right font-semibold text-gray-600">الحجم</th>
              <th className="p-3 text-right font-semibold text-gray-600">التحميلات</th>
              <th className="p-3 text-right font-semibold text-gray-600">الحالة</th>
              <th className="p-3 text-right font-semibold text-gray-600">التاريخ</th>
              <th className="p-3 text-right font-semibold text-gray-600">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {documents.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-12 text-center text-gray-400">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-4xl">📁</span>
                    <p>لا توجد وثائق مضافة بعد</p>
                    <p className="text-xs">اضغط على زر &quot;وثيقة جديدة&quot; لإضافة أول وثيقة</p>
                  </div>
                </td>
              </tr>
            ) : (
              documents.map((doc) => {
                const typeInfo = DOCUMENT_TYPES[doc.type as DocumentType];
                return (
                  <tr key={doc.id} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="p-3">
                      <a
                        href={doc.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-semibold hover:text-green"
                      >
                        <span className="text-lg">{typeInfo?.icon ?? "📄"}</span>
                        {doc.title_ar}
                      </a>
                    </td>
                    <td className="p-3 text-gray-600">{typeInfo?.ar ?? doc.type}</td>
                    <td className="p-3 text-gray-600">{doc.year}</td>
                    <td className="p-3 text-gray-500">{formatFileSize(doc.file_size)}</td>
                    <td className="p-3 text-gray-500">{doc.downloads}</td>
                    <td className="p-3">
                      <Badge variant={doc.is_public ? "default" : "secondary"}>
                        {doc.is_public ? "عام" : "خاص"}
                      </Badge>
                    </td>
                    <td className="p-3 text-gray-500">{formatDate(doc.created_at)}</td>
                    <td className="p-3">
                      <DeleteDocumentButton id={doc.id} />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
