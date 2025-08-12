"use client";

import React from "react";
import { Button, Space, Typography, Divider } from "antd";

const { Title } = Typography;

export default function ButtonsPage() {
  return (
    <div
      style={{
        backgroundColor: "#fff",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center", // horizontal center
        alignItems: "center", // vertical center
        flexDirection: "column",
      }}
    >
      <Title level={3}>variasi button</Title>
      <Divider style={{ width: "200px" }} />
      <Space direction="vertical" style={{ alignItems: "center" }}>
        <Button type="primary">Primary</Button>
        <Button type="default">Default</Button>
        <Button type="dashed">Dashed</Button>
        <Button type="text">Text</Button>
        <Button type="link">Link</Button>
        <Button type="primary" danger>
          Primary Danger
        </Button>
        <Button ghost type="primary">
          Ghost Primary
        </Button>
        <Button type="dashed" danger ghost>
          Ghost Dashed Danger
        </Button>
        <Button type="primary" disabled>
          Disabled Primary
        </Button>
      </Space>
    </div>
  );
}
