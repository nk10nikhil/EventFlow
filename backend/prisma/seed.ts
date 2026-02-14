import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const templates = [
    {
      name: "Order Saga",
      description: "Saga pattern across order, payment, inventory",
      category: "saga",
      config: {
        id: "tpl-saga",
        name: "Order Saga",
        services: [
          {
            id: "order",
            name: "Order",
            processingTime: 200,
            errorRate: 0.05,
            eventsPublished: ["order.created"],
            eventsSubscribed: ["payment.authorized"],
            position: { x: 200, y: 200 },
          },
          {
            id: "payment",
            name: "Payment",
            processingTime: 250,
            errorRate: 0.03,
            eventsPublished: ["payment.authorized"],
            eventsSubscribed: ["order.created"],
            position: { x: 500, y: 200 },
          },
          {
            id: "inventory",
            name: "Inventory",
            processingTime: 150,
            errorRate: 0.02,
            eventsPublished: ["inventory.reserved"],
            eventsSubscribed: ["order.created"],
            position: { x: 350, y: 400 },
          },
        ],
        connections: [
          { from: "order", to: "payment", eventTypes: ["order.created"] },
          { from: "payment", to: "order", eventTypes: ["payment.authorized"] },
          { from: "order", to: "inventory", eventTypes: ["order.created"] },
        ],
        defaultProcessingTime: 200,
        defaultErrorRate: 0.02,
        globalSettings: {
          maxRetries: 3,
          deadLetterEnabled: true,
          tracingEnabled: true,
          maxQueueSize: 1000,
        },
      },
    },
    {
      name: "CQRS Shopping",
      description: "Command-Query segregation for shopping cart",
      category: "cqrs",
      config: {
        id: "tpl-cqrs",
        name: "CQRS",
        services: [
          {
            id: "api",
            name: "API Gateway",
            processingTime: 100,
            errorRate: 0.01,
            eventsPublished: ["cart.updated"],
            eventsSubscribed: [],
            position: { x: 150, y: 200 },
          },
          {
            id: "command",
            name: "Command Handler",
            processingTime: 160,
            errorRate: 0.02,
            eventsPublished: ["order.created"],
            eventsSubscribed: ["cart.updated"],
            position: { x: 350, y: 200 },
          },
          {
            id: "query",
            name: "Query Read",
            processingTime: 80,
            errorRate: 0.01,
            eventsPublished: [],
            eventsSubscribed: ["order.created"],
            position: { x: 550, y: 200 },
          },
        ],
        connections: [
          { from: "api", to: "command", eventTypes: ["cart.updated"] },
          { from: "command", to: "query", eventTypes: ["order.created"] },
        ],
        defaultProcessingTime: 120,
        defaultErrorRate: 0.01,
        globalSettings: {
          maxRetries: 2,
          deadLetterEnabled: true,
          tracingEnabled: true,
          maxQueueSize: 1000,
        },
      },
    },
    {
      name: "Event Sourcing Orders",
      description: "Append-only event store feeding projections",
      category: "event-sourcing",
      config: {
        id: "tpl-es",
        name: "Event Sourcing",
        services: [
          {
            id: "writer",
            name: "Command Writer",
            processingTime: 120,
            errorRate: 0.02,
            eventsPublished: ["order.event"],
            eventsSubscribed: [],
            position: { x: 200, y: 220 },
          },
          {
            id: "store",
            name: "Event Store",
            processingTime: 50,
            errorRate: 0.005,
            eventsPublished: ["order.appended"],
            eventsSubscribed: ["order.event"],
            position: { x: 420, y: 220 },
          },
          {
            id: "projection",
            name: "Projection",
            processingTime: 90,
            errorRate: 0.01,
            eventsPublished: [],
            eventsSubscribed: ["order.appended"],
            position: { x: 640, y: 220 },
          },
        ],
        connections: [
          { from: "writer", to: "store", eventTypes: ["order.event"] },
          { from: "store", to: "projection", eventTypes: ["order.appended"] },
        ],
        defaultProcessingTime: 80,
        defaultErrorRate: 0.01,
        globalSettings: {
          maxRetries: 3,
          deadLetterEnabled: true,
          tracingEnabled: true,
          maxQueueSize: 1000,
        },
      },
    },
    {
      name: "Basic Order Processing",
      description: "Simple order -> fulfill flow",
      category: "basic",
      config: {
        id: "tpl-basic",
        name: "Basic Order",
        services: [
          {
            id: "order",
            name: "Order",
            processingTime: 120,
            errorRate: 0.01,
            eventsPublished: ["order.created"],
            eventsSubscribed: [],
            position: { x: 200, y: 200 },
          },
          {
            id: "fulfill",
            name: "Fulfillment",
            processingTime: 180,
            errorRate: 0.02,
            eventsPublished: ["order.fulfilled"],
            eventsSubscribed: ["order.created"],
            position: { x: 450, y: 200 },
          },
        ],
        connections: [
          { from: "order", to: "fulfill", eventTypes: ["order.created"] },
        ],
        defaultProcessingTime: 150,
        defaultErrorRate: 0.01,
        globalSettings: {
          maxRetries: 2,
          deadLetterEnabled: true,
          tracingEnabled: true,
          maxQueueSize: 500,
        },
      },
    },
  ];

  for (const tpl of templates) {
    await prisma.template.upsert({
      where: { name: tpl.name },
      update: tpl,
      create: tpl,
    });
  }

  console.log("Seed complete");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
