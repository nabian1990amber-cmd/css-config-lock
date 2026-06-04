const e=`import React, { useState, useMemo, useCallback } from "react";
import {
  Layout,
  Card,
  Table,
  Button,
  Justify,
  Modal,
  Tag,
  Bubble,
  Form,
  SelectMultiple,
  Input,
  Switch,
  ExternalLink,
  Text,
  Checkbox,
} from "@tencent/tea-component";
import type { LockRecord } from "./types";
import { FEATURE_POINTS } from "./types";
import { mockRecords, DOMAIN_OPTIONS, FEATURE_OPTIONS } from "./mock";
import "./style.css";

const { Content } = Layout;

function getFeatureLabel(value: string): string {
  const fp = FEATURE_POINTS.find((f) => f.value === value);
  return fp ? fp.label : value;
}

function getFeaturePriority(value: string): string {
  const fp = FEATURE_POINTS.find((f) => f.value === value);
  return fp ? fp.priority : "";
}

/** 是否锁定筛选选项 */
const LOCKED_FILTER_OPTIONS = [
  { label: "是", value: "是" },
  { label: "否", value: "否" },
];

export default function Page() {
  // 列表数据
  const [records, setRecords] = useState<LockRecord[]>(mockRecords);
  const [isLoading, setIsLoading] = useState(false);

  // 筛选（列头筛选）
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [selectedLocked, setSelectedLocked] = useState<string[]>([]);

  // 添加弹窗
  const [addVisible, setAddVisible] = useState(false);
  const [addDomains, setAddDomains] = useState<string[]>([]);
  const [addFeatures, setAddFeatures] = useState<string[]>([]);
  const [addLocked, setAddLocked] = useState(true);
  const [addRemark, setAddRemark] = useState("");

  // 删除确认
  const [deleteTarget, setDeleteTarget] = useState<LockRecord | null>(null);

  // 筛选后的数据
  const filteredRecords = useMemo(() => {
    return records.filter((r) => {
      if (selectedDomains.length > 0 && !selectedDomains.includes(r.domain)) {
        return false;
      }
      if (
        selectedFeatures.length > 0 &&
        !selectedFeatures.includes(r.featurePoint)
      ) {
        return false;
      }
      if (selectedLocked.length > 0) {
        const isMatch =
          selectedLocked.includes("是") && r.locked ||
          selectedLocked.includes("否") && !r.locked;
        if (!isMatch) return false;
      }
      return true;
    });
  }, [records, selectedDomains, selectedFeatures, selectedLocked]);

  // 刷新
  const handleRefresh = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 500);
  }, []);

  // 添加锁定配置
  const handleAdd = useCallback(() => {
    if (addDomains.length === 0 || addFeatures.length === 0) return;

    const newRecords: LockRecord[] = [];
    let nextId = records.length + 1;

    addDomains.forEach((domain) => {
      addFeatures.forEach((feature) => {
        const exists = records.some(
          (r) => r.domain === domain && r.featurePoint === feature
        );
        if (!exists) {
          newRecords.push({
            id: String(nextId++),
            domain,
            featurePoint: feature,
            locked: addLocked,
            operator: "admin",
            updatedAt: new Date().toLocaleString("zh-CN", {
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: false,
            }).replace(/\\//g, "-"),
            remark: addRemark,
          });
        }
      });
    });

    setRecords((prev) => [...prev, ...newRecords]);
    setAddVisible(false);
    setAddDomains([]);
    setAddFeatures([]);
    setAddLocked(true);
    setAddRemark("");
  }, [addDomains, addFeatures, addLocked, addRemark, records]);

  // 删除锁定配置
  const handleDelete = useCallback(() => {
    if (!deleteTarget) return;
    setRecords((prev) => prev.filter((r) => r.id !== deleteTarget.id));
    setDeleteTarget(null);
  }, [deleteTarget]);

  // 列定义——三列均集成列头筛选（属性名+图标同行），域名支持模糊查询
  const columns = useMemo(
    () => [
      {
        key: "domain",
        header: (
          <div className="css-lock-col-filter">
            <span className="css-lock-col-filter-title">播放域名</span>
            <SelectMultiple
              options={DOMAIN_OPTIONS}
              value={selectedDomains}
              onChange={(value) => setSelectedDomains(value as string[])}
              size="s"
              appearance="filter"
              searchable
              placeholder=""
            />
          </div>
        ),
        width: 260,
        render: (record: LockRecord) => <Text>{record.domain}</Text>,
      },
      {
        key: "featurePoint",
        header: (
          <div className="css-lock-col-filter">
            <span className="css-lock-col-filter-title">功能点</span>
            <SelectMultiple
              options={FEATURE_OPTIONS}
              value={selectedFeatures}
              onChange={(value) => setSelectedFeatures(value as string[])}
              size="s"
              appearance="filter"
              placeholder=""
            />
          </div>
        ),
        width: 200,
        render: (record: LockRecord) => {
          const priority = getFeaturePriority(record.featurePoint);
          return (
            <span>
              {getFeatureLabel(record.featurePoint)}{" "}
              <Tag
                theme={
                  priority === "P0"
                    ? "error"
                    : priority === "P1"
                    ? "warning"
                    : priority === "P2"
                    ? "primary"
                    : "default"
                }
                size="sm"
              >
                {priority}
              </Tag>
            </span>
          );
        },
      },
      {
        key: "locked",
        header: (
          <div className="css-lock-col-filter">
            <span className="css-lock-col-filter-title">是否锁定</span>
            <SelectMultiple
              options={LOCKED_FILTER_OPTIONS}
              value={selectedLocked}
              onChange={(value) => setSelectedLocked(value as string[])}
              size="s"
              appearance="filter"
              placeholder=""
            />
          </div>
        ),
        width: 140,
        render: (record: LockRecord) =>
          record.locked ? (
            <Tag theme="error" size="sm">
              锁定
            </Tag>
          ) : (
            <Tag theme="success" size="sm">
              未锁定
            </Tag>
          ),
      },
      {
        key: "operator",
        header: "操作人",
        width: 100,
        render: (record: LockRecord) => <Text>{record.operator}</Text>,
      },
      {
        key: "updatedAt",
        header: "更新时间",
        width: 180,
        render: (record: LockRecord) => <Text>{record.updatedAt}</Text>,
      },
      {
        key: "remark",
        header: "备注",
        render: (record: LockRecord) => (
          <Bubble content={record.remark || "--"} placement="top">
            <span className="css-lock-config-remark">
              {record.remark || "--"}
            </span>
          </Bubble>
        ),
      },
      {
        key: "action",
        header: "操作",
        width: 80,
        fixed: "right" as const,
        render: (record: LockRecord) => (
          <Button type="link" onClick={() => setDeleteTarget(record)}>
            删除
          </Button>
        ),
      },
    ],
    [selectedDomains, selectedFeatures, selectedLocked]
  );

  return (
    <Content>
      <Content.Header
        title="定制功能锁定配置"
        subtitle="锁定功能点后，控制台和 API 将无法修改该配置，需提工单处理"
        operation={<ExternalLink>帮助文档</ExternalLink>}
      />
      <Content.Body>
        <div className="console-list-body css-lock-config-list-body">
          <Table.ActionPanel>
            <Justify
              left={
                <Button type="primary" onClick={() => setAddVisible(true)}>
                  添加
                </Button>
              }
              right={
                <Bubble content="刷新">
                  <Button
                    icon="refresh"
                    onClick={handleRefresh}
                    disabled={isLoading}
                  />
                </Bubble>
              }
            />
          </Table.ActionPanel>
          <Card>
            <Table
              columns={columns}
              records={filteredRecords}
              recordKey="id"
              bordered
              addons={[
                Table.addons.autotip({
                  isLoading,
                  isError: false,
                }),
                Table.addons.pageable({
                  pageSize: 10,
                }),
                Table.addons.scrollable({
                  minWidth: 1100,
                }),
              ]}
            />
          </Card>
        </div>

        {/* 添加锁定配置弹窗 */}
        <Modal
          visible={addVisible}
          caption="添加锁定配置"
          size="l"
          className="css-lock-config-add-modal"
          onClose={() => {
            setAddVisible(false);
            setAddDomains([]);
            setAddFeatures([]);
            setAddLocked(true);
            setAddRemark("");
          }}
        >
          <Modal.Body>
            <Form>
              <Form.Item label="播放域名" required>
                <SelectMultiple
                  options={DOMAIN_OPTIONS}
                  value={addDomains}
                  onChange={setAddDomains}
                  placeholder="输入关键词搜索域名"
                  size="full"
                  filterable
                />
              </Form.Item>
              <Form.Item label="功能点" required>
                <div className="css-lock-config-feature-list">
                  <Checkbox.Group
                    value={addFeatures}
                    onChange={setAddFeatures}
                    className="css-lock-config-feature-grid"
                  >
                    {FEATURE_POINTS.map((fp) => (
                      <Checkbox key={fp.value} name={fp.value}>
                        {fp.label}
                      </Checkbox>
                    ))}
                  </Checkbox.Group>
                </div>
              </Form.Item>
              <Form.Item label="是否锁定">
                <Switch value={addLocked} onChange={setAddLocked} />
                <Text style={{ marginLeft: 8 }}>
                  {addLocked ? "锁定" : "未锁定"}
                </Text>
              </Form.Item>
              <Form.Item label="备注">
                <Input
                  value={addRemark}
                  onChange={setAddRemark}
                  placeholder="请输入备注信息"
                  size="full"
                  maxLength={200}
                />
              </Form.Item>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button
              onClick={() => {
                setAddVisible(false);
                setAddDomains([]);
                setAddFeatures([]);
                setAddLocked(true);
                setAddRemark("");
              }}
            >
              取消
            </Button>
            <Button
              type="primary"
              onClick={handleAdd}
              disabled={addDomains.length === 0 || addFeatures.length === 0}
            >
              确定
            </Button>
          </Modal.Footer>
        </Modal>

        {/* 删除确认弹窗 */}
        <Modal
          visible={!!deleteTarget}
          size="s"
          onClose={() => setDeleteTarget(null)}
        >
          <Modal.Body>
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <Text style={{ fontSize: 14 }}>
                删除后记录不可恢复，是否删除？
              </Text>
              {deleteTarget && (
                <div style={{ marginTop: 8, color: "#888", fontSize: 12 }}>
                  域名：{deleteTarget.domain} / 功能点：
                  {getFeatureLabel(deleteTarget.featurePoint)}
                </div>
              )}
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button onClick={() => setDeleteTarget(null)}>取消</Button>
            <Button type="primary" theme="error" onClick={handleDelete}>
              删除
            </Button>
          </Modal.Footer>
        </Modal>
      </Content.Body>
    </Content>
  );
}
`;export{e as default};
