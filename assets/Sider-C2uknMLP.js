const n=`import React from "react";
import { Menu } from "@tencent/tea-component";

const DEFAULT_SIDER_ICON =
  "https://cloudcache.tencentcs.com/qcloud/ui/static/console_aside_v5/808b4bc6-761b-4aa2-ac62-53ec1d4eacb2-light.svg";

export default function CssSider() {
  return (
    <Menu title="云直播 CSS" collapsable>
      <Menu.Group title="域名管理">
        <Menu.Item title="域名管理" icon={DEFAULT_SIDER_ICON} />
      </Menu.Group>
      <Menu.Group title="推流配置">
        <Menu.Item title="推流" icon={DEFAULT_SIDER_ICON} />
        <Menu.Item title="转码" icon={DEFAULT_SIDER_ICON} />
        <Menu.Item title="水印" icon={DEFAULT_SIDER_ICON} />
      </Menu.Group>
      <Menu.Group title="播放配置">
        <Menu.Item title="播放" icon={DEFAULT_SIDER_ICON} />
      </Menu.Group>
      <Menu.Group title="鉴权与安全配置">
        <Menu.Item title="Key 鉴权" icon={DEFAULT_SIDER_ICON} />
        <Menu.Item title="回源配置" icon={DEFAULT_SIDER_ICON} />
        <Menu.Item title="IP 黑白名单" icon={DEFAULT_SIDER_ICON} />
        <Menu.Item title="协议禁用" icon={DEFAULT_SIDER_ICON} />
        <Menu.Item title="播放地域管理" icon={DEFAULT_SIDER_ICON} />
        <Menu.Item
          title="定制功能锁定配置"
          icon={DEFAULT_SIDER_ICON}
          selected
        />
      </Menu.Group>
      <Menu.Group title="数据分析">
        <Menu.Item title="流数据查询" icon={DEFAULT_SIDER_ICON} />
        <Menu.Item title="用量统计" icon={DEFAULT_SIDER_ICON} />
      </Menu.Group>
    </Menu>
  );
}
`;export{n as default};
