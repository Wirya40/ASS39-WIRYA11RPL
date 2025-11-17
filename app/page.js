"use client";

import { Breadcrumb, Card, Button } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div style={{ padding: 24 }}>
      
      <Breadcrumb
        items={[
          {
            title: "Home",
          },
        ]}
      />

      
      <Card style={{ marginTop: 16, padding: 24 }}>
        <h1>Welcome to Student Management System</h1>

        <p>
          Use the button below to manage student data including add, edit,
          delete, and view details.
        </p>

        <div style={{ display: "flex", gap: 12 }}>
         
          <Link href="/students">
            <Button type="primary">Go to Students Page</Button>
          </Link>

         
          <Button onClick={() => router.back()}>Back</Button>
        </div>
      </Card>
    </div>
  );
}
