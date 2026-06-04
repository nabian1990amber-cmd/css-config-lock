const e=`import type { LockRecord, DomainOption } from "./types";
import { FEATURE_POINTS } from "./types";

export const DOMAIN_OPTIONS: DomainOption[] = [
  { value: "live.example.com", text: "live.example.com" },
  { value: "play.example.com", text: "play.example.com" },
  { value: "stream.example.com", text: "stream.example.com" },
  { value: "cdn.example.com", text: "cdn.example.com" },
  { value: "vod.example.com", text: "vod.example.com" },
];

export const FEATURE_OPTIONS = FEATURE_POINTS.map((fp) => ({
  value: fp.value,
  text: \`\${fp.label}（\${fp.priority}）\`,
}));

export const mockRecords: LockRecord[] = [
  {
    id: "1",
    domain: "live.example.com",
    featurePoint: "key_auth",
    locked: true,
    operator: "admin",
    updatedAt: "2026-06-01 14:30:00",
    remark: "定制鉴权配置，禁止客户修改",
  },
  {
    id: "2",
    domain: "live.example.com",
    featurePoint: "origin_mode",
    locked: true,
    operator: "admin",
    updatedAt: "2026-06-01 14:32:00",
    remark: "CDN三级源配置，误操作会导致回源异常",
  },
  {
    id: "3",
    domain: "live.example.com",
    featurePoint: "ip_blacklist",
    locked: true,
    operator: "admin",
    updatedAt: "2026-05-28 10:15:00",
    remark: "后台定制live_auth lua配置",
  },
  {
    id: "4",
    domain: "play.example.com",
    featurePoint: "key_auth",
    locked: true,
    operator: "zhangsan",
    updatedAt: "2026-05-30 09:00:00",
    remark: "客户定制鉴权",
  },
  {
    id: "5",
    domain: "play.example.com",
    featurePoint: "referer",
    locked: false,
    operator: "zhangsan",
    updatedAt: "2026-05-29 16:20:00",
    remark: "已解除锁定，客户可自行配置",
  },
  {
    id: "6",
    domain: "stream.example.com",
    featurePoint: "delay_config",
    locked: true,
    operator: "lisi",
    updatedAt: "2026-05-27 11:45:00",
    remark: "后台CDN延迟定制配置",
  },
  {
    id: "7",
    domain: "stream.example.com",
    featurePoint: "protocol_ban",
    locked: true,
    operator: "admin",
    updatedAt: "2026-05-26 08:30:00",
    remark: "",
  },
  {
    id: "8",
    domain: "cdn.example.com",
    featurePoint: "origin_mode",
    locked: true,
    operator: "admin",
    updatedAt: "2026-06-02 17:00:00",
    remark: "三级源回源配置",
  },
  {
    id: "9",
    domain: "cdn.example.com",
    featurePoint: "http_header",
    locked: false,
    operator: "wangwu",
    updatedAt: "2026-06-03 13:10:00",
    remark: "临时解除锁定，工单 #12345",
  },
  {
    id: "10",
    domain: "vod.example.com",
    featurePoint: "remote_auth",
    locked: true,
    operator: "admin",
    updatedAt: "2026-05-25 15:00:00",
    remark: "远程鉴权共用开关",
  },
];
`;export{e as default};
