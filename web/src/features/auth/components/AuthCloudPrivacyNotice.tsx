import { env } from "@/src/env.mjs";

export const CloudPrivacyNotice = () =>
  env.NEXT_PUBLIC_LANGFUSE_CLOUD_REGION !== undefined ? (
    <div className="text-muted-foreground mx-auto mt-10 max-w-lg text-center text-xs">
      继续操作即表示您同意我们的{" "}
      <a
        href="https://langfuse.com/terms"
        target="_blank"
        rel="noopener noreferrer"
        className="italic"
      >
        服务条款
      </a>
      、{" "}
      <a
        href="https://langfuse.com/privacy"
        rel="noopener noreferrer"
        className="italic"
      >
        隐私政策
      </a>
      以及{" "}
      <a
        href="https://langfuse.com/cookie-policy"
        rel="noopener noreferrer"
        className="italic"
      >
        Cookie 政策
      </a>
      。您同时确认所填信息准确无误。
    </div>
  ) : null;
