CREATE TABLE "properties" (
    "id" INTEGER GENERATED ALWAYS AS IDENTITY,
    "title" TEXT NOT NULL,
    "type" VARCHAR(30) NOT NULL,
    "price" DECIMAL(12, 2) NOT NULL,
    "area" DECIMAL(10, 2),
    "rooms" INTEGER,
    "city" TEXT NOT NULL,

    CONSTRAINT "properties_pkey" PRIMARY KEY ("id")
);