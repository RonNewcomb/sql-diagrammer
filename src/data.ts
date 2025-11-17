import { type Node, type Edge } from "@xyflow/react";
import { TableData } from "./TableNode";

export const initialNodes: Node<TableData>[] = [
  {
    id: "order_products",
    position: { x: 50, y: 50 },
    type: "table",
    data: {
      name: "order_products",
      columns: [
        "id (PK)",
        "order_id (FK → orders.id)",
        "product_id (FK → products.id)",
        "is_bundle",
        "attr_id",
        "attr_sku",
        "product_sku",
        "product_qty",
        "tracking_number",
        "tracking_carrier",
        "product_title",
        "ticket",
        "product_brand",
        "item_status",
        "reason",
        "career_delivery_status",
        "product_po_number",
        "updated_at",
      ],
    },
  },
  {
    id: "products",
    position: { x: 50, y: 320 },
    type: "table",
    data: {
      name: "products",
      columns: [
        "id (PK)",
        "processor_id (FK → processors.id)",
        "manufacturer_id (FK → manufacturers.id)",
        "title",
        "sku",
        "price",
        "theme",
      ],
    },
  },
  {
    id: "processors",
    position: { x: 50, y: 520 },
    type: "table",
    data: {
      name: "processors",
      columns: ["id (PK)", "name"],
    },
  },
  {
    id: "manufacturers",
    position: { x: 50, y: 680 },
    type: "table",
    data: {
      name: "manufacturers",
      columns: ["id (PK)", "name"],
    },
  },

  {
    id: "orders",
    position: { x: 380, y: 50 },
    type: "table",
    data: {
      name: "orders",
      columns: [
        "id (PK)",
        "event_id (FK → events.id)",
        "giftcode_id (FK → events_codes.id)",
        "order_number",
        "giftcode",
        "order_status",
        "demo_code",
        "created_at",
        "updated_at",
        "parent_id",
        "tax",
      ],
    },
  },
  {
    id: "order_addresses",
    position: { x: 380, y: 260 },
    type: "table",
    data: {
      name: "order_addresses",
      columns: [
        "id (PK)",
        "order_id (FK → orders.id)",
        "first_name",
        "last_name",
        "email",
        "phone",
        "country",
        "state",
        "city",
        "address_1",
        "address_2",
        "zip",
        "company",
        "personal_id",
        "id_number",
      ],
    },
  },
  {
    id: "loan_depo_data",
    position: { x: 380, y: 510 },
    type: "table",
    data: {
      name: "loan_depo_data",
      columns: [
        "id (PK)",
        "order_id (FK → orders.id)",
        "opportunity_owner",
        "opportunity_owner_email",
        "contact_first_name",
        "contact_last_name",
        "created_at",
      ],
    },
  },
  {
    id: "virtual_order_numbers",
    position: { x: 380, y: 720 },
    type: "table",
    data: {
      name: "virtual_order_numbers",
      columns: ["id (PK)", "order_product_id (FK → order_products.id)", "number"],
    },
  },
  {
    id: "edi_crossfire_data",
    position: { x: 720, y: 720 },
    type: "table",
    data: {
      name: "edi_crossfire_data",
      columns: ["id (PK)", "order_number (FK → orders.order_number)", "order_status", "shipment_status", "invoice_status"],
    },
  },

  {
    id: "events",
    position: { x: 720, y: 50 },
    type: "table",
    data: {
      name: "events",
      columns: ["id (PK)", "event_name", "event_type", "program_type", "client_event_name", "quick_books_client_name"],
    },
  },
  {
    id: "events_codes",
    position: { x: 720, y: 260 },
    type: "table",
    data: {
      name: "events_codes",
      columns: ["id (PK)", "naming_convention", "code_sales_price", "pt_code_sales_price"],
    },
  },
  {
    id: "event_collections",
    position: { x: 1050, y: 50 },
    type: "table",
    data: {
      name: "event_collections",
      columns: ["id (PK)", "event_id (FK → events.id)", "collection_id (FK → collections.id)"],
    },
  },
  {
    id: "collections",
    position: { x: 1050, y: 230 },
    type: "table",
    data: {
      name: "collections",
      columns: ["id (PK)", "collection_name"],
    },
  },

  {
    id: "product_categories",
    position: { x: 1050, y: 420 },
    type: "table",
    data: {
      name: "product_categories",
      columns: ["id (PK)", "product_id (FK → order_products.product_id)", "category_id (FK → categories.id)"],
    },
  },
  {
    id: "categories",
    position: { x: 1050, y: 620 },
    type: "table",
    data: {
      name: "categories",
      columns: ["id (PK)", "parent_id", "name"],
    },
  },

  {
    id: "company_events",
    position: { x: 1380, y: 50 },
    type: "table",
    data: {
      name: "company_events",
      columns: ["id (PK)", "event_id (FK → events.id)", "company_id (FK → companies.id)"],
    },
  },
  {
    id: "companies",
    position: { x: 1380, y: 230 },
    type: "table",
    data: {
      name: "companies",
      columns: ["id (PK)", "plan_id", "name"],
    },
  },
  {
    id: "company_permissions",
    position: { x: 1380, y: 420 },
    type: "table",
    data: {
      name: "company_permissions",
      columns: ["company_id (FK → companies.id)", "count"],
    },
  },
  {
    id: "eventcodes_tracking_logs",
    position: { x: 1380, y: 620 },
    type: "table",
    data: {
      name: "eventcodes_tracking_logs",
      columns: ["id (PK)", "event_id (FK → orders.event_id)", "event_code_id (FK → events_codes.id)", "core_status", "created_at"],
    },
  },

  {
    id: "replacement_code_logs",
    position: { x: 720, y: 510 },
    type: "table",
    data: {
      name: "replacement_code_logs",
      columns: ["id (PK)", "unique_code", "new_unique_code", "original_unique_code", "created_at"],
    },
  },
];

export const initialEdges: Edge[] = [
  // order_products
  {
    id: "order_products-order_id-orders",
    source: "order_products",
    target: "orders",
    label: "order_products.order_id → orders.id",
  },
  {
    id: "order_products-product_id-products",
    source: "order_products",
    target: "products",
    label: "order_products.product_id → products.id",
  },

  // products
  {
    id: "products-processor_id-processors",
    source: "products",
    target: "processors",
    label: "products.processor_id → processors.id",
  },
  {
    id: "products-manufacturer_id-manufacturers",
    source: "products",
    target: "manufacturers",
    label: "products.manufacturer_id → manufacturers.id",
  },

  // orders
  {
    id: "orders-event_id-events",
    source: "orders",
    target: "events",
    label: "orders.event_id → events.id",
  },
  {
    id: "orders-giftcode_id-events_codes",
    source: "orders",
    target: "events_codes",
    label: "orders.giftcode_id → events_codes.id",
  },

  // order_addresses / loan_depo_data
  {
    id: "order_addresses-order_id-orders",
    source: "order_addresses",
    target: "orders",
    label: "order_addresses.order_id → orders.id",
  },
  {
    id: "loan_depo_data-order_id-orders",
    source: "loan_depo_data",
    target: "orders",
    label: "loan_depo_data.order_id → orders.id",
  },

  // virtual_order_numbers / edi_crossfire_data
  {
    id: "virtual_order_numbers-order_product_id-order_products",
    source: "virtual_order_numbers",
    target: "order_products",
    label: "virtual_order_numbers.order_product_id → order_products.id",
  },
  {
    id: "edi_crossfire_data-order_number-orders",
    source: "edi_crossfire_data",
    target: "orders",
    label: "edi_crossfire_data.order_number → orders.order_number",
  },

  // event_collections / collections
  {
    id: "event_collections-event_id-events",
    source: "event_collections",
    target: "events",
    label: "event_collections.event_id → events.id",
  },
  {
    id: "event_collections-collection_id-collections",
    source: "event_collections",
    target: "collections",
    label: "event_collections.collection_id → collections.id",
  },

  // product_categories / categories
  {
    id: "product_categories-product_id-order_products",
    source: "product_categories",
    target: "order_products",
    label: "product_categories.product_id → order_products.product_id",
  },
  {
    id: "product_categories-category_id-categories",
    source: "product_categories",
    target: "categories",
    label: "product_categories.category_id → categories.id",
  },

  // company_events / companies / company_permissions
  {
    id: "company_events-event_id-events",
    source: "company_events",
    target: "events",
    label: "company_events.event_id → events.id",
  },
  {
    id: "company_events-company_id-companies",
    source: "company_events",
    target: "companies",
    label: "company_events.company_id → companies.id",
  },
  {
    id: "company_permissions-company_id-companies",
    source: "company_permissions",
    target: "companies",
    label: "company_permissions.company_id → companies.id",
  },

  // eventcodes_tracking_logs
  {
    id: "eventcodes_tracking_logs-event_id-orders",
    source: "eventcodes_tracking_logs",
    target: "orders",
    label: "eventcodes_tracking_logs.event_id → orders.event_id",
  },
  {
    id: "eventcodes_tracking_logs-event_code_id-events_codes",
    source: "eventcodes_tracking_logs",
    target: "events_codes",
    label: "eventcodes_tracking_logs.event_code_id → events_codes.id",
  },

  // replacement_code_logs
  {
    id: "replacement_code_logs-unique_code-orders",
    source: "replacement_code_logs",
    target: "orders",
    label: "orders.giftcode → replacement_code_logs.unique_code",
  },
  {
    id: "replacement_code_logs-new_unique_code-orders",
    source: "replacement_code_logs",
    target: "orders",
    label: "orders.giftcode → replacement_code_logs.new_unique_code",
  },
];
