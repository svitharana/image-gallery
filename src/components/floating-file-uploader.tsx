import { useDialogStore } from "@/stores/stores";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { useRef, useState } from "react";

export default function FileUploader() {
  const { isOpen, setIsOpen } = useDialogStore();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function handleFiles(files: FileList | null) {
    if (!files) return;

    setUploading(true);
    setStatus("Uploading...");
    try {
      for (const file of files) {
        console.log(`Uploading file: ${file}`);

        const res = await fetch("/api/upload-img", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ contentType: file.type, fileName: file.name }),
        });

        if (!res.ok) {
          throw new Error(`Could not get signed URL for ${file.name}`);
        }

        const { uploadUrl } = (await res.json()) as {
          uploadUrl: string;
          key: string;
        };

        const putRes = await fetch(uploadUrl, {
          method: "PUT",
          headers: {
            "Content-Type": file.type,
          },
          body: file,
        });

        if (!putRes.ok) {
          throw new Error(`Could not upload ${file.name}`);
        }
      }

      setStatus("Uploaded. Processing in Lambda...");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-lg font-serif">
            Upload your memories
          </DialogTitle>
          <DialogDescription>
            Select images to upload and share your memories with the world.
          </DialogDescription>
        </DialogHeader>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          disabled={uploading}
          onChange={(e) => void handleFiles(e.target.files)}
          className="text-sm"
        />

        <DialogFooter>
          {status && <span className="text-xs opacity-80">{status}</span>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
