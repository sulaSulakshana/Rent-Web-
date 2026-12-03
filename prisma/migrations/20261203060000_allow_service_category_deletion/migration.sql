ALTER TABLE "booking_items"
DROP CONSTRAINT "booking_items_serviceId_fkey";

ALTER TABLE "booking_items"
ALTER COLUMN "serviceId" DROP NOT NULL;

ALTER TABLE "booking_items"
ADD CONSTRAINT "booking_items_serviceId_fkey"
FOREIGN KEY ("serviceId") REFERENCES "services"("id")
ON DELETE SET NULL ON UPDATE CASCADE;
