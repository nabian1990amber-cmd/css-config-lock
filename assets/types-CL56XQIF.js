const e=`export interface LockRecord {
  id: string;
  domain: string;
  featurePoint: string;
  locked: boolean;
  operator: string;
  updatedAt: string;
  remark: string;
}

export interface FeaturePoint {
  value: string;
  label: string;
  priority: "P0" | "P1" | "P2" | "P3";
  description: string;
}

export interface DomainOption {
  value: string;
  text: string;
}

export const FEATURE_POINTS: FeaturePoint[] = [
  { value: "key_auth", label: "Key 鉴权", priority: "P0", description: "后台定制鉴权配置，误开启导致播放失败" },
  { value: "origin_mode", label: "回源模式", priority: "P0", description: "控制台操作会覆盖后台CDN和三级源配置" },
  { value: "ip_blacklist", label: "IP 黑白名单", priority: "P0", description: "修改IP黑名单会覆盖后台定制live_auth鉴权lua配置" },
  { value: "protocol_ban", label: "协议禁用", priority: "P1", description: "修改协议会覆盖后台定制live_auth鉴权lua配置" },
  { value: "play_region", label: "播放地域管理", priority: "P1", description: "修改会覆盖后台定制live_auth鉴权lua配置" },
  { value: "delay_config", label: "延迟配置", priority: "P1", description: "控制台操作会覆盖后台CDN配置" },
  { value: "http_header", label: "HTTP 响应头", priority: "P1", description: "误修改会覆盖后台定制CDN配置" },
  { value: "live_package", label: "直播封装", priority: "P1", description: "误修改会覆盖后台定制CDN配置" },
  { value: "referer", label: "Referer 防盗链", priority: "P2", description: "可能覆盖后台配置的Referer" },
  { value: "ua_blacklist", label: "UA 黑白名单配置", priority: "P2", description: "可能覆盖后台配置" },
  { value: "http2", label: "HTTP/2 配置", priority: "P3", description: "误修改会覆盖后台定制CDN配置" },
  { value: "tls_version", label: "TLS 版本配置", priority: "P3", description: "误修改会覆盖后台定制CDN配置" },
  { value: "bandwidth_cap", label: "带宽封顶", priority: "P3", description: "海外暂无冲突" },
  { value: "remote_auth", label: "远程鉴权", priority: "P3", description: "和后台远程鉴权配置共用开关" },
  { value: "version_mgmt", label: "Version Management", priority: "P3", description: "控制台操作会覆盖后台CDN和三级源配置" },
];
`;export{e as default};
