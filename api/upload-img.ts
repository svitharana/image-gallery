import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import dotenv from "dotenv";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function createS3Client() {
  const region = process.env.AWS_REGION;
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
  return new S3Client({
    region: region!,
    credentials: {
      accessKeyId: accessKeyId!,
      secretAccessKey: secretAccessKey!,
    },
  });
}

export async function POST(req: Request) {
  dotenv.config({ path: ".env.local" });

  const bucket = process.env.S3_BUCKET_NAME?.trim();

  const { contentType, fileName } = (await req.json().catch(() => ({}))) as {
    contentType: string;
    fileName: string;
  };

  if (!contentType || !ALLOWED_TYPES[contentType]) {
    return Response.json({ error: "Invalid content type" }, { status: 400 });
  }

  console.log(
    `Uploading file with contentType: ${contentType}, file name: ${fileName}`,
  );

  try {
    const s3 = createS3Client();
    const key = `uploads/${fileName}`;

    const uploadUrl = await getSignedUrl(
      s3,
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        ContentType: contentType,
      }),
      { expiresIn: 120 },
    );

    return Response.json({ uploadUrl, key });
  } catch (err) {
    console.error("Failed to create upload URL:", err);
    return Response.json(
      { error: "Failed to create upload URL" },
      { status: 500 },
    );
  }
}
