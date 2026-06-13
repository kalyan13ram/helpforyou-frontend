import React from "react";
import ToolPage from "../../components/tools/ToolPage";
import toast from "react-hot-toast";
import api from "../../utils/api";

export default function ProtectPdf() {

  const handleProcess = async (
    files,
    options = {}
  ) => {

    try {

      if (!files?.length) {
        toast.error("Please select a PDF");
        return {};
      }

      const password =
        prompt("Enter PDF Password");

      if (!password) {
        toast.error("Password required");
        return {};
      }

      const formData =
        new FormData();

      formData.append(
        "file",
        files[0]
      );

      formData.append(
        "password",
        password
      );

      toast.loading(
        "Protecting PDF...",
        {
          id: "protect-pdf"
        }
      );

      const response =
        await api.post(
          "/pdf/protect-pdf",
          formData,
          {
            responseType: "blob"
          }
        );

      const blob =
        new Blob(
          [response.data],
          {
            type:
              "application/pdf"
          }
        );

      const url =
        window.URL.createObjectURL(
          blob
        );

      const link =
        document.createElement("a");

      link.href = url;
      link.download =
        "protected.pdf";

      document.body.appendChild(
        link
      );

      link.click();

      link.remove();

      window.URL.revokeObjectURL(
        url
      );

      toast.success(
        "PDF Protected Successfully",
        {
          id: "protect-pdf"
        }
      );

      return {};

    } catch (err) {

      console.error(err);

      toast.error(
        err?.response?.data?.error ||
        "Failed to protect PDF",
        {
          id: "protect-pdf"
        }
      );

      return {};
    }
  };

  return (
    <ToolPage
      title="Protect PDF with Password Online Free"
      description="Add a password to your PDF file to restrict access."
      keywords="protect pdf,password protect pdf"
      canonical="/security/protect-pdf"
      acceptedFiles={{
        "application/pdf": [
          ".pdf"
        ]
      }}
      onProcess={handleProcess}
      processLabel="Protect PDF"
      icon="🔒"
    />
  );
}