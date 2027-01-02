import { useDialogStore } from "@/stores/stores";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { useRef, useState } from "react";
import { Input } from "./ui/input";
import { Field, FieldGroup } from "./ui/field";
import { Button } from "./ui/button";
import { CircleCheck, FileImage, Loader2, Trash, X } from "lucide-react";
import type { ImageFile } from "@/types/types";
import { convertBytesToMB } from "@/types/helper";


export default function FileUploader() {
  const { isOpen, setIsOpen } = useDialogStore();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [files, setFiles] = useState<ImageFile[]>([]);

  const uploadFiles = async () => {
    if (!files) {
      return;
    }
    setUploading(true);
    setStatus("Uploading...");
    try {
      for (const file of files) {
        console.log(`Uploading file: ${file}`);
        setFiles((currentFiles) => currentFiles.map((f) => f.filename === file.filename ? { ...f, status: "Uploading" } : f));

        const res = await fetch("/api/upload-img", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ contentType: file.filetype, fileName: file.filename }),
        });

        if (!res.ok) {
          throw new Error(`Could not get signed URL for ${file.filename}`);
        }

        const { uploadUrl } = (await res.json()) as {
          uploadUrl: string;
          key: string;
        };

        const putRes = await fetch(uploadUrl, {
          method: "PUT",
          headers: {
            "Content-Type": file.filetype,
          },
          body: file.file,
        });

        if (!putRes.ok) {
          throw new Error(`Could not upload ${file.filename}`);
        }

        setFiles((currentFiles) => currentFiles.map((f) => f.filename === file.filename ? { ...f, status: "File Uploaded" } : f));
      }

      setStatus("Uploaded. Processing in Lambda...");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    for (const file of Array.from(files)) {
      setFiles((currentFiles) => [...currentFiles, {
        file,
        filetype: file.type,
        filename: file.name,
        filesize: file.size,
        status: "Pending Upload",
        error: null,
      }]);
    }
  }

  const removeFile = (index: number) => {
    setFiles((currentFiles) => currentFiles.filter((_, fileIndex) => fileIndex !== index));
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-lg font-serif">
            Upload your memories
          </DialogTitle>
          <DialogDescription>
            Select images to upload and share your memories.
          </DialogDescription>
        </DialogHeader>
        <FieldGroup
          className="flex flex-col gap-2">
          <Field>
            <Input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              disabled={uploading}
              className="text-sm"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </Field>
        </FieldGroup>
        <div className="flex flex-col gap-2 ">
          {files.map((file, index) => (
         <div key={`${file.filename}-${file.filesize}`} className="flex border-2 rounded-md p-2 items-center gap-4 ">
            <FileImage className="" />
            <div className="flex flex-col gap-1">
              <span className="font-semibold">{file.filename}</span>
              <span className="text-muted-foreground text-xs">{convertBytesToMB(file.filesize)} MB</span>
            </div>
            <span className="italic">{file.status}</span>
            <Button
              className="ml-auto"
              variant="ghost"
              size="icon"
              onClick={() => removeFile(index)}
            >
              {file.status === "Pending Upload" && <X className="h-4 w-4" />}
              {file.status === "Uploading" && <Loader2 className="h-4 w-4 animate-spin" />}
              {file.status === "File Uploaded" && <CircleCheck className="h-4 w-4"/>}
              
            </Button>
         </div>
          ))}
        </div>
        <DialogFooter>
          {/* {status && <span className="text-xs opacity-80">{status}</span>} */}
           <Button onClick={uploadFiles}>Upload Files</Button>
           <DialogClose render={<Button variant="outline">Close</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
