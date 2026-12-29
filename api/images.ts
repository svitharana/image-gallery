import {
  GetObjectCommand,
  ListObjectsV2Command,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import dotenv from "dotenv";

const PREFIX = "compressed/";

const PREFIX = "compressed/";

export async function GET(): Promise<Response> {
  try {
    dotenv.config({ path: ".env.local" });

    const region = process.env.AWS_REGION;
    const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
    const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
    const bucket = process.env.S3_BUCKET_NAME;

    const s3 = new S3Client({
      region: region!,
      credentials: {
        accessKeyId: accessKeyId!,
        secretAccessKey: secretAccessKey!,
      },
    });
    const listed = await s3.send(
      new ListObjectsV2Command({
        Bucket: bucket,
        MaxKeys: 138,
        Prefix: PREFIX,
      }),
    );

    const imageObjects = (listed.Contents ?? []).filter(
      
      (obj) => obj.Key && obj.Key !== PREFIX,
     && obj.Key !== PREFIX,
    );

    const images = await Promise.all(
      imageObjects.map(async (obj) => {
        const key = obj.Key?.replace(PREFIX, "");
        const key = obj.Key?.replace(PREFIX, "");
        const url = await getSignedUrl(
          s3,
          new GetObjectCommand({ Bucket: bucket, Key: `${PREFIX}${`${PREFIX}${key}`}` }),
          { expiresIn: 3600 },
        );

        return {
          key,
          url,
          size: obj.Size ?? null,
        };
      }),
    );
    return Response.json({ images });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to list s3 images";
    return Response.json({ error: message }, { status: 500 });
  }
}
