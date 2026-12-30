import {
  DeleteObjectsCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const requireEnv = (name: string) => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is not configured`);
  }
  return value;
};

const region = requireEnv("AWS_REGION");
const accessKeyId = requireEnv("AWS_ACCESS_KEY_ID");
const secretAccessKey = requireEnv("AWS_SECRET_ACCESS_KEY");
export const s3Bucket = requireEnv("S3_BUCKET_NAME");

export const s3Client = new S3Client({
  region,
  credentials: { accessKeyId, secretAccessKey },
});

export const getS3ObjectUrl = (key: string) => {
  const publicBaseUrl = process.env.S3_PUBLIC_BASE_URL?.replace(/\/$/, "");
  const encodedKey = key.split("/").map(encodeURIComponent).join("/");
  if (publicBaseUrl) return `${publicBaseUrl}/${encodedKey}`;
  return `https://${s3Bucket}.s3.${region}.amazonaws.com/${encodedKey}`;
};

export const getS3ObjectKey = (objectUrl: string) => {
  const url = new URL(objectUrl);
  const path = decodeURIComponent(url.pathname.replace(/^\//, ""));
  return path.startsWith(`${s3Bucket}/`)
    ? path.slice(s3Bucket.length + 1)
    : path;
};

export const getS3PresignedReadUrl = async (objectUrl: string) => {
  const key = getS3ObjectKey(objectUrl);
  return getSignedUrl(
    s3Client,
    new GetObjectCommand({ Bucket: s3Bucket, Key: key }),
    { expiresIn: 3600 },
  );
};

export const getS3PresignedUploadUrl = async ({
  key,
  contentType,
}: {
  key: string;
  contentType: string;
}) =>
  getSignedUrl(
    s3Client,
    new PutObjectCommand({
      Bucket: s3Bucket,
      Key: key,
      ContentType: contentType,
    }),
    { expiresIn: 300 },
  );

export const deleteS3Object = async (key: string) =>
  s3Client.send(
    new DeleteObjectCommand({
      Bucket: s3Bucket,
      Key: key,
    }),
  );

export const deleteS3Objects = async (keys: string[]) =>
  s3Client.send(
    new DeleteObjectsCommand({
      Bucket: s3Bucket,
      Delete: { Objects: keys.map((Key) => ({ Key })), Quiet: false },
    }),
  );
