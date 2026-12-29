import { useDialogStore } from "@/stores/stores";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            disabled={uploading}
            onChange={(e) => void handleFiles(e.target.files)}
            className="text-sm"
          />
          {status && <span className="text-xs opacity-80">{status}</span>}
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
