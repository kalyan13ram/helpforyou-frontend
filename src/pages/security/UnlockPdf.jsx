import React from "react";
import ToolPage from "../../components/tools/ToolPage";
import toast from "react-hot-toast";
import api from "../../utils/api";

export default function UnlockPdf() {

  const handleProcess = async (files) => {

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
        "Unlocking PDF...",
        {
          id: "unlock-pdf"
        }
      );

      const response =
        await api.post(
          "/pdf/unlock-pdf",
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
        "unlocked.pdf";

      document.body.appendChild(
        link
      );

      link.click();

      link.remove();

      window.URL.revokeObjectURL(
        url
      );

      toast.success(
        "PDF Unlocked Successfully",
        {
          id: "unlock-pdf"
        }
      );

      return {};

    } catch (err) {

      toast.error(
        err?.response?.data?.error ||
        "Failed to unlock PDF",
        {
          id: "unlock-pdf"
        }
      );

      return {};
    }
  };

  return (
    <ToolPage
      title="Unlock PDF Online Free"
      description="Remove password protection from your PDF."
      keywords="unlock pdf, remove pdf password"
      canonical="/security/unlock-pdf"
      acceptedFiles={{
        "application/pdf": [".pdf"]
      }}
      onProcess={handleProcess}
      processLabel="Unlock PDF"
      icon="🔓"
    />
  );
}